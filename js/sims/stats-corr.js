// 散布図・相関係数・回帰直線（最小二乗法）、相関関係と因果関係（疑似相関）。
import { createStage, tween } from "../core/stage.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";
import { stat as hstat } from "../core/hud.js";

export const meta = {
  id: "stats-corr", title: "散布図・相関係数・回帰直線", unit: { major: "データ分析", middle: "2つの変数の関係（相関・回帰）" },
  knowledge: ["k-scatter-plot", "k-correlation", "k-correlation-coefficient", "k-covariance", "k-regression", "k-least-squares", "k-outlier-effect", "k-causation", "k-spurious-correlation"], level: 2, threeD: false,
  summary: "点をドラッグして、相関係数 r と回帰直線がどう変わるかを見る。r が「偏差の積の平均（共分散）」から生まれる仕組み、最小二乗法、そして「相関があっても因果関係があるとは限らない」ことを確かめる。",
};

// ---- 架空のデータ ----
const PRESETS = {
  pos: { label: "学習時間と小テストの得点（正の相関）", xl: "1日の学習時間（分）", yl: "小テストの得点（点）",
    p: [[10, 35], [15, 46], [22, 38], [28, 52], [35, 45], [40, 60], [48, 52], [55, 68], [60, 58], [68, 74], [75, 66], [85, 80]] },
  neg: { label: "スマホの利用時間と睡眠の質の得点（負の相関）", xl: "就寝前のスマホ利用（分）", yl: "睡眠の質の得点（点）",
    p: [[10, 80], [18, 70], [25, 78], [33, 60], [40, 68], [48, 55], [55, 60], [62, 45], [70, 52], [78, 36], [85, 44], [92, 30]] },
  none: { label: "出席番号と得点（ほとんど相関なし）", xl: "出席番号をもとにした値", yl: "得点（点）",
    p: [[12, 55], [20, 30], [27, 70], [35, 45], [42, 62], [50, 35], [58, 58], [65, 40], [72, 68], [80, 48], [88, 30], [30, 50]] },
  curve: { label: "室温と作業のはかどり度（山形の関係）", xl: "室温を0〜100に換算した値", yl: "作業のはかどり度",
    p: [[10, 35], [18, 47], [26, 68], [34, 74], [42, 87], [50, 82], [58, 84], [66, 75], [74, 69], [82, 49], [90, 34]] },
};
// 相関と因果：ある夏の30日（架空）。[アイスの売上個数, 熱中症の救急搬送人数, その日の最高気温℃]
const CAUSAL = [[40, 0, 25], [50, 6, 25], [65, 2, 25], [48, 5, 24], [41, 11, 24], [33, 4, 24], [69, 5, 25], [54, 9, 25], [47, 5, 23], [42, 6, 23],
  [109, 13, 28], [89, 17, 28], [140, 12, 28], [66, 10, 28], [106, 10, 28], [100, 17, 29], [85, 16, 28], [117, 12, 28], [102, 10, 29], [81, 10, 29],
  [121, 26, 35], [166, 23, 33], [133, 23, 34], [126, 20, 35], [117, 22, 35], [124, 21, 34], [125, 28, 33], [131, 21, 35], [152, 22, 33], [126, 16, 35]];
const BANDS = [{ name: "25℃以下の日", f: t => t <= 25, c: "var(--info)" }, { name: "28〜29℃の日", f: t => t >= 26 && t <= 30, c: "var(--accent)" }, { name: "33℃以上の日", f: t => t >= 31, c: "var(--warm)" }];

// ---- 統計（母集団の分散：n で割る。教科書の VARP / STDEV.P と同じ）----
export function stats(P) {
  const n = P.length; if (n < 2) return null;
  const mx = P.reduce((s, p) => s + p.x, 0) / n, my = P.reduce((s, p) => s + p.y, 0) / n;
  let sxx = 0, syy = 0, sxy = 0, pos = 0, neg = 0;
  P.forEach(p => { const dx = p.x - mx, dy = p.y - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; if (dx * dy > 0) pos += dx * dy; else neg += dx * dy; });
  const vx = sxx / n, vy = syy / n, cov = sxy / n, sx = Math.sqrt(vx), sy = Math.sqrt(vy);
  const r = sx > 0 && sy > 0 ? cov / (sx * sy) : null, a = vx > 0 ? cov / vx : null, b = a === null ? null : my - a * mx;
  const sse = (A, B) => P.reduce((s, p) => s + (p.y - (A * p.x + B)) ** 2, 0);
  return { n, mx, my, vx, vy, sx, sy, cov, r, a, b, pos, neg, sse };
}
const f2 = v => v === null || v === undefined ? "—" : (Math.round(v * 100) / 100).toLocaleString(undefined, { maximumFractionDigits: 2 });
const f3 = v => v === null ? "—" : v.toFixed(3);
export function strength(r) {
  if (r === null) return "計算できない";
  const a = Math.abs(r), s = r > 0 ? "正の" : "負の";
  return a >= 0.7 ? `強い${s}相関` : a >= 0.4 ? `中程度の${s}相関` : a >= 0.2 ? `弱い${s}相関` : "ほとんど相関なし";
}

export function mount(el, ctx = {}) {
  const W = 520, H = 440, PL = 54, PR = 16, PT = 16, PB = 48;
  const st = { view: "scatter", preset: "pos", pts: PRESETS.pos.p.map(([x, y]) => ({ x, y })), outlier: false, sel: null, addMode: false,
    line: { y1: 50, y2: 50 }, sq: false, resid: "ls", band: false };
  let phase = 0, dead = false;

  el.innerHTML = `<div class="eyebrow">体験 · データ分析</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  const tabs = document.createElement("div"); tabs.className = "seg"; tabs.style.marginBottom = "8px"; tabs.setAttribute("role", "group"); tabs.setAttribute("aria-label", "表示の切り替え");
  tabs.innerHTML = [["scatter", "相関係数"], ["lsq", "最小二乗法"], ["causal", "相関と因果"]].map(([k, t]) => `<button data-view="${k}" style="min-height:44px;padding:8px 12px">${t}</button>`).join("");
  left.appendChild(tabs);
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  cv.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="散布図" style="touch-action:none"></svg>`;
  const svg = cv.querySelector("svg");
  const memo = document.createElement("div"); memo.className = "callout"; memo.style.display = "none"; left.appendChild(memo);
  const dataChar = char("data", { size: 30, title: "影響の大きいデータ" }); dataChar.setAttribute("x", -15); dataChar.setAttribute("y", -36);

  // 座標変換（データ範囲は表示中のデータセットで変わる）
  const dom = () => st.view === "causal" ? { x0: 0, x1: 180, y0: 0, y1: 30, xl: "アイスの売上（個）", yl: "熱中症の救急搬送（人）" } : { x0: 0, x1: 100, y0: 0, y1: 100, xl: PRESETS[st.preset].xl, yl: PRESETS[st.preset].yl };
  const X = x => { const d = dom(); return PL + (x - d.x0) / (d.x1 - d.x0) * (W - PL - PR); };
  const Y = y => { const d = dom(); return H - PB - (y - d.y0) / (d.y1 - d.y0) * (H - PT - PB); };
  const Xi = px => { const d = dom(); return d.x0 + (px - PL) / (W - PL - PR) * (d.x1 - d.x0); };
  const Yi = py => { const d = dom(); return d.y0 + (H - PB - py) / (H - PT - PB) * (d.y1 - d.y0); };
  const allPts = () => st.view === "causal" ? CAUSAL.map(([x, y, t]) => ({ x, y, t })) : st.pts.concat(st.outlier ? [{ x: 90, y: 12, out: true }] : []);
  const clipLine = (a, b) => { const d = dom(); return `<line x1="${X(d.x0)}" y1="${Y(a * d.x0 + b)}" x2="${X(d.x1)}" y2="${Y(a * d.x1 + b)}"/>`; };

  function render() {
    const P = allPts(), S = stats(P), d = dom(), ph = st.view === "scatter" ? phase : 0;
    hstat("点の数 n", P.length + " 個"); hstat("相関係数 r", S && S.r !== null ? S.r.toFixed(3) : "—"); hstat("共分散", S ? f2(S.cov) : "—");
    hstat("標準偏差 sx・sy", S ? `${f2(S.sx)} ／ ${f2(S.sy)}` : "—"); hstat("回帰直線", S && S.a !== null ? `y = ${f2(S.a)}x ${S.b < 0 ? "−" : "+"} ${f2(Math.abs(S.b))}` : "—");
    let h = `<defs><clipPath id="sc-clip"><rect x="${PL}" y="${PT}" width="${W - PL - PR}" height="${H - PT - PB}"/></clipPath></defs>`;
    // 軸・目盛
    h += `<rect x="${PL}" y="${PT}" width="${W - PL - PR}" height="${H - PT - PB}" fill="none" stroke="var(--line)"/>`;
    for (let k = 0; k <= 5; k++) {
      const xv = d.x0 + k * (d.x1 - d.x0) / 5, yv = d.y0 + k * (d.y1 - d.y0) / 5;
      h += `<line x1="${X(xv)}" x2="${X(xv)}" y1="${PT}" y2="${H - PB}" stroke="var(--line)" stroke-dasharray="2 5"/><text x="${X(xv)}" y="${H - PB + 16}" font-size="12" text-anchor="middle" fill="var(--ink2)">${xv}</text>`;
      h += `<line x1="${PL}" x2="${W - PR}" y1="${Y(yv)}" y2="${Y(yv)}" stroke="var(--line)" stroke-dasharray="2 5"/><text x="${PL - 6}" y="${Y(yv) + 4}" font-size="12" text-anchor="end" fill="var(--ink2)">${yv}</text>`;
    }
    h += `<text x="${(PL + W - PR) / 2}" y="${H - 8}" font-size="13" text-anchor="middle" fill="var(--ink)">${d.xl} →</text>`;
    h += `<text transform="translate(16 ${(PT + H - PB) / 2}) rotate(-90)" font-size="13" text-anchor="middle" fill="var(--ink)">${d.yl} →</text>`;
    h += `<g clip-path="url(#sc-clip)">`;
    const nw = k => ph === k ? ' class="nw"' : "";
    if (S && st.view === "scatter") {
      // 偏差の積の長方形
      if (ph >= 3) { h += `<g${nw(3)}>`; P.forEach(p => { const pr = (p.x - S.mx) * (p.y - S.my); h += `<rect x="${Math.min(X(p.x), X(S.mx))}" y="${Math.min(Y(p.y), Y(S.my))}" width="${Math.abs(X(p.x) - X(S.mx))}" height="${Math.abs(Y(p.y) - Y(S.my))}" fill="${pr >= 0 ? "var(--info)" : "var(--warm)"}" fill-opacity=".16" stroke="${pr >= 0 ? "var(--info)" : "var(--warm)"}" stroke-opacity=".5"/>`; }); h += `</g>`; }
      if (ph >= 2) { h += `<g${nw(2)}>`; P.forEach(p => { h += `<path d="M${X(p.x)} ${Y(p.y)} V${Y(S.my)} M${X(p.x)} ${Y(p.y)} H${X(S.mx)}" stroke="var(--ink2)" stroke-dasharray="3 3" fill="none"/>`; }); h += `</g>`; }
      if (ph >= 1) h += `<g${nw(1)}><line x1="${X(S.mx)}" x2="${X(S.mx)}" y1="${PT}" y2="${H - PB}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${PL}" x2="${W - PR}" y1="${Y(S.my)}" y2="${Y(S.my)}" stroke="var(--ink)" stroke-width="1.5"/>
        <text x="${X(S.mx) + 4}" y="${PT + 14}" font-size="13" fill="var(--ink)">x̄＝${f2(S.mx)}</text><text x="${W - PR - 4}" y="${Y(S.my) - 5}" font-size="13" text-anchor="end" fill="var(--ink)">ȳ＝${f2(S.my)}</text>
        <text x="${W - PR - 10}" y="${PT + 32}" font-size="22" font-weight="700" text-anchor="end" fill="var(--info)" opacity=".7">＋</text><text x="${PL + 10}" y="${H - PB - 10}" font-size="22" font-weight="700" fill="var(--info)" opacity=".7">＋</text>
        <text x="${PL + 10}" y="${PT + 32}" font-size="22" font-weight="700" fill="var(--warm)" opacity=".7">−</text><text x="${W - PR - 10}" y="${H - PB - 10}" font-size="22" font-weight="700" text-anchor="end" fill="var(--warm)" opacity=".7">−</text></g>`;
    }
    // 回帰直線・残差
    const showLS = S && S.a !== null && (st.view === "lsq" || st.view === "causal" || ph >= 6);
    if (st.view === "lsq" && S && S.a !== null) {
      const A = st.resid === "ls" ? S.a : (st.line.y2 - st.line.y1) / 80, B = st.resid === "ls" ? S.b : st.line.y1 - A * 10;
      P.forEach(p => {
        const yh = A * p.x + B, s = Math.abs(Y(p.y) - Y(yh));
        if (st.sq) h += `<rect x="${X(p.x)}" y="${Math.min(Y(p.y), Y(yh))}" width="${s}" height="${s}" fill="var(--ng)" fill-opacity=".12" stroke="var(--ng)" stroke-opacity=".5"/>`;
        h += `<line x1="${X(p.x)}" x2="${X(p.x)}" y1="${Y(p.y)}" y2="${Y(yh)}" stroke="var(--ng)" stroke-width="2"/>`;
      });
    }
    if (showLS) {
      h += `<g${nw(6)} stroke="var(--accent)" stroke-width="3">${clipLine(S.a, S.b)}</g>`;
      if (ph >= 6 && st.view === "scatter") { h += `<g${nw(6)}>`; P.forEach(p => { h += `<line x1="${X(p.x)}" x2="${X(p.x)}" y1="${Y(p.y)}" y2="${Y(S.a * p.x + S.b)}" stroke="var(--ng)" stroke-width="1.5" opacity=".7"/>`; }); h += `</g>`; }
    }
    if (st.view === "lsq") {
      const A = (st.line.y2 - st.line.y1) / 80, B = st.line.y1 - A * 10;
      h += `<g stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="8 5">${clipLine(A, B)}</g>`;
    }
    h += `</g>`;
    // 点
    P.forEach((p, i) => {
      const band = st.view === "causal" && st.band ? BANDS.find(b => b.f(p.t)) : null;
      const c = band ? band.c : p.out ? "var(--ng)" : "var(--info)", sel = st.sel === i && st.view !== "causal";
      h += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${st.view === "causal" ? 5.5 : 7}" fill="${c}" ${sel ? 'stroke="var(--ink)" stroke-width="3"' : 'stroke="var(--surface)" stroke-width="1.5"'}/>`;
      if (p.out) h += `<text x="${X(p.x) - 10}" y="${Y(p.y) + 4}" font-size="12" text-anchor="end" fill="var(--ng)">外れ値</text>`;
      if (st.view !== "causal" && !p.out) h += `<circle data-pt="${i}" cx="${X(p.x)}" cy="${Y(p.y)}" r="15" fill="transparent" style="cursor:move"><title>(${f2(p.x)}, ${f2(p.y)}) ドラッグで動かす</title></circle>`;
    });
    if (st.view === "lsq") [["y1", 10], ["y2", 90]].forEach(([k, xv]) => {
      h += `<g data-h="${k}" style="cursor:ns-resize"><rect x="${X(xv) - 13}" y="${Y(st.line[k]) - 13}" width="26" height="26" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="2.5"/><path d="M${X(xv)} ${Y(st.line[k]) - 7} l-4 5 h8z M${X(xv)} ${Y(st.line[k]) + 7} l-4 -5 h8z" fill="var(--ink)"/><circle cx="${X(xv)}" cy="${Y(st.line[k])}" r="22" fill="transparent"/></g>`;
    });
    h += `<g class="dch" style="opacity:0"></g>`;
    svg.innerHTML = h;
    // データ係：偏差の積（長方形の面積）がいちばん大きい点に立つ
    if (S && st.view === "scatter" && ph >= 3) {
      let bi = 0, bv = -1; P.forEach((p, i) => { const v = Math.abs((p.x - S.mx) * (p.y - S.my)); if (v > bv) { bv = v; bi = i; } });
      const g = svg.querySelector(".dch"); g.appendChild(dataChar); g.setAttribute("transform", `translate(${X(P[bi].x)} ${Y(P[bi].y) - 6})`); g.style.opacity = 1;
    }
    memo.style.display = S && st.view === "scatter" && ph >= 4 ? "" : "none";
    if (S && st.view === "scatter" && ph >= 4) memo.innerHTML = `<b>観察メモ</b>　<span style="color:var(--info)">＋の積の合計 ${f2(S.pos)}</span>　<span style="color:var(--warm)">−の積の合計 ${f2(S.neg)}</span><br>共分散＝（${f2(S.pos)} ${S.neg < 0 ? "−" : "＋"} ${f2(Math.abs(S.neg))}）÷${S.n}＝<b>${f2(S.cov)}</b>${ph >= 5 ? `　→　r＝${f2(S.cov)}÷(${f2(S.sx)}×${f2(S.sy)})＝<b style="font-size:1.2em">${f3(S.r)}</b>` : ""}`;
    renderNums(S); renderCausal();
  }

  // ---- 因果の図（相関と因果のとき）----
  const cz = document.createElement("div"); cz.className = "canvas"; cz.style.marginTop = "10px"; cz.hidden = true;
  function renderCausal() {
    cz.hidden = st.view !== "causal"; if (cz.hidden) return;
    const box = (x, y, t, c) => `<rect x="${x - 78}" y="${y - 20}" width="156" height="40" rx="8" fill="var(--surface)" stroke="${c}" stroke-width="2"/><text x="${x}" y="${y + 5}" font-size="14" text-anchor="middle" fill="var(--ink)">${t}</text>`;
    const rs = BANDS.map(b => stats(CAUSAL.filter(p => b.f(p[2])).map(([x, y]) => ({ x, y }))));
    cz.innerHTML = `<svg viewBox="0 0 520 ${st.band ? 214 : 190}" role="img" aria-label="気温・アイス・熱中症の関係図"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="var(--ink)"/></marker></defs>
      ${st.band ? `${box(260, 34, "気温（隠れた変数）", "var(--warm)")}<line x1="220" y1="56" x2="140" y2="110" stroke="var(--ink)" stroke-width="2" marker-end="url(#ar)"/><line x1="300" y1="56" x2="380" y2="110" stroke="var(--ink)" stroke-width="2" marker-end="url(#ar)"/><text x="168" y="70" font-size="12" text-anchor="end" fill="var(--ink2)">原因→結果</text><text x="352" y="70" font-size="12" fill="var(--ink2)">原因→結果</text>`
        : `<text x="260" y="40" font-size="13" text-anchor="middle" fill="var(--ink2)">（「隠れた変数を表示」をオンにすると、何が両方に影響しているかが見える）</text>`}
      ${box(110, 132, "アイスの売上", "var(--info)")}${box(410, 132, "熱中症の搬送", "var(--info)")}
      <line x1="190" y1="132" x2="330" y2="132" stroke="var(--ng)" stroke-width="2" stroke-dasharray="6 5"/><text x="260" y="124" font-size="13" text-anchor="middle" fill="var(--ng)">相関はある（r＝${f2(stats(CAUSAL.map(([x, y]) => ({ x, y }))).r)}）</text><text x="260" y="150" font-size="13" text-anchor="middle" fill="var(--ng)">でも原因→結果？</text>
      ${st.band ? `<text x="260" y="180" font-size="12.5" text-anchor="middle" fill="var(--ink)">気温が同じくらいの日だけで見た r：${BANDS.map((b, i) => `${b.name.replace("の日", "")} ${f2(rs[i].r)}`).join("、")}</text><g font-size="12.5">${BANDS.map((b, i) => `<circle cx="${40 + i * 160}" cy="202" r="6" fill="${b.c}"/><text x="${50 + i * 160}" y="206" fill="var(--ink)">${b.name}</text>`).join("")}</g>` : ""}</svg>`;
  }

  // ---- ドラッグ（点・自分の直線のハンドル）／クリックで追加 ----
  let drag = null;
  const toData = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const m = svg.getScreenCTM(); const q = m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 }; return { x: Xi(q.x), y: Yi(q.y), px: q.x, py: q.y }; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  svg.addEventListener("pointerdown", e => {
    if (st.view === "causal") return;
    const p = e.target.closest("[data-pt]"), hd = e.target.closest("[data-h]");
    if (hd) drag = { h: hd.dataset.h };
    else if (p) { drag = { i: +p.dataset.pt }; st.sel = drag.i; }
    else if (st.addMode) { const q = toData(e); if (q.px < PL || q.px > W - PR || q.py < PT || q.py > H - PB) return; if (st.pts.length >= 40) return; st.pts.push({ x: Math.round(clamp(q.x, 0, 100)), y: Math.round(clamp(q.y, 0, 100)) }); st.sel = st.pts.length - 1; render(); simEvent(meta.id, "operate", { k: "add" }); return; }
    else { st.sel = null; render(); return; }
    try { svg.setPointerCapture(e.pointerId); } catch {}
    e.preventDefault(); render();
  });
  svg.addEventListener("pointermove", e => {
    if (!drag) return; const q = toData(e);
    if (drag.h) st.line[drag.h] = Math.round(clamp(q.y, -50, 150) * 2) / 2;
    else { const p = st.pts[drag.i]; if (!p) return; p.x = Math.round(clamp(q.x, 0, 100)); p.y = Math.round(clamp(q.y, 0, 100)); }
    render();
  });
  const endDrag = () => { if (drag) simEvent(meta.id, "operate", { k: drag.h ? "line" : "drag" }); drag = null; };
  svg.addEventListener("pointerup", endDrag); svg.addEventListener("pointercancel", endDrag);

  // ---- 操作パネルと計算 ----
  const ctl = document.createElement("div"); ctl.className = "panel"; ctl.style.marginTop = "10px";
  ctl.innerHTML = `
    <h3 style="margin-top:0">条件を変える</h3>
    <div data-o="main">
      <label class="field">データ<select data-k="preset">${Object.entries(PRESETS).map(([k, p]) => `<option value="${k}">${p.label}</option>`).join("")}</select></label>
      <div class="row" style="gap:6px 14px">
        <label style="min-height:44px;display:flex;align-items:center;gap:6px"><input type="checkbox" data-k="outlier"> 外れ値を1つ入れる（右下）</label>
        <label style="min-height:44px;display:flex;align-items:center;gap:6px"><input type="checkbox" data-k="addMode"> 散布図をタップして点を追加</label>
        <button class="btn sm ghost" data-a="del" style="min-height:44px">選んだ点を削除</button></div>
      <div data-o="lsqctl" class="row" style="gap:6px 14px">
        <span style="font-size:14px">残差を表示する直線：</span><div class="seg" data-k="resid"><button data-v="ls" style="min-height:44px">回帰直線</button><button data-v="my" style="min-height:44px">自分の直線</button></div>
        <label style="min-height:44px;display:flex;align-items:center;gap:6px"><input type="checkbox" data-k="sq"> 残差の二乗を正方形で表示</label></div>
    </div>
    <div data-o="causalctl"><label style="min-height:44px;display:flex;align-items:center;gap:6px"><input type="checkbox" data-k="band"> 隠れた変数（その日の最高気温）を色で表示</label></div>
    <hr><h3>計算（n で割る：母集団の分散・標準偏差）</h3><div class="callout mono" data-o="calc" style="font-size:13.5px;line-height:1.8;overflow-x:auto"></div>`;
  const out = k => ctl.querySelector(`[data-o="${k}"]`);
  function syncCtl() {
    [...tabs.children].forEach(b => b.setAttribute("aria-pressed", b.dataset.view === st.view));
    out("main").style.display = st.view === "causal" ? "none" : ""; out("causalctl").style.display = st.view !== "causal" ? "none" : ""; out("lsqctl").style.display = st.view !== "lsq" ? "none" : "";
    ctl.querySelector('[data-k="preset"]').value = st.preset;
    ["outlier", "addMode", "sq", "band"].forEach(k => ctl.querySelector(`[data-k="${k}"]`).checked = st[k]);
    [...ctl.querySelectorAll('[data-k="resid"] button')].forEach(b => b.setAttribute("aria-pressed", b.dataset.v === st.resid));
  }
  function renderNums(S) {
    const c = out("calc"); if (!S) { c.textContent = "点が2つ以上必要です。"; return; }
    const lineA = (st.line.y2 - st.line.y1) / 80, lineB = st.line.y1 - lineA * 10;
    let h = `n＝${S.n}　x̄＝Σx÷n＝${f2(S.mx)}　ȳ＝Σy÷n＝${f2(S.my)}<br>
      x の標準偏差 s<sub>x</sub>＝√(Σ(x−x̄)²÷n)＝${f2(S.sx)}<br>y の標準偏差 s<sub>y</sub>＝√(Σ(y−ȳ)²÷n)＝${f2(S.sy)}<br>
      共分散 s<sub>xy</sub>＝Σ(x−x̄)(y−ȳ)÷n＝${f2(S.cov)}<br>
      相関係数 r＝s<sub>xy</sub>÷(s<sub>x</sub>×s<sub>y</sub>)＝${f2(S.cov)}÷(${f2(S.sx)}×${f2(S.sy)})＝<b style="font-size:1.15em">${f3(S.r)}</b>　<span class="tag ${S.r === null ? "" : S.r > 0 ? "info" : "warm"}">${strength(S.r)}（目安）</span>`;
    if (S.a !== null && st.view !== "scatter" || phase >= 6) h += `<br>回帰直線 y＝ax＋b：a＝s<sub>xy</sub>÷s<sub>x</sub>²＝${f2(S.a)}、b＝ȳ−a·x̄＝${f2(S.b)}<br>→ <b>y＝${f2(S.a)}x ${S.b < 0 ? "−" : "＋"} ${f2(Math.abs(S.b))}</b>`;
    if (st.view === "lsq" && S.a !== null) {
      const e1 = S.sse(S.a, S.b), e2 = S.sse(lineA, lineB);
      h += `<br><br>残差の二乗の和<br>　回帰直線（緑）：<b>${f2(e1)}</b><br>　自分の直線（点線 y＝${f2(lineA)}x ${lineB < 0 ? "−" : "＋"} ${f2(Math.abs(lineB))}）：<b>${f2(e2)}</b> ${e2 <= e1 + 1e-6 ? "（回帰直線と同じ＝最小）" : `（回帰直線より ${f2(e2 - e1)} 大きい）`}`;
    }
    if (S.sx === 0 || S.sy === 0) h += `<br>※ x か y がすべて同じ値なので、標準偏差が0になり r は計算できません。`;
    c.innerHTML = h;
  }
  tabs.addEventListener("click", e => { const b = e.target.closest("[data-view]"); if (!b) return; st.view = b.dataset.view; st.sel = null; if (st.view === "lsq") { const S = stats(allPts()); if (S) st.line = { y1: Math.round(S.my), y2: Math.round(S.my) }; } syncCtl(); render(); simEvent(meta.id, "operate", { k: "view", v: st.view }); });
  ctl.addEventListener("input", e => {
    const k = e.target.dataset.k; if (!k) return;
    if (k === "preset") { st.preset = e.target.value; st.pts = PRESETS[st.preset].p.map(([x, y]) => ({ x, y })); st.sel = null; }
    else st[k] = e.target.checked;
    syncCtl(); render(); simEvent(meta.id, "operate", { k });
  });
  ctl.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.v) st.resid = b.dataset.v;
    else if (b.dataset.a === "del") { if (st.sel === null || st.pts.length <= 2) return; st.pts.splice(st.sel, 1); st.sel = null; }
    syncCtl(); render();
  });

  // ---- 観察（ステージ）：r ができるまで ----
  const obs = document.createElement("div"); left.appendChild(obs);
  const fadeNew = async () => { const els = [...svg.querySelectorAll(".nw")]; els.forEach(x => x.style.opacity = 0); await tween(500, p => els.forEach(x => x.style.opacity = p), stage); };
  const toScatter = () => { if (st.view !== "scatter") { st.view = "scatter"; syncCtl(); } };
  const step = (k, label) => ({ label, run: async () => { toScatter(); phase = k; render(); await fadeNew(); }, snap: () => { toScatter(); phase = k; render(); } });
  const stage = createStage(obs, {
    reset() { phase = 0; render(); },
    onStep(i) { if (i > 0 && cycIdx === 1) { cyc.set(2); cycIdx = 2; } },
    steps: [
      step(1, "① x の平均 x̄ と y の平均 ȳ に線を引き、4つの区画に分ける"),
      step(2, "② 各点の偏差（x−x̄ と y−ȳ）を測る"),
      step(3, "③ 偏差の積を長方形の面積で表す（右上・左下は＋、左上・右下は−）"),
      step(4, "④ 積を全部足して n で割る ＝ 共分散"),
      step(5, "⑤ 共分散を（xの標準偏差×yの標準偏差）で割ると相関係数 r（−1〜1）"),
      step(6, "⑥ 残差の二乗の和が最小になる直線 ＝ 回帰直線（最小二乗法）"),
    ],
  });
  left.appendChild(cz); left.appendChild(ctl);

  // ---- ミッション（条件変更の段階で出す）----
  const msHost = document.createElement("div"); msHost.hidden = true; msHost.style.marginTop = "10px"; left.appendChild(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "lever", title: "1点だけで r を崩せ", goal: "データ「学習時間と小テスト」（r≈0.91）の点を<b>1つだけ</b>動かして r を <b>0.5未満</b>に。動かす距離が短いほど高得点（最短の約36に近いほど満点）。", stars: [50, 80, 95] },
    { id: "r08", title: "r＝0.80 を設計", goal: "データ「出席番号と得点」（r≈−0.16）の点を動かして r を <b>0.79〜0.81</b> に。動かした点（追加・削除も1点）が<b>少ないほど</b>高得点（3点で満点）。", stars: [55, 85, 100] },
  ]);
  const msBtns = document.createElement("div"); msBtns.className = "row"; msBtns.style.marginTop = "6px";
  msBtns.innerHTML = `<button class="btn sm" data-m="lever" style="min-height:44px">「1点だけで r を崩せ」を判定</button><button class="btn sm" data-m="r08" style="min-height:44px">「r＝0.80 を設計」を判定</button>`;
  msHost.appendChild(msBtns);
  // 元のデータから変わった点の数（多重集合で比べる。追加・削除も数える）
  const changedFrom = base => { const rest = base.map(([x, y]) => x + "," + y); let extra = 0; st.pts.forEach(p => { const i = rest.indexOf(p.x + "," + p.y); if (i >= 0) rest.splice(i, 1); else extra++; }); return { moved: Math.max(extra, rest.length), gone: rest }; };
  msBtns.addEventListener("click", e => {
    const m = e.target.closest("[data-m]")?.dataset.m; if (!m) return;
    const S = stats(allPts()), r = S && S.r;
    if (m === "lever") {
      if (st.preset !== "pos" || st.outlier || st.pts.length !== PRESETS.pos.p.length) return MS.report("lever", 0, "データ「学習時間と小テスト」で、点の数を変えず（外れ値なし）に挑戦しよう");
      const { moved } = changedFrom(PRESETS.pos.p);
      if (moved !== 1) return MS.report("lever", 0, `動かした点が${moved}個（1個だけにしよう）`);
      if (r === null || r >= 0.5) return MS.report("lever", 0, `r＝${f3(r)}（まだ0.5以上）`);
      const i = PRESETS.pos.p.findIndex(([x, y]) => !st.pts.some(p => p.x === x && p.y === y)), q = st.pts.find(p => !PRESETS.pos.p.some(([x, y]) => p.x === x && p.y === y));
      if (i < 0 || !q) return MS.report("lever", 0, "ほかの点と同じ位置には重ねないで");
      const d = Math.hypot(q.x - PRESETS.pos.p[i][0], q.y - PRESETS.pos.p[i][1]);
      MS.report("lever", Math.round(Math.min(100, 100 * 35.8 / d)), `r＝${f3(r)}・移動距離 ${d.toFixed(1)}`);
    } else {
      if (st.preset !== "none" || st.outlier) return MS.report("r08", 0, "データ「出席番号と得点」で（外れ値なし）挑戦しよう");
      const { moved } = changedFrom(PRESETS.none.p), err = r === null ? 1 : Math.abs(r - 0.8);
      const sc = err <= 0.01 ? 100 - 15 * Math.max(0, moved - 3) : 40 - err * 400;
      MS.report("r08", Math.round(Math.max(0, sc)), `r＝${f3(r)}・動かした点 ${moved}個`);
    }
    simEvent(meta.id, "operate", { k: "mission", m });
  });
  const lg = legend(["data"]); lg.querySelector(".lg span").innerHTML = "<b>データ</b> … 1つのデータ（1つの点）。③以降は、偏差の積（長方形の面積）がいちばん大きく、r にいちばん強く効いている点の上に立つ";
  lg.insertAdjacentHTML("beforeend", `<div class="lg"><svg width="28" height="16"><rect x="2" y="2" width="24" height="12" fill="var(--info)" fill-opacity=".2" stroke="var(--info)"/></svg><span>青い長方形＝偏差の積が＋、<span style="color:var(--warm)">橙</span>＝−。<span style="color:var(--ng)">赤い縦線</span>＝残差（実際の y − 直線上の y）</span></div>`);
  left.appendChild(lg);
  note(left, "データはすべて架空です。分散・標準偏差・共分散はすべて n で割る方法（教科書の VARP・STDEV.P と同じ）で計算しています。r はどちらで割っても同じ値になります。「|r|≧0.7 で強い相関」などの強さの言葉はよく使われる目安で、データの量や種類によって判断は変わります。回帰直線は y 方向のずれ（残差）を小さくする直線で、点から直線への垂直な距離ではありません。");

  // ---- 学習サイクル ----
  const flow = document.createElement("div"); right.appendChild(flow);
  let cycIdx = 0;
  const waitFor = f => new Promise(res => { const t = setInterval(() => { if (dead) return clearInterval(t); if (f()) { clearInterval(t); res(); } }, 300); });
  (async () => {
    guide(flow, "左の散布図は「学習時間」と「小テストの得点」。相関係数 r がどうやって決まるのかを、計算の中身から見ていこう。まず予測。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "平均の十字線（x̄ と ȳ）で4つに分けると、右上と左下に点が多い。各点の「(x−x̄)×(y−ȳ)」を全部足すと？",
      choices: ["正の値になる", "負の値になる", "いつもほぼ0になる", "点の数で決まり、配置には関係しない"], answer: 0, k: ["k-correlation-coefficient", "k-covariance"] };
    await ask(flow, P1); if (dead) return;
    cyc.set(1); cycIdx = 1;
    guide(flow, "▶（またはコマ送り ▶|）で、r ができるまでの6段階を見よう。");
    await waitFor(() => stage.i >= stage.steps.length); if (dead) return;
    cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "右上は（＋）×（＋）＝＋、左下は（−）×（−）＝＋。右上・左下に点が多いと＋の長方形が多くなり、共分散も r も正になる。右下・左上に多いと負になる。");
    guide(flow, "点をいろいろドラッグしてみよう。r が大きく変わるのはどんな点？");
    await ask(flow, { simId: meta.id, type: "reason", q: "1つの点を動かしたとき、r がいちばん大きく変わりやすいのは？",
      choices: ["x̄・ȳ（十字線の交点）から遠い位置にある点", "十字線の交点のすぐ近くにある点", "どの点を動かしても r の変わり方は同じ", "いちばん左にある点だけ"], answer: 0,
      why: "平均から遠い点は偏差が大きいので、偏差の積（長方形の面積）も大きい。共分散はその平均なので、遠い点ほど r への影響が大きい。だから外れ値1つで r が大きく変わることがある。", k: ["k-correlation-coefficient", "k-outlier-effect"] });
    if (dead) return; cyc.set(4); cycIdx = 4;
    guide(flow, "上の「最小二乗法」タブで、点線の直線の両端の□をドラッグし、残差の二乗の和を回帰直線より小さくできるか挑戦しよう。");
    await ask(flow, { simId: meta.id, type: "explain", q: "最小二乗法で求める回帰直線の説明として正しいのは？",
      choices: ["各点と直線の y 方向のずれ（残差）の二乗の和が最も小さくなる直線", "各点から直線へ垂直に下ろした距離の和が最も小さくなる直線", "最初と最後の点を結んだ直線", "なるべく多くの点をちょうど通る直線"], answer: 0,
      why: "残差＝実際の y − 直線から予測した y（縦方向のずれ）。その二乗を足した値（正方形の面積の合計）がいちばん小さくなるように a と b を決める。自分の直線をどう動かしても、回帰直線より小さくはできない。", k: ["k-least-squares", "k-regression"] });
    if (dead) return; cyc.set(5); cycIdx = 5;
    guide(flow, "条件を変えて再実験：まず「散布図と相関係数」タブで「外れ値を1つ入れる」を試そう。");
    const P2 = { simId: meta.id, type: "predict", q: "r が約0.9の右上がりのデータに、右下の大きく離れた位置（x＝90, y＝12）の点を1つ加えると、r は？",
      choices: ["ほとんど変わらない", "大きく下がる", "上がって1に近づく", "ちょうど0になる"], answer: 1, k: ["k-outlier-effect", "k-correlation-coefficient"] };
    await ask(flow, P2); if (dead) return;
    await waitFor(() => st.outlier && st.view !== "causal" && st.preset === "pos"); if (dead) return;
    revealPredict(flow, P2, `外れ値を入れると r は ${f3(stats(PRESETS.pos.p.map(([x, y]) => ({ x, y }))).r)} → ${f3(stats(PRESETS.pos.p.map(([x, y]) => ({ x, y })).concat([{ x: 90, y: 12 }])).r)} に。平均から遠い1点の大きな−の長方形が、共分散を大きく減らす。外れ値があるときは、散布図を見て原因（入力ミスか、本当に特別なデータか）を確かめることが大切。`);
    msHost.hidden = false;
    guide(flow, "ミッションに挑戦できるようになった（散布図の下）。平均から遠い点ほど r に効く、を使おう。");
    guide(flow, "次は「相関と因果」タブ。アイスの売上と熱中症の搬送人数（ある夏の30日・架空）を見よう。");
    const P3 = { simId: meta.id, type: "predict", q: "アイスの売上と熱中症の搬送人数には強い正の相関がある。気温が同じくらいの日だけを集めて相関を見ると？",
      choices: ["やはり強い正の相関がある", "ほとんど相関がなくなる", "強い負の相関になる", "気温で分けても何も変わらない"], answer: 1, k: ["k-causation", "k-spurious-correlation"] };
    await ask(flow, P3); if (dead) return;
    await waitFor(() => st.view === "causal" && st.band); if (dead) return;
    revealPredict(flow, P3, "色ごと（気温が同じくらいの日）に見ると、アイスと熱中症の r はほぼ0。2つの相関は「気温」という第3の変数が両方に影響して生まれたもので、アイスが熱中症の原因ではない（疑似相関）。相関があっても因果関係があるとは限らない。");
    await ask(flow, { simId: meta.id, type: "check", q: "「山形の関係」のデータでは r がほぼ0になる。正しい解釈は？（データを切り替えて確かめよう）",
      choices: ["2つの変数にはまったく関係がない", "直線的な関係は弱いが、別の形（曲線）の関係があるかもしれない", "r の計算が間違っている", "外れ値があるから"], answer: 1,
      why: "相関係数は「直線的な関係」の強さを表す。山形のように途中で増減が逆になる関係は r に表れにくい。だから r だけでなく散布図を見ることが大切。", k: ["k-correlation", "k-scatter-plot"] });
    if (dead) return;
    await ask(flow, { simId: meta.id, type: "apply", q: "ある市の地区別データで「図書館の利用者数が多い地区ほど、犯罪の認知件数も多い（r＝0.8）」とわかった。最も適切な考え方は？",
      choices: ["図書館が犯罪を増やしているので、図書館を減らすべきだ", "犯罪が多いと人が図書館に逃げ込むので、利用者が増える", "地区の人口の多さなど、両方に影響する別の要因がある可能性があり、この結果だけで因果関係があるとは言えない", "r が0.7以上なので、因果関係があると判断してよい"], answer: 2,
      why: "人口が多い地区ほど図書館の利用者も犯罪の件数も多くなる、という第3の変数（交絡因子）の可能性がある。相関関係は因果関係の必要条件でも十分条件でもなく、因果を言うには別の根拠（実験や比較など）が必要。", k: ["k-causation", "k-spurious-correlation"] });
    if (dead) return; cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題・応用</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-correlation-coefficient">相関係数の問題</a><a class="btn sm ghost" href="#/practice/k/k-regression">回帰直線の問題</a><a class="btn sm ghost" href="#/practice/k/k-causation">相関と因果の問題</a><a class="btn sm ghost" href="#/practice/k/k-scatter-plot">散布図の問題</a></div>`;
    flow.appendChild(rel); cyc.set(7); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  syncCtl(); render();
  return { destroy() { dead = true; stage.destroy(); } };
}

// knowledge ids:
// k-scatter-plot            散布図の読み取り（点の並び方と相関の向き・強さ、直線以外の関係）
// k-correlation             相関関係（正の相関・負の相関・相関なし）
// k-correlation-coefficient 相関係数 r＝共分散÷(s_x×s_y)、−1〜1、強さの目安、外れ値の影響
// k-covariance              共分散（偏差の積の平均。符号が相関の向きを決める）  ※新規
// k-regression              回帰直線・回帰式 y＝ax＋b と予測（単回帰分析）
// k-least-squares           最小二乗法（残差＝y方向のずれ、その二乗和を最小にする）
// k-outlier-effect          外れ値が平均・r・回帰直線に与える影響
// k-causation               相関関係と因果関係のちがい
// k-spurious-correlation    疑似相関（第3の変数＝交絡因子が両方に影響）  ※新規
