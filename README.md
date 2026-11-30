# 補助金ナビ

「どこで・何をしたいか」を入れると、国・都道府県・市町村・商工会の補助金を探し、要件チェック（✅❌❓）と申請書の下書きまで一括で作る Web アプリ。

```
web/index.html        画面（GitHub Pages に置く）
worker/src/index.js   API（Cloudflare Workers）
worker/wrangler.toml  Worker の設定
```

## しくみ
1. 画面 → `POST /api/search`
2. Worker が Jグランツ公開API（キー不要）で国の公募中補助金を取得
3. Claude API（web_search / web_fetch つき）が府・市町村・商工会を検索し、公式ページで確認して JSON で返す
4. 一番おすすめの補助金について、画面が自動で `POST /api/draft` を呼び、公募要領を読んで下書き（Markdown）を作る
5. 進捗は NDJSON で流れてくるので、画面に「検索: ◯◯」と表示される

## 公開手順

### 1. Worker
```bash
cd worker
npm install -g wrangler        # 初回だけ
npx wrangler login
npx wrangler kv namespace create RATE   # 出てきた id を wrangler.toml に貼る
npx wrangler secret put ANTHROPIC_API_KEY
npx wrangler deploy
```
表示された `https://hojokin-navi-api.◯◯.workers.dev` をメモする。

### 2. 画面
1. `web/index.html` の `API_BASE` を上の URL に書き換える
2. GitHub に新しいリポジトリ（例: `hojokin-navi`）を作り、`index.html` を置く
3. Settings → Pages で公開
4. 公開 URL のドメイン（`https://kitkatsuzo.github.io`）が `wrangler.toml` の `ALLOWED_ORIGIN` に入っているか確認

### 画面だけ確認したいとき
`index.html?mock` を開くと、API を呼ばずにサンプルデータで動く。

## お金の上限ガード
`wrangler.toml` で調整：
- `SEARCH_LIMIT_PER_IP` 1人1日の検索回数（初期 3）
- `DRAFT_LIMIT_PER_IP` 1人1日の下書き回数（初期 5）
- `GLOBAL_DAILY_LIMIT` 全体の1日の上限（初期 100）
- `MAX_SEARCHES` / `MAX_FETCHES` 1回で使う検索数・ページ数
- `MODEL` 使うモデル（安くしたいなら haiku 系、精度なら opus 系）

Anthropic のコンソールでも月の利用上限を必ず設定しておくこと。

## 注意
- 結果は参考情報。金額・締切は公式ページで確認する前提の表示にしている
- 補助金の申請書類を報酬を得て作成するのは行政書士の業務。有料化する場合は行政書士と組む
