// 起動・ルーター。画面は js/screens/<name>.js（export default { title, render(el, arg) }）を遅延読込。
import { load, restoreIfEmpty, get } from "./core/store.js";
import { char } from "./core/chars.js";
import { applyHud } from "./core/hud.js";
import { icon } from "./ui/icons.js";

export const NAV = [
  { grp: "学ぶ" },
  { r: "home", t: "ホーム", ic: "⌂" },
  { r: "today", t: "今日の学習", ic: "☀" },
  { r: "course", t: "コース（解説スライド）", ic: "▶" },
  { r: "search", t: "検索", ic: "⌕" },
  { r: "explore", t: "体験型学習エリア", ic: "✦" },
  { r: "lab3d", t: "3Dシミュレーション", ic: "◈" },
  { r: "units", t: "単元別学習", ic: "☰" },
  { r: "kmap", t: "知識ネットワーク", ic: "⌘" },
  { grp: "解く" },
  { r: "practice", t: "実戦問題演習", ic: "✎" },
  { r: "weak", t: "苦手克服", ic: "⚑" },
  { r: "cards", t: "暗記カード", ic: "▤" },
  { r: "diag", t: "思考診断", ic: "⚕" },
  { r: "daimon", t: "大問別対策", ic: "▦" },
  { r: "mock", t: "模試モード", ic: "⏱" },
  { grp: "ふり返る" },
  { r: "records", t: "学習記録", ic: "☷" },
  { r: "dash", t: "習熟度ダッシュボード", ic: "◔" },
  { r: "analysis", t: "教材分析結果", ic: "⌕" },
  { r: "account", t: "アカウント（ログイン）", ic: "☺" },
  { r: "settings", t: "設定", ic: "⚙" },
];
const TABS = ["home", "today", "search", "explore", "practice", "menu"];

function navHTML(cur) {
  return NAV.map(n => n.grp ? `<div class="grp">${n.grp}</div>` : `<a href="#/${n.r}" ${n.r === cur ? 'aria-current="page"' : ""}><span class="ic" aria-hidden="true">${icon(n.r, 20)}</span>${n.t}</a>`).join("");
}
function tabsHTML(cur) {
  return TABS.map(r => r === "menu" ? `<button id="menuBtn" aria-label="すべてのメニュー"><span class="ic">${icon("menu")}</span>メニュー</button>`
    : (n => `<a href="#/${r}" ${r === cur ? 'aria-current="page"' : ""}><span class="ic" aria-hidden="true">${icon(r)}</span>${n.t.replace("体験型学習エリア", "体験").replace("実戦問題演習", "演習").replace("今日の学習", "今日")}</a>`)(NAV.find(x => x.r === r))).join("");
}

let current = null;
async function route() {
  window.__prevHash = window.__curHash || ""; window.__curHash = location.hash;
  const [r0, ...rest] = (location.hash.replace(/^#\/?/, "") || "home").split("/");
  const r = r0 || "home", arg = rest.map(decodeURIComponent).join("/");
  document.getElementById("nav").innerHTML = navHTML(r);
  document.getElementById("tabbar").innerHTML = tabsHTML(r);
  document.getElementById("menuBtn").onclick = () => document.getElementById("side").classList.toggle("open");
  document.getElementById("side").classList.remove("open");
  const view = document.getElementById("view");
  if (current && current.destroy) { try { current.destroy(); } catch {} }
  current = null;
  view.innerHTML = `<p class="muted">読み込み中…</p>`;
  try {
    const mod = await import(`./screens/${r}.js`);
    view.innerHTML = ""; view.classList.remove("vin"); void view.offsetWidth; view.classList.add("vin");
    const scr = mod.default;
    document.title = (scr.title || "情報Ⅰラボ") + " | 情報Ⅰラボ";
    current = (await scr.render(view, arg)) || null;
  } catch (e) {
    console.error(e);
    view.innerHTML = `<h1>${(NAV.find(n => n.r === r) || {}).t || r}</h1><div class="callout warm">この画面はまだ作っている途中です。</div><p class="muted" style="font-size:12px">${String(e.message || e).replace(/</g, "&lt;")}</p>`;
  }
  view.focus({ preventScroll: true }); window.scrollTo(0, 0);
}

export function toast(msg, ms = 2200) {
  const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), ms);
}

(async function boot() {
  await restoreIfEmpty(); load();
  const s = get().settings;
  document.documentElement.style.setProperty("--scale", s.fontScale || 1);
  if (s.theme) document.documentElement.dataset.theme = s.theme;
  document.getElementById("brandChar").appendChild(char("guide", { size: 34, mood: "happy" }));
  applyHud();
  import("./core/sync.js").then(m => m.Sync.init()).catch(() => {});
  addEventListener("hashchange", route); route();
  // 手が空いたときに重いデータを先読み（画面を切り替えたときにすぐ出る）
  const idle = window.requestIdleCallback || (f => setTimeout(f, 1200));
  idle(() => { import("../data/knowledge.js").catch(() => {}); import("../data/sim_meta.js").catch(() => {}); idle(() => import("../data/questions/index.js").then(m => m.allQuestions()).catch(() => {})); });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    const had = !!navigator.serviceWorker.controller, t0 = Date.now();
    navigator.serviceWorker.register("sw.js").then(r => r.update()).catch(() => {});
    // 新しい版が入ったら：開いた直後なら自動で再読み込み、使用中なら案内だけ出す
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!had) return;
      if (Date.now() - t0 < 6000) location.reload();
      else { const t = document.createElement("button"); t.className = "toast"; t.style.cursor = "pointer"; t.textContent = "新しい版があります。タップで更新"; t.onclick = () => location.reload(); document.body.appendChild(t); }
    });
  }
})();
