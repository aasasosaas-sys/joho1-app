// UI比較実験室：同じ注文タスクを複数のUIで行い、操作時間・クリック数・誤操作・迷いを計測して比べる。
// UIは自分で作り変えて再実験できる。コントラスト比（WCAGの式）・色覚の見え方（近似）・ユニバーサルデザインの原則も扱う。
// ※スマホ画面の中の色は「実験対象の架空アプリのデザイン」なので、テーマ変数ではなく固定色で描く（コントラスト比を正確に計算するため）。
import { createStage, tween } from "../core/stage.js";
import { stat } from "../core/hud.js";
import { char } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";

export const meta = {
  id: "design-uilab", title: "UI比較実験室：使いやすさを測って比べる", unit: { major: "情報デザイン", middle: "インタフェースとユニバーサルデザイン" },
  knowledge: ["k-ui", "k-usability", "k-accessibility", "k-universal-design", "k-color-barrier-free", "k-signifier", "k-ui-target-size", "k-ui-feedback", "k-ui-consistency", "k-contrast-ratio", "k-usability-test"], level: 2, threeD: false,
  summary: "架空の学食アプリで同じ注文を3種類のUIで行い、操作時間・クリック数・誤操作・迷いを計測する。ボタンの大きさ、コントラスト、フィードバック、一貫性などを自分で変えて、数値がどう変わるかを確かめる。",
};

// ---------- 色・コントラスト（WCAG 2.x の相対輝度とコントラスト比） ----------
const lin = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const unlin = v => { v = Math.max(0, Math.min(1, v)); return Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)); };
export const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
export const ratio = (a, b) => { const L1 = lum(a), L2 = lum(b); return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05); };
const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgb2hex = c => "#" + c.map(v => v.toString(16).padStart(2, "0")).join("");
// 色覚の見え方の近似（Machado ほか 2009 の行列, 重症度1.0, 線形RGBに適用）
const CVD = {
  p: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  d: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
};
const simCVD = (rgb, k) => { if (!CVD[k]) return rgb; const l = rgb.map(lin); return CVD[k].map(row => unlin(row[0] * l[0] + row[1] * l[1] + row[2] * l[2])); };

// ---------- 架空アプリのデータ ----------
const MENU = [
  { n: "きつねうどん", c: "麺類", p: 330 }, { n: "醤油ラーメン", c: "麺類", p: 380 }, { n: "担々麺", c: "麺類", p: 420, so: true },
  { n: "カレーライス", c: "丼・カレー", p: 350 }, { n: "カツカレー", c: "丼・カレー", p: 450, so: true }, { n: "からあげ丼", c: "丼・カレー", p: 400 },
  { n: "親子丼", c: "丼・カレー", p: 380 }, { n: "日替わり定食", c: "定食・サラダ", p: 450 }, { n: "サラダセット", c: "定食・サラダ", p: 300, so: true },
];
const MESSY = [5, 0, 4, 8, 3, 7, 1, 6, 2]; // 「ばらばら」配置の並び
const PAYS = ["学生証", "現金", "電子マネー"];
const TASKS = [
  { item: "カレーライス", size: "大盛り", pay: "学生証" }, { item: "きつねうどん", size: "並", pay: "電子マネー" },
  { item: "からあげ丼", size: "大盛り", pay: "現金" }, { item: "醤油ラーメン", size: "並", pay: "学生証" }, { item: "日替わり定食", size: "大盛り", pay: "電子マネー" },
];
const ICON = {
  学生証: `<svg viewBox="0 0 24 24" width="1.6em" height="1.6em" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="11" r="2.4" fill="currentColor"/><path d="M13 10h6M13 14h5M5 16h6" stroke="currentColor" stroke-width="1.6"/></svg>`,
  現金: `<svg viewBox="0 0 24 24" width="1.6em" height="1.6em" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 7l4 5 4-5M12 12v6M8.5 13h7M8.5 16h7" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>`,
  電子マネー: `<svg viewBox="0 0 24 24" width="1.6em" height="1.6em" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 8q2-2 4 0M9 11q3-3 6 0" stroke="currentColor" stroke-width="1.6" fill="none"/><circle cx="12" cy="18" r="1.2" fill="currentColor"/></svg>`,
};

// ---------- UIの設定（プリセット） ----------
const PRESETS = {
  A: { name: "UI-A 詰め込み型", fg: 120, fs: 11, bh: 22, gap: 1, fb: false, tidy: false, prio: false, cons: false, nav: false, colorOnly: false, iconOnly: false },
  C: { name: "UI-C 見た目重視型", fg: 178, fs: 13, bh: 40, gap: 12, fb: false, tidy: true, prio: false, cons: true, nav: false, colorOnly: true, iconOnly: true },
  B: { name: "UI-B ユニバーサルデザイン型", fg: 34, fs: 16, bh: 48, gap: 10, fb: true, tidy: true, prio: true, cons: true, nav: true, colorOnly: false, iconOnly: false },
};
const ORDER = ["A", "C", "B"];
const HES = 2000;   // 迷い：操作の間が2秒を超えて止まっている時間
const SIG = 7;      // 指のぶれ：押した位置が 平均0・標準偏差7px の正規分布でずれるモデル
const SHORTEST = 5; // 最短クリック数（料理→サイズ→次へ→支払い→確定）

const CSS = `
.uil-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}
.uil-ph{width:300px;height:540px;border:10px solid #23262d;border-radius:28px;background:#fff;overflow:hidden;position:relative;font-family:system-ui,"Hiragino Sans","Yu Gothic UI",sans-serif;line-height:1.35;box-shadow:0 2px 10px rgba(0,0,0,.18);touch-action:manipulation}
.uil-scr{position:absolute;inset:0;display:flex;flex-direction:column}
.uil-hd{padding:7px 10px;background:#f2f2f2;border-bottom:1px solid #ddd;font-weight:700;display:flex;justify-content:space-between;align-items:center;gap:6px}
.uil-steps{display:flex;gap:3px;font-size:.78em;font-weight:400}
.uil-steps span{padding:0 5px;border-radius:9px;background:#e4e4e4}.uil-steps span.on{background:#0b5cad;color:#fff}
.uil-bd{flex:1;overflow:auto;padding:8px 10px;display:flex;flex-direction:column}
.uil-h{font-weight:700;margin:.3em 0 .15em;font-size:.92em}
.uil-b{min-height:var(--bh);border:1px solid #c9c9c9;background:#f7f7f7;color:inherit;border-radius:6px;padding:2px 8px;font:inherit;cursor:pointer;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:6px;margin:0}
.uil-grid{display:grid;grid-template-columns:repeat(3,1fr)}
.uil-grid .uil-b{justify-content:flex-start;padding:0 4px;line-height:1.1;white-space:nowrap;overflow:hidden;gap:3px}
.uil-row{display:flex}.uil-row>.uil-b{flex:1;justify-content:center}
.uil-ft{display:flex;padding:8px 10px;border-top:1px solid #ddd}.uil-ft>.uil-b{flex:1;justify-content:center}
.uil-ph.prio .uil-b.pri{background:#0b5cad;color:#fff;border-color:#0b5cad;font-weight:700}
.uil-ph.fb .uil-b.sel{outline:3px solid #0b5cad;outline-offset:-3px;background:#e3efff}
.uil-ph.fb .uil-b.sel::before{content:"✓";font-weight:700;color:#0b5cad}
.uil-ph.fb .uil-b:active{filter:brightness(.88)}
.uil-tag{font-size:.78em;background:#5c5c5c;color:#fff;border-radius:4px;padding:0 4px;white-space:nowrap}
.uil-so{opacity:.55;background:#eee}
.uil-msg{background:#fff4d6;color:#5a3d00;border:1px solid #e0b44c;border-radius:6px;padding:4px 8px;margin:4px 0}
.uil-sum{background:#eef5ff;color:#123;border-radius:6px;padding:6px 8px;margin:6px 0}
.uil-cover{position:absolute;inset:0;background:rgba(20,24,31,.62);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;gap:8px;font-size:15px}
.uil-dot{position:absolute;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:2px solid #e84393;background:rgba(232,67,147,.25);pointer-events:none}
.uil-task{border:1px solid var(--line);background:var(--surface);border-radius:10px;padding:8px 12px;font-size:14.5px;max-width:320px;width:100%}
.uil-tbl{width:100%;border-collapse:collapse;font-size:13.5px}
.uil-tbl th,.uil-tbl td{border-bottom:1px solid var(--line);padding:5px 6px;text-align:center}
.uil-tblw .uil-tbl th,.uil-tblw .uil-tbl td{white-space:nowrap}
.uil-tbl th:first-child,.uil-tbl td:first-child{text-align:left}
.uil-tblw{overflow-x:auto}
.uil-sw{display:flex;gap:8px;flex-wrap:wrap}
.uil-sw>div{flex:1;min-width:92px;border:1px solid var(--line);border-radius:8px;padding:8px;text-align:center;font-size:13px}
.uil-tg{display:flex;align-items:center;gap:8px;min-height:44px;font-size:14px;cursor:pointer}
.uil-tg input{width:22px;height:22px;accent-color:var(--accent)}
.uil-ctl{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.uil-ctl .btn{min-height:44px}
`;

// 乱数（シード付き。100回テストの結果を毎回同じにするため）
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gauss = r => { let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const f1 = n => (Math.round(n * 10) / 10).toFixed(1);

export function mount(el, ctx = {}) {
  let dead = false;
  const style = document.createElement("style"); style.textContent = CSS; document.head.appendChild(style);
  const runs = [];               // 計測結果
  let custom = { ...PRESETS.B, name: "自作UI" };
  let cur = null;                // 計測中の状態
  let previewP = PRESETS.A, cvd = "n", jitter = true, liveRand = Math.random;

  el.innerHTML = `<div class="eyebrow">体験 · 情報デザイン</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ---------- 実験室（スマホ＋お題＋ボタン） ----------
  const lab = document.createElement("div"); lab.className = "panel"; left.appendChild(lab);
  lab.innerHTML = `<h3 style="margin-top:0">実験室：架空の学食アプリ「さくら食堂」で注文する</h3>
    <div class="uil-wrap">
      <div class="uil-task" aria-live="polite"></div>
      <div class="uil-ph" role="application" aria-label="実験用の架空アプリ画面"><div class="uil-scr"></div></div>
      <div class="mono" data-o="timer" style="font-size:14px;color:var(--ink2)">　</div>
      <div class="uil-ctl">
        ${ORDER.map(k => `<button class="btn sm" data-run="${k}">${PRESETS[k].name.split(" ")[0]} で測る</button>`).join("")}
        <button class="btn sm ghost" data-run="X" disabled>自作UIで測る</button>
      </div>
      <div class="row" style="justify-content:center">
        <label class="uil-tg"><input type="checkbox" data-k="jitter" checked> 指で押すときのずれを再現</label>
        <label class="field" style="margin:0">見え方 <select data-k="cvd" aria-label="色の見え方"><option value="n">通常</option><option value="p">1型（P型）色覚の近似</option><option value="d">2型（D型）色覚の近似</option></select></label>
      </div>
    </div>`;
  const ph = lab.querySelector(".uil-ph"), scr = lab.querySelector(".uil-scr"), taskEl = lab.querySelector(".uil-task"), timerEl = lab.querySelector('[data-o="timer"]');
  // 色覚シミュレーション用フィルタ（線形RGBで行列をかける）
  const filt = document.createElementNS("http://www.w3.org/2000/svg", "svg"); filt.setAttribute("width", 0); filt.setAttribute("height", 0); filt.style.position = "absolute";
  filt.innerHTML = ["p", "d"].map(k => `<filter id="uil-cvd-${k}" color-interpolation-filters="linearRGB"><feColorMatrix type="matrix" values="${CVD[k].map(r => r.join(" ") + " 0 0").join(" ")} 0 0 0 1 0"/></filter>`).join("");
  lab.appendChild(filt);

  // ---------- 画面の描画 ----------
  function applyP(P) {
    ph.style.setProperty("--bh", P.bh + "px");
    ph.style.color = `rgb(${P.fg},${P.fg},${P.fg})`; ph.style.fontSize = P.fs + "px";
    ph.classList.toggle("fb", P.fb); ph.classList.toggle("prio", P.prio);
    ph.style.filter = cvd === "n" ? "" : `url(#uil-cvd-${cvd})`;
  }
  const B = (act, html, cls = "", extra = "") => `<button class="uil-b ${cls}" data-act="${act}" ${extra}>${html}</button>`;
  function screenHTML(P, S) {
    const g = `gap:${P.gap}px`;
    const steps = P.nav ? `<div class="uil-steps">${["メニュー", "サイズ", "支払い"].map((t, i) => `<span class="${["menu", "opt", "pay"].indexOf(S.scr) === i ? "on" : ""}">${i + 1}${t}</span>`).join("")}</div>` : "";
    const hd = `<div class="uil-hd"><span>さくら食堂</span>${steps}</div>`;
    const sec = (lbl, nm) => { // 「次へ」系と「戻る」系の並び。一貫性がないと画面ごとに入れ替わり、名前も変わる
      const swap = !P.cons && S.scr === "pay";
      const a = B("next", nm, "pri"), b = B("back", lbl);
      return `<div class="uil-ft" style="${g}">${swap ? a + b : b + a}</div>`;
    };
    if (S.scr === "menu") {
      const it = m => {
        const status = m.so ? (P.colorOnly ? "" : `<span class="uil-tag">売り切れ</span>`) : "";
        const col = P.colorOnly ? `style="color:${m.so ? "#d32f2f" : "#2e7d32"}"` : "";
        if (!P.tidy) return B("item:" + m.n, `<span ${col}>${m.n}</span>${m.so && !P.colorOnly ? `<span class="uil-tag">売切</span>` : ""}`, m.so && !P.colorOnly ? "uil-so" : ""); // 詰め込み型：1行に押し込み、価格は省略
        return B("item:" + m.n, `<span ${col}>${m.n}</span><span style="font-size:.85em">${m.p}円 ${status}</span>`, m.so && !P.colorOnly ? "uil-so" : "");
      };
      let body;
      if (P.tidy) { const cats = [...new Set(MENU.map(m => m.c))]; body = cats.map(c => `<div class="uil-h">${c}</div><div style="display:flex;flex-direction:column;${g}">${MENU.filter(m => m.c === c).map(it).join("")}</div>`).join(""); }
      else body = `<div class="uil-grid" style="${g}">${MESSY.map(i => it(MENU[i])).join("")}</div>`;
      const legendColor = P.colorOnly ? `<div style="font-size:.8em;margin-top:6px">緑：注文できます　赤：売り切れ</div>` : "";
      return hd + `<div class="uil-bd">${P.nav || P.tidy ? `<div class="uil-h" style="font-size:1.05em">ご注文の料理を選んでください</div>` : ""}${body}${legendColor}${S.msg ? `<div class="uil-msg">${S.msg}</div>` : ""}</div>`;
    }
    if (S.scr === "opt") {
      const sz = ["並", "大盛り"].map(s => B("size:" + s, s + (s === "大盛り" ? " ＋50円" : ""), S.size === s ? "sel" : "")).join("");
      return hd + `<div class="uil-bd"><div class="uil-h" style="font-size:1.1em">${S.item}</div>
        ${P.tidy ? `<div class="uil-h">サイズ</div>` : ""}<div class="uil-row" style="${g}">${sz}</div>
        ${P.tidy ? `<div class="uil-h">数量</div>` : ""}<div class="uil-row" style="${g};align-items:center">${B("qty:-", "−")}<span style="flex:1;text-align:center;font-weight:700">${S.qty}</span>${B("qty:+", "＋")}</div>
        ${S.msg ? `<div class="uil-msg">${S.msg}</div>` : ""}</div>` + sec(P.nav ? "← 戻る" : "取り消し", P.cons ? "次へ" : "OK");
    }
    if (S.scr === "pay") {
      const ps = PAYS.map(p => B("pay:" + p, P.iconOnly ? `<span style="margin:auto">${ICON[p]}</span>` : `${ICON[p]}<span style="flex:1">${p}</span>`, S.pay === p ? "sel" : "", `aria-label="${p}"`)).join("");
      const sum = P.fb ? `<div class="uil-sum">注文内容：${S.item}（${S.size || "サイズ未選択"}）× ${S.qty}<br>支払い：${S.pay || "未選択"}</div>` : "";
      return hd + `<div class="uil-bd">${P.tidy ? `<div class="uil-h">お支払い方法</div>` : ""}<div style="display:flex;flex-direction:column;${g}">${ps}</div>${sum}${S.msg ? `<div class="uil-msg">${S.msg}</div>` : ""}</div>` + sec("取り消し", P.cons ? "注文を確定" : "決定");
    }
    // done
    return hd + `<div class="uil-bd" style="justify-content:center;text-align:center"><div style="font-size:1.2em;font-weight:700">ご注文を受け付けました</div><div>受付番号 ${S.no}</div>
      ${P.fb ? `<div class="uil-sum">${S.item}（${S.size}）× ${S.qty} ／ ${S.pay}</div>` : ""}</div>`;
  }
  function render(P, S, cover) {
    applyP(P);
    scr.innerHTML = screenHTML(P, S) + (cover ? `<div class="uil-cover">${cover}</div>` : "");
    if (cur && !cover && !cur.run.rects[S.scr]) cur.run.rects[S.scr] = acts();
  }
  function acts() { // 画面上のボタンの位置（スマホ画面に対する割合）
    const R = scr.getBoundingClientRect();
    return [...scr.querySelectorAll("[data-act]")].map(b => { const r = b.getBoundingClientRect(); return { act: b.dataset.act, x: (r.left - R.left) / R.width, y: (r.top - R.top) / R.height, w: r.width / R.width, h: r.height / R.height }; });
  }
  function hudU() {
    const P = cur ? cur.P : previewP, r = cur ? cur.run : runs[runs.length - 1], m = r ? metrics(r) : null;
    stat("計測した回数", runs.length + " 回"); stat("画面のUI", P.name);
    stat("ボタンの高さ / 間隔", P.bh + " px / " + P.gap + " px"); stat("文字のコントラスト比", ratio([P.fg, P.fg, P.fg], [255, 255, 255]).toFixed(2) + " : 1");
    stat("操作時間", r ? (cur ? "計測中 " : "") + f1((cur ? performance.now() - r.t0 : r.tEnd) / 1000) + " 秒" : "—");
    stat("クリック（最短 " + SHORTEST + "）", r ? r.clicks.length + " 回" : "—"); stat("誤操作", m ? m.err + " 回" : "—"); stat("何もない所を押した", m ? m.none + " 回" : "—");
  }
  function preview(P, msg) { previewP = P; queueMicrotask(hudU); render(P, { scr: "menu", qty: 1 }, msg || `<b>${P.name}</b><div>下のボタンで計測を始めます</div>`); taskEl.innerHTML = `<b>お題</b>：計測を始めると表示されます`; delete taskEl.dataset.item; }

  // ---------- 計測 ----------
  function start(key) {
    if (cur) return;
    const P = key === "X" ? { ...custom } : PRESETS[key];
    const task = TASKS[runs.length % TASKS.length];
    const S = { scr: "menu", item: null, size: null, qty: 1, pay: null, msg: "" };
    cur = { P, S, task, run: { key, name: key === "X" ? `自作UI ${runs.filter(r => r.key === "X").length + 1}` : P.name, P: { ...P }, task, clicks: [], rects: {}, t0: performance.now() } };
    taskEl.innerHTML = `<b>お題</b>：<b>${task.item}</b> を <b>${task.size}</b> で1つ、支払いは <b>${task.pay}</b>`;
    Object.assign(taskEl.dataset, task);
    lab.querySelectorAll("[data-run]").forEach(b => b.disabled = true);
    render(P, S);
    const t = setInterval(() => { if (!cur || dead) return clearInterval(t); timerEl.textContent = `計測中 ${f1((performance.now() - cur.run.t0) / 1000)} 秒 ・ クリック ${cur.run.clicks.length} 回`; hudU(); }, 100);
    simEvent(meta.id, "operate", { k: "start", ui: key });
  }
  ph.addEventListener("click", e => {
    if (!cur) return;
    e.preventDefault();
    const R = scr.getBoundingClientRect();
    let x = e.clientX, y = e.clientY, target;
    if (e.detail > 0 && jitter) { x += gauss(liveRand) * SIG; y += gauss(liveRand) * SIG; }
    if (e.detail > 0) target = [...scr.querySelectorAll("[data-act]")].find(b => { const r = b.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
    else { target = e.target.closest("[data-act]"); if (target) { const r = target.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; } }
    if (e.detail > 0) { const d = document.createElement("div"); d.className = "uil-dot"; d.style.left = (x - R.left) + "px"; d.style.top = (y - R.top) + "px"; scr.appendChild(d); setTimeout(() => d.remove(), 600); }
    const kind = act(target ? target.dataset.act : null);
    cur.run.clicks.push({ t: performance.now() - cur.run.t0, scr: cur.lastScr, nx: (x - R.left) / R.width, ny: (y - R.top) / R.height, kind, act: target ? target.dataset.act : "" });
    if (cur.S.scr === "done") finish(); else render(cur.P, cur.S);
    hudU();
  });
  // 1回のクリックを判定して状態を進める。戻り値: ok / err（誤操作） / back（戻る） / none（何もない所）
  function act(a) {
    const { S, P, task } = cur; cur.lastScr = S.scr; S.msg = "";
    if (!a) return "none";
    const [k, v] = a.split(":");
    if (S.scr === "menu" && k === "item") {
      const m = MENU.find(x => x.n === v);
      if (m.so) { if (P.fb) S.msg = `「${v}」は売り切れです`; return "err"; }
      Object.assign(S, { scr: "opt", item: v, size: null, qty: 1 }); return v === task.item ? "ok" : "err";
    }
    if (S.scr === "opt") {
      if (k === "size") { S.size = v; return v === task.size && S.item === task.item ? "ok" : "err"; }
      if (k === "qty") { S.qty = Math.max(1, Math.min(9, S.qty + (v === "+" ? 1 : -1))); return S.qty === 1 ? "ok" : "err"; }
      if (k === "back") { Object.assign(S, { scr: "menu" }); return "back"; }
      if (k === "next") { if (!S.size) { if (P.fb) S.msg = "サイズを選んでください"; return "err"; } S.scr = "pay"; S.pay = null; return S.item === task.item && S.size === task.size && S.qty === 1 ? "ok" : "err"; }
    }
    if (S.scr === "pay") {
      if (k === "pay") { S.pay = v; return v === task.pay ? "ok" : "err"; }
      if (k === "back") { Object.assign(S, { scr: "menu", item: null, size: null, pay: null, qty: 1 }); return "back"; }
      if (k === "next") { if (!S.pay) { if (P.fb) S.msg = "支払い方法を選んでください"; return "err"; } S.scr = "done"; S.no = 100 + runs.length * 7 + 3; return S.pay === task.pay ? "ok" : "err"; }
    }
    return "none";
  }
  function finish() {
    const run = cur.run, S = cur.S;
    run.tEnd = performance.now() - run.t0;
    run.correct = S.item === run.task.item && S.size === run.task.size && S.pay === run.task.pay && S.qty === 1;
    Object.assign(run, metrics(run));
    render(cur.P, S); cur = null; runs.push(run); hudU();
    timerEl.textContent = `記録：${f1(run.tEnd / 1000)} 秒・クリック ${run.clicks.length} 回・誤操作 ${run.err} 回`;
    setTimeout(() => { if (dead || cur) return; lab.querySelectorAll("[data-run]").forEach(b => b.disabled = b.dataset.run === "X" && !customOn); preview(previewP, `<b>記録しました</b><div>${run.name}：${f1(run.tEnd / 1000)} 秒</div><div>結果は下の表へ</div>`); }, 1300);
    drawTable(); rebuildSteps(); simEvent(meta.id, "operate", { k: "run", ui: run.key, t: run.tEnd, err: run.err });
    if (run.key === "X") missionRun(run);
  }
  function metrics(run) {
    const ts = [0, ...run.clicks.map(c => c.t)]; let hes = 0, hesN = 0;
    for (let i = 1; i < ts.length; i++) { const gp = ts[i] - ts[i - 1]; if (gp > HES) { hes += gp - HES; hesN++; } }
    return { err: run.clicks.filter(c => c.kind === "err").length, back: run.clicks.filter(c => c.kind === "back").length, none: run.clicks.filter(c => c.kind === "none").length, hes, hesN };
  }
  lab.addEventListener("click", e => { const k = e.target.closest("[data-run]")?.dataset.run; if (k) start(k); });
  lab.addEventListener("change", e => {
    const k = e.target.dataset.k;
    if (k === "jitter") jitter = e.target.checked;
    if (k === "cvd") { cvd = e.target.value; applyP(cur ? cur.P : previewP); drawCalc(); }
    simEvent(meta.id, "operate", { k, v: e.target.value });
  });

  // ---------- 結果の表 ----------
  const res = document.createElement("div"); res.className = "panel"; left.appendChild(res);
  function drawTable() {
    if (!runs.length) { res.innerHTML = `<h3 style="margin-top:0">計測結果</h3><p class="muted">まだ記録がありません。UI-A → UI-C → UI-B の順に測ろう。</p>`; return; }
    const best = k => Math.min(...runs.map(r => r[k]));
    res.innerHTML = `<h3 style="margin-top:0">計測結果（最短クリック数は ${SHORTEST} 回）</h3><div class="uil-tblw"><table class="uil-tbl">
      <tr><th>UI</th><th>操作時間</th><th>クリック数</th><th>誤操作</th><th>迷い</th><th>戻った回数</th><th>注文</th></tr>
      ${runs.map(r => `<tr><td>${r.name}</td><td class="mono">${r.tEnd === best("tEnd") ? "<b>" : ""}${f1(r.tEnd / 1000)}秒${r.tEnd === best("tEnd") ? "</b>" : ""}</td><td class="mono">${r.clicks.length}</td><td class="mono">${r.err}</td><td class="mono">${f1(r.hes / 1000)}秒（${r.hesN}回）</td><td class="mono">${r.back}</td><td>${r.correct ? `<span class="tag ok">正しい</span>` : `<span class="tag ng">お題とちがう</span>`}</td></tr>`).join("")}
    </table></div>
    <p class="muted" style="font-size:12.5px;margin:.5em 0 0">誤操作＝お題に合わないボタン・売り切れ・選ばずに「次へ」などを押した回数。迷い＝操作と操作の間が2秒を超えて止まっていた時間の合計（2秒を超えた分だけ数える）。何もない所を押したクリックもクリック数に含む。</p>`;
  }

  // ---------- 観察：操作の再生・指100回テスト・比較（stage） ----------
  const SW = 720, SH = 380;
  const cv = document.createElement("div"); cv.className = "canvas"; cv.style.marginTop = "var(--gap)"; left.appendChild(cv);
  cv.innerHTML = `<svg viewBox="0 0 ${SW} ${SH}" role="img" aria-label="操作の記録の再生"><g class="v"></g><g class="actor"></g></svg>`;
  const gv = cv.querySelector(".v"), gA = cv.querySelector(".actor");
  const user = char("runner", { size: 40, title: "利用者の操作" }); const ug = document.createElementNS("http://www.w3.org/2000/svg", "g"); ug.appendChild(user); user.setAttribute("x", -20); user.setAttribute("y", -44); gA.appendChild(ug); ug.style.opacity = 0;
  const obs = document.createElement("div"); left.appendChild(obs);
  const lg = document.createElement("div"); lg.className = "legend"; lg.innerHTML = `<b>登場キャラの意味</b>`; const lgr = document.createElement("div"); lgr.className = "lg"; lgr.appendChild(char("runner", { size: 28 }));
  lgr.insertAdjacentHTML("beforeend", `<span><b>利用者</b> … この画面では「あなたの操作の記録」を表す。時間の線の上を、押した時刻の順に進む。止まっている所＝迷った時間</span>`); lg.appendChild(lgr); left.appendChild(lg);
  const KC = { ok: "var(--ok)", err: "var(--ng)", back: "var(--warm)", none: "var(--ink2)" };
  const KL = { ok: "正しい操作", err: "誤操作", back: "戻る・取り消し", none: "何もない所" };

  function miniPhone(x, y, w, h, rects, label) {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="var(--surface2)" stroke="var(--ink2)"/><text x="${x + w / 2}" y="${y - 6}" font-size="13" text-anchor="middle" fill="var(--ink)">${label}</text>`;
    (rects || []).forEach(r => s += `<rect x="${x + r.x * w}" y="${y + r.y * h}" width="${r.w * w}" height="${r.h * h}" fill="var(--surface)" stroke="var(--line)" rx="2"/>`);
    return s;
  }
  function viewReplay(run, upto = Infinity, p = 1) {
    const T = Math.max(run.tEnd, 1000), X0 = 30, X1 = SW - 30, TY = 330, tx = t => X0 + (X1 - X0) * t / T;
    const mw = 110, mh = 198, my = 50, scrs = [["menu", "①メニュー"], ["opt", "②サイズ"], ["pay", "③支払い"]];
    let s = `<text x="20" y="22" font-size="15" font-weight="700" fill="var(--ink)">${run.name} の操作記録（お題：${run.task.item}・${run.task.size}・${run.task.pay}）</text>`;
    scrs.forEach(([k, lb], i) => s += miniPhone(20 + i * (mw + 14), my, mw, mh, run.rects[k], lb));
    run.clicks.forEach((c, i) => {
      if (i >= upto) return; const si = ["menu", "opt", "pay"].indexOf(c.scr); if (si < 0) return;
      const cx = 20 + si * (mw + 14) + c.nx * mw, cy = my + c.ny * mh;
      s += `<circle cx="${cx}" cy="${cy}" r="${i === upto - 1 ? 7 : 5}" fill="${KC[c.kind]}" stroke="var(--surface)" stroke-width="1.5"/>`;
    });
    // 右側：数値
    const rx = 20 + 3 * (mw + 14) + 6;
    s += `<g font-size="14" fill="var(--ink)"><text x="${rx}" y="70">操作時間 <tspan font-weight="700">${f1(run.tEnd / 1000)} 秒</tspan></text><text x="${rx}" y="94">クリック <tspan font-weight="700">${run.clicks.length} 回</tspan>（最短 ${SHORTEST}）</text>
      <text x="${rx}" y="118">誤操作 <tspan font-weight="700" fill="var(--ng)">${run.err} 回</tspan></text><text x="${rx}" y="142">迷い <tspan font-weight="700" fill="var(--warm)">${f1(run.hes / 1000)} 秒</tspan>（${run.hesN} 回）</text>
      <text x="${rx}" y="166">戻った回数 <tspan font-weight="700">${run.back} 回</tspan></text><text x="${rx}" y="190">注文 <tspan font-weight="700" fill="${run.correct ? "var(--ok)" : "var(--ng)"}">${run.correct ? "お題どおり" : "お題とちがう"}</tspan></text></g>`;
    s += Object.keys(KC).map((k, i) => `<circle cx="${rx + 6}" cy="${214 + i * 20}" r="5" fill="${KC[k]}"/><text x="${rx + 16}" y="${219 + i * 20}" font-size="12.5" fill="var(--ink2)">${KL[k]}</text>`).join("");
    // 時間の線
    s += `<line x1="${X0}" x2="${X1}" y1="${TY}" y2="${TY}" stroke="var(--ink2)" stroke-width="2"/><text x="${X0}" y="${TY + 22}" font-size="12" fill="var(--ink2)">0秒</text><text x="${X1}" y="${TY + 22}" font-size="12" text-anchor="end" fill="var(--ink2)">${f1(T / 1000)}秒</text>`;
    const ts = [0, ...run.clicks.map(c => c.t)];
    for (let i = 1; i < ts.length; i++) if (ts[i] - ts[i - 1] > HES && i <= upto) s += `<rect x="${tx(ts[i - 1] + HES)}" y="${TY - 14}" width="${tx(ts[i]) - tx(ts[i - 1] + HES)}" height="28" fill="var(--warm-soft)" stroke="var(--warm)" stroke-dasharray="3 2"/>`;
    run.clicks.forEach((c, i) => { if (i < upto) s += `<line x1="${tx(c.t)}" x2="${tx(c.t)}" y1="${TY - 10}" y2="${TY + 10}" stroke="${KC[c.kind]}" stroke-width="3"/>`; });
    s += `<text x="${X0}" y="${TY - 22}" font-size="12" fill="var(--warm)">点線の枠＝2秒を超えて止まっていた時間（迷い）</text>`;
    gv.innerHTML = s;
    const tt = upto === 0 ? 0 : upto >= run.clicks.length ? run.tEnd : run.clicks[upto - 1].t;
    ug.style.opacity = 1; ug.setAttribute("transform", `translate(${tx(tt)} ${TY - 6})`); void p;
  }
  // 指100回テスト：料理ボタンの真ん中をねらって100回押したとき、ずれ（標準偏差7px）で隣を押す割合
  function tapLayout(P) {
    const holder = document.createElement("div"); holder.style.cssText = "position:absolute;left:-9999px;top:0"; holder.innerHTML = `<div class="uil-ph ${P.fb ? "fb" : ""} ${P.prio ? "prio" : ""}" style="--bh:${P.bh}px;font-size:${P.fs}px"><div class="uil-scr">${screenHTML(P, { scr: "menu", qty: 1 })}</div></div>`;
    document.body.appendChild(holder);
    const s = holder.querySelector(".uil-scr"), R = s.getBoundingClientRect();
    const rects = [...s.querySelectorAll("[data-act]")].map(b => { const r = b.getBoundingClientRect(); return { act: b.dataset.act, x: r.left - R.left, y: r.top - R.top, w: r.width, h: r.height }; });
    holder.remove(); return { rects, W: R.width, H: R.height };
  }
  function tapTest(P, seed = 7) {
    const L = tapLayout(P), r = rng(seed), targets = L.rects.filter(q => q.act.startsWith("item:") && !MENU.find(m => "item:" + m.n === q.act)?.so && q.y + q.h <= L.H); // 画面内に見えている、注文できる料理ボタン
    const taps = []; for (let i = 0; i < 100; i++) {
      const t = targets[i % targets.length], x = t.x + t.w / 2 + gauss(r) * SIG, y = t.y + t.h / 2 + gauss(r) * SIG;
      const hit = L.rects.find(q => x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h);
      taps.push({ x, y, k: hit === t ? "ok" : hit ? "err" : "none" });
    }
    return { L, taps, miss: taps.filter(t => t.k !== "ok").length, wrong: taps.filter(t => t.k === "err").length };
  }
  function viewTaps(list, n = 100) {
    let s = `<text x="20" y="22" font-size="15" font-weight="700" fill="var(--ink)">指100回テスト：料理ボタンの真ん中をねらって押す（ずれ：標準偏差 ${SIG}px）</text>`;
    const colW = SW / list.length;
    list.forEach(({ P, T }, i) => {
      const sc = Math.min(1, (SH - 110) / T.L.H, (colW - 40) / T.L.W), x0 = i * colW + (colW - T.L.W * sc) / 2, y0 = 44;
      s += `<rect x="${x0}" y="${y0}" width="${T.L.W * sc}" height="${T.L.H * sc}" fill="var(--surface2)" stroke="var(--ink2)" rx="8"/>`;
      T.L.rects.forEach(q => s += `<rect x="${x0 + q.x * sc}" y="${y0 + q.y * sc}" width="${q.w * sc}" height="${q.h * sc}" fill="var(--surface)" stroke="var(--line)"/>`);
      T.taps.slice(0, n).forEach(t => s += `<circle cx="${x0 + t.x * sc}" cy="${y0 + t.y * sc}" r="2.6" fill="${KC[t.k]}" opacity=".85"/>`);
      const shown = T.taps.slice(0, n), miss = shown.filter(t => t.k !== "ok").length;
      s += `<text x="${i * colW + colW / 2}" y="${y0 + T.L.H * sc + 22}" font-size="14" text-anchor="middle" font-weight="700" fill="var(--ink)">${P.name}</text>
        <text x="${i * colW + colW / 2}" y="${y0 + T.L.H * sc + 42}" font-size="14" text-anchor="middle" fill="${miss ? "var(--ng)" : "var(--ok)"}">ねらいを外した：${miss} / ${shown.length} 回（うち隣のボタン ${shown.filter(t => t.k === "err").length}）</text>
        <text x="${i * colW + colW / 2}" y="${y0 + T.L.H * sc + 60}" font-size="12" text-anchor="middle" fill="var(--ink2)">ボタンの高さ ${P.bh}px・間隔 ${P.gap}px</text>`;
    });
    gv.innerHTML = s; ug.style.opacity = 0;
  }
  function viewCompare(k = 1) {
    const ms = [["操作時間（秒）", r => r.tEnd / 1000], ["誤操作（回）", r => r.err], ["迷い（秒）", r => r.hes / 1000]];
    let s = `<text x="20" y="22" font-size="15" font-weight="700" fill="var(--ink)">比べる：UIごとの計測結果（お題は毎回少しちがう）</text>`;
    const pw = (SW - 40) / 3;
    ms.forEach(([lb, f], j) => {
      const x0 = 20 + j * pw, mx = Math.max(1e-9, ...runs.map(f)), bw = Math.min(40, (pw - 30) / runs.length - 8);
      s += `<text x="${x0 + pw / 2}" y="50" font-size="14" text-anchor="middle" font-weight="700" fill="var(--ink)">${lb}</text><line x1="${x0 + 8}" x2="${x0 + pw - 8}" y1="300" y2="300" stroke="var(--ink2)"/>`;
      runs.forEach((r, i) => {
        const v = f(r), h = 220 * v / mx * k, x = x0 + 14 + i * (bw + 8);
        s += `<rect x="${x}" y="${300 - h}" width="${bw}" height="${h}" fill="${["var(--ng)", "var(--warm)", "var(--accent)", "var(--info)"][Math.min(3, ["A", "C", "B"].indexOf(r.key) < 0 ? 3 : ["A", "C", "B"].indexOf(r.key))]}" opacity=".85"/>
          <text x="${x + bw / 2}" y="${294 - h}" font-size="12" text-anchor="middle" fill="var(--ink)">${Number.isInteger(v) ? v : f1(v)}</text>
          <text x="${x + bw / 2}" y="318" font-size="11.5" text-anchor="middle" fill="var(--ink2)">${r.key === "X" ? "自" + r.name.replace(/\D/g, "") : r.key}</text>`;
      });
    });
    s += `<text x="20" y="350" font-size="12.5" fill="var(--ink2)">A＝詰め込み型　C＝見た目重視型　B＝ユニバーサルデザイン型　自＝自作UI（棒の上の数字が値）</text>`;
    gv.innerHTML = s; ug.style.opacity = 0;
  }
  const stage = createStage(obs, { reset() { gv.innerHTML = `<text x="${SW / 2}" y="${SH / 2}" font-size="15" text-anchor="middle" fill="var(--ink2)">${runs.length ? "▶ で操作の記録を再生" : "計測すると、ここで操作の記録を再生できる"}</text>`; ug.style.opacity = 0; }, steps: [] });
  function rebuildSteps() {
    if (runs.length < 3 && !customOn) return;
    const steps = runs.map((run, i) => ({
      label: `${run.name} の操作を再生（どこを押し、どこで止まったか）`,
      run: async () => { for (let k = 0; k <= run.clicks.length; k++) { await tween(k === 0 ? 200 : Math.min(900, Math.max(250, (run.clicks[k - 1].t - (k > 1 ? run.clicks[k - 2].t : 0)) / 4)), () => {}, stage); viewReplay(run, k); } },
      snap: () => viewReplay(run, Infinity),
    }));
    const TA = tapTest(PRESETS.A), TB = tapTest(PRESETS.B);
    const pair = [{ P: PRESETS.A, T: TA }, { P: PRESETS.B, T: TB }];
    if (customOn) pair.push({ P: { ...custom, name: "自作UI（いまの設定）" }, T: tapTest(custom) });
    steps.push({ label: "指100回テスト：小さく詰まったボタン vs 大きく間隔のあるボタン", run: async () => { await tween(1500, p => viewTaps(pair, Math.round(100 * p)), stage); viewTaps(pair); }, snap: () => viewTaps(pair) });
    steps.push({ label: "比べる：操作時間・誤操作・迷い", run: async () => { await tween(700, p => viewCompare(p), stage); viewCompare(1); }, snap: () => viewCompare(1) });
    tapResult = { A: TA, B: TB };
    stage.setSteps(steps);
  }
  let tapResult = null, customOn = false;

  note(left, "架空のアプリと、単純化した実験です。「指のずれ」は、押した位置が上下左右に平均0・標準偏差7pxの正規分布でずれるというモデルで、実際の指の誤差は画面の大きさ・持ち方・人によって違います。1人が1回ずつ測った結果には偶然や慣れの影響が入るので、本当のユーザビリティテストでは多くの人で、順番を入れ替えて測ります。色覚の見え方は Machado ほか（2009）の行列による<b>近似</b>で、実際の見え方には個人差があります。");

  // ---------- 条件変更：UIエディタ・コントラスト計算・色覚・UD ----------
  const ed = document.createElement("div"); ed.className = "panel"; ed.hidden = true;
  const SL = [["fg", "文字の濃さ（0＝黒、200＝薄い灰色）", 0, 200], ["fs", "文字サイズ（px）", 9, 22], ["bh", "ボタンの高さ（px）", 18, 64], ["gap", "ボタンの間隔（余白, px）", 0, 20]];
  const TG = [["fb", "フィードバック（選んだものに✓・押した反応・不足を知らせる・確認表示）"], ["tidy", "整理したレイアウト（見出しでグループ化・縦に並べる）"], ["prio", "重要なボタンを目立たせる（情報の優先順位・視線誘導）"], ["cons", "一貫性（「次へ」「戻る」の位置と名前を全画面でそろえる）"], ["nav", "ナビゲーション（いまどの段階か表示・「戻る」）"], ["colorOnly", "状態を「色だけ」で示す（売り切れ＝赤）"], ["iconOnly", "支払い方法を「アイコンだけ」で示す"]];
  ed.innerHTML = `<h3 style="margin-top:0">UIを作り変える（自作UI）</h3>
    <div class="row" style="gap:6px;margin-bottom:6px"><span class="muted" style="font-size:13px">もとにする：</span>${ORDER.map(k => `<button class="btn sm plain" data-pre="${k}" style="min-height:44px">${k}</button>`).join("")}</div>
    ${SL.map(([k, l, a, b]) => `<label class="field">${l}：<b data-v="${k}"></b><input type="range" min="${a}" max="${b}" data-c="${k}" aria-label="${l}"></label>`).join("")}
    <div data-o="cr" class="callout" style="font-size:13.5px"></div>
    ${TG.map(([k, l]) => `<label class="uil-tg"><input type="checkbox" data-c="${k}"> ${l}</label>`).join("")}
    <p class="muted" style="font-size:12.5px">変えると実験室のスマホに即反映。「自作UIで測る」で計測して表に追加し、▶ で比べよう。</p>`;
  function syncEd() {
    SL.forEach(([k]) => { ed.querySelector(`[data-c="${k}"]`).value = custom[k]; ed.querySelector(`[data-v="${k}"]`).textContent = custom[k]; });
    TG.forEach(([k]) => ed.querySelector(`[data-c="${k}"]`).checked = custom[k]);
    const c = custom.fg, r = ratio([c, c, c], [255, 255, 255]);
    ed.querySelector('[data-o="cr"]').innerHTML = `本文の文字色 <span class="mono">${rgb2hex([c, c, c])}</span> / 背景 <span class="mono">#ffffff</span> のコントラスト比 <b class="mono">${r.toFixed(2)} : 1</b> ${r >= 4.5 ? `<span class="tag ok">AA 合格（4.5以上）</span>` : `<span class="tag ng">AA 不合格（4.5未満）</span>`}<br>ボタンの高さ ${custom.bh}px ${custom.bh >= 44 ? `<span class="tag ok">44px以上</span>` : custom.bh >= 24 ? `<span class="tag warm">24px以上44px未満</span>` : `<span class="tag ng">24px未満</span>`}`;
  }
  ed.addEventListener("input", e => {
    const k = e.target.dataset.c; if (!k) return;
    custom[k] = e.target.type === "checkbox" ? e.target.checked : +e.target.value;
    syncEd(); if (!cur) preview({ ...custom, name: "自作UI（プレビュー）" }, null);
    simEvent(meta.id, "operate", { k, v: custom[k] });
    if (k === "fg" && !msHost.hidden) lightCheck();
  });
  ed.addEventListener("click", e => { const k = e.target.closest("[data-pre]")?.dataset.pre; if (!k) return; custom = { ...PRESETS[k], name: "自作UI" }; fromA = k === "A"; syncEd(); if (!cur) preview({ ...custom, name: "自作UI（プレビュー）" }); });

  // コントラスト比の計算機
  const calc = document.createElement("div"); calc.className = "panel"; calc.hidden = true;
  calc.innerHTML = `<h3 style="margin-top:0">コントラスト比の計算機（WCAG 2.x の式）</h3>
    <div class="row"><label class="field">文字の色 <input type="color" data-cc="fg" value="#777777" style="min-height:44px;width:70px"></label><label class="field">背景の色 <input type="color" data-cc="bg" value="#ffffff" style="min-height:44px;width:70px"></label></div>
    <div data-o="calc"></div>`;
  function drawCalc() {
    const fg = hex2rgb(calc.querySelector('[data-cc="fg"]').value), bg = hex2rgb(calc.querySelector('[data-cc="bg"]').value);
    const L1 = lum(fg), L2 = lum(bg), r = ratio(fg, bg);
    const pass = (v, t) => v >= t ? `<span class="tag ok">合格</span>` : `<span class="tag ng">不合格</span>`;
    const sw = (k, lb) => { const a = simCVD(fg, k), b = simCVD(bg, k), rr = ratio(a, b); return `<div style="background:${rgb2hex(b)};color:${rgb2hex(a)}"><div style="font-size:12px">${lb}</div><div style="font-size:18px;font-weight:700">文字 Aa</div><div style="font-size:12px">${rr.toFixed(2)}:1</div></div>`; };
    calc.querySelector('[data-o="calc"]').innerHTML = `
      <div style="font-size:13.5px;line-height:1.8">相対輝度 L ＝ 0.2126R ＋ 0.7152G ＋ 0.0722B（R,G,B は 0〜1 にして明るさを線形に直した値）<br>
      文字 L₁ ＝ <span class="mono">${L1.toFixed(4)}</span>、背景 L₂ ＝ <span class="mono">${L2.toFixed(4)}</span><br>
      コントラスト比 ＝ (明るい方のL ＋ 0.05) ÷ (暗い方のL ＋ 0.05) ＝ <b class="mono" style="font-size:1.15em">${r.toFixed(2)} : 1</b>（1〜21）</div>
      <table class="uil-tbl" style="margin:6px 0"><tr><th>基準</th><th>通常の文字</th><th>大きな文字</th></tr>
      <tr><td>AA</td><td>4.5以上 ${pass(r, 4.5)}</td><td>3以上 ${pass(r, 3)}</td></tr><tr><td>AAA</td><td>7以上 ${pass(r, 7)}</td><td>4.5以上 ${pass(r, 4.5)}</td></tr></table>
      <div class="uil-sw">${sw("n", "通常")}${sw("p", "1型の近似")}${sw("d", "2型の近似")}</div>
      <p class="muted" style="font-size:12.5px;margin:.4em 0 0">大きな文字＝おおよそ18pt以上、または14pt以上の太字。色覚の見本は近似。明るさの差（コントラスト）は色覚の違いがあっても残りやすいので、色だけでなく明暗差・文字・形でも区別できるようにする。</p>`;
  }
  calc.addEventListener("input", () => { drawCalc(); simEvent(meta.id, "operate", { k: "calc" }); });

  const ud = document.createElement("div"); ud.className = "panel"; ud.hidden = true;
  ud.innerHTML = `<h3 style="margin-top:0">ユニバーサルデザインの7原則と、この実験の設定</h3>
    <table class="uil-tbl"><tr><th>原則</th><th>この実験で関係する設定</th></tr>
    <tr><td>① 誰でも公平に使える</td><td>コントラスト・色だけに頼らない表示</td></tr>
    <tr><td>② 使い方を選べる（柔軟性）</td><td>指でもキーボードでも操作できる、戻る手段がある</td></tr>
    <tr><td>③ 簡単で直感的に使える</td><td>整理したレイアウト・一貫性・目立つ「次へ」（シグニファイア）</td></tr>
    <tr><td>④ 必要な情報がすぐ分かる</td><td>文字サイズ・コントラスト・ナビゲーション・アイコンに文字を添える</td></tr>
    <tr><td>⑤ ミスや危険につながりにくい</td><td>フィードバック・確認表示・取り消しの位置をそろえる</td></tr>
    <tr><td>⑥ 少ない力で楽に使える</td><td>クリック数が少ない手順</td></tr>
    <tr><td>⑦ 使いやすい大きさと広さ</td><td>ボタンの大きさ・ボタンの間隔</td></tr></table>
    <p class="muted" style="font-size:12.5px;margin:.5em 0 0">バリアフリー＝すでにある障壁を後から取り除く。ユニバーサルデザイン＝はじめから多くの人が使えるように設計する。ユーザビリティ＝使いやすさ、アクセシビリティ＝（さまざまな人が）使えるかどうか。WCAG 2.2 ではボタンなどの大きさを 24×24px 以上（AA）、44×44px 以上（AAA）としている。</p>`;

  // ---------- 学習サイクル ----------
  const flow = document.createElement("div"); right.append(flow, ed, calc, ud);
  // ---------- ミッション（ゲーム要素）：条件変更の段階から挑戦できる ----------
  const msHost = document.createElement("div"); msHost.hidden = true; right.insertBefore(msHost, ed);
  let fromA = false; // 「UI-Aを救え」は UI-A から作り直した場合だけ採点
  const MS = missionPanel(msHost, meta.id, [
    { id: "rescue", title: "UI-Aを救え", goal: "「もとにする：A」から始めて作り直し、<b>自作UIで測る</b>で正しく注文できたら採点。見やすさ・押しやすさ・フィードバック・一貫性・色だけ／アイコンだけに頼らない…の達成度で点が決まる。", stars: [60, 85, 100] },
    { id: "light", title: "薄い文字でも合格", goal: "デザイナーは「文字はできるだけ薄い灰色」がいいと言う。<b>AA（4.5:1以上）を守ったまま</b>、文字の濃さをどこまで薄くできる？（スライダーを動かすと即採点）", stars: [80, 95, 100] },
    { id: "speed", title: "最速注文", goal: "自作UIで測って、<b>最短5クリック・誤操作0</b>で、できるだけ速く注文する。UIの工夫で迷いを減らそう。", stars: [60, 80, 92] },
  ]);
  const crOf = P => ratio([P.fg, P.fg, P.fg], [255, 255, 255]);
  function rescueScore(P, run) {
    const parts = [[crOf(P) >= 4.5, 20, "コントラスト"], [P.bh >= 44, 15, "ボタン44px"], [P.fs >= 14, 10, "文字14px"], [P.gap >= 8, 10, "間隔8px"],
      [P.fb, 5, "フィードバック"], [P.tidy, 5, "整理"], [P.prio, 5, "優先順位"], [P.cons, 5, "一貫性"], [P.nav, 5, "ナビ"], [!P.colorOnly, 5, "色だけに頼らない"], [!P.iconOnly, 5, "アイコンだけにしない"],
      [run.correct && run.err === 0, 10, "誤操作なしで注文"]];
    return { score: parts.reduce((a, [ok, n]) => a + (ok ? n : 0), 0), miss: parts.filter(p => !p[0]).map(p => p[2]) };
  }
  function lightCheck() {
    const r = crOf(custom), sc = r >= 4.5 ? Math.round(Math.min(custom.fg, 118) / 118 * 100) : 0;
    MS.report("light", sc, r >= 4.5 ? `濃さ ${custom.fg}（${rgb2hex([custom.fg, custom.fg, custom.fg])}）・${r.toFixed(2)}:1` : `濃さ ${custom.fg} は ${r.toFixed(2)}:1 で不合格`);
  }
  function missionRun(run) {
    if (fromA) { const { score, miss } = rescueScore(run.P, run); MS.report("rescue", score, miss.length ? "あと：" + miss.join("・") : "すべて達成"); }
    if (run.correct) { const t = run.tEnd / 1000, sc = Math.round(100 - Math.max(0, t - 3) * 6 - run.err * 15 - Math.max(0, run.clicks.length - SHORTEST) * 10); MS.report("speed", sc, `${f1(t)}秒・${run.clicks.length}クリック・誤操作${run.err}`); }
    else MS.report("speed", 0, "注文がお題とちがった");
  }
  let cycIdx = 0;
  const waitFor = f => new Promise(res => { const t = setInterval(() => { if (dead) return clearInterval(t); if (f()) { clearInterval(t); res(); } }, 300); });
  (async () => {
    guide(flow, "まず予測。<b>UI-A</b> は小さなボタンがすき間なく並び、<b>UI-B</b> は大きなボタンに十分な間隔がある。指で押すと、ねらいからどうしても数ミリずれる。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "料理ボタンの真ん中をねらって100回押す。ねらったボタン以外（隣のボタンなど）を押してしまう回数は？",
      choices: ["UI-A の方が多い", "UI-B の方が多い", "どちらもほぼ0回", "ボタンの大きさとは関係なく同じくらい"], answer: 0, k: ["k-ui-target-size"] };
    await ask(flow, P1); if (dead) return;
    cyc.set(1); cycIdx = 1;
    guide(flow, "操作：実験室のスマホで、お題どおりに注文しよう。<b>UI-A → UI-C → UI-B</b> の順に「〜で測る」を押す。お題は毎回少し変わる（同じお題を覚えてしまわないように）。");
    await waitFor(() => runs.length >= 3); if (dead) return;
    cyc.set(2); cycIdx = 2;
    guide(flow, "観察：記録の図の下の ▶（またはコマ送り ▶|）で、3回の操作記録の再生 → 指100回テスト → 比較グラフ を順に見よう。赤い点＝誤操作、点線の枠＝迷った時間。");
    await waitFor(() => stage.steps.length && stage.i >= stage.steps.length); if (dead) return;
    cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, `100回テストでねらいを外した回数は UI-A ${tapResult.A.miss} 回、UI-B ${tapResult.B.miss} 回。ずれの大きさ（標準偏差${SIG}px）は同じでも、ボタンが小さく間隔が狭いほど、ずれた先が「隣のボタン」になりやすい。`);
    const rs = runs.slice(0, 3), by = k => rs.find(r => r.key === k);
    if (by("A") && by("B") && by("C")) { const d = document.createElement("div"); d.className = "callout"; d.innerHTML = `あなたの記録：操作時間 A ${f1(by("A").tEnd / 1000)}秒・C ${f1(by("C").tEnd / 1000)}秒・B ${f1(by("B").tEnd / 1000)}秒／迷い A ${f1(by("A").hes / 1000)}秒・C ${f1(by("C").hes / 1000)}秒・B ${f1(by("B").hes / 1000)}秒。`; flow.appendChild(d); }
    await ask(flow, { simId: meta.id, type: "reason", q: "UI-C（見た目重視型）は、すっきりしていて余白も多い。それでも迷いや誤操作が起きやすい理由として最も適切なのは？",
      choices: ["余白が多いと、画面に入る情報が減るから", "文字のコントラストが低く、売り切れを色だけで、支払い方法をアイコンだけで示していて、判断の手がかりが少ないから", "ボタンが大きすぎて押しにくいから", "メニューが見出しで分類されているから"], answer: 1,
      why: "UI-C の本文は #b2b2b2 で、白背景とのコントラスト比は約2.1:1（AAの4.5に届かない）。売り切れ＝赤・販売中＝緑は色覚によっては区別しにくい（実験室の「見え方」で確かめよう）。アイコンだけの支払いボタンは意味を推測させる。見た目の美しさと使いやすさ（ユーザビリティ）・使えること（アクセシビリティ）は別。", k: ["k-accessibility", "k-color-barrier-free", "k-contrast-ratio"] });
    if (dead) return; cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "この実験では、同じ人が A → C → B の順に1回ずつ操作した。「UI-B がいちばん使いやすい」と結論するとき、根拠として足りない点を正しく指摘している文は？",
      choices: ["UI-B だけボタンの色が青いので比べられない", "後に操作したUIほど操作に慣れて速くなりやすいので、順番を入れ替えたり多くの人で測ったりしないと、UIの差と慣れの差を区別できない", "クリック数を数えているので操作時間は比べなくてよい", "誤操作は偶然なので数える意味がない"], answer: 1,
      why: "比べたい条件（UI）以外の条件（順番・慣れ・お題の難しさ・人）をそろえるのが実験の基本。B は最後に操作したので「慣れ」で有利。実際のユーザビリティテストでは、複数の人に順番を変えて操作してもらい、平均などで比べる。", k: ["k-usability-test"] });
    if (dead) return; cyc.set(5); cycIdx = 5;
    customOn = true; msHost.hidden = false; ed.hidden = false; calc.hidden = false; ud.hidden = false; syncEd(); drawCalc();
    lab.querySelector('[data-run="X"]').disabled = !!cur;
    rebuildSteps();
    guide(flow, "条件変更：下の「UIを作り変える」で UI-A を<b>1つずつ</b>直して「自作UIで測る」で再実験しよう。どの変更で何が減ったかを表で確かめる。コントラスト比の計算機と「見え方」も試そう。");
    const sk = document.createElement("button"); sk.className = "btn sm ghost"; sk.style.minHeight = "44px"; sk.textContent = "自作UIの計測をとばして先へ"; flow.appendChild(sk);
    let skipped = false; sk.onclick = () => skipped = true;
    await waitFor(() => skipped || runs.some(r => r.key === "X")); sk.remove(); if (dead) return;
    await ask(flow, { simId: meta.id, type: "apply", q: "文字色 #767676、背景 #ffffff のコントラスト比は約 4.54:1 である。この組合せについて正しいものは？（計算機で確かめよう）",
      choices: ["通常の文字でも AA（4.5以上）を満たす", "大きな文字でなければ使ってはいけない", "AAA（7以上）も満たす", "コントラスト比は色の組合せでなく文字サイズで決まる"], answer: 0,
      why: "#767676 は白背景で AA（4.5:1）をぎりぎり満たす灰色として知られる。AAA（通常の文字で7:1）は満たさない。コントラスト比は2色の相対輝度だけで決まり、合否の基準が文字の大きさで変わる。", k: ["k-contrast-ratio", "k-accessibility"] });
    if (dead) return; cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題で、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-universal-design">ユニバーサルデザイン</a><a class="btn sm ghost" href="#/practice/k/k-accessibility">アクセシビリティ</a><a class="btn sm ghost" href="#/practice/k/k-usability">ユーザビリティ</a><a class="btn sm ghost" href="#/practice/k/k-signifier">シグニファイア</a><a class="btn sm ghost" href="#/practice/k/k-color-barrier-free">カラーバリアフリー</a></div>`;
    flow.appendChild(rel);
    await ask(flow, { simId: meta.id, type: "apply", q: "駅の券売機の画面で、ある画面では「確定」が右・「取り消し」が左、次の画面では左右が逆になっていた。起こりやすい問題と、ユニバーサルデザインの考え方に合う改善は？",
      choices: ["文字が読みにくくなる → 文字を大きくする", "前の画面と同じ位置を押して取り消してしまう → 全画面でボタンの位置と名前をそろえ（一貫性）、取り消しの前に確認を出す", "画面が暗くなる → 背景を明るくする", "クリック数が減りすぎる → ボタンを増やす"], answer: 1,
      why: "人は前の画面で覚えた位置を押す。位置や名前が画面ごとに変わる（一貫性がない）と誤操作が起きる。この実験の UI-A も支払い画面だけ左右が入れ替わっていた。一貫性をそろえ、取り消しなど重大な操作には確認やフィードバックを出す（原則⑤ ミスが危険につながらない）。", k: ["k-ui-consistency", "k-universal-design", "k-ui-feedback"] });
    if (dead) return; cyc.set(7); cycIdx = 7;
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  preview(PRESETS.A); drawTable(); stage.reset();
  return { destroy() { dead = true; cur = null; stage.destroy(); style.remove(); } };
}

// knowledge ids:
// k-ui                 ユーザインタフェース（人と機械の接点）の設計
// k-usability          ユーザビリティ＝使いやすさ（操作時間・誤操作・迷いで測れる）
// k-accessibility      アクセシビリティ＝さまざまな人が使えるかどうか
// k-universal-design   ユニバーサルデザイン（はじめから多くの人が使えるように設計。7原則）
// k-color-barrier-free カラーバリアフリー（色だけに頼らず文字・形・明暗でも区別）
// k-signifier          シグニファイア（どこを押せばよいかを示す手がかり。目立つ「次へ」など）
// k-ui-target-size     ボタンの大きさと間隔が誤操作に与える影響（新規）
// k-ui-feedback        操作へのフィードバック・確認表示でミスを防ぐ（新規）
// k-ui-consistency     画面間でボタンの位置・名前をそろえる一貫性（新規）
// k-contrast-ratio     コントラスト比（WCAG：相対輝度から計算、AA 4.5:1 など）（新規）
// k-usability-test     ユーザビリティテストの方法（計測指標・条件をそろえる・順番の影響）（新規）
