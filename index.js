// 補助金ナビ API（Cloudflare Workers）
// POST /api/search : 事業内容から補助金を探して要件チェック → JSON
// POST /api/draft  : 選んだ補助金の申請書下書き → Markdown
// レスポンスは NDJSON（1行1イベント）で進捗を流す。

const DEFAULT_MODEL = "claude-sonnet-5-5";
const ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";
const JGRANTS_URL = "https://api.jgrants-portal.go.jp/exp/v1/public/subsidies";

const PREFS = ["北海道","青森県","岩手県","宮城県","秋田県","山形県","福島県","茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県","新潟県","富山県","石川県","福井県","山梨県","長野県","岐阜県","静岡県","愛知県","三重県","滋賀県","京都府","大阪府","兵庫県","奈良県","和歌山県","鳥取県","島根県","岡山県","広島県","山口県","徳島県","香川県","愛媛県","高知県","福岡県","佐賀県","長崎県","熊本県","大分県","宮崎県","鹿児島県","沖縄県"];

// ---------- 入口 ----------
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const cors = corsHeaders(request, env);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (url.pathname === "/api/health") return json({ ok: true }, 200, cors);
    if (request.method !== "POST") return json({ error: "POST only" }, 405, cors);
    if (!cors["Access-Control-Allow-Origin"]) return json({ error: "origin not allowed" }, 403, cors);
    if (!env.ANTHROPIC_API_KEY) return json({ error: "ANTHROPIC_API_KEY が未設定です" }, 500, cors);

    let body;
    try { body = await request.json(); } catch { return json({ error: "JSON が読めません" }, 400, cors); }

    const kind = url.pathname === "/api/search" ? "search" : url.pathname === "/api/draft" ? "draft" : null;
    if (!kind) return json({ error: "not found" }, 404, cors);

    const profile = cleanProfile(body.profile);
    const err = validateProfile(profile);
    if (err) return json({ error: err }, 400, cors);

    const limited = await checkRateLimit(request, env, kind);
    if (limited) return json({ error: limited }, 429, cors);

    // ストリーミングで進捗を返す
    const { readable, writable } = new TransformStream();
    const writer = writable.getWriter();
    const send = (obj) => writer.write(new TextEncoder().encode(JSON.stringify(obj) + "\n")).catch(() => {});

    const job = (async () => {
      const heartbeat = setInterval(() => send({ type: "heartbeat" }), 8000);
      try {
        if (kind === "search") {
          const data = await runSearch(profile, env, send);
          send({ type: "result", data });
        } else {
          const candidate = cleanCandidate(body.candidate);
          if (!candidate.name) throw new UserError("下書きする補助金が指定されていません");
          const markdown = await runDraft(profile, candidate, env, send);
          send({ type: "result", data: { markdown } });
        }
      } catch (e) {
        console.error(e);
        send({ type: "error", message: e instanceof UserError ? e.message : "処理中にエラーが起きました。時間をおいて試してください。" });
      } finally {
        clearInterval(heartbeat);
        writer.close().catch(() => {});
      }
    })();
    ctx.waitUntil(job);

    return new Response(readable, {
      headers: { ...cors, "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" },
    });
  },
};

class UserError extends Error {}

// ---------- 入力 ----------
function str(v, max) { return typeof v === "string" ? v.trim().slice(0, max) : ""; }

function cleanProfile(p = {}) {
  return {
    where: str(p.where, 60),          // 所在地（市町村まで）
    business: str(p.business, 400),   // 事業内容
    form: str(p.form, 20),            // 開業前 / 個人事業主 / 法人
    since: str(p.since, 40),          // 開業・設立時期
    employees: str(p.employees, 20),  // 従業員数
    want: str(p.want, 600),           // 補助金でやりたいこと
    budget: str(p.budget, 40),        // 予算（万円）
    when: str(p.when, 40),            // 実施時期
  };
}

function validateProfile(p) {
  if (!p.where) return "所在地を入力してください";
  if (!p.business) return "事業内容を入力してください";
  if (!p.want) return "やりたいことを入力してください";
  return null;
}

function cleanCandidate(c = {}) {
  return {
    name: str(c.name, 120),
    agency: str(c.agency, 80),
    url: /^https?:\/\//.test(c.url || "") ? str(c.url, 500) : "",
    level: str(c.level, 20),
  };
}

function profileText(p) {
  return [
    `所在地: ${p.where}`,
    `事業内容: ${p.business}`,
    `形態: ${p.form || "未回答"}`,
    `開業・設立時期: ${p.since || "未回答"}`,
    `従業員数: ${p.employees || "未回答"}`,
    `補助金でやりたいこと: ${p.want}`,
    `予算: ${p.budget ? p.budget + "万円" : "未回答"}`,
    `実施したい時期: ${p.when || "未回答"}`,
  ].join("\n");
}

function findPref(where) { return PREFS.find((p) => where.includes(p) || where.includes(p.replace(/[都府県]$/, ""))) || ""; }

function today() {
  // 日本時間の日付
  return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
}

// ---------- 回数制限 ----------
async function checkRateLimit(request, env, kind) {
  if (!env.RATE) return null; // KV 未設定なら制限なし（開発用）
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const day = today();
  const perIp = Number(kind === "search" ? env.SEARCH_LIMIT_PER_IP || 3 : env.DRAFT_LIMIT_PER_IP || 5);
  const global = Number(env.GLOBAL_DAILY_LIMIT || 100);

  const ipKey = `${kind}:${ip}:${day}`;
  const gKey = `all:${day}`;
  const [ipCount, gCount] = await Promise.all([env.RATE.get(ipKey), env.RATE.get(gKey)]);
  if (Number(gCount || 0) >= global) return "今日の利用上限に達しました。明日また使ってください。";
  if (Number(ipCount || 0) >= perIp) return `${kind === "search" ? "検索" : "下書き"}は1日${perIp}回までです。明日また使ってください。`;

  const ttl = { expirationTtl: 60 * 60 * 48 };
  await Promise.all([
    env.RATE.put(ipKey, String(Number(ipCount || 0) + 1), ttl),
    env.RATE.put(gKey, String(Number(gCount || 0) + 1), ttl),
  ]);
  return null;
}

// ---------- Jグランツ（国の補助金・公募中） ----------
async function fetchJGrants(pref) {
  const areas = pref ? [pref, "全国"] : ["全国"];
  const out = [];
  for (const area of areas) {
    try {
      const qs = new URLSearchParams({
        keyword: "補助", sort: "acceptance_end_datetime", order: "ASC", acceptance: "1", target_area_search: area,
      });
      const res = await fetch(`${JGRANTS_URL}?${qs}`, { headers: { Accept: "application/json" } });
      if (!res.ok) continue;
      const j = await res.json();
      for (const s of (j.result || []).slice(0, 40)) {
        out.push({
          id: s.id, title: s.title, area: s.target_area_search,
          max: s.subsidy_max_limit, end: (s.acceptance_end_datetime || "").slice(0, 10),
          employees: s.target_number_of_employees,
          url: s.id ? `https://www.jgrants-portal.go.jp/subsidy/${s.id}` : "",
        });
      }
    } catch (e) { console.warn("jgrants", e); }
  }
  return out;
}

// ---------- Claude 呼び出し（pause_turn を続ける） ----------
async function callClaude(env, { system, messages, tools, maxTokens }, send) {
  const model = env.MODEL || DEFAULT_MODEL;
  let msgs = messages;
  for (let i = 0; i < 6; i++) {
    const res = await fetch(ANTHROPIC_URL, {
      method: "POST",
      headers: {
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({ model, max_tokens: maxTokens, system, messages: msgs, tools }),
    });
    if (!res.ok) {
      const t = await res.text();
      console.error("anthropic", res.status, t);
      if (res.status === 429 || res.status === 529) throw new UserError("AIが混み合っています。少し待ってから試してください。");
      throw new Error(`anthropic ${res.status}`);
    }
    const data = await res.json();
    reportProgress(data.content || [], send);

    if (data.stop_reason === "pause_turn") {
      msgs = [...msgs, { role: "assistant", content: data.content }];
      continue;
    }
    return (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("");
  }
  throw new UserError("調べる量が多すぎて終わりませんでした。条件を絞って試してください。");
}

function reportProgress(blocks, send) {
  for (const b of blocks) {
    if (b.type !== "server_tool_use") continue;
    if (b.name === "web_search") send({ type: "progress", message: `検索: ${b.input?.query || ""}` });
    if (b.name === "web_fetch") send({ type: "progress", message: `確認: ${b.input?.url || ""}` });
  }
}

function tools(pref, { searches, fetches, fetchTokens }) {
  return [
    {
      type: "web_search_20250305", name: "web_search", max_uses: searches,
      user_location: { type: "approximate", country: "JP", timezone: "Asia/Tokyo", ...(pref ? { region: pref } : {}) },
    },
    { type: "web_fetch_20250910", name: "web_fetch", max_uses: fetches, max_content_tokens: fetchTokens },
  ];
}

// ---------- 検索 ----------
const SEARCH_SYSTEM = `あなたは日本の補助金に詳しいリサーチャーです。事業者の情報から「申請できる補助金」を国・都道府県・市町村・その他（商工会、財団など）の4層すべてで探し、要件をチェックして提案します。

手順:
1. 4層それぞれ別々に検索する。市町村は「◯◯市 補助金 中小企業」「◯◯市 補助金 令和◯年度」「◯◯市 商工会 補助金」などで探し、市役所・商工会のページを web_fetch で確認する。開業前なら「創業」「起業」「スタートアップ」でも探す。
2. まとめサイトは候補探しにだけ使う。上限額・補助率・公募期間は必ず公式ページか公募要領で確認する。確認できない値は null にする。
3. 古い年度の情報は採用しない。締切が過ぎていても毎年度ある制度は status を「次回待ち」として残す。
4. 要件を ok（満たす）/ ng（満たさない）/ unknown（確認が必要）で判定する。所在地、開業後の年数、従業員数、業種、事前相談や計画書の必須、交付決定前の発注は対象外、などを見る。
5. ng が1つでもある候補は candidates に入れず excluded に入れる。candidates はおすすめ順に最大5件。
6. 予算が分かれば、補助率と上限から「実際にもらえる見込み額（万円）」を計算する。
7. 開業前の場合は、事業者になるまで申請できない制度が多いことを assumptions に書く。
8. 事実を作らない。分からないことは unknown や null にする。

最後に、次の形の JSON だけを \`\`\`json コードブロックで出力する（前置き不要）:
{
  "summary": "2〜3文の結論",
  "assumptions": ["前提にしたこと"],
  "candidates": [{
    "name": "制度名", "level": "国|都道府県|市町村|その他", "agency": "実施機関",
    "url": "公式ページURL", "status": "公募中|次回待ち|公募予定",
    "period": "公募期間（文字）", "deadline": "YYYY-MM-DD または null",
    "max_amount_man": 数値(万円) または null, "rate": "補助率（文字）",
    "estimated_man": 数値(万円) または null, "estimate_note": "計算式や前提",
    "fit": "high|mid|low",
    "checks": [{"item": "要件", "result": "ok|ng|unknown", "note": "補足"}],
    "confirm_contact": "確認先（窓口名・電話）", "first_step": "最初にやること1つ"
  }],
  "excluded": [{"name": "制度名", "reason": "外した理由"}],
  "questions": ["精度を上げるために聞きたいこと"]
}`;

async function runSearch(profile, env, send) {
  const pref = findPref(profile.where);
  send({ type: "progress", message: "Jグランツで国の補助金を確認中" });
  const jg = await fetchJGrants(pref);

  const user = `今日の日付: ${today()}

# 事業者の情報
${profileText(profile)}

# 参考: Jグランツで公募中の補助金（${jg.length}件、締切が近い順）
${jg.length ? jg.map((s) => `- ${s.title}｜対象地域:${s.area}｜上限:${s.max ?? "?"}円｜締切:${s.end}｜従業員:${s.employees ?? "?"}｜${s.url}`).join("\n") : "（取得できませんでした。必要なら検索で補ってください）"}

この事業者が使える補助金を探してください。`;

  send({ type: "progress", message: "都道府県・市町村・商工会を検索中（1〜3分かかります）" });
  const text = await callClaude(env, {
    system: SEARCH_SYSTEM,
    messages: [{ role: "user", content: user }],
    tools: tools(pref, { searches: Number(env.MAX_SEARCHES || 14), fetches: Number(env.MAX_FETCHES || 8), fetchTokens: 30000 }),
    maxTokens: 8000,
  }, send);

  const data = parseJson(text);
  if (!data) throw new UserError("結果をまとめられませんでした。もう一度試してください。");
  data.candidates = (data.candidates || []).slice(0, 5).map((c) => ({
    ...c, url: /^https?:\/\//.test(c.url || "") ? c.url : "",
  }));
  data.generated_at = today();
  return data;
}

function parseJson(text) {
  const m = text.match(/```json\s*([\s\S]*?)```/);
  const raw = m ? m[1] : text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1);
  try { return JSON.parse(raw); } catch { return null; }
}

// ---------- 下書き ----------
const DRAFT_SYSTEM = `あなたは補助金の申請書づくりを手伝うアシスタントです。指定された補助金の公募要領と申請様式を web_fetch で確認し、事業者の情報から申請書の下書きを作ります。

ルール:
- 様式の項目順どおりに書く。公募要領の審査項目（加点項目を含む）を抜き出し、それぞれに答える構成にする。
- 経費の内訳・補助金額・売上計画などの数字は計算して Markdown の表にする。
- 事業者に確認が必要なところは【要確認: ◯◯】と書く。事実を作らない。
- 要件を満たしていないのに通りやすく見せる書き方はしない。
- これは本人が仕上げるための参考資料であり、提出書類そのものではない。

出力は Markdown のみ。次の順に書く:
# （補助金名）申請書 下書き
> 公式ページ・公募要領のURL、確認した日付
## 審査で見られるポイント
## 申請書の下書き（様式の項目ごと）
## 経費と補助金額
## 必要書類チェックリスト（- [ ] 形式）
## 申請から入金までのスケジュール
## 注意点（交付決定前に発注・支払いをしない、後払いで立て替えが必要、GビズIDの取得に時間がかかる場合がある、など）
## 【要確認】の一覧`;

async function runDraft(profile, cand, env, send) {
  const pref = findPref(profile.where);
  send({ type: "progress", message: `「${cand.name}」の公募要領を確認中` });
  const user = `今日の日付: ${today()}

# 事業者の情報
${profileText(profile)}

# 下書きする補助金
名前: ${cand.name}
実施機関: ${cand.agency || "不明"}
公式ページ: ${cand.url || "不明（検索して見つける）"}

公募要領と申請様式を確認して、下書きを作ってください。`;

  const text = await callClaude(env, {
    system: DRAFT_SYSTEM,
    messages: [{ role: "user", content: user }],
    tools: tools(pref, { searches: 5, fetches: 6, fetchTokens: 60000 }),
    maxTokens: 12000,
  }, send);
  if (!text.trim()) throw new UserError("下書きを作れませんでした。もう一度試してください。");
  return text.replace(/^```(?:markdown)?\s*|```\s*$/g, "").trim();
}

// ---------- 共通 ----------
function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGIN || "").split(",").map((s) => s.trim()).filter(Boolean);
  const ok = allowed.includes("*") || allowed.includes(origin);
  return {
    ...(ok ? { "Access-Control-Allow-Origin": origin || "*" } : {}),
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function json(obj, status, headers) {
  return new Response(JSON.stringify(obj), { status, headers: { ...headers, "Content-Type": "application/json; charset=utf-8" } });
}

// テスト用
export const _internal = { cleanProfile, validateProfile, findPref, parseJson, profileText };
