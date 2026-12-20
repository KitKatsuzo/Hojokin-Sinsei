// ============================================================
// 京都 学生起業ナビ — データ
// ここを書き換えればサイトの中身が変わる（AIは使っていない）
// checked: 公式情報で確認した日 / official: 公式ページで確認できたか
// ============================================================
const DATA = {
  updated: "2026-12-01",

  // ---------- 大学の起業支援 ----------
  universities: {
    doshisha: {
      name: "同志社大学",
      items: [
        {
          title: "Doshisha Startup Base（D-Base）に相談する",
          what: "京田辺キャンパスの業成館（D-egg）204号室にある、学生と教職員向けの起業支援シェアオフィス。利用料は無料で、会社の住所（本店）として登記もできる。中小機構と組んで、登記・税務・事業計画・資金調達の相談や、補助金の情報ももらえる。",
          gain: "無料の作業場所と、会社の住所。起業の相談相手。",
          where: "同志社大学 リサーチ・イノベーション推進機構 産官学連携推進課",
          url: "https://rd.doshisha.ac.jp/files/liais/page/D-Base_flyer_1.pdf",
          checked: "2026-12-01", official: true,
        },
      ],
    },
    kyodai: {
      name: "京都大学",
      items: [
        {
          title: "京都大学技術イノベーション事業化コース（実践ワークショップ）に応募する",
          what: "京大の研究成果を使って事業プランを作る講座。起業を考えている人も対象で、学生は他大学も含めて無料（一般は25万円）。2026年度秋期は10月〜翌1月、申込締切は10月4日だった。",
          gain: "事業プランを専門家と作れる。無料。",
          where: "京都大学 成長戦略本部",
          url: "https://www.kyoto-u.ac.jp/ja/news/2026-08-21-0",
          checked: "2026-12-01", official: true,
        },
      ],
    },
    ritsumei: {
      name: "立命館大学",
      items: [
        {
          title: "立命館の起業支援（RIMIX・学生ベンチャーコンテスト）を調べて相談する",
          what: "立命館は学生や教員の起業を支援していて、起業・事業化支援の仕組み「RIMIX」や、学生ベンチャーコンテストがある。BKC（びわこ・くさつキャンパス）にはインキュベーション施設もある。",
          gain: "コンテストで事業プランを磨ける。相談先が見つかる。",
          where: "立命館大学（研究・産学連携の窓口）",
          url: "https://www.ritsumei.ac.jp/research/activities/activity",
          checked: "2026-12-01", official: true,
        },
      ],
    },
    ryukoku: {
      name: "龍谷大学",
      items: [
        {
          title: "龍谷チャレンジ（スタートアップ部門）に応募する",
          what: "学生の自主活動を支援する龍谷大学の制度。「スタートアップ部門」は、社会の課題などを事業で解決しようとする学生を支援する。2026年度は、2026年4月1日〜2027年2月14日に行う活動が対象。",
          gain: "起業準備の活動費の支援。",
          where: "龍谷大学（学生活動の担当窓口）",
          url: "https://www.ryukoku.ac.jp/campus_career/activity/data/2026_yoko.pdf",
          checked: "2026-12-01", official: true,
        },
      ],
    },
    ksu: {
      name: "京都産業大学",
      items: [
        {
          title: "イノベーションセンターのビジネスコンテストに出る",
          what: "京都産業大学イノベーションセンターが、学部生向けのビジネスアイデアのコンテストを開いていて、賞金（支援金）がある。京都の起業支援拠点「KOIN」とも組んで、学生向けの相談会もしている。",
          gain: "賞金と、事業アイデアへの意見がもらえる。",
          where: "京都産業大学 イノベーションセンター",
          url: "https://www.kyoto-su.ac.jp/mt_uploads/0673070dd2b7cfd45847bb7ae1afd9b27c3fa258.pdf",
          checked: "2026-12-01", official: true,
        },
      ],
    },
    other: {
      name: "その他の大学",
      items: [
        {
          title: "大学の産学連携・キャリアの窓口に「起業の支援はありますか」と聞く",
          what: "多くの大学に、起業部、ビジネスコンテスト、インキュベーション施設などがある。どこが担当か分からなければ、キャリアセンターに聞けば教えてもらえることが多い。",
          gain: "大学の中の支援（場所・お金・相談）が見つかる。",
          where: "自分の大学の産学連携・キャリアの窓口",
          url: "", checked: "2026-12-01", official: false,
        },
      ],
    },
  },

  // ---------- 相談窓口（商工会・商工会議所） ----------
  // 出典：京都府「起業支援事業費補助金 募集案内」の商工会・商工会議所一覧
  contactSource: "https://www.pref.kyoto.jp/sangyo-sien/news/documents/bosyuannai.pdf",

  municipalities: {
    kyoto: {
      name: "京都市",
      contacts: [
        { name: "京都商工会議所 本部・ビジネスサポートデスク（上京・中京・下京・東山・山科）", tel: "075-341-9790" },
        { name: "洛北ビジネスサポートデスク（北区・左京区）", tel: "075-701-0349" },
        { name: "洛西ビジネスサポートデスク（右京区〔京北を除く〕・西京区）", tel: "075-314-8771" },
        { name: "洛南ビジネスサポートデスク（伏見区・南区）", tel: "075-611-7085" },
        { name: "京北商工会（右京区京北地域）", tel: "075-852-0348" },
      ],
      tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-4.pdf", note: "京都商工会議所の創業塾などが対象。証明書は京都市スタートアップ・産学連携推進室が発行。" },
      seminars: ["kyoto_cci_a", "kyoto_cci_b", "rara"],
      local: ["impact_flow"],
    },
    fukuchiyama: {
      name: "福知山市",
      contacts: [
        { name: "福知山商工会議所（大江・三和・夜久野を除く）", tel: "0773-22-2108" },
        { name: "福知山市商工会（大江・三和・夜久野）", tel: "0773-56-5151" },
      ],
      tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-32.pdf", note: "福知山商工会議所の起業セミナー・起業実践塾、福知山市商工会の起業実践塾が対象。" }, seminars: ["fukuchiyama_sem", "rara"], local: ["fukuchiyama_kigyo"],
    },
    maizuru: {
      name: "舞鶴市",
      contacts: [{ name: "舞鶴商工会議所", tel: "0773-62-4600" }],
      tokutei: { status: "あり", source: "https://www.city.maizuru.kyoto.jp/shigoto/cmsfiles/contents/0000001/1645/gaiyouzu.pdf", note: "舞鶴商工会議所の創業講座などが対象。" },
      seminars: ["rara"], local: [],
    },
    ayabe: { name: "綾部市", contacts: [{ name: "綾部商工会議所", tel: "0773-42-0701" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-90.pdf", note: "綾部商工会議所の創業者塾などが対象。" }, seminars: ["ayabe_sem", "rara"], local: [] },
    uji: { name: "宇治市", contacts: [{ name: "宇治商工会議所", tel: "0774-23-3101" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-157.pdf", note: "宇治商工会議所・城陽商工会議所・久御山町商工会の合同創業塾が対象。" }, seminars: ["ujoku", "rara"], local: ["uji_sogyo"] },
    miyazu: { name: "宮津市", contacts: [{ name: "宮津商工会議所", tel: "0772-22-5131" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-178.pdf", note: "宮津商工会議所の創業ゼミ・個別相談が対象（丹後地域の創業ゼミも対象講座）。", planCheck: true }, seminars: ["tango", "rara"], local: ["miyazu_sogyo"] },
    kameoka: { name: "亀岡市", contacts: [{ name: "亀岡商工会議所", tel: "0771-22-0053" }], tokutei: { status: "あり", source: "https://www.city.kameoka.kyoto.jp/uploaded/attachment/40265.pdf", note: "亀岡市が証明書を発行している（申請書を公開）。" }, seminars: ["nantan", "rara"], local: [] },
    joyo: { name: "城陽市", contacts: [{ name: "城陽商工会議所", tel: "0774-52-6866" }], tokutei: { status: "あり", source: "https://www.city.joyo.kyoto.jp/cmsfiles/contents/0000001/1538/mihon2025030410142598.pdf", note: "城陽商工会議所の創業塾＋専門家個別相談など3回の受講証明が必要。" }, seminars: ["ujoku", "rara"], local: ["joyo_sogyo"] },
    muko: { name: "向日市", contacts: [{ name: "向日市商工会", tel: "075-921-2732" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-147.pdf", note: "向日市商工会の創業セミナー・個別相談指導が対象（乙訓3市町の合同セミナーあり）。" }, seminars: ["otokuni", "rara"], local: [] },
    nagaokakyo: { name: "長岡京市", contacts: [{ name: "長岡京市商工会", tel: "075-951-8029" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-121.pdf", note: "長岡京市商工会の創業セミナー・創業相談が対象（乙訓3市町の合同セミナーあり）。" }, seminars: ["otokuni", "rara"], local: [] },
    yawata: { name: "八幡市", contacts: [{ name: "八幡市商工会", tel: "075-981-0234" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-122.pdf", note: "八幡市商工会の伴走支援・専門家個別支援が対象。市が証明書を発行。" }, seminars: ["yamashiro", "rara"], local: [] },
    kyotanabe: {
      name: "京田辺市",
      contacts: [{ name: "京田辺市商工会", tel: "0774-62-0093" }],
      tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-123.pdf", note: "京田辺市商工会の京都やましろ創業塾・個別相談指導が対象。" },
      seminars: ["yamashiro", "rara"], local: ["degg"],
    },
    kyotango: {
      name: "京丹後市",
      contacts: [{ name: "京丹後市商工会", tel: "0772-62-0342" }],
      tokutei: { status: "あり", source: "https://www.city.kyotango.lg.jp/material/files/group/30/tokuteisougyoushienjigyouoyobishoumeiseidonoshoukai.pdf", note: "京丹後市商工会の伴走支援・創業ゼミ、京都産業21北部支援センターの支援が対象。" },
      seminars: ["tango", "rara"], local: [],
    },
    nantan: {
      name: "南丹市",
      contacts: [{ name: "南丹市商工会", tel: "0771-42-5380" }],
      tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-92.pdf", note: "南丹市商工会の創業塾などが対象。" },
      seminars: ["nantan", "rara"], local: [],
    },
    kizugawa: { name: "木津川市", contacts: [{ name: "木津川市商工会", tel: "0774-72-3801" }], tokutei: { status: "あり", source: "https://www.city.kizugawa.lg.jp/cmsfiles/contents/0000002/2020/04.pdf", note: "相楽ビジネスサポートセンターの創業塾・動画講座、個別相談が対象（計画は2030年3月まで）。" }, seminars: ["soraku", "rara"], local: [] },
    oyamazaki: { name: "大山崎町", contacts: [{ name: "大山崎町商工会", tel: "075-956-4600" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-179.pdf", note: "大山崎町商工会・乙訓地域ビジネスサポートセンターの創業塾・個別相談が対象。" }, seminars: ["otokuni", "rara"], local: [] },
    kumiyama: { name: "久御山町", contacts: [{ name: "久御山町商工会", tel: "075-631-6518" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-124.pdf", note: "宇城久地域ビジネスサポートセンターの創業塾・専門家個別相談が対象。", planCheck: true }, seminars: ["ujoku", "rara"], local: [] },
    ide: { name: "井手町", contacts: [{ name: "井手町商工会", tel: "0774-82-4073" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-174.pdf", note: "井手町商工会の伴走支援・専門家個別支援が対象。町が証明書を発行。" }, seminars: ["yamashiro", "rara"], local: [] },
    ujitawara: { name: "宇治田原町", contacts: [{ name: "宇治田原町商工会", tel: "0774-88-4180" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-168.pdf", note: "山城地域の商工会の相談窓口（山城地域ビジネスサポートセンター）が入口。" }, seminars: ["yamashiro", "rara"], local: ["ujitawara_sogyo"] },
    kasagi: { name: "笠置町", contacts: [{ name: "笠置町商工会", tel: "0743-95-2159" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-162.pdf", note: "相楽地域ビジネスサポートセンターの創業塾が対象。", planCheck: true }, seminars: ["soraku", "rara"], local: [] },
    wazuka: { name: "和束町", contacts: [{ name: "和束町商工会", tel: "0774-78-3321" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-162.pdf", note: "相楽地域ビジネスサポートセンターの創業塾が対象。", planCheck: true }, seminars: ["soraku", "rara"], local: [] },
    seika: { name: "精華町", contacts: [{ name: "精華町商工会", tel: "0774-94-5525" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-171.pdf", note: "相楽地域ビジネスサポートセンターの創業塾が対象。" }, seminars: ["soraku", "rara"], local: [] },
    minamiyamashiro: { name: "南山城村", contacts: [{ name: "南山城村商工会", tel: "0743-93-0100" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-162.pdf", note: "相楽地域ビジネスサポートセンターの創業塾が対象。", planCheck: true }, seminars: ["soraku", "rara"], local: [] },
    kyotamba: { name: "京丹波町", contacts: [{ name: "京丹波町商工会", tel: "0771-82-0575" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-58.pdf", note: "京丹波町の創業セミナー、京丹波町商工会の実践創業塾が対象。", planCheck: true }, seminars: ["kyotamba", "nantan", "rara"], local: [] },
    ine: { name: "伊根町", contacts: [{ name: "伊根町商工会", tel: "0772-32-0302" }], tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-180.pdf", note: "丹後地域ビジネスサポートセンターの創業ゼミ・個別相談が対象。" }, seminars: ["tango", "rara"], local: [] },
    yosano: {
      name: "与謝野町",
      contacts: [{ name: "与謝野町商工会", tel: "0772-43-1020" }],
      tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-59.pdf", note: "与謝野町商工会の伴走支援・個別相談が対象（丹後地域の創業ゼミも対象講座）。" },
      seminars: ["tango", "rara"], local: [],
    },
  },

  // ---------- 京都府指定の起業家育成セミナー（令和8年度） ----------
  // 出典：京都府「京都府指定の起業家育成セミナー」（2026年11月2日更新）
  seminarSource: "https://www.pref.kyoto.jp/kinyu/seminar.html",
  seminars: {
    kyoto_cci_a: { name: "創業塾（京都商工会議所）", dates: ["2026-05-30", "2026-06-13", "2026-06-27", "2026-07-11"], tel: "075-341-9780", note: "全4回・土曜。定員30名、参加費11,000円（税込）。例年、年2回（春・秋）開催。" },
    kyoto_cci_b: { name: "創業塾（京都商工会議所）", dates: ["2026-10-24", "2026-11-07", "2026-11-21", "2026-12-05"], tel: "075-341-9780", note: "全4回・土曜。例年、年2回（春・秋）開催。" },
    rara: { name: "女性のためのらら京都創業スクール", dates: ["2026-08-23", "2026-08-30", "2026-09-06", "2026-09-13", "2026-09-27"], tel: "075-692-3433", note: "全5回。女性向け。男女共同参画センター らら京都。" },
    kyotamba: { name: "京丹波町創業セミナー", dates: ["2026-07-04", "2026-07-10", "2026-07-17", "2026-07-24", "2026-07-31", "2026-08-07", "2026-08-21", "2026-08-29"], tel: "0771-82-3809", note: "全8回。" },
    otokuni: { name: "創業セミナー（長岡京市・向日市・大山崎町商工会）", dates: ["2026-07-26", "2026-08-02", "2026-08-09", "2026-08-23", "2026-08-30"], tel: "075-951-8029", note: "全5回・日曜。" },
    yamashiro: { name: "京都やましろ創業塾", dates: ["2026-08-08", "2026-08-22", "2026-08-29", "2026-09-05"], tel: "0774-68-1120", note: "全4回・土曜。山城地域ビジネスサポートセンター。対象地域は問い合わせで確認。" },
    ujoku: { name: "創業塾（宇治・城陽・久御山の合同開催）", dates: [], tel: "0774-23-3101", note: "宇治商工会議所・城陽商工会議所・久御山町商工会の合同開催。日程は窓口で確認。", src: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-157.pdf" },
    soraku: { name: "創業塾（相楽地域ビジネスサポートセンター）", dates: [], tel: "0774-72-3801", note: "木津川市・精華町・笠置町・和束町・南山城村の5商工会の合同窓口。日程は窓口で確認。", src: "https://www.city.kizugawa.lg.jp/cmsfiles/contents/0000002/2020/04.pdf" },
    tango: { name: "創業ゼミ（丹後地域ビジネスサポートセンター）", dates: ["2026-09-30", "2026-10-07", "2026-10-14", "2026-10-21", "2026-10-28", "2026-11-04", "2026-11-11"], tel: "0772-62-0342", note: "全7回・水曜夜。京丹後市・与謝野町・伊根町・宮津市の特定創業支援の対象講座。証明書には原則、実践編（第2講座以降）すべての受講が必要。", src: "https://kyotango.kyoto-fsci.or.jp/kytgwp/wp-content/uploads/2026/12917/sogyo_2026.pdf" },
    fukuchiyama_sem: { name: "起業セミナー・起業実践塾（福知山商工会議所・福知山市商工会）", dates: [], tel: "0773-22-2108", note: "日程は窓口で確認。", src: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-32.pdf" },
    ayabe_sem: { name: "創業者塾（綾部商工会議所）", dates: [], tel: "0773-42-0701", note: "日程は窓口で確認。", src: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-90.pdf" },
    nantan: { name: "創業塾（南丹地域）", dates: ["2026-12-05", "2026-12-12", "2026-12-19", "2026-12-26"], tel: "0771-42-5380", note: "全4回・土曜。南丹地域ビジネスサポートセンター。" },
  },

  // ---------- 補助金・融資 ----------
  programs: {
    pref_kigyo: {
      name: "京都府 起業支援事業費補助金",
      amount: "上限200万円（使ったお金の1/2）",
      plain: "京都府で、地域の課題を解決する事業を始める人に、起業にかかるお金の半分（最大200万円）を出す制度。開業前でも申し込める。",
      conditions: [
        "地域の課題の解決につながる「社会的事業」であること",
        "公募が始まった日から翌年1月31日までに、開業届を出すか会社を作ること",
        "申し込む前に、起業する場所の商工会・商工会議所で無料の相談（コンサルティング）を受けること",
      ],
      season: "例年4月下旬〜6月上旬に募集（令和8年度は4月20日〜6月5日）",
      where: "起業する場所の商工会・商工会議所（相談・提出先）／京都府 産業振興課 075-414-5106",
      url: "https://www.pref.kyoto.jp/sangyo-sinko/startup/kigyoshienhojokin/index.html",
      checked: "2026-12-01", official: true,
    },
    impact_flow: {
      name: "京都市 IMPACT FLOW KYOTO（創業支援部門）",
      amount: "上限50万円（使ったお金の2/3）",
      plain: "環境・教育・医療・文化などの社会課題を、世界にも広げられるアイデアで解決しようとする、創業前の人や創業2年未満の会社を応援する京都市の補助金。採択は6件程度。",
      conditions: [
        "補助期間が終わるまでに会社を作り、京都市内で登記すること（個人事業ではなく会社）",
        "社会課題の解決と、世界展開の可能性があること",
      ],
      season: "例年6月〜8月上旬に募集（令和8年度は6月1日〜8月7日）",
      where: "京都市 産業観光局 スタートアップ・産学連携推進室 075-222-3339",
      url: "https://www.city.kyoto.lg.jp/sankan/cmsfiles/contents/0000354/354560/pressrelease.pdf",
      checked: "2026-12-01", official: true,
    },
    jizoku_sogyo: {
      name: "国 小規模事業者持続化補助金〈創業型〉",
      amount: "上限200万円（使ったお金の2/3）",
      plain: "開業して1年以内の小さな事業者が、お客さんを増やす取り組み（ホームページ、広告、設備など）に使えるお金の2/3を出す国の補助金。",
      conditions: [
        "市区町村の「特定創業支援等事業」（創業塾など）を受けた証明があること",
        "開業してから1年以内であること",
        "商工会・商工会議所から「事業支援計画書（様式4）」を出してもらうこと（締切は申請締切より前）",
      ],
      season: "年に数回募集（第4回は2026年11月5日〜12月15日、様式4の締切は12月4日）",
      where: "商工会・商工会議所／持続化補助金〈創業型〉事務局 03-6739-3890",
      url: "https://j-net21.smrj.go.jp/news/nskto60000020fl4.html",
      checked: "2026-12-01", official: true,
    },
    jfc: {
      name: "日本政策金融公庫 新規開業・スタートアップ支援資金（融資）",
      amount: "借りるお金（返す必要あり）",
      plain: "補助金ではなく、国の金融機関からの借金。創業塾などの証明があると、金利が下がる。",
      conditions: ["返済が必要", "特定創業支援等事業の証明書で特別利率が使える"],
      season: "いつでも相談できる",
      where: "日本政策金融公庫の各支店",
      url: "https://www.chusho.meti.go.jp/keiei/chiiki/2026/260625sogyo_nintei.html",
      checked: "2026-12-01", official: true,
    },
    degg: {
      name: "京田辺市 大学連携型起業家育成施設入居支援事業補助金",
      amount: "家賃の一部（床面積1㎡あたり月500円、100㎡まで。最長5年）",
      plain: "同志社大学京田辺キャンパスの起業家育成施設「D-egg」に入居すると、京田辺市が家賃の一部を出してくれる。毎年度の申請が必要。",
      conditions: ["D-eggに入居すること（敷金・消費税・光熱水費は対象外）", "起業または新規事業の計画書などを出すこと", "初回は入居開始から2か月以内に申請"],
      season: "入居したら随時（2回目以降は毎年度）",
      where: "京田辺市 産業振興課 0774-64-1319／D-egg IM室 0774-68-1378",
      url: "https://www.city.kyotanabe.lg.jp/0000010992.html",
      checked: "2026-12-01", official: true,
    },
    fukuchiyama_kigyo: {
      name: "福知山市 起業家支援事業補助金",
      amount: "ソフト事業は使ったお金の1/2（上限20万円）",
      plain: "福知山市内で新しく起業する人、起業して1年未満の人に、起業にかかる費用の一部を出す。設備などのハード事業に申し込むには、創業塾などの証明書（特定創業支援等事業）が必要。",
      conditions: ["福知山市内で起業すること", "日本政策金融公庫・商工会議所・商工会・市内の金融機関などの推薦を受けること", "福知山市起業おうえん助成金の交付決定を受けている（見込み）こと", "ハード事業は特定創業支援等事業の証明書が必要"],
      season: "毎年度募集（日程は市で確認）",
      where: "福知山市（商工会議所・商工会でも相談可）",
      url: "https://www.city.fukuchiyama.lg.jp/uploaded/attachment/53164.pdf",
      checked: "2026-12-01", official: true,
    },
    uji_sogyo: {
      name: "宇治市 創業支援補助金",
      amount: "使ったお金の1/3（基礎分の上限100万円）＋加算（最大80万円）",
      plain: "宇治市で新しく創業する人に、店舗・事務所の工事、備品、家賃、広報の費用の一部を出す。40歳未満なら10万円の加算がある。",
      conditions: ["その年度の決められた期間に宇治市内で創業すること（令和7年度は2025年4月1日〜2026年2月28日）", "特定創業支援等事業（創業塾2回以上＋個別相談2回以上など）を受けること", "日本政策金融公庫か、保証協会の保証付きの融資を受けること", "創業後3年間は市内で事業を続けること"],
      season: "毎年度募集（令和7年度は6月23日〜10月31日）",
      where: "宇治市 産業振興課 成長支援係 0774-39-9621",
      url: "https://www.ujicci.or.jp/wp/wp-content/uploads/2025/06/07fe9898224d79737785a77a520c32c6.pdf",
      checked: "2026-12-01", official: true,
    },
    joyo_sogyo: {
      name: "城陽市 アクティブ事業所おうえん補助金（新規創業・第二創業）",
      amount: "使ったお金の1/2（上限50万円）",
      plain: "城陽市で創業する人に、工事費、賃借料、備品、人件費、広告、委託料などの半分を出す。審査があり、予算によっては出ないこともある。",
      conditions: ["2025年10月1日〜2027年3月31日に城陽市内で創業すること", "府の制度融資などの創業向け融資を、対象経費の1/4以上受けること", "特定創業支援を受けること", "城陽市の地域の活性化につながる事業であること（フランチャイズは対象外）"],
      season: "令和8年度は7月1日〜9月30日",
      where: "城陽市 商工観光課 0774-56-4018",
      url: "https://www.city.joyo.kyoto.jp/joint/cmsfiles/contents/0000012/12350/2026youryou.pdf",
      checked: "2026-12-01", official: true,
    },
    ujitawara_sogyo: {
      name: "宇治田原町 創業支援補助金",
      amount: "使ったお金の1/2（上限50万円）",
      plain: "宇治田原町内で新しく創業する人に、事業所の改修、設備・備品、広告、試作、家賃などの半分を出す。1回限り。",
      conditions: ["申請した年度の中で創業すること", "建設・製造・情報通信・運輸・卸売・小売・宿泊・飲食サービス・理美容などの業種であること", "創業の日に町内に住んでいて、宇治田原町商工会の会員であること", "特定創業支援事業の証明書を受けられること"],
      season: "毎年度（時期は町で確認）",
      where: "宇治田原町 産業観光課 商工観光係 0774-88-6638",
      url: "https://www.town.ujitawara.kyoto.jp/section/reiki_int/reiki_honbun/k117RG00000777.html",
      checked: "2026-12-01", official: true,
    },
    miyazu_sogyo: {
      name: "宮津市 創業等支援事業補助金",
      amount: "使ったお金の1/2（上限50万円。空き家活用か飲食店なら100万円、両方なら150万円）",
      plain: "宮津市で創業・第二創業する人に、工事費、修繕費、広告、備品、研修・コンサルなどの半分を出す。家賃と人件費は対象外。",
      conditions: ["令和8年4月1日以降に取りかかり、2027年1月29日までに開業すること", "飲食店の加算は決められた区域内に限る", "補助額は審査会の評価をもとに市が決める"],
      season: "令和8年度は2026年6月1日〜8月28日",
      where: "宮津市 商工観光課 商工係 0772-45-1663（事業の相談は宮津商工会議所）",
      url: "https://www.city.miyazu.kyoto.jp/soshiki/9/11808.html",
      checked: "2026-12-01", official: true,
    },
  },
};

// ---------- 年間カレンダー（年度：4月〜3月）----------
// months: 1〜12（その月に募集・開催がある）／ note は表の下に出る補足
DATA.calendar = {
  checked: "2026-12-01",
  groups: [
    { title: "補助金の募集", rows: [
      { name: "京都府 起業支援事業費補助金", r8: ["2026-04-20", "2026-06-05"], months: [4, 5, 6], note: "例年4月下旬〜6月上旬", url: "https://www.pref.kyoto.jp/sangyo-sinko/startup/kigyoshienhojokin/index.html" },
      { name: "京都市 IMPACT FLOW KYOTO", r8: ["2026-06-01", "2026-08-07"], months: [6, 7, 8], note: "例年6月〜8月上旬（京都市）", url: "https://www.city.kyoto.lg.jp/sankan/cmsfiles/contents/0000354/354560/pressrelease.pdf" },
      { name: "国 持続化補助金〈創業型〉", r8: ["2026-11-05", "2026-12-15"], months: [11, 12], note: "年に数回。第4回は11月5日〜12月15日（開業後に申請）", url: "https://j-net21.smrj.go.jp/news/nskto60000020fl4.html" },
      { name: "城陽市 アクティブ事業所おうえん補助金", r8: ["2026-07-01", "2026-09-30"], months: [7, 8, 9], note: "令和8年度は7月1日〜9月30日（融資が条件）", url: "https://www.city.joyo.kyoto.jp/joint/cmsfiles/contents/0000012/12350/2026youryou.pdf" },
      { name: "宇治市 創業支援補助金", months: [6, 7, 8, 9, 10], note: "令和7年度は6月23日〜10月31日（融資が条件）", url: "https://www.ujicci.or.jp/wp/wp-content/uploads/2025/06/07fe9898224d79737785a77a520c32c6.pdf" },
      { name: "宮津市 創業等支援事業補助金", r8: ["2026-06-01", "2026-08-28"], months: [6, 7, 8], note: "令和8年度は6月1日〜8月28日", url: "https://www.city.miyazu.kyoto.jp/soshiki/9/11808.html" },
    ]},
    { title: "創業塾・セミナー（令和8年度の開催月）", rows: [
      { name: "創業塾（京都商工会議所）春", r8: ["2026-05-30", "2026-07-11"], months: [5, 6, 7], note: "京都市。5/30〜7/11の全4回", url: "https://www.pref.kyoto.jp/kinyu/seminar.html" },
      { name: "創業塾（京都商工会議所）秋", r8: ["2026-10-24", "2026-12-05"], months: [10, 11, 12], note: "京都市。10/24〜12/5の全4回", url: "https://www.pref.kyoto.jp/kinyu/seminar.html" },
      { name: "京丹波町創業セミナー", r8: ["2026-07-04", "2026-08-29"], months: [7, 8], note: "全8回", url: "https://www.pref.kyoto.jp/kinyu/seminar.html" },
      { name: "創業セミナー（乙訓）", r8: ["2026-07-26", "2026-08-30"], months: [7, 8], note: "向日市・長岡京市・大山崎町。全5回", url: "https://www.pref.kyoto.jp/kinyu/seminar.html" },
      { name: "京都やましろ創業塾", months: [8, 9], note: "京田辺市・八幡市・井手町・宇治田原町など。全4回", url: "https://www.pref.kyoto.jp/kinyu/seminar.html" },
      { name: "らら京都創業スクール（女性向け）", r8: ["2026-08-23", "2026-09-27"], months: [8, 9], note: "全5回", url: "https://www.pref.kyoto.jp/kinyu/seminar.html" },
      { name: "創業ゼミ（丹後）", r8: ["2026-09-30", "2026-11-11"], months: [9, 10, 11], note: "宮津市・京丹後市・与謝野町・伊根町。全7回", url: "https://kyotango.kyoto-fsci.or.jp/kytgwp/wp-content/uploads/2026/12917/sogyo_2026.pdf" },
      { name: "創業塾（南丹地域）", r8: ["2026-12-05", "2026-12-26"], months: [12], note: "亀岡市・南丹市・京丹波町。全4回", url: "https://www.pref.kyoto.jp/kinyu/seminar.html" },
    ]},
    { title: "大学の起業支援", rows: [
      { name: "京大 技術イノベーション事業化コース（申込）", r8: ["2026-08-21", "2026-10-04"], months: [9, 10], note: "令和8年度は8月21日公開・10月4日締切。講座は10月〜翌1月（学生は無料）", url: "https://www.kyoto-u.ac.jp/ja/news/2026-08-21-0" },
      { name: "龍谷チャレンジ（スタートアップ部門）の活動期間", r8: ["2026-04-01", "2027-02-14"], months: [4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2], note: "2026年度は4月1日〜翌2月14日の活動が対象", url: "https://www.ryukoku.ac.jp/campus_career/activity/data/2026_yoko.pdf" },
    ]},
  ],
  footnote: "濃い色は日程が決まっているもの、薄い色は例年の時期からの見込みです。宇治・城陽・久御山、相楽地域、福知山、綾部の創業塾は日程が公開されていないため、窓口で確認してください。見込みの月は年度によって変わります。",
};

// ---------- 学生の注意点 ----------
DATA.tips = {
  checked: "2026-12-01",
  items: [
    {
      title: "親の扶養（税金）：「所得」62万円までなら扶養のまま",
      body: "2026年分からは、子の合計所得金額が62万円以下なら、親はこれまでどおり扶養控除を受けられます。19〜22歳なら、62万円を超えても123万円以下までは「特定親族特別控除」になり、親の控除が少しずつ減る形になります（一気にゼロにはならない）。",
      point: "事業の「所得」は、売上から経費を引いた金額です。売上ではありません。アルバイト代がある人は、給与所得と合計します。",
      url: "https://www.nta.go.jp/publication/pamph/gensen/2026kaisei.pdf",
    },
    {
      title: "親の扶養（健康保険）：19〜22歳は年間収入150万円未満",
      body: "親の勤務先の健康保険の扶養に入れる収入の目安は、19歳以上23歳未満なら年間収入150万円未満です（2025年10月から）。学生かどうかではなく、年齢と収入で決まります。",
      point: "事業の収入を「売上」で見るか「経費を引いた額」で見るかは、健康保険によって扱いが違うことがあります。親の勤務先の健康保険に確認してください。",
      url: "https://www.nenkin.go.jp/oshirase/taisetu/2025/202508/0819.html",
    },
    {
      title: "自分の税金：所得が少なければ所得税はかからないが、申告は必要なことがある",
      body: "2026・2027年分は、合計所得金額が132万円以下の人の基礎控除が104万円に引き上げられています。所得が少なければ所得税はかかりません。",
      point: "所得税がゼロでも、住民税の申告や、補助金・融資のための確定申告が必要になることがあります。住民税は所得税と基準が違うので、住んでいる市役所で確認してください。",
      url: "https://www.nta.go.jp/publication/pamph/gensen/2026kaisei.pdf",
    },
    {
      title: "国民年金：20歳を過ぎたら「学生納付特例」を申請",
      body: "20歳以上は国民年金の保険料がかかりますが、学生は申請すると在学中の支払いを後回しにできます。本人の前年の所得が「128万円＋扶養親族等の数×38万円＋社会保険料控除等」以下なら対象です。親の所得は関係ありません。",
      point: "事業の所得が増えると対象外になることがあります。申請は毎年必要です。",
      url: "https://www.nenkin.go.jp/service/kokunen/menjo/20150514.html",
    },
    {
      title: "個人事業と会社：まずは個人、条件によっては会社",
      body: "個人事業は税務署に開業届を出すだけで、費用はかかりません。会社を作るには、法定費用が株式会社で約20万円〜、合同会社で約6万円〜かかります。",
      point: "創業塾の証明書があると、登録免許税が株式会社は最低7.5万円、合同会社は最低3万円に半減します。ただし登記するときに証明書を出す必要があり、あとから返金はされません。京都市のIMPACT FLOW KYOTOのように会社でないと使えない補助金や、投資を受けたい場合は会社が必要です。",
      url: "https://biz.moneyforward.com/establish/basic/79106/",
    },
    {
      title: "青色申告：開業届と一緒に出すと最大65万円の控除",
      body: "青色申告にすると、条件を満たせば最大65万円の控除が受けられて税金が安くなります。そのかわり、事前の申請と、複式簿記での帳簿づけが必要です。",
      point: "申請の期限は原則その年の3月15日まで（その年に開業した場合は開業から2か月以内）。開業届と一緒に出すのが簡単です。会計ソフトを使えば、学生でも自分でできます。",
      url: "https://library.libecity.com/articles/01M40J87DTZHNRK0C83B28D00M",
    },
    {
      title: "留学生の人は、先に大学に相談",
      body: "留学生が起業や事業での収入を得る場合、在留資格によってできることが限られます。",
      point: "動き出す前に、大学の留学生・国際センターに相談してください。",
      url: "",
    },
  ],
  disclaimer: "ここに書いた金額は一般的な目安です。家族の状況や収入の種類で変わります。くわしくは税務署、年金事務所、親の勤務先の健康保険、商工会（記帳・税務の相談は無料）に確認してください。",
};

// ---------- 提案のためのデータ ----------
// covers: 使い道ごとに ok=対象 / part=一部（上限あり）/ q=中身しだい・要確認 / ng=対象外
DATA.uses = { dev: "開発・外注", ad: "ホームページ・広告", equip: "設備・改装", rent: "家賃・場所", hire: "人を雇う" };
DATA.types = { web: "Webサービス・アプリ", shop: "お店（飲食・物販）", edu: "教育・サービス", research: "研究・ものづくり", local: "地域・社会の課題解決", free: "個人で受ける仕事（制作・受託など）" };
DATA.fit = {
  pref_kigyo: { rate: 1 / 2, cap: 200, covers: { dev: "ok", ad: "ok", equip: "ok", rent: "ok", hire: "ok" },
    coverNote: "人件費・店舗の家賃・設備・外注費・委託費・広報費などが対象（令和7年度募集案内）", social: true,
    src: "https://www.pref.kyoto.jp/sangyo-sien/news/documents/chirashi.pdf" },
  impact_flow: { rate: 2 / 3, cap: 50, covers: { dev: "ok", ad: "ok", equip: "q", rent: "part", hire: "part" },
    coverNote: "事業費・委託費・家賃（月1万円まで）・直接人件費（ほかの経費の1/3まで）（令和7年度の例）", company: true, social: true,
    good: ["web", "research", "edu"], src: "https://www.city.kyoto.lg.jp/sankan/cmsfiles/contents/0000342/342988/pressrelease.pdf" },
  jizoku_sogyo: { rate: 2 / 3, cap: 200, covers: { dev: "q", ad: "ok", equip: "ok", rent: "q", hire: "ng" },
    coverNote: "機械装置・広報費・ウェブサイト関連費など。人件費は対象外。外注は中身しだい（公募要領で確認）", afterOpen: true,
    src: "https://j-net21.smrj.go.jp/news/nskto60000020fl4.html" },
  ujitawara_sogyo: { rate: 1 / 2, cap: 50, covers: { dev: "q", ad: "ok", equip: "ok", rent: "ok", hire: "ng" },
    coverNote: "改修・増築工事、設備・備品、広告宣伝費、試作費、家賃、事業所購入費（業種の条件あり）", src: "https://www.town.ujitawara.kyoto.jp/section/reiki_int/reiki_honbun/k117RG00000777.html" },
  miyazu_sogyo: { rate: 1 / 2, cap: 50, capShop: 100, covers: { dev: "ok", ad: "ok", equip: "ok", rent: "ng", hire: "ng" },
    coverNote: "工事費・修繕費・広告宣伝費・備品・研修・コンサル・開業時のシステムのサブスク等。家賃・人件費・パソコンなど汎用品は対象外", src: "https://www.city.miyazu.kyoto.jp/soshiki/9/11808.html" },
  fukuchiyama_kigyo: { rate: 1 / 2, cap: 20, covers: { dev: "q", ad: "q", equip: "q", rent: "q", hire: "q" },
    coverNote: "ソフト事業は1/2・上限20万円。ハード事業は別の上限（証明書が必要）", src: "https://www.city.fukuchiyama.lg.jp/uploaded/attachment/53164.pdf" },
  uji_sogyo: { rate: 1 / 3, cap: 100, bonus: 10, bonusNote: "40歳未満の加算10万円を含む", covers: { dev: "q", ad: "ok", equip: "ok", rent: "ok", hire: "q" }, loan: true,
    coverNote: "店舗・事務所の工事、備品、家賃、広報費。パソコン・ソフトウェアなど汎用品は対象外。人を雇うと加算あり（1人10万円、3人まで）", src: "https://www.ujicci.or.jp/wp/wp-content/uploads/2025/06/07fe9898224d79737785a77a520c32c6.pdf" },
  joyo_sogyo: { rate: 1 / 2, cap: 50, covers: { dev: "ok", ad: "ok", equip: "ok", rent: "ok", hire: "ok" }, loan: true,
    coverNote: "不動産購入費、工事費、賃借料、備品、人件費、広告宣伝費、委託料など（謝金・飲食代は対象外）", src: "https://www.city.joyo.kyoto.jp/joint/cmsfiles/contents/0000012/12350/2026youryou.pdf" },
};

// ---------- 資料の読み取りに使うキーワード（AIではなく単語で判定） ----------
DATA.keywords = {
  type: {
    web: ["アプリ", "Web", "ウェブ", "サイト", "SaaS", "プラットフォーム", "AI", "システム", "ツール", "オンライン", "サブスク"],
    shop: ["飲食", "カフェ", "レストラン", "店舗", "物販", "販売店", "雑貨", "食品", "キッチンカー"],
    edu: ["教育", "学習", "塾", "スクール", "研修", "講座", "授業", "学生", "教科書", "シラバス"],
    research: ["研究", "論文", "技術", "特許", "試作", "ものづくり", "開発", "大学発", "研究室", "文献"],
    local: ["地域", "社会課題", "過疎", "高齢", "子育て", "観光", "まちづくり", "福祉", "空き家", "移住"],
    free: ["受託", "フリーランス", "制作代行", "デザイン制作", "業務委託", "請負"],
  },
  uses: {
    dev: ["開発", "外注", "エンジニア", "サーバー", "API", "システム", "プログラム", "実装"],
    ad: ["広告", "宣伝", "ホームページ", "HP", "LP", "SNS", "集客", "マーケティング", "チラシ", "広報"],
    equip: ["設備", "機械", "機器", "改装", "内装", "工事", "備品", "パソコン"],
    rent: ["家賃", "オフィス", "事務所", "店舗", "テナント", "賃料", "物件"],
    hire: ["採用", "雇用", "人件費", "アルバイト", "スタッフ", "従業員"],
  },
  grow: ["投資", "資金調達", "VC", "ベンチャーキャピタル", "IPO", "上場", "スケール", "全国展開", "海外展開", "シード"],
  team: ["チーム", "共同創業", "メンバー", "CTO", "COO", "仲間", "共同代表"],
  sales: ["売上", "顧客", "契約", "導入実績", "有料ユーザー", "受注"],
  proto: ["試作", "プロトタイプ", "β版", "ベータ", "MVP", "デモ", "PoC", "検証"],
  social: ["社会課題", "地域課題", "地域", "社会", "困りごと", "解決"],
};

// ---------- 先輩の実例（本人の許可をもらって載せる。作り話は入れない） ----------
// 1人分の書き方：
// { name: "名前かニックネーム", univ: "同志社大学", year: "2025年", muni: "京田辺市", business: "どんな事業か（1行）",
//   programs: ["pref_kigyo", "jizoku_sogyo"],   // 使った制度（DATA.programs のキー）
//   seminar: "京都やましろ創業塾",               // 受けた創業塾（あれば）
//   comment: "後輩へのひとこと", hard: "つまずいたこと", link: "本人のSNSやサイト（任意）", consent: "2026-12-01" }
DATA.stories = [];
DATA.storiesContact = ""; // 掲載の連絡先（GoogleフォームのURLなど）。空なら「準備中」と表示

// ---------- 申請の準備シート（ビジネスモデルキャンバス＋申請で必ず聞かれること） ----------
// use: このマスが使われる場面。府＝京都府 起業支援事業費補助金の「社会的事業の要件」、持続化＝国の持続化補助金の経営計画（様式2・3）
DATA.sheet = {
  sources: {
    pref: "https://www.pref.kyoto.jp/sangyo-sinko/startup/kigyoshienhojokin/index.html",
    jizoku: "https://j-net21.smrj.go.jp/news/nskto60000020fl4.html",
  },
  items: [
    { id: "c1", no: "1", title: "顧客セグメント", q: "誰に価値を届けるのか？",
      hint: "「学生」より「京都の大学で研究室に入ったばかりの3年生」のように、顔が浮かぶくらい具体的に。何人くらいいるかも書けると強い。",
      ex: "京都府内の理系の大学3〜4年生（研究室配属の直後で、論文の読み方がわからない人）。府内の理系学生は数万人規模。",
      use: ["持続化：顧客ニーズと市場の動向", "府：イ 事業性"] },
    { id: "c2", no: "2", title: "価値提案", q: "どんな価値を届けるのか？",
      hint: "お客さんの「困りごと」と、それがどう解決されるかをセットで。ほかのやり方（今ある競合）と比べて何が違うかも。",
      ex: "参考文献が多すぎて何から読めばいいかわからない → 重要な文献から順に読めるので、論文を読み始めるまでの時間が半分になる。",
      use: ["持続化：自社の強み", "京都市 IMPACT：新しさ"] },
    { id: "c3", no: "3", title: "チャネル", q: "どのような経路で届けるのか？",
      hint: "お客さんがどうやって知って、どうやって買う・使うのか。SNS、紹介、大学の授業、店頭など。",
      ex: "研究室の先輩からの紹介、大学の生協・学内掲示、X（旧Twitter）での発信。Webで登録して使う。",
      use: ["持続化：販路開拓等の取組内容"] },
    { id: "c4", no: "4", title: "顧客との関係", q: "どのように顧客と関係を築くか？",
      hint: "一度きりで終わらず、続けて使ってもらう・また来てもらうための工夫。",
      ex: "使い方の勉強会を学期ごとに開く。使った人の声を聞いて毎月アップデートする。",
      use: ["持続化：販路開拓等の取組内容"] },
    { id: "c5", no: "5", title: "収益の流れ", q: "どのような仕組みで収益を生むか？",
      hint: "誰が、何に、いくら払うのか。値段の決め方も。補助金がなくても続けられるかが見られる。",
      ex: "学生は月980円、研究室単位の契約は月1万円。1年目は有料ユーザー100人を目標。",
      use: ["府：イ 事業性（収益で自分で続けられるか）", "日本政策金融公庫の融資"] },
    { id: "c6", no: "6", title: "主なリソース", q: "必要なリソースはどれぐらいか？",
      hint: "人・もの・お金・知識・つながり。今あるものと、これから必要なものを分けて。",
      ex: "今ある：自分のプログラミング技術、研究室の先生の協力。必要：サーバー、デザインの外注。",
      use: ["持続化：自社の強み"] },
    { id: "c7", no: "7", title: "主な活動", q: "どんなタスクが必要なのか？",
      hint: "事業を回すために毎日・毎月やること。デジタルの使い方（ネット予約、キャッシュレス、アプリなど）もここに書くと、京都府の補助金の要件の説明に使える。",
      ex: "アプリの開発と改善、大学への営業、使い方のサポート。申し込みと支払いはすべてオンラインで受ける。",
      use: ["府：エ デジタル技術の活用", "持続化：経営方針・今後のプラン"] },
    { id: "c8", no: "8", title: "主なパートナー", q: "どのようなパートナーと協業できるか？",
      hint: "一緒にやる人・組織。大学、研究室、商工会、取引先、自治体など。",
      ex: "同志社大学D-Base（場所と相談）、研究室の先生（内容の監修）、京田辺市商工会（創業塾）。",
      use: ["府：ア 社会性（地域とのつながり）"] },
    { id: "c9", no: "9", title: "コスト構造", q: "どのようなコストが発生するか？",
      hint: "最初にかかるお金（開業の準備）と、毎月かかるお金を分けて。補助金で払いたいものに印を。",
      ex: "最初：アプリ開発の外注 80万円、ホームページ 20万円。毎月：サーバー代 1万円、広告 2万円。",
      use: ["持続化：経費明細（様式3）", "各補助金の対象経費"] },
    { id: "x1", no: "10", title: "地域・社会の課題", q: "どんな地域の課題を解決するのか？それは今、足りていないのか？",
      hint: "京都府の起業支援補助金では「地域の課題の解決につながるか」「その事業がないとサービスが足りないか」が要件。数字や身近な例で。",
      ex: "京都は学生が多いのに、研究の進め方を教えてくれる場が少なく、研究室に入った直後に辞めたくなる学生がいる。",
      use: ["府：ア 社会性", "府：ウ 必要性", "京都市 IMPACT：社会課題"] },
    { id: "xp", no: "11", title: "場所との関係", q: "なぜこの場所でやるのか？",
      hint: "市町村や商工会の補助金は「その地域で事業をすること」が前提です。地域の人・大学・産業・観光などとどうつながるか、その場所だから成り立つ理由を書く。",
      ex: "京田辺市には同志社大学があり、理系の学生が多い。D-Baseで場所と相談先があり、市内の研究室と組んで始められる。京田辺市商工会の創業塾で証明書を取る。",
      use: ["市町村・商工会の補助金", "府：ア 社会性（地域とのつながり）"] },
    { id: "x2", no: "12", title: "数字の計画", q: "売上の見込み、必要なお金の内訳、お金の出どころは？",
      hint: "1年目・3年目の売上と利益の目安。必要なお金は「何にいくら」。出どころは自己資金・借入・補助金に分けて。補助金はあとから払われるので、立て替えるお金も考える。",
      ex: "1年目 売上120万円・利益20万円、3年目 売上600万円。必要なお金 150万円＝自己資金50万円＋融資50万円＋補助金50万円（立て替えは融資で）。",
      use: ["持続化：経費明細・資金調達方法（様式3）", "府：イ 事業性", "日本政策金融公庫の融資"] },
    { id: "x3", no: "13", title: "自分の強みと実行の計画", q: "なぜ自分ができるのか？いつまでに何をするか？",
      hint: "経験・技術・つながりなど「自分だからできる理由」と、月ごとのやること。サイトの道案内の日程を使うと書きやすい。",
      ex: "強み：生化学の研究室で論文を読んできた経験と、アプリを3つ作った経験。計画：2月 創業塾、4月 開業、5月 京都府の補助金に申請、9月 有料版を開始。",
      use: ["持続化：自社の強み", "持続化：経営方針・今後のプラン"] },
  ],
};

// ============================================================
// 大阪・兵庫（西宮・三田）への拡大（2026-12-03 確認）
// ============================================================
DATA.updated = "2026-12-03";
DATA.prefs = {
  kyoto: { name: "京都府", program: "pref_kigyo" },
  osaka: { name: "大阪府", program: null, loan: "osaka_loan" },
  hyogo: { name: "兵庫県", program: "hyogo_kigyo" },
};
for (const m of Object.values(DATA.municipalities)) m.pref = m.pref || "kyoto";

// ---------- 大学（関大・関学・阪大・大阪公立大）。「その他」を最後にするため並べ直す ----------
(() => {
  const { other, ...rest } = DATA.universities;
  DATA.universities = {
    ...rest,
    kandai: { name: "関西大学", items: [{
      title: "関西大学イノベーション創生センターの起業サポートに参加する",
      what: "千里山キャンパスのイノベーション創生センターが、起業サポートシリーズ、アントレプレナーシップ醸成セミナー、企業見学会などを開いていて、「起業ハンドブック」も発行している。梅田キャンパスでも学生向けのイベントがある。",
      gain: "起業の基礎と、学内の相談先が見つかる。",
      where: "関西大学 イノベーション創生センター（千里山キャンパス）",
      url: "https://www.kansai-u.ac.jp/renkei/innovation/KU-CICvol.18.pdf",
      checked: "2026-12-03", official: true }] },
    kwansei: { name: "関西学院大学", items: [
      { title: "関西学院大学 社会連携・インキュベーション推進センターに相談する",
        what: "神戸三田キャンパスに、起業を目指す人のためのインキュベーション施設「Spark Base」（2025年5月開設）がある。学生のピッチコンテスト「KG PITCH」も毎年開かれ、2025年度は11月10日締切・12月20日最終審査で、グランプリには事業準備金10万円と関西の学生ピッチ大会への出場権が出た。",
        gain: "作業場所と相談相手。ピッチで事業準備金をもらえることも。",
        where: "関西学院大学 社会連携・インキュベーション推進センター 0798-54-6890",
        url: "https://www.kwansei.ac.jp/shakairenkei/assets/927c695cdc63effe2397cda71a5f3b86.pdf",
        checked: "2026-12-03", official: true },
    ] },
    handai: { name: "大阪大学", items: [{
      title: "大阪大学 共創機構の「ベンチャー法務知財相談」を使う",
      what: "起業を考えている大阪大学の学生・教職員なら、顧問弁護士に無料で相談できる。会社を作るときの定款、ビジネスモデルの法律上の問題、知財、出資の契約などを見てもらえる。学生のスタートアップ創出の支援やアントレプレナーシップ教育もある。",
      gain: "会社を作る前に、法律と知財の落とし穴を無料で確認できる。",
      where: "大阪大学 共創機構（Webの問い合わせフォーム）",
      url: "https://www.ccb.osaka-u.ac.jp/wpccb_handle/wp-content/uploads/2025/03/産学法務支援室チラシ_20250317.pdf",
      checked: "2026-12-03", official: true }] },
    omu: { name: "大阪公立大学", items: [{
      title: "大阪公立大学のアントレプレナー教育「Fledge」やSUCSUCに参加する",
      what: "Fledgeは、事業アイデアの作り方や事業計画を学ぶ講義・イベントのプログラムで、学生なら誰でも受けられる。スタートアップ創出・支援センター（SUCSUC）は、研究やアイデアを起業につなげる集中プログラムを開いている。",
      gain: "事業計画の作り方を学べて、学内の起業仲間と出会える。",
      where: "大阪公立大学 Fledge事務局 072-254-9671",
      url: "https://www.omu.ac.jp/las/jinzai/assets/2026_Fledge%20JP.pdf",
      checked: "2026-12-03", official: true }] },
    other,
  };
})();

// ---------- 市（大阪の主要市・西宮・三田）----------
const CM = (o) => ({ seminars: [], local: [], ...o });
Object.assign(DATA.municipalities, {
  osaka_city: CM({ pref: "osaka", name: "大阪市",
    contacts: [{ name: "大阪産業創造館（大阪産業局）", tel: "06-6264-9911" }, { name: "大阪商工会議所 経営相談室", tel: "06-6944-6451" }],
    contactSrc: "https://www.city.osaka.lg.jp/hodoshiryo/keizaisenryaku/0000657514.html",
    tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-19.pdf", note: "大阪産業創造館の「創業チャレンジゼミ」「あきない虎の穴」「起業準備ラボ」、大阪商工会議所の「大商開業スクール」・個別相談などが対象。" },
    seminars: ["osaka_sansokan"] }),
  sakai: CM({ pref: "osaka", name: "堺市",
    contacts: [{ name: "堺商工会議所 経営支援課", tel: "072-258-5503" }, { name: "さかい新事業創造センター（S-Cube）", tel: "072-240-3775" }],
    contactSrc: "https://www.city.sakai.lg.jp/sangyo/shienyuushi/chusho/soudanmadoguchi.html",
    tokutei: { status: "あり", source: "https://www.city.sakai.lg.jp/sangyo/shienyuushi/sogyo/tokutei.html", note: "堺商工会議所の創業ゼミ、S-Cubeの起業家育成キャンパスなどが対象。30歳以下なら「堺市起業家輩出プログラムSIP」も全講座の受講で対象になる。" },
    seminars: ["sakai_scube"] }),
  suita: CM({ pref: "osaka", name: "吹田市",
    contacts: [{ name: "吹田商工会議所", tel: "06-6330-8001" }, { name: "吹田市 地域経済振興室", tel: "06-6170-7217" }],
    contactSrc: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-20.pdf",
    tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-20.pdf", note: "吹田商工会議所（すいた経営革新支援センター SaBiC）の支援が対象。", planCheck: true },
    seminars: ["suita_cci"], local: ["suita_rent"] }),
  ibaraki: CM({ pref: "osaka", name: "茨木市",
    contacts: [{ name: "茨木商工会議所（立命館いばらきフューチャープラザ1階）", tel: "072-622-6631" }],
    contactSrc: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-22.pdf",
    tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-22.pdf", note: "茨木市のワンストップ窓口、茨木商工会議所・金融機関の個別指導などの組み合わせが対象。証明書は茨木市が発行。" },
    seminars: ["ibaraki_cci"] }),
  takatsuki: CM({ pref: "osaka", name: "高槻市",
    contacts: [{ name: "高槻商工会議所 中小企業相談所", tel: "072-675-0484" }, { name: "高槻市 産業振興課", tel: "072-674-7411" }],
    contactSrc: "https://www.city.takatsuki.osaka.jp/uploaded/attachment/59273.pdf",
    tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-60.pdf", note: "高槻商工会議所の創業塾（★印の講座）などが対象。" },
    seminars: ["takatsuki_juku"], local: ["takatsuki_koten"] }),
  toyonaka: CM({ pref: "osaka", name: "豊中市",
    contacts: [{ name: "とよなか起業・チャレンジセンター／豊中商工会議所", tel: "06-6845-8004" }, { name: "豊中市 産業振興課", tel: "06-6858-2188" }],
    contactSrc: "https://www.city.toyonaka.osaka.jp/machi/sangyoushinkou/oshirase/toyonavi.files/annai.pdf",
    tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-6.pdf", note: "原則、とよなか起業・チャレンジセンターか豊中商工会議所での個別支援（予約制）。証明書の発行は申込から2週間ほど。" },
    seminars: ["toyonaka_juku"], local: ["toyonaka_startup", "toyonaka_touroku"] }),
  higashiosaka: CM({ pref: "osaka", name: "東大阪市",
    contacts: [{ name: "東大阪商工会議所 中小企業相談所", tel: "06-6722-1151" }],
    contactSrc: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-9.pdf",
    tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-9.pdf", note: "東大阪商工会議所の創業塾、東大阪市の創業計画ブラッシュアップサポートが対象。" },
    seminars: ["higashiosaka_juku"] }),
  hirakata: CM({ pref: "osaka", name: "枚方市",
    contacts: [{ name: "枚方市 商工振興課（ひらっく＝地域活性化支援センターの案内）", tel: "072-841-1325" }],
    contactSrc: "https://www.city.hirakata.osaka.jp/cmsfiles/contents/0000050/50398/02-05.pdf",
    tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-21.pdf", note: "ひらっくの創業相談・テーマ別セミナー・きらら創業実践塾、北大阪商工会議所の創業セミナーなどが対象。eラーニングでも学べる。" },
    seminars: ["hirakata_kirara"], local: ["hirakata_takeoff"] }),
  nishinomiya: CM({ pref: "hyogo", name: "西宮市",
    contacts: [{ name: "西宮商工会議所（にしのみや起業家支援センター みやスタ）", tel: "0798-33-1131" }, { name: "西宮市 商工課", tel: "0798-35-3641" }],
    contactSrc: "https://www.nishi.or.jp/jigyoshajoho/sangyoshinko/shinkisogyo/sangyokyoso.html",
    tokutei: { status: "あり", source: "https://www.nishi.or.jp/jigyoshajoho/sangyoshinko/shinkisogyo/sangyokyoso.html", note: "「みやスタ起業塾」「飲食店開業セミナー」が対象。対象セミナーをすべて受講すると申請できる。西宮市外で起業する市外在住者は対象外。" },
    seminars: ["miyasta"] }),
  sanda: CM({ pref: "hyogo", name: "三田市",
    contacts: [{ name: "三田市商工会", tel: "079-563-4455" }, { name: "三田市 産業政策課", tel: "079-559-5085" }],
    contactSrc: "https://www.kansai.meti.go.jp/2chuusyou/nintei/keikaku/28-05.pdf",
    tokutei: { status: "あり", source: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-159.pdf", note: "三田市商工会の実践創業塾などが対象。関西学院大学も連携機関。", planCheck: true },
    seminars: ["sanda_juku"] }),
});

// ---------- 創業塾（日程が決まっているものは dates） ----------
Object.assign(DATA.seminars, {
  osaka_sansokan: { name: "大阪産業創造館の創業塾（創業チャレンジゼミ・あきない虎の穴など）", dates: [], tel: "06-6264-9911", note: "大阪産業創造館のサイトで次の回を確認。大阪商工会議所の「大商開業スクール」も対象。", src: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-19.pdf" },
  sakai_scube: { name: "創業ゼミ（堺商工会議所）・起業家育成キャンパス（S-Cube）", dates: [], tel: "072-258-5503", note: "起業家育成キャンパスは定員10人・事前審査あり・無料。堺市内在住・在勤・在学の人も参加できる。", src: "https://www.city.sakai.lg.jp/sangyo/shienyuushi/sogyo/campus.html" },
  suita_cci: { name: "吹田商工会議所の創業支援（SaBiC）", dates: [], tel: "06-6330-8001", note: "個別相談とセミナーの組み合わせ。日程は窓口で確認。", src: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-20.pdf" },
  ibaraki_cci: { name: "茨木商工会議所の個別指導・創業セミナー", dates: [], tel: "072-622-6631", note: "日程は窓口で確認。", src: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-22.pdf" },
  takatsuki_juku: { name: "創業塾（高槻商工会議所）", dates: [], tel: "072-675-0484", note: "日程は窓口で確認。★印の講座が特定創業支援等事業の対象。", src: "https://www.city.takatsuki.osaka.jp/uploaded/attachment/54219.pdf" },
  toyonaka_juku: { name: "豊中創業塾（豊中商工会議所）", dates: ["2026-09-26", "2026-10-10", "2026-10-24", "2026-11-07", "2026-11-21"], tel: "06-6845-8004", note: "全5回・土曜・無料・定員30人。証明書の対象になるかは申込時に確認（豊中市の特定創業支援は原則、個別支援）。", src: "https://j-net21.smrj.go.jp/snavi2/articles/182668" },
  higashiosaka_juku: { name: "創業塾（東大阪商工会議所）", dates: [], tel: "06-6722-1151", note: "日程は窓口で確認。", src: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-9.pdf" },
  hirakata_kirara: { name: "きらら創業実践塾・創業セミナー（ひらっく）", dates: [], tel: "072-841-1325", note: "1年かけて学ぶ本格コースと短期集中型がある。eラーニングでも特定創業支援の内容を学べる。", src: "https://www.city.hirakata.osaka.jp/cmsfiles/contents/0000006/6968/chirashi2025.pdf" },
  miyasta: { name: "みやスタ起業塾（西宮）", dates: [], tel: "0798-33-1131", note: "日程は西宮市のページ・みやスタで確認（みやスタの無料会員登録で募集案内が届く）。", src: "https://www.nishi.or.jp/jigyoshajoho/sangyoshinko/shinkisogyo/sougyou.html" },
  sanda_juku: { name: "実践創業塾（三田市商工会）", dates: [], tel: "079-563-4455", note: "日程は窓口で確認。", src: "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/6-159.pdf" },
});

// ---------- 補助金・融資 ----------
Object.assign(DATA.programs, {
  hyogo_kigyo: {
    name: "兵庫県 起業家支援事業（ひょうご産業活性化センター）",
    amount: "上限100万円（使ったお金の1/2）",
    plain: "兵庫県で新しく起業する人のビジネスプランを審査して、起業にかかるお金の半分（最大100万円）を出す。30歳以下向けの「若者枠」と、地域の課題を解決する「社会的事業枠」もある。",
    conditions: [
      "兵庫県内に住んでいる（または翌年1月末までに住む予定）こと",
      "決められた期間に県内で起業すること（令和8年度は2025年4月1日〜2027年1月末）",
      "申し込む前に、商工会・商工会議所かよろず支援拠点で事前相談を受けること",
      "若者枠は30歳以下で、キャッシュレス決済・Web予約・ネット販売などデジタルを使う事業であること",
      "対象になる経費は1つ50万円（税抜）未満のもの",
    ],
    season: "例年4月中旬〜6月下旬に募集（令和8年度は4月17日〜6月22日）",
    where: "起業する場所の商工会・商工会議所（事前相談）／ひょうご産業活性化センター 新事業課 078-977-9072",
    url: "https://web.pref.hyogo.lg.jp/sr10/press/documents/r8entrepreneursupport-fix.pdf",
    checked: "2026-12-03", official: true,
  },
  osaka_loan: {
    name: "大阪府制度融資「開業・スタートアップ応援資金」（融資）",
    amount: "借りるお金（最大3,500万円・返す必要あり）",
    plain: "大阪府と金融機関・信用保証協会が組んだ、開業する人向けの借入。若者・女性などは金利が0.2%下がる。補助金ではない。",
    conditions: ["返済が必要", "開業前か開業後5年未満", "開業前なら、必要な資金の1/10以上の自己資金"],
    season: "いつでも相談できる",
    where: "大阪府内の金融機関・大阪信用保証協会",
    url: "https://www.pref.osaka.lg.jp/kinyushien/kaigyo-sien/index.html",
    checked: "2026-12-03", official: true,
  },
  suita_rent: {
    name: "吹田市 創業支援型事業所賃借料補助金",
    amount: "家賃の1/2（月5万円まで・12か月）",
    plain: "吹田市内で新しく事務所やお店を借りて創業する人に、家賃の半分を1年間出す。創業計画のプレゼン審査がある。",
    conditions: ["これまで事業をしたことがない個人であること", "認定の翌月から6か月以内に事業を始めること", "認定後に市内の建物を借りて新しく事業所を開くこと（自宅兼用は対象外）", "認定は年2〜3件"],
    season: "令和8年度は7月1日〜27日（プレゼン8月18日）。第2回は2027年1月ごろの予定",
    where: "吹田市 地域経済振興室 企業振興担当 06-6170-7217",
    url: "https://www.city.suita.osaka.jp/_res/projects/default_project/_page_/001/023/431/8leaf_1.pdf",
    checked: "2026-12-03", official: true,
  },
  toyonaka_startup: {
    name: "豊中市 スタートアップ支援補助金",
    amount: "使ったお金の2/3（上限200万円）",
    plain: "豊中市で創業する人・創業5年未満の人が、新しい商品やサービスを作る事業に、費用の2/3を出す。事業費がおよそ100万円以上の事業が対象で、書類とプレゼンの審査がある。",
    conditions: ["創業5年未満か、その年度中に市内で創業する予定であること", "自分のノウハウやアイデアを使った新しいサービス・商品の事業であること", "事業費がおよそ100万円以上"],
    season: "毎年度募集（令和7年度は4月1日〜5月30日）。時期は年度で変わるので市で確認",
    where: "豊中市 産業振興課 06-6858-2188",
    url: "https://www.city.toyonaka.osaka.jp/machi/sangyoushinkou/hojokin/R7startupshien.files/startupyouryou.pdf",
    checked: "2026-12-03", official: true,
  },
  toyonaka_touroku: {
    name: "豊中市 法人設立登録免許税助成金",
    amount: "株式会社7.5万円・合同会社3万円",
    plain: "豊中市の特定創業支援の証明書を受けた人が代表になって、豊中市に本店がある会社を作ると、会社を作るときの登録免許税の分をもらえる。",
    conditions: ["豊中市の特定創業支援の証明書を受けた人が代表者であること", "本店が豊中市内の株式会社か合同会社", "その年度中に設立登記すること"],
    season: "令和8年度は2026年4月1日〜2027年3月31日（予算がなくなりしだい終了）",
    where: "豊中市 産業振興課 06-6858-2188",
    url: "https://www.city.toyonaka.osaka.jp/machi/sangyoushinkou/hojokin/R8tourokumenkyozei.files/youryou.pdf",
    checked: "2026-12-03", official: true,
  },
  hirakata_takeoff: {
    name: "枚方市 テイクオフ補助金",
    amount: "家賃の1/2（月1万円まで・6か月）",
    plain: "枚方市で特定創業支援の証明書を受けて創業する人に、市内で借りる事務所・お店の家賃の一部を出す。",
    conditions: ["特定創業支援等事業の証明書を受けていること（枚方市以外の証明でも可）", "市内で建物を借りること（敷金・礼金・共益費は対象外）"],
    season: "令和7年度は2025年6月2日〜2026年2月10日",
    where: "枚方市 商工振興課 072-841-1325",
    url: "https://www.city.hirakata.osaka.jp/cmsfiles/contents/0000003/3470/taisyo2.pdf",
    checked: "2026-12-03", official: true,
  },
  takatsuki_koten: {
    name: "高槻市 創業・個店支援事業（新しいお店の改装補助）",
    amount: "店舗の改装費の一部（金額と補助率は出店場所で変わるので市で確認）",
    plain: "高槻市内に飲食店・小売店を新しく出す人に、お店の改装費の一部を出す。事業計画書を出して審査を受ける。",
    conditions: ["高槻市内に新しく飲食店・小売店を出すこと", "事前に事業計画書を出して審査を受けること"],
    season: "年に数回募集（時期は市で確認）",
    where: "高槻市 産業振興課 072-674-7411",
    url: "https://www.city.takatsuki.osaka.jp/uploaded/attachment/62733.pdf",
    checked: "2026-12-03", official: true,
  },
});

Object.assign(DATA.fit, {
  hyogo_kigyo: { rate: 1 / 2, cap: 100, covers: { dev: "q", ad: "ok", equip: "part", rent: "q", hire: "q" },
    coverNote: "事務所開設費・備品購入費・専門家経費・広告宣伝費など。1つ50万円（税抜）未満のものに限る", src: "https://web.pref.hyogo.lg.jp/sr10/press/documents/r8entrepreneursupport-fix.pdf" },
  toyonaka_startup: { rate: 2 / 3, cap: 200, covers: { dev: "q", ad: "q", equip: "q", rent: "q", hire: "q" },
    coverNote: "事業費がおよそ100万円以上の新しいサービス・商品の事業。対象経費は募集要領で確認", src: "https://www.city.toyonaka.osaka.jp/machi/sangyoushinkou/hojokin/R7startupshien.files/startupyouryou.pdf" },
  suita_rent: { rate: 1 / 2, cap: 60, covers: { dev: "ng", ad: "ng", equip: "ng", rent: "ok", hire: "ng" },
    coverNote: "事務所の家賃だけ（月5万円まで×12か月）。自宅兼事務所は対象外", src: "https://www.city.suita.osaka.jp/_res/projects/default_project/_page_/001/023/431/8leaf_1.pdf" },
  hirakata_takeoff: { rate: 1 / 2, cap: 6, covers: { dev: "ng", ad: "ng", equip: "ng", rent: "ok", hire: "ng" },
    coverNote: "家賃だけ（月1万円まで×6か月）", src: "https://www.city.hirakata.osaka.jp/cmsfiles/contents/0000003/3470/taisyo2.pdf" },
});

// ---------- カレンダーに追加 ----------
DATA.calendar.groups[0].rows.push(
  { name: "兵庫県 起業家支援事業", r8: ["2026-04-17", "2026-06-22"], months: [4, 5, 6], note: "例年4月中旬〜6月下旬（西宮・三田など兵庫県内）", url: "https://web.pref.hyogo.lg.jp/sr10/press/documents/r8entrepreneursupport-fix.pdf" },
  { name: "吹田市 創業支援型事業所賃借料補助金", months: [1, 7], note: "令和8年度は7月1日〜27日。第2回は2027年1月ごろの予定", url: "https://www.city.suita.osaka.jp/_res/projects/default_project/_page_/001/023/431/8leaf_1.pdf" },
);
DATA.calendar.groups[1].rows.push(
  { name: "豊中創業塾（豊中商工会議所）", r8: ["2026-09-26", "2026-11-21"], months: [9, 10, 11], note: "豊中市。全5回・土曜", url: "https://j-net21.smrj.go.jp/snavi2/articles/182668" },
);
DATA.calendar.groups[2].rows.push(
  { name: "関学 KG PITCH（応募）", months: [10, 11], note: "2025年度は11月10日締切・12月20日最終審査（関西学院大学）", url: "https://www.kwansei.ac.jp/shakairenkei/assets/927c695cdc63effe2397cda71a5f3b86.pdf" },
);
DATA.calendar.footnote += " 大阪・兵庫の創業塾は日程が公開されていないものが多いので、窓口で確認してください。";

// ============================================================
// 2026-12-03 再確認の反映
// ============================================================
Object.assign(DATA.programs.toyonaka_startup, {
  conditions: [
    "創業前の人：事業期間中に市内で会社を作るか、市内に事業所を置いて開業届を出す具体的な計画があること",
    "創業済みの人：市内に事業所（本店）があり、開業・設立から5年以内であること",
    "自分のノウハウやアイデアを使った新しいサービス・商品の事業で、事業費がおよそ100万円以上",
    "書類審査とプレゼン審査がある",
  ],
  season: "令和8年度は2026年2月2日〜3月27日（年度が始まる前に募集。審査は4〜5月、交付決定は5月下旬）",
  url: "https://www.city.toyonaka.osaka.jp/machi/sangyoushinkou/hojokin/r8startuphojokin.html",
});
Object.assign(DATA.fit.toyonaka_startup, {
  covers: { dev: "ok", ad: "ok", equip: "ok", rent: "q", hire: "q" },
  coverNote: "外注費・委託費、広告宣伝費、機械装置・システム構築費、クラウド利用料、原材料費、知的財産の取得費など（要綱の別表1）",
  src: "https://www.city.toyonaka.osaka.jp/machi/sangyoushinkou/hojokin/r8startuphojokin.files/20260127youkou.pdf",
});
Object.assign(DATA.programs.takatsuki_koten, {
  name: "高槻市 創業・個店支援事業（高槻“魅力あるお店”応援プロジェクト）",
  amount: "店舗改装費の1/2（上限50万円。高槻駅・富田駅周辺は100万円、関西将棋会館周辺は150万円）",
  plain: "高槻市内に飲食店・小売店を新しく出す人に、お店の改装費の半分を出す。審査があり、交付決定の前に工事を始めると対象外。",
  conditions: ["高槻市内で店舗を借りるか買って、飲食店・小売店を新しく出すこと（無店舗の小売は対象外）", "この制度を使ったことがないこと", "必要な許認可を得ている（見込み）こと", "消費税と、建物に付かない備品は対象外"],
  season: "年に数回募集。令和8年度の第4次は12月23日締切、1月中旬に審査",
  url: "https://www.city.takatsuki.osaka.jp/site/miryokuaruomise/170922.html",
});
DATA.fit.takatsuki_koten = { rate: 1 / 2, cap: 50, capShop: 50, covers: { dev: "ng", ad: "ng", equip: "part", rent: "ng", hire: "ng" },
  coverNote: "店舗の改装費だけ（建物に付かない備品は対象外）。出店場所で上限が50〜150万円", src: "https://www.city.takatsuki.osaka.jp/site/miryokuaruomise/170922.html" };
DATA.seminars.suita_cci.note = "吹田商工会議所の創業塾は例年9〜10月の土曜に全5日（2025年度は42人が受講）。個別相談との組み合わせ。日程は窓口で確認。";
DATA.seminars.suita_cci.src = "https://www.pref.osaka.lg.jp/documents/132591/23.pdf";

DATA.calendar.groups[0].rows.push(
  { name: "豊中市 スタートアップ支援補助金", months: [2, 3], note: "令和8年度は2026年2月2日〜3月27日", url: "https://www.city.toyonaka.osaka.jp/machi/sangyoushinkou/hojokin/r8startuphojokin.html" },
  { name: "高槻市 魅力あるお店応援プロジェクト", months: [12], note: "年に数回。令和8年度第4次は12月23日締切", url: "https://www.city.takatsuki.osaka.jp/site/miryokuaruomise/170922.html" },
);
DATA.calendar.groups[1].rows.push(
  { name: "創業塾（吹田商工会議所）", months: [9, 10], note: "例年9〜10月の土曜に全5日", url: "https://www.pref.osaka.lg.jp/documents/132591/23.pdf" },
  { name: "飲食店開業セミナー（西宮商工会議所）", months: [11, 12], note: "飲食店向け。2026年度は11月11日〜12月2日の全4回（特定創業支援の対象）", url: "https://www.kobe-np.co.jp/info/prtimes/202610/c176313_r16.shtml" },
);

// カレンダーの各行が、どの場所・大学に関係するか（for がないものは全国共通）
(() => {
  const tag = {
    "京都府 起業支援事業費補助金": { pref: "kyoto" },
    "京都市 IMPACT FLOW KYOTO": { prog: "impact_flow" },
    "城陽市 アクティブ事業所おうえん補助金": { prog: "joyo_sogyo" },
    "宇治市 創業支援補助金": { prog: "uji_sogyo" },
    "宮津市 創業等支援事業補助金": { prog: "miyazu_sogyo" },
    "兵庫県 起業家支援事業": { pref: "hyogo" },
    "吹田市 創業支援型事業所賃借料補助金": { prog: "suita_rent" },
    "豊中市 スタートアップ支援補助金": { prog: "toyonaka_startup" },
    "高槻市 魅力あるお店応援プロジェクト": { prog: "takatsuki_koten" },
    "創業塾（京都商工会議所）春": { sem: "kyoto_cci_a" },
    "創業塾（京都商工会議所）秋": { sem: "kyoto_cci_b" },
    "京丹波町創業セミナー": { sem: "kyotamba" },
    "創業セミナー（乙訓）": { sem: "otokuni" },
    "京都やましろ創業塾": { sem: "yamashiro" },
    "らら京都創業スクール（女性向け）": { sem: "rara" },
    "創業ゼミ（丹後）": { sem: "tango" },
    "創業塾（南丹地域）": { sem: "nantan" },
    "豊中創業塾（豊中商工会議所）": { sem: "toyonaka_juku" },
    "創業塾（吹田商工会議所）": { sem: "suita_cci" },
    "飲食店開業セミナー（西宮商工会議所）": { sem: "miyasta" },
    "京大 技術イノベーション事業化コース（申込）": { univ: "kyodai" },
    "龍谷チャレンジ（スタートアップ部門）の活動期間": { univ: "ryukoku" },
    "関学 KG PITCH（応募）": { univ: "kwansei" },
  };
  for (const g of DATA.calendar.groups) for (const r of g.rows) if (tag[r.name]) r.for = tag[r.name];
})();
DATA.calendar.footnote = "濃い色は日程が決まっているもの、薄い色は例年の時期からの見込みです。日程が公開されていない創業塾は、窓口で確認してください。見込みの月は年度によって変わります。";
DATA.calendar.checked = "2026-12-03";

// ============================================================
// 2026-12-03 追加：兵庫6市・大阪7市、京都の町村をまとめる
// ============================================================
const CH = "https://www.chusho.meti.go.jp/keiei/chiiki/nintei/2014-3/";
Object.assign(DATA.municipalities, {
  kobe: CM({ pref: "hyogo", name: "神戸市",
    contacts: [{ name: "こうべ産業・就労支援財団（神戸開業支援コンシェルジュ）", tel: "078-360-3202" }, { name: "神戸商工会議所", tel: "078-367-3838" }],
    contactSrc: "https://www.city.kobe.lg.jp/a31812/business/sangyoshinko/shokogyo/venture/sougyou.html",
    tokutei: { status: "あり", source: "https://www.city.kobe.lg.jp/a31812/business/sangyoshinko/shokogyo/venture/sougyou.html", note: "こうべ産業・就労支援財団の個別相談・基礎セミナー、神戸商工会議所のKCCI創業塾などを、1か月以上・4回以上・4分野受ける。受講ごとにもらう「受講確認書」は申請に必要なのでなくさないこと。" },
    seminars: ["kobe_sem"] }),
  amagasaki: CM({ pref: "hyogo", name: "尼崎市",
    contacts: [{ name: "尼崎商工会議所", tel: "06-6411-2254" }, { name: "尼崎地域産業活性化機構", tel: "06-6488-9565" }, { name: "尼崎市 経済活性対策課", tel: "06-6489-6670" }],
    contactSrc: "https://www.city.amagasaki.hyogo.jp/_res/projects/default_project/_page_/001/006/276/1.pdf",
    tokutei: { status: "あり", source: CH + "6-12.pdf", note: "尼崎地域産業活性化機構の創業塾、尼崎創業支援オフィス「ABiZ」などが対象。" },
    seminars: ["amagasaki_sem"] }),
  ashiya: CM({ pref: "hyogo", name: "芦屋市",
    contacts: [{ name: "芦屋市商工会", tel: "0797-23-2071" }, { name: "芦屋市 地域経済振興課", tel: "0797-38-2033" }],
    contactSrc: "https://www.chusho.meti.go.jp/keiei/shokibo/ninteikeikaku/download/28-02.pdf",
    tokutei: { status: "あり", source: CH + "6-28.pdf", note: "芦屋市商工会の実践創業塾・個別相談会が対象。" },
    seminars: ["ashiya_juku"] }),
  takarazuka: CM({ pref: "hyogo", name: "宝塚市",
    contacts: [{ name: "宝塚商工会議所", tel: "0797-83-2211" }, { name: "宝塚市 商工勤労課", tel: "0797-77-2011" }],
    contactSrc: CH + "6-25.pdf",
    tokutei: { status: "あり", source: CH + "6-25.pdf", note: "宝塚商工会議所の創業セミナー・個別相談が対象。ビジネスプランコンテストもある。" },
    seminars: ["takarazuka_sem"] }),
  itami: CM({ pref: "hyogo", name: "伊丹市",
    contacts: [{ name: "伊丹商工会議所", tel: "072-775-1221" }],
    contactSrc: CH + "6-158.pdf",
    tokutei: { status: "あり", source: CH + "6-158.pdf", note: "伊丹市・伊丹商工会議所・伊丹市立産業振興センター・日本政策金融公庫の個別相談やセミナーを1か月以上・4回以上受けたことが「特定創業支援カルテ」で確認できれば証明書が出る。" },
    seminars: ["itami_sem"] }),
  akashi: CM({ pref: "hyogo", name: "明石市",
    contacts: [{ name: "明石商工会議所", tel: "078-911-1331" }],
    contactSrc: CH + "6-170.pdf",
    tokutei: { status: "あり", source: CH + "6-170.pdf", note: "明石商工会議所の創業塾・個別相談、明石市産業振興財団のセミナーなどが対象。" },
    seminars: ["akashi_sem"] }),
  minoh: CM({ pref: "osaka", name: "箕面市",
    contacts: [{ name: "箕面商工会議所", tel: "072-721-1300" }],
    contactSrc: "https://www.city.minoh.lg.jp/syoukou/sougyousien.html",
    tokutei: { status: "あり", source: "https://www.city.minoh.lg.jp/syoukou/sougyousien.html", note: "箕面商工会議所が4分野すべてのセミナーを開いている（日本政策金融公庫は財務のセミナー）。最低1か月かけて受講。市と商工会議所の「みのおゼロイチ応援プロジェクト」もある。" },
    seminars: ["minoh_sem"] }),
  ikeda: CM({ pref: "osaka", name: "池田市",
    contacts: [{ name: "池田商工会議所", tel: "072-751-3344" }],
    contactSrc: CH + "6-34.pdf",
    tokutei: { status: "あり", source: CH + "6-34.pdf", note: "「事始めアシスト池田」（市・池田商工会議所・池田泉州銀行・日本政策金融公庫）の支援を修了すると証明書が出る。" },
    seminars: ["ikeda_sem"] }),
  settsu: CM({ pref: "osaka", name: "摂津市",
    contacts: [{ name: "摂津市商工会", tel: "06-6318-2800" }, { name: "摂津市 産業振興課", tel: "06-6383-1362" }],
    contactSrc: "https://www.city.settsu.osaka.jp/material/files/group/44/R8_1_1.pdf",
    tokutei: { status: "あり", source: CH + "6-37.pdf", note: "摂津市の「専門相談窓口」などが対象。" },
    seminars: ["settsu_sem"] }),
  moriguchi: CM({ pref: "osaka", name: "守口市",
    contacts: [{ name: "守口門真商工会議所 中小企業相談所", tel: "06-6909-3303" }],
    contactSrc: "https://www.city.moriguchi.osaka.jp/material/files/group/22/gaiyou.pdf",
    tokutei: { status: "あり", source: "https://www.city.moriguchi.osaka.jp/material/files/group/22/gaiyou.pdf", note: "守口門真商工会議所の創業相談・創業塾などが対象。" },
    seminars: ["morikado_juku"] }),
  kadoma: CM({ pref: "osaka", name: "門真市",
    contacts: [{ name: "守口門真商工会議所 中小企業相談所", tel: "06-6909-3303" }],
    contactSrc: CH + "6-8.pdf",
    tokutei: { status: "あり", source: CH + "6-8.pdf", note: "門真市中小企業サポートセンター・守口門真商工会議所の創業相談、ハンズオン支援、創業塾が対象。" },
    seminars: ["morikado_juku"] }),
  neyagawa: CM({ pref: "osaka", name: "寝屋川市",
    contacts: [{ name: "寝屋川市立産業振興センター", tel: "072-828-0751" }],
    contactSrc: "https://www.city.neyagawa.osaka.jp/material/files/group/135/R8_sougyou_semi_tirasi_.pdf",
    tokutei: { status: "あり", source: "https://www.city.neyagawa.osaka.jp/material/files/group/135/R8_sougyou_semi_tirasi_.pdf", note: "市の創業支援セミナーか、経営支援アドバイザーの創業相談を受けて4分野を学ぶと証明書が出る。" },
    seminars: ["neyagawa_sem"], local: ["neyagawa_sogyo"] }),
  yao: CM({ pref: "osaka", name: "八尾市",
    contacts: [{ name: "八尾商工会議所", tel: "072-922-1181" }],
    contactSrc: CH + "6-23.pdf",
    tokutei: { status: "あり", source: CH + "6-23.pdf", note: "八尾商工会議所の個別セミナー（経営・財務・人材育成・販路開拓）、中小企業サポートセンターの相談、大阪シティ信用金庫のあきんど起業塾などが対象。" },
    seminars: ["yao_sem"] }),
});
Object.assign(DATA.seminars, {
  kobe_sem: { name: "KCCI創業塾（神戸商工会議所）・こうべ産業・就労支援財団の基礎セミナー", dates: [], tel: "078-360-3202", note: "どちらも予約制。日程は窓口で確認。", src: "https://www.city.kobe.lg.jp/a31812/business/sangyoshinko/shokogyo/venture/sougyou.html" },
  amagasaki_sem: { name: "創業塾（尼崎地域産業活性化機構）", dates: [], tel: "06-6488-9565", note: "日程は窓口で確認。", src: "https://www.city.amagasaki.hyogo.jp/_res/projects/default_project/_page_/001/006/276/1.pdf" },
  ashiya_juku: { name: "実践創業塾（芦屋市商工会）", dates: [], tel: "0797-23-2071", note: "例年2回（夏〜秋と冬）、各4回。2024年度は8月24日〜9月21日と1月15日〜2月5日。", src: "https://www.city.ashiya.lg.jp/keizai/fuzokukikan/documents/siryou1-r70316-tyuusyou.pdf" },
  takarazuka_sem: { name: "創業セミナー（宝塚商工会議所）", dates: [], tel: "0797-83-2211", note: "日程は窓口で確認。", src: CH + "6-25.pdf" },
  itami_sem: { name: "伊丹商工会議所・伊丹市立産業振興センターのセミナーと個別相談", dates: [], tel: "072-775-1221", note: "日程は窓口で確認。", src: CH + "6-158.pdf" },
  akashi_sem: { name: "創業塾（明石商工会議所）", dates: [], tel: "078-911-1331", note: "日程は窓口で確認。", src: CH + "6-170.pdf" },
  minoh_sem: { name: "創業セミナー（箕面商工会議所）", dates: [], tel: "072-721-1300", note: "4分野のセミナーを最低1か月かけて受ける。日程は窓口で確認。", src: "https://www.city.minoh.lg.jp/syoukou/sougyousien.html" },
  ikeda_sem: { name: "事始めアシスト池田（池田商工会議所など）のセミナー", dates: [], tel: "072-751-3344", note: "相談→セミナー受講→証明書の流れ。日程は窓口で確認。", src: CH + "6-34.pdf" },
  settsu_sem: { name: "摂津市の専門相談窓口・創業セミナー", dates: [], tel: "06-6383-1362", note: "日程は窓口で確認。", src: "https://www.city.settsu.osaka.jp/material/files/group/44/R8_1_1.pdf" },
  morikado_juku: { name: "創業塾（守口門真商工会議所）", dates: [], tel: "06-6909-3303", note: "日程は窓口で確認。", src: CH + "6-8.pdf" },
  neyagawa_sem: { name: "創業支援セミナー（寝屋川市）", dates: [], tel: "072-828-0751", note: "例年9〜10月に全4回・夜18時から・無料・先着25人。日程が合わなければ創業相談でも証明書がもらえる。", src: "https://www.city.neyagawa.osaka.jp/material/files/group/135/R8_sougyou_semi_tirasi_.pdf" },
  yao_sem: { name: "八尾商工会議所の個別セミナー・起業応援セミナー", dates: [], tel: "072-922-1181", note: "日程は窓口で確認。", src: CH + "6-23.pdf" },
});
DATA.programs.neyagawa_sogyo = {
  name: "寝屋川市 創業・商店街等出店応援事業補助金",
  amount: "使ったお金の1/2（上限20万円か50万円。申し込む枠で変わる）",
  plain: "寝屋川市の特定創業支援を受けて市内で創業する人に、店舗の工事、設備・備品、販路開拓の費用の半分を出す。",
  conditions: ["寝屋川市の特定創業支援等事業を受けていること", "市の経営アドバイザーに事業計画を2回以上確認してもらうこと", "設備・備品は1つ10万円以上で1年以上使うもの（パソコン・家具など汎用品、中古品は対象外）", "すでに始めた工事・発注は対象外"],
  season: "令和8年度は予算がなくなりしだい終了（時期は産業振興センターで確認）",
  where: "寝屋川市立産業振興センター 072-828-0751",
  url: "https://www.city.neyagawa.osaka.jp/material/files/group/135/neyagawashi_hojo_panfuR8.pdf",
  checked: "2026-12-03", official: true,
};
DATA.fit.neyagawa_sogyo = { rate: 1 / 2, cap: 50, covers: { dev: "q", ad: "ok", equip: "part", rent: "q", hire: "ng" },
  coverNote: "外装・内装工事、設備・備品（10万円以上、汎用品は対象外）、販路開拓の費用。上限は枠で20万円か50万円", src: "https://www.city.neyagawa.osaka.jp/material/files/group/135/neyagawashi_hojo_panfuR8.pdf" };

// 京都府の町村は「その他の町村」1つにまとめる（元のデータは残して選択肢から隠す）
(() => {
  const towns = ["oyamazaki", "kumiyama", "ide", "ujitawara", "kasagi", "wazuka", "seika", "minamiyamashiro", "kyotamba", "ine", "yosano"];
  const sems = new Set();
  for (const k of towns) { DATA.municipalities[k].hidden = true; DATA.municipalities[k].seminars.forEach((s) => s !== "rara" && sems.add(s)); }
  const kt = CM({ pref: "kyoto", name: "その他の町村（京都府）",
    contacts: [{ name: "京都府 産業振興課（町村ごとの商工会は府の一覧で確認）", tel: "075-414-5106" }],
    contactSrc: DATA.contactSource,
    tokutei: { status: "あり", source: DATA.contactSource, note: "府内の11町村（大山崎・久御山・井手・宇治田原・笠置・和束・精華・南山城・京丹波・伊根・与謝野）はどこも国の認定を受けている。窓口は町村の商工会。宇治田原町には町独自の創業支援補助金（1/2・上限50万円）もある。", planCheck: true },
    seminars: ["towns_sem", "rara"] });
  kt.calSems = [...sems];
  // 京都府の町村を「市」の後ろに置く
  const { ...all } = DATA.municipalities; const out = {};
  for (const [k, m] of Object.entries(all)) { out[k] = m; if (k === "yawata") {} }
  out.kyoto_towns = kt;
  DATA.municipalities = out;
  DATA.seminars.towns_sem = { name: "町村の商工会の創業塾・個別相談", dates: [], tel: "075-414-5106", note: "地域の合同創業塾（やましろ・相楽・乙訓・南丹・丹後など）を案内される。町村の商工会に確認。", src: DATA.contactSource };
})();

DATA.calendar.groups[1].rows.push(
  { name: "創業支援セミナー（寝屋川市）", months: [9, 10], note: "例年9〜10月・全4回・夜", url: "https://www.city.neyagawa.osaka.jp/material/files/group/135/R8_sougyou_semi_tirasi_.pdf", for: { sem: "neyagawa_sem" } },
  { name: "実践創業塾（芦屋市商工会）", months: [8, 9, 1, 2], note: "例年2回（8〜9月と1〜2月）・各4回", url: "https://www.city.ashiya.lg.jp/keizai/fuzokukikan/documents/siryou1-r70316-tyuusyou.pdf", for: { sem: "ashiya_juku" } },
);

// ============================================================
// 2026-12-03 追加：滋賀（大津・草津）・奈良（奈良市）、4大学
// ============================================================
DATA.prefs.shiga = { name: "滋賀県", program: "shiga_kigyo" };
DATA.prefs.nara = { name: "奈良県", program: "nara_kigyo" };
const OTSU = "https://www.city.otsu.lg.jp/material/files/group/8/dantaibetu.pdf";
Object.assign(DATA.municipalities, {
  otsu: CM({ pref: "shiga", name: "大津市",
    contacts: [{ name: "大津商工会議所", tel: "077-511-1500" }, { name: "大津市 商工労働政策課", tel: "077-528-2755" }, { name: "滋賀県産業支援プラザ 創業支援課", tel: "077-511-1412" }],
    contactSrc: OTSU,
    tokutei: { status: "あり", source: "https://www.city.otsu.lg.jp/material/files/group/8/gaiyouban.pdf", note: "大津市と草津市が共同で計画を作っている。大津商工会議所の創業塾、大津市の「若者・女性起業家の経営スクール」（35歳以下か女性）、龍谷大学のレンタルラボ、創業プラザ滋賀などが対象。" },
    seminars: ["otsu_school", "otsu_juku"] }),
  kusatsu: CM({ pref: "shiga", name: "草津市",
    contacts: [{ name: "草津市ビジネスサポートセンター（草津市 商工観光労政課）", tel: "077-561-2351" }, { name: "滋賀県産業支援プラザ 創業支援課", tel: "077-511-1412" }],
    contactSrc: OTSU,
    tokutei: { status: "あり", source: "https://www.city.otsu.lg.jp/material/files/group/8/gaiyouban.pdf", note: "大津市と共同の計画。草津市ビジネスサポートセンター（草津商工会議所と共同）の創業セミナー、立命館大学BKCインキュベータ、Seifの草津Biz起業塾などが対象。" },
    seminars: ["kusatsu_sem"], local: ["kusatsu_sogyo"] }),
  nara_city: CM({ pref: "nara", name: "奈良市",
    contacts: [{ name: "奈良商工会議所 中小企業相談所", tel: "0742-26-6222" }],
    contactSrc: "https://www.city.nara.lg.jp/uploaded/attachment/192238.pdf",
    tokutei: { status: "あり", source: "https://www.city.nara.lg.jp/uploaded/attachment/192238.pdf", note: "奈良市の創業支援施設「BONCHI」と、奈良商工会議所・奈良東商工会・よろず支援拠点・金融機関の個別相談やセミナーが対象。" },
    seminars: ["nara_sem"] }),
});
Object.assign(DATA.seminars, {
  otsu_school: { name: "若者・女性起業家の経営スクール（大津市）", dates: [], tel: "077-528-2755", note: "35歳以下か女性が対象。例年8月ごろ申込・秋に開催。経営・財務・人材・販路の4分野。", src: OTSU },
  otsu_juku: { name: "大津地域 創業塾（大津商工会議所）", dates: [], tel: "077-511-1500", note: "例年6月ごろ申込・7〜8月に開催。", src: "https://www.city.otsu.lg.jp/material/files/group/8/jikibetu.pdf" },
  kusatsu_sem: { name: "草津市ビジネスサポートセンターの創業セミナー・相談", dates: [], tel: "077-561-2351", note: "相談はいつでも。セミナーの日程は窓口で確認。", src: OTSU },
  nara_sem: { name: "奈良商工会議所・BONCHIの創業セミナーと個別相談", dates: [], tel: "0742-26-6222", note: "日程は窓口で確認。", src: "https://www.city.nara.lg.jp/uploaded/attachment/192238.pdf" },
});
Object.assign(DATA.programs, {
  shiga_kigyo: {
    name: "滋賀県 ローカルベンチャー創出支援金（滋賀県産業支援プラザ）",
    amount: "上限200万円（使ったお金の1/2。最新の募集要項で確認）",
    plain: "滋賀県で、地域の課題を解決する事業をデジタル技術を使って起業する人に、起業にかかるお金の一部を出す。令和8年度は年3回募集した。",
    conditions: [
      "滋賀県内に住んでいる（または補助事業が終わるまでに住む予定の）こと",
      "その年度の4月1日から補助事業が終わるまでに起業すること",
      "デジタル技術を使って起業すること",
      "県が決めた分野で、地域の課題を解決する社会的事業であること（サービスの対価で続けられる見込みも必要）",
    ],
    season: "令和8年度は3回募集（2次：7月1日〜24日、3次：8月17日〜9月4日）",
    where: "滋賀県産業支援プラザ 創業支援課 077-511-1412",
    url: "https://www.shigaplaza.or.jp/news/hojyokin_sogyo_260626/",
    checked: "2026-12-03", official: true,
  },
  nara_kigyo: {
    name: "奈良県 起業家支援事業（起業支援金）",
    amount: "上限200万円（使ったお金の1/2）",
    plain: "奈良県で地域の課題を解決するために起業する人に、事業計画の審査で採択されると、起業にかかるお金の半分（最大200万円）を出す。専門家の個別相談もつく。",
    conditions: [
      "奈良県に住んでいる（住む予定の）こと",
      "募集が始まってから翌年2月末までに開業届か会社設立をすること",
      "地域課題に取り組む、社会性・事業性・必要性のあるビジネスプランであること",
      "交付決定の前に払ったお金は対象外",
    ],
    season: "例年6月〜7月中旬に募集（令和8年度は6月8日〜7月17日）",
    where: "奈良県起業家支援事業 事務局 0742-53-4412",
    url: "https://www.pref.nara.jp/secure/321432/QA0715.pdf",
    checked: "2026-12-03", official: true,
  },
  kusatsu_sogyo: {
    name: "草津市 創業支援補助金",
    amount: "使ったお金の2/3（上限50万円。条件に合えば加算あり）",
    plain: "草津市で創業する人が、支援機関の伴走支援を受けながら取り組む販路開拓などの費用の一部を出す。書類とプレゼンの審査がある。",
    conditions: ["市内に事業所を置く（予定の）こと", "支援機関の伴走支援を受けること", "審査（書類・プレゼン）を通ること"],
    season: "令和8年度は5月7日〜6月12日（年度によって2次募集あり）",
    where: "草津市 商工観光労政課 077-561-2351",
    url: "https://www.city.kusatsu.shiga.jp/kurashi/sangyobusiness/sangyo/",
    checked: "2026-12-03", official: false,
  },
});
Object.assign(DATA.fit, {
  shiga_kigyo: { rate: 1 / 2, cap: 200, social: true, covers: { dev: "ok", ad: "ok", equip: "ok", rent: "ok", hire: "ok" },
    coverNote: "人件費、店舗等借入費、設備費、原材料費、知的財産、謝金、旅費、マーケティング調査費、広報費、外注費、委託費など", src: "https://www.shigaplaza.or.jp/news/hojyokin_sogyo_260626/" },
  nara_kigyo: { rate: 1 / 2, cap: 200, social: true, covers: { dev: "ok", ad: "ok", equip: "ok", rent: "ok", hire: "ok" },
    coverNote: "人件費、店舗等借料、設備費、原材料費、知的財産、謝金、旅費、外注費、委託費、マーケティング調査費、広報費など", src: "https://www.pref.nara.jp/secure/321432/QA0715.pdf" },
  kusatsu_sogyo: { rate: 2 / 3, cap: 50, covers: { dev: "q", ad: "ok", equip: "ok", rent: "ok", hire: "ng" },
    coverNote: "謝金、設備費、店舗等借入費、販路開拓費、委託費、広告費（補助金ポータルなどの情報。市の要項で確認）", src: "https://www.city.kusatsu.shiga.jp/kurashi/sangyobusiness/sangyo/" },
});

// 大学（近大・神戸大・甲南）。「その他」を最後に
(() => {
  const { other, ...rest } = DATA.universities;
  DATA.universities = {
    ...rest,
    kindai: { name: "近畿大学", items: [{
      title: "近畿大学の起業支援プログラム「KINCUBA」に参加する",
      what: "近大生と教員の起業を全学で支援するプログラム。24時間使えて会社の住所（法人登記）にもできるインキュベーション施設「KINCUBA Basecamp」が東大阪キャンパスにある。メンター相談、キャンパスでの実証実験、年末の「近大ビジコン」（2025年度は賞金総額450万円超）がある。",
      gain: "無料の作業場所と会社の住所、メンター、ビジコンの賞金。",
      where: "近畿大学 KINCUBA（東大阪キャンパス）",
      url: "https://www.kindai.ac.jp/campus-life/guide/ceremony/entrance/special/pdf/guidance_1.pdf",
      checked: "2026-12-03", official: true }] },
    kobeu: { name: "神戸大学", items: [{
      title: "神戸大学アントレプレナーシップセンター・神戸大学起業部に相談する",
      what: "産官学連携本部のアントレプレナーシップセンターが学生のスタートアップ支援をしていて、大学公認の部活動「神戸大学起業部」もセンターが見ている。研究の事業化には知的財産部門・ファンドもある。",
      gain: "起業仲間と相談先。研究を使う場合の知財の相談。",
      where: "神戸大学 産官学連携本部 アントレプレナーシップセンター",
      url: "https://www.innov.kobe-u.ac.jp/document/R7_sankangaku_katsudou.pdf",
      checked: "2026-12-03", official: true }] },
    konan: { name: "甲南大学", items: [{
      title: "甲南大学の学生向け起業情報ページで、イベント・ビジコンを探す",
      what: "甲南大学が、学生起業家・起業予備軍向けに、神戸・関西の起業イベントやビジネスプランコンテストの情報をまとめて出している。",
      gain: "参加できるイベントやコンテストが見つかる。",
      where: "甲南大学（Konan Entrepreneur News）",
      url: "https://www.konan-u.ac.jp/social/konan-entrepreneur-news/category/news-events/",
      checked: "2026-12-03", official: true }] },
    other,
  };
})();

// 立命館・龍谷の滋賀キャンパスの支援を追記
DATA.universities.ritsumei.items.push({
  title: "（滋賀で起業するなら）立命館大学BKCインキュベータを調べる", pref: "shiga",
  what: "びわこ・くさつキャンパスにあるレンタルオフィス・ラボ（中小機構が設置）。起業しようとする学生も入居でき、最大5年。入居すると大津市・草津市の特定創業支援の対象になる。",
  gain: "キャンパス内の作業場所と、産学連携コーディネーターの支援。",
  where: "立命館大学 BKCリサーチオフィス",
  url: "https://www.city.otsu.lg.jp/material/files/group/8/dantaibetu82.pdf",
  checked: "2026-12-03", official: true });
DATA.universities.ryukoku.items.push({
  title: "（滋賀で起業するなら）龍谷大学のレンタルラボに相談する", pref: "shiga",
  what: "瀬田キャンパスのレンタルラボに創業準備中の人が入居できる（面談あり）。大津市・草津市の特定創業支援の対象。",
  gain: "瀬田での作業場所と、証明書につながる支援。",
  where: "龍谷エクステンションセンター 077-543-7743",
  url: OTSU, checked: "2026-12-03", official: true });

DATA.calendar.groups[0].rows.push(
  { name: "滋賀県 ローカルベンチャー創出支援金", months: [4, 5, 7, 8, 9], note: "令和8年度は年3回（2次7月、3次8〜9月）", url: "https://www.shigaplaza.or.jp/news/hojyokin_sogyo_260626/", for: { pref: "shiga" } },
  { name: "奈良県 起業家支援事業（起業支援金）", r8: ["2026-06-08", "2026-07-17"], months: [6, 7], note: "例年6月〜7月中旬", url: "https://j-net21.smrj.go.jp/snavi/articles/185335", for: { pref: "nara" } },
  { name: "草津市 創業支援補助金", months: [5, 6], note: "令和8年度は5月7日〜6月12日", url: "https://www.city.kusatsu.shiga.jp/kurashi/sangyobusiness/sangyo/", for: { prog: "kusatsu_sogyo" } },
);
DATA.calendar.groups[1].rows.push(
  { name: "若者・女性起業家の経営スクール（大津市）", months: [8, 9, 10, 11], note: "35歳以下か女性。例年8月申込・秋開催", url: OTSU, for: { sem: "otsu_school" } },
  { name: "大津地域 創業塾（大津商工会議所）", months: [6, 7, 8], note: "例年6月申込・7〜8月開催", url: "https://www.city.otsu.lg.jp/material/files/group/8/jikibetu.pdf", for: { sem: "otsu_juku" } },
);
DATA.calendar.groups[2].rows.push(
  { name: "近大ビジコン（KINCUBA）", months: [12], note: "2025年度は12月10日開催", url: "https://www.atpress.ne.jp/news/4386684/print", for: { univ: "kindai" } },
);

// 準備シートの審査タグ（府県ごと）。ア〜エは「地域の課題を解決する起業」向け補助金に共通する要件
DATA.sheetPref = {
  kyoto: { label: "京都府", src: "https://www.pref.kyoto.jp/sangyo-sinko/startup/kigyoshienhojokin/index.html", srcName: "京都府 起業支援事業費補助金（社会的事業の要件 ア〜エ）" },
  hyogo: { label: "兵庫県（社会的事業枠）", src: "https://web.pref.hyogo.lg.jp/sr10/press/documents/r8entrepreneursupport-fix.pdf", srcName: "兵庫県 起業家支援事業（社会的事業枠：社会性・必要性・事業性・デジタル）" },
  shiga: { label: "滋賀県", src: "https://www.shigaplaza.or.jp/news/hojyokin_sogyo_260626/", srcName: "滋賀県 ローカルベンチャー創出支援金（社会的事業・デジタル）" },
  nara: { label: "奈良県", src: "https://www.pref.nara.jp/secure/321432/QA0715.pdf", srcName: "奈良県 起業家支援事業（社会性・事業性・必要性）" },
  osaka: null,
};
DATA.updated = "2026-12-03";

// 準備シートの文言を府県共通に
for (const it of DATA.sheet.items) {
  it.hint = it.hint.replace("京都府の起業支援補助金では", "地域の課題を解決する起業向けの補助金（京都府・兵庫県・滋賀県・奈良県など）では").replace("京都府の補助金の要件の説明に使える", "府県の起業補助金の「デジタル技術の活用」の説明に使える");
}

// ============================================================
// 相談・つなぎ役（補助金ではなく、人や支援機関につないでくれる公的な窓口）
// for: どの市で出すか ／ socialOnly: 地域・社会の課題に取り組む事業のときだけ出す
// ============================================================
DATA.hubs = [
  { id: "silk", for: ["kyoto"], socialOnly: true,
    name: "京都市ソーシャルイノベーション研究所（SILK）",
    title: "SILKのコーディネーターに、事業の話をしてみる",
    what: "京都市が運営する、社会課題の解決に挑戦する企業・NPO・個人を支援するコミュニティ。複業のイノベーション・コーディネーターが話を聞いて、連携できそうな事業者や支援機関につないでくれる。拠点は祇園四条の「SIGHTS KYOTO」で、毎週金曜日にコーディネーターと直接話せる（2025年度の案内）。コーディネーターには、創業支援や補助金活用の伴走をしている人もいる。",
    gain: "一緒にやれる会社・支援機関・先輩起業家を紹介してもらえる。ざっくりした相談でもよい。",
    note: "京都市の「これからの1000年を紡ぐ企業認定」は起業後3年以上が対象なので、学生の起業直後は対象外。認定は将来の目標として。",
    contacts: [{ name: "SILK（京都市 産業観光局 スタートアップ・産学連携推進室）", tel: "075-222-3324" }],
    mail: "contact@silkyoto.jp",
    url: "https://tumugu-1000nen.city.kyoto.lg.jp/app/uploads/2025/04/silk_pamphFIX_web.pdf",
    checked: "2026-12-19", official: true, review: "金曜の対話の曜日・拠点・電話が変わっていないか" },
  { id: "kyoto_startup_office", for: ["kyoto"],
    name: "京都市 産業観光局 スタートアップ・産学連携推進室",
    title: "京都市のスタートアップ担当に、学生向けの企画を聞いてみる",
    what: "京都市でスタートアップの創出・成長の支援を担当している部署。2026年度は「U-30 新規事業探索プロジェクト」（京都でなにかやってみたい30歳以下が対象）や、中高大学生向けの無料の起業イベント（同志社大学今出川キャンパスでも開催）を行っている。社会課題解決型のピッチコンテスト「IMPACT FLOW KYOTO」もここが運営。",
    gain: "学生が無料で参加できるイベントやプログラム、市の出資（京都市スタートアップ支援ファンド）の窓口を教えてもらえる。",
    note: "毎年の企画は年度ごとに変わる。募集はおもに報道発表資料で出るので、気になったら電話かメールで聞くのが早い。",
    contacts: [{ name: "京都市 スタートアップ・産学連携推進室", tel: "075-222-3339" }],
    mail: "startup@city.kyoto.lg.jp",
    url: "https://www.city.kyoto.lg.jp/sankan/soshiki/7-9-0-0-0.html",
    checked: "2026-12-20", official: true, review: "部署名・電話・その年の学生向け企画" },
  { id: "question", for: ["kyoto"],
    name: "QUESTION（コミュニティ・バンク京信＝京都信用金庫）",
    title: "QUESTION（河原町御池）に行って、人とつながる",
    what: "京都信用金庫が運営する共創施設（河原町御池の南東角、京都市中京区河原町通御池下る下丸屋町390-2）。課題ごとの伴走、パートナー企業とのマッチング、学生と社会人の交流会「ジェネコネ」などを行っている。学生限定フロア、コワーキング、登記サービスもある。",
    gain: "相談相手や、試しに売ってみる場（テストマーケティング）、一緒にやる人に出会える。創業5年以内の起業家を表彰する「京信・地域の起業家アワード」もある。",
    note: "市の窓口ではなく、信用金庫が運営する民間の施設。利用料や会員の種類は施設で確認を。",
    url: "https://www.kyushu.meti.go.jp/seisaku/kyosoryoku/oshirase/250327_1_51.pdf",
    checked: "2026-12-20", official: true, review: "施設の場所・学生向けのプログラム・アワード" },
];

// ============================================================
// 出資（投資）を受けるという選択肢 — 「将来：投資を受けて大きく」を選んだ人にだけ出す
// ============================================================
DATA.funds = [
  { id: "kyoto_city_fund", for: ["kyoto"],
    name: "京都市スタートアップ支援2号ファンド",
    what: "京都市と京都信用金庫・京都中央信用金庫などが出資するファンド。創業間もない会社に、概ね500万〜1,000万円を株で出資する（2020年設立、運用10年、総額2.6億円）。前身の1号ファンドは「株式上場を目指さない企業も応援」「若手起業家・社会起業家も対象」としていた。",
    who: "京都市内に本店か拠点がある、創業期の会社",
    contacts: [{ name: "京都市 スタートアップ・産学連携推進室", tel: "075-222-3339" }],
    url: "https://www.city.kyoto.lg.jp/sankan/cmsfiles/contents/0000347/347436/houdou_071105.pdf",
    checked: "2026-12-20", official: true },
  { id: "kyoto_icap", for: ["kyoto"],
    name: "京都大学イノベーションキャピタル（京都iCAP）",
    what: "京都大学のベンチャーキャピタル。大学の研究成果を使う会社に、シード（立ち上げ期）から出資する。創業前から事業計画づくりに関わることも多い。京大以外の国立大学の研究成果を使う会社も、一部は対象。",
    who: "京大などの国立大学の研究成果（技術）を使う起業",
    contacts: [{ name: "京都大学 産官学連携本部 スタートアップ支援部門", tel: "075-753-5535" }],
    url: "https://www.meti.go.jp/policy/innovation_corp/syusshi/260309_kyoto-3.pdf",
    checked: "2026-12-20", official: true },
  ];

// ============================================================
// 学生が今すぐ手を出せるお金の集め方（賞金・学生向け支援金・クラウドファンディング）
// for: { univ:[...], pref:[...] }（どちらかに当てはまれば出す）／ なし＝全員
// ============================================================
DATA.studentMoney = {
  contests: [
    { id: "dvc", for: { univ: ["doshisha"] }, name: "Doshisha Venture Contest（同志社大学）",
      prize: "グランプリ賞金20万円（2025年度）",
      who: "同志社大学の学生（個人・グループ）。決勝の時点でまだ起業していないことが条件",
      when: "2025年度（第1回）はエントリー9月29日〜10月17日、決勝12月19日",
      what: "同志社最大のビジネスプランコンテスト。分野は問わない。2次審査を通ると、ブラッシュアップ講座がある。",
      url: "https://rd.doshisha.ac.jp/files/liais/page/DVCflyer_2025.pdf", checked: "2026-12-20", official: true },
    { id: "ksu_contest", for: { univ: ["ksu"] }, name: "イノベーションセンターのビジネスコンテスト（京都産業大学）",
      prize: "賞金（支援金）あり（金額は募集要項で）",
      who: "京都産業大学の学部生（個人・グループ）",
      when: "2025年度は2026年2月17日開催（応募締切2月2日）",
      what: "学部生向けのビジネスアイデアのコンテスト。審査員の前で8分間プレゼンする。",
      url: "https://www.kyoto-su.ac.jp/mt_uploads/c893da3c7f6f363c59c5fdfb8a903d1391c5664c.pdf", checked: "2026-12-20", official: true },
    { id: "kindai_bizcon", for: { univ: ["kindai"] }, name: "近大ビジコン（近畿大学 KINCUBA）",
      prize: "賞金総額450万円超（2025年度）",
      who: "近畿大学の学生など（詳しくは募集要項で）",
      when: "毎年12月ごろ（2025年度は12月10日）",
      what: "近畿大学の起業支援プログラム「KINCUBA」のビジネスコンテスト。",
      url: "https://www.kindai.ac.jp/campus-life/guide/ceremony/entrance/special/pdf/guidance_1.pdf", checked: "2026-12-03", official: true },
    { id: "kg_pitch", for: { univ: ["kwansei"] }, name: "KG PITCH（関西学院大学）",
      prize: "賞の内容は募集要項で",
      who: "関西学院大学の学生",
      when: "2025年度は11月10日応募締切、12月20日最終審査",
      what: "関西学院大学の学生向けピッチコンテスト。",
      url: "https://www.kwansei.ac.jp/shakairenkei/assets/927c695cdc63effe2397cda71a5f3b86.pdf", checked: "2026-12-03", official: true },
    { id: "obucs", for: { pref: ["osaka"], univ: ["kandai", "handai", "omu", "kindai"] }, name: "学生ビジネスプランコンテスト O-BUCs（大阪信用金庫）",
      prize: "最優秀30万円・優秀20万円・夢賞10万円、ファイナリスト全員にシェアオフィス1年無料",
      who: "大阪府内に住む・通う・起業する学生（中高生を除く。条件の細かい組み合わせは募集要項で）",
      when: "毎年夏に募集。2026年度（第5回）は8月16日締切、最終審査11月19日",
      what: "大阪信用金庫が開く学生限定のビジコン。セミファイナリストにはピッチ講座と個別メンタリングがある。",
      url: "https://www.omu.ac.jp/las/jinzai/assets/attachmentfile/attachmentfile-file-71818.pdf", checked: "2026-12-20", official: true },
  ],
  grants: [
    { id: "ryukoku_challenge", for: { univ: ["ryukoku"] }, name: "龍谷チャレンジ（スタートアップ部門）",
      prize: "起業準備の活動費の支援",
      who: "社会の課題などを事業で解決しようとする龍谷大学の学生",
      when: "2026年度は、2026年4月1日〜2027年2月14日の活動が対象",
      what: "学生の自主活動を支援する龍谷大学の制度。",
      url: "https://www.ryukoku.ac.jp/campus_career/activity/data/2026_yoko.pdf", checked: "2026-12-01", official: true },
    { id: "idea_bank_ecp", name: "IDEA BANK Entre-Cross Program（京都中央信用金庫）",
      prize: "採択されると活動費の支援",
      who: "大学生・大学院生・高専生（2026年度は関西から24件の応募）",
      when: "2026年度に開始（次の募集は京都中央信用金庫の発表で確認）",
      what: "学生の研究・技術・アイデアを、企業や地域とつながりながら実践に移すプログラム。全4回のゼミ、ポスター発表、成果発表会で伴走してもらえる。",
      url: "https://www.chushin.co.jp/cms_source/files/20260909242.pdf", checked: "2026-12-20", official: true },
  ],
  crowd: {
    name: "クラウドファンディング（購入型・寄付型）",
    what: "ネットで事業の想いを公開し、共感した人からお金を集める。会社がなくても、個人で始められる。購入型は、お金のお返しに商品やサービスを送る。",
    points: [
      "手数料がかかる。例：READYFORは運営手数料7%＋決済手数料5%（サポートを付けるとさらに5%）。",
      "目標に届かないと全額返金になる方式（All-or-Nothing）と、届かなくても受け取れる方式（All-in）がある。",
      "お返しの商品の原価・送料も考えて、手元にいくら残るかを先に計算する。",
      "集めたお金は収入として税金の申告が必要になることがある（「学生の注意点」タブ）。",
    ],
    gain: "お金だけでなく、最初のお客さんや応援してくれる人が見つかる。売れるかどうかを試す場にもなる。",
    url: "https://www.pref.osaka.lg.jp/documents/12555/readyfor.pdf", checked: "2026-12-20", official: true,
  },
};
DATA.osakaLoan = {
  name: "大阪府 開業・スタートアップ応援資金（制度融資）",
  what: "開業前〜開業後5年未満が対象の大阪府の融資。35歳未満などは金利が0.2%下がる。開業前は、必要なお金の10分の1以上の自己資金が要る。",
  where: "取扱金融機関・大阪信用保証協会・大阪府金融課",
  url: "https://www.pref.osaka.lg.jp/o110080/kinyushien/kaigyo-sien/index.html", checked: "2026-12-20", official: true,
};

// ---- 2026-12-20 追加：2027年に締切がある全国の学生向けビジコンと、関西の学生ピッチ ----
DATA.studentMoney.contests.push(
  { id: "ksp_gp", for: { univ: ["doshisha", "kyodai", "ritsumei", "ryukoku", "kandai", "kwansei", "handai", "omu", "kindai", "kobeu", "konan"] },
    name: "KANSAI STUDENTS PITCH Grand Prix（関西の大学の代表が集まるピッチ）",
    prize: "最優秀賞・優秀賞・オーディエンス賞・企業賞など",
    who: "関西の大学が推薦する学生チーム（直接は応募できない。学内のコンテストで代表に選ばれると出られる）",
    when: "毎年2月ごろ。2026年は2月20日（グランフロント大阪）、18大学が出場",
    what: "関西の大学・行政・産業界が一緒に開く、学生起業家のピッチコンテスト。まずは自分の大学の学内コンテストを目指す（例：関学はKG PITCHのグランプリに出場権）。",
    event: "2026-02-20", months: [2],
    url: "https://www.omu.ac.jp/las/jinzai/assets/attachmentfile/attachmentfile-file-87786.pdf", checked: "2026-12-20", official: true },
);
// 既存の項目に日付（締切・時期）を足す
Object.assign(DATA.studentMoney.contests.find((x) => x.id === "dvc"), { deadline: "2025-10-17", start: "2025-09-29", months: [9, 10] });
Object.assign(DATA.studentMoney.contests.find((x) => x.id === "ksu_contest"), { deadline: "2026-02-02", months: [1, 2] });
Object.assign(DATA.studentMoney.contests.find((x) => x.id === "kindai_bizcon"), { event: "2025-12-10", months: [12] });
Object.assign(DATA.studentMoney.contests.find((x) => x.id === "kg_pitch"), { deadline: "2025-11-10", months: [10, 11] });
Object.assign(DATA.studentMoney.contests.find((x) => x.id === "obucs"), { deadline: "2026-08-16", months: [7, 8] });

// カレンダー：ビジコン・学生向けの資金（大学の起業支援グループにあった重複の2行は外す）
DATA.calendar.groups[2].rows = DATA.calendar.groups[2].rows.filter((r) => !/KG PITCH|近大ビジコン/.test(r.name));
DATA.calendar.groups.push({
  title: "ビジコン・学生向けの資金",
  rows: DATA.studentMoney.contests.map((x) => ({
    name: x.name.replace(/（.*$/, ""), months: x.months || [],
    ...(x.deadline && x.deadline >= "2026-04-01" && x.start ? { r8: [x.start, x.deadline] } : {}),
    note: x.when, url: x.url,
    ...(x.for ? { for: { univs: x.for.univ || [], prefs: x.for.pref || [] } } : {}),
  })),
});
DATA.calendar.checked = "2026-12-20";
// 立命館の学内（全国の学生も応募可）のコンテストは、立命館を選んだ人にだけ出す
DATA.studentMoney.contests.unshift({ id: "rimix", for: { univ: ["ritsumei"] }, name: "学生ベンチャーコンテスト Powered by RIMIX（立命館大学）",
  prize: "賞・副賞あり（内容は募集要項で）", who: "全国の高校生・大学生・大学院生（立命館の学生でなくてもよい）",
  when: "毎年1回。2025年度はエントリー9月1日〜30日、最終審査12月13日",
  what: "立命館大学が2004年から続けているビジネスプランコンテスト。", deadline: "2025-09-30", months: [9],
  url: "https://www.kyushu.meti.go.jp/seisaku/kyosoryoku/oshirase/250327_1_49.pdf", checked: "2026-12-20", official: true });
DATA.calendar.groups[3].rows.unshift({ name: "学生ベンチャーコンテスト Powered by RIMIX", months: [9], note: "2025年度はエントリー9月1日〜30日", url: "https://www.kyushu.meti.go.jp/seisaku/kyosoryoku/oshirase/250327_1_49.pdf", for: { univs: ["ritsumei"], prefs: [] } });
