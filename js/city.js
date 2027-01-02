// ============================================================
//  INIZIO 城市官網：單位、公告、招募、團隊與規章分類都在這裡改
//  規章內容在 docs/ 資料夾（HTML），說明見 docs/README.md
// ============================================================
const UNITS = [
  { icon: "🚑", name: "醫護局", en: "MEDICAL BUREAU", desc: "緊急救護、院內醫療與公共衛生。市民須知、收費標準與員工專區。", href: "ems/" },
  { icon: "🚓", name: "警局",   en: "POLICE DEPARTMENT", desc: "維護城市治安與市民安全。", href: "police/" },
  { icon: "🛠️", name: "車廠", en: "AUTO WORKSHOP", desc: "提供車輛維修、改裝與保養服務，打造專屬於你的座駕。", cardOnly: true },
  { icon: "🍽️", name: "餐廳", en: "RESTAURANT", desc: "供應各式餐點與飲品，為市民提供用餐、交流與休憩的好去處。", cardOnly: true }
  // href 留空會顯示「敬請期待」；cardOnly:true 則是不可點擊的介紹卡
];

// 官網外部連結：填入網址後，首頁按鈕會自動啟用。
const LINKS = {
  discord: "",
  server: ""
};

// 規章分類（順序＝首頁卡片與側邊目錄的順序；name 要和 docs/*.html 的分類一致）
const CATS = [
  { name: "社群與一般規範", icon: "🏛️", desc: "Discord 社群、持槍許可、著裝、公共空間、中立保護區與醫護扮演" },
  { name: "犯罪與搶劫規範", icon: "🚨", desc: "搶劫分級與人數限制、共通鐵則、人質準則與警匪交戰" },
  { name: "幫派與勢力規範", icon: "🏴‍☠️", desc: "幫派人數上限、鬥毆爭奪、街區地盤與警方介入" },
  { name: "城市世界觀",     icon: "🌍", desc: "警局與街區的灰線默契、警方進入街區與物品合法性分級" }
];

const NEWS = [
  { d: "2026-12-13", t: "城市規章與世界觀已公開，請所有市民詳閱「城市規章」", hot: true },
  { d: "2026-12-13", t: "INIZIO 城市官方網站上線，各單位官網請從入口進入" },
  { d: "2026-12-13", t: "醫護局人員招募開跑，歡迎填寫應徵表單" },
  { d: "2026-12-13", t: "警局官網籌備中，敬請期待" }
];

// 招募入口：href 留空會顯示「準備中」
const JOINS = [
  { unit: "醫護局", label: "人員招募應徵表單", href: "https://docs.google.com/forms/d/e/1FAIpQLSePYkFm9gZYrxJL3xX9u2oda2bChwkp9vbJXpzsowY4toR15g/viewform?usp=dialog" },
  { unit: "警局",   label: "人員招募", href: "" }
];

const TEAM = [
  { en: "Owner", zh: "所有者", group: "LEADERSHIP", duties: ["負責伺服器整體營運方向與發展規劃。", "制定及核准伺服器重大制度與管理規範。", "負責核心管理人員的任命、調整及撤換。", "監督各部門工作進度與執行狀況。", "處理重大管理爭議及最終決策。"] },
  { en: "Head Administrator", zh: "首席管理員", group: "MANAGEMENT", duties: ["負責管理團隊的日常運作與人員調度。", "分配管理團隊工作及監督執行進度。", "處理玩家檢舉、違規行為及相關糾紛。", "執行警告、禁言、踢除及封禁等管理處分。", "審核重大違規案件、玩家申訴及管理爭議。", "確保所有管理人員依照伺服器規範執行職務。", "負責管理人員培訓及工作回報。"] },
  { en: "Administrator", zh: "管理員", group: "MANAGEMENT", duties: ["負責維護遊戲內及 Discord 社群秩序。", "處理玩家檢舉、違規行為及相關糾紛。", "協助處理玩家申訴及爭議事件。", "定期巡查遊戲環境與玩家互動狀況。", "記錄管理案件及回報異常問題。"] },
  { en: "Developer", zh: "開發者", group: "DEVELOPMENT", duties: ["負責伺服器插件、遊戲系統及相關功能開發。", "維護現有系統並處理技術問題。", "修復遊戲漏洞及系統異常。", "優化伺服器效能與玩家遊戲體驗。", "負責資料庫結構及相關技術維護。", "協助管理團隊處理技術相關問題。", "負責系統更新、測試及版本管理。"] },
  { en: "Interviewer", zh: "面試官", group: "COMMUNITY", duties: ["負責白名單申請審核。", "執行新玩家面試。", "確認玩家對 RP 規則的理解。", "提供新玩家入門指引。", "將爭議性申請交由管理員複核。"] },
  { en: "Citizen Advisor", zh: "市民顧問", group: "COMMUNITY", duties: ["收集市民對遊戲的意見。", "針對經濟、職業、犯罪等制度提出建議。", "協助管理團隊了解玩家需求。", "參與遊戲制度討論。", "回報影響玩家體驗的問題。"] },
  { en: "Graphic Designer", zh: "美術設計師", group: "DESIGN", duties: ["負責伺服器品牌形象及視覺設計。", "製作官方宣傳海報、活動素材及公告圖片。", "協助各部門製作所需的視覺素材。", "管理及整理官方設計資源。"] },
  { en: "Web Designer", zh: "網頁設計師", group: "DIGITAL", duties: ["負責官方網站的版面設計與維護。", "規劃網站介面及使用者操作體驗。", "更新官方網站公告與相關資訊。", "確保網站於不同裝置上的顯示效果。", "協助規劃及改善網站功能。", "與開發團隊協調網站技術需求。"] }
];

// ---------------- 程式 ----------------
const FILE_HINT = '規章資料無法直接雙擊 index.html 開啟。請改用 GitHub Pages，或在專案資料夾執行「python3 -m http.server」後開啟 http://localhost:8000';
const app = Vue.createApp({
  data() {
    return { units: UNITS, news: NEWS, joins: JOINS, team: TEAM, cats: CATS, links: LINKS, scrolled: false, prog: 0,
             page: 'home', docs: [], st: 'idle', err: '', cur: '', q: '', open: false, menuOpen: false };
  },
  computed: {
    catCards() {
      return this.cats.map(c => {
        const list = this.docs.filter(d => d.cat === c.name);
        return { ...c, n: list.length, href: list.length ? '#docs-' + list[0].id : '#docs' };
      });
    },
    groups() {
      const k = this.q.trim().toLowerCase();
      return this.cats.map(c => ({ ...c, items: this.docs.filter(d => d.cat === c.name && (!k || (d.title + d.body).toLowerCase().includes(k))) }))
        .filter(g => g.items.length);
    },
    idx() { return this.docs.findIndex(d => d.id === this.cur); },
    doc() { return this.docs[this.idx >= 0 ? this.idx : 0] || null; },
    prev() { const i = this.idx >= 0 ? this.idx : 0; return i > 0 ? this.docs[i - 1] : null; },
    next() { const i = this.idx >= 0 ? this.idx : 0; return i < this.docs.length - 1 ? this.docs[i + 1] : null; },
    blocks() { return this.doc ? parseBlocks(this.doc.body) : []; }
  },
  methods: {
    onScroll() {
      const y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
      this.scrolled = y > 60; this.prog = h > 0 ? Math.min(100, y / h * 100) : 0;
    },
    backToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const frame = this.$refs.rulebookFrame;
      if (this.page === 'docs' && frame && frame.contentWindow) {
        frame.contentWindow.scrollTo({ top: 0, behavior: 'smooth' });
      }
      const worldviewFrame = this.$refs.worldviewFrame;
      if (this.page === 'worldview' && worldviewFrame && worldviewFrame.contentWindow) {
        worldviewFrame.contentWindow.scrollTo({ top: 0, behavior: 'smooth' });
      }
      const faqFrame = this.$refs.faqFrame;
      if (this.page === 'faq' && faqFrame && faqFrame.contentWindow) {
        faqFrame.contentWindow.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    route() {
      const h = location.hash.slice(1);
      this.menuOpen = false;
      if (h === 'docs' || h.startsWith('docs-')) {
        this.page = 'docs'; this.cur = h.slice(5); this.open = false; window.scrollTo(0, 0);
      } else if (h === 'worldview') {
        this.page = 'worldview'; this.open = false; window.scrollTo(0, 0);
      } else if (h === 'faq') {
        this.page = 'faq'; this.open = false; window.scrollTo(0, 0);
      } else if (h === 'team') {
        this.page = 'team'; this.open = false; window.scrollTo(0, 0);
      } else {
        const was = this.page; this.page = 'home';
        setTimeout(() => {
          const el = h && document.getElementById(h);
          el ? el.scrollIntoView({ behavior: 'smooth' }) : (was !== 'home' && window.scrollTo(0, 0));
        }, was !== 'home' ? 380 : 0);
      }
    },
    async loadDocs() {
      this.st = 'loading'; this.err = '';
      try {
        const get = async u => { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error(u + '（' + r.status + '）'); return r; };
        const list = await (await get('docs/index.json')).json();
        const texts = await Promise.all(list.map(f => get('docs/' + encodeURIComponent(f)).then(r => r.text())));
        this.docs = texts.map((t, i) => parseDocHtml(t, list[i]));
        this.st = 'ok';
      } catch (e) {
        this.st = 'err';
        this.err = location.protocol === 'file:' ? FILE_HINT : '讀取失敗：' + e.message;
      }
    }
  },
  mounted() {
    window.addEventListener('scroll', this.onScroll, { passive: true }); this.onScroll();
    window.addEventListener('hashchange', this.route);
    this.route(); this.loadDocs();
  }
});
registerRich(app);
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 })
  : null;
app.directive('reveal', {
  mounted(el, b) {
    el.classList.add('rv');
    if (typeof b.value === 'number') el.style.setProperty('--d', b.value * 90 + 'ms');
    io ? io.observe(el) : el.classList.add('in');
  }
});
app.mount('#app');
