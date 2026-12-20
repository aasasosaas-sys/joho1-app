// 四分位数と箱ひげ図：並べ替え→最小・最大→中央値→前半・後半→Q1・Q3→箱ひげ図 を1段ずつ作る。2組の比較、ヒストグラムとの比較。
import { createStage, tween } from "../core/stage.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";
import { stat as hstat } from "../core/hud.js";

export const meta = {
  id: "stats-box", title: "四分位数と箱ひげ図", unit: { major: "データ分析", middle: "データの散らばり（四分位数・箱ひげ図）" },
  knowledge: ["k-quartile-boxplot", "k-quartile-method", "k-boxplot-compare", "k-frequency-histogram", "k-outlier-effect"], level: 2, threeD: false,
  summary: "データを小さい順に並べ、4等分する区切り（四分位数）を見つけて箱ひげ図を組み立てる。点を動かして、どの値が図を変えるのか、ヒストグラムとは何が違うのかを確かめる。",
};

const SVGNS = "http://www.w3.org/2000/svg";
// 架空のデータ（入力順。並べ替えの段階を見せるため、わざとばらばらの順にしてある）
const PRESETS = {
  class: { label: "2クラスの小テスト（A組15人・B組16人）", names: ["A組", "B組"],
    A: [62, 48, 75, 55, 90, 68, 40, 71, 58, 83, 35, 66, 52, 79, 60],
    B: [70, 64, 58, 72, 66, 61, 80, 55, 68, 74, 63, 69, 77, 59, 67, 45] },
  same: { label: "箱ひげ図が同じ2組（P組・Q組 各19人）", names: ["P組", "Q組"],
    A: [50, 33, 70, 10, 47, 60, 25, 53, 90, 40, 65, 35, 56, 44, 75, 30, 51, 67, 49],
    B: [63, 15, 85, 36, 50, 10, 62, 38, 90, 20, 65, 37, 70, 30, 61, 35, 80, 39, 64] },
  small: { label: "少ないデータ（7個・8個）", names: ["X組", "Y組"],
    A: [72, 30, 88, 45, 64, 51, 39], B: [58, 50, 66, 61, 47, 70, 55, 52] },
};

// ---- 統計（教科書の方法：中央値で前半・後半に分け、それぞれの中央値を Q1・Q3 とする。奇数個のときは中央の値を前半・後半に含めない）----
export const median = a => { const n = a.length, m = n >> 1; return n % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
export function five(vals) {
  const s = [...vals].sort((a, b) => a - b), n = s.length, h = n >> 1;
  const lo = s.slice(0, h), hi = s.slice(n % 2 ? h + 1 : h);
  return { s, n, h, min: s[0], max: s[n - 1], q1: median(lo), q2: median(s), q3: median(hi), mean: s.reduce((x, y) => x + y, 0) / n };
}
const midPos = (off, m) => m % 2 ? [off + (m >> 1)] : [off + m / 2 - 1, off + m / 2]; // 0始まりの位置
const rankTxt = (off, m) => { const p = midPos(off, m).map(i => i + 1); return p.length === 1 ? `${p[0]}番目` : `（${p[0]}番目＋${p[1]}番目）÷2`; };
const fmt = v => (Math.round(v * 100) / 100).toString();

export function mount(el, ctx = {}) {
  const narrow = (el.getBoundingClientRect().width || 900) < 600;
  const W = narrow ? 460 : 720, PADL = 46, PADR = 18;
  const st = { preset: "class", data: { A: [...PRESETS.class.A], B: [...PRESETS.class.B] }, act: "A", compare: false, hist: false, bin: 10, fence: false, mean: false, sel: null };
  let dead = false, phase = 0;
  const names = () => PRESETS[st.preset].names;
  const gname = g => names()[g === "A" ? 0 : 1];

  el.innerHTML = `<div class="eyebrow">体験 · データ分析</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  cv.innerHTML = `<svg role="img" aria-label="データのカード、数直線上の点、箱ひげ図" style="touch-action:none"></svg>`;
  const svg = cv.querySelector("svg");
  const X = v => PADL + v / 100 * (W - PADL - PADR);
  const Xinv = x => (x - PADL) / (W - PADL - PADR) * 100;

  // ---- 描画 ----
  const rowsShown = () => st.compare ? ["A", "B"] : [st.act];
  const rowTop = r => 140 + r * 112;
  function cardGeom(n) { const cw = Math.min(36, (W - PADL - PADR) / n); const x0 = PADL + ((W - PADL - PADR) - cw * n) / 2; return { cw, x0 }; }
  function ranksOf(vals) { const idx = vals.map((v, i) => i).sort((a, b) => vals[a] - vals[b] || a - b); const r = []; idx.forEach((i, p) => r[i] = p); return r; }

  function render(ph = phase) {
    const rows = rowsShown(), H = rowTop(rows.length) + 48;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const vals = st.data[st.act], F = five(vals), n = F.n, rk = ranksOf(vals), { cw, x0 } = cardGeom(n);
    hstat("表示中の組", gname(st.act)); hstat("データ数 n", n + " 個"); hstat("最小・最大", `${F.min} ／ ${F.max}`);
    hstat("Q1・Q2・Q3", `${fmt(F.q1)} ／ ${fmt(F.q2)} ／ ${fmt(F.q3)}`); hstat("四分位範囲", fmt(F.q3 - F.q1)); hstat("範囲", F.max - F.min); hstat("平均値", fmt(F.mean));
    const lowEnd = F.h, upStart = n % 2 ? F.h + 1 : F.h;
    const q2p = midPos(0, n), q1p = midPos(0, F.h), q3p = midPos(upStart, F.h);
    const posKind = p => {
      if (ph >= 5 && (q1p.includes(p) || q3p.includes(p))) return "q13";
      if (ph >= 3 && q2p.includes(p)) return "q2";
      if (ph >= 2 && (p === 0 || p === n - 1)) return "mm";
      return "";
    };
    let h = "";
    // カード列（作図中の組）
    h += `<text x="${PADL}" y="16" font-size="12.5" fill="var(--ink2)">${gname(st.act)}のデータ ${ph >= 1 ? "— 小さい順に並べた" : "— 入力された順（まだ並べていない）"}（${n}個）</text>`;
    vals.forEach((v, i) => {
      const p = ph >= 1 ? rk[i] : i, k = posKind(rk[i]);
      const excl = ph >= 4 && n % 2 && rk[i] === F.h;
      const stroke = k === "q13" ? "var(--info)" : k === "q2" ? "var(--accent)" : k === "mm" ? "var(--ink)" : "var(--line)";
      const fill = k === "q13" ? "var(--info-soft)" : k === "q2" ? "var(--accent-soft)" : "var(--surface)";
      const sel = st.sel && st.sel.g === st.act && st.sel.i === i;
      h += `<g class="card" data-i="${i}" transform="translate(${x0 + p * cw} 28)"><rect x="1" y="0" width="${cw - 2}" height="30" rx="4" fill="${fill}" stroke="${sel ? "var(--warm)" : stroke}" stroke-width="${k || sel ? 2.5 : 1}" ${excl ? 'stroke-dasharray="4 3"' : ""}/>
        <text x="${cw / 2}" y="20" font-size="${cw < 24 ? 9.5 : 12}" text-anchor="middle" font-family="var(--mono)" fill="var(--ink)">${fmt(v)}</text>
        ${ph >= 1 ? `<text x="${cw / 2}" y="42" font-size="${cw < 24 ? 8 : 10}" text-anchor="middle" fill="var(--ink2)">${p + 1}</text>` : ""}</g>`;
    });
    const cx = p => x0 + p * cw + cw / 2, midX = ps => ps.reduce((s, p) => s + cx(p), 0) / ps.length;
    const nw = k => ph === k ? ' class="nw"' : "";
    if (ph >= 2) h += `<g${nw(2)}>${lab(cx(0), "最小", "var(--ink)")}${lab(cx(n - 1), "最大", "var(--ink)")}</g>`;
    if (ph >= 3) h += `<g${nw(3)}>${lab(midX(q2p), "Q2", "var(--accent)")}</g>`;
    if (ph >= 4) {
      const br = (a, b, c, t) => `<path d="M${x0 + a * cw + 2} 94 v6 H${x0 + (b + 1) * cw - 2} v-6" fill="none" stroke="${c}" stroke-width="2"/><text x="${(x0 + a * cw + x0 + (b + 1) * cw) / 2}" y="113" font-size="11" text-anchor="middle" fill="${c}">${t}</text>`;
      h += `<g${nw(4)}>${br(0, lowEnd - 1, "var(--info)", "前半")}${br(upStart, n - 1, "var(--warm)", "後半")}</g>`;
    }
    if (ph >= 5) h += `<g${nw(5)}>${lab(midX(q1p), "Q1", "var(--info)", 128)}${lab(midX(q3p), "Q3", "var(--info)", 128)}</g>`;
    // 行（点の数直線＋箱ひげ図）
    rows.forEach((g, r) => {
      const top = rowTop(r), base = top + 62, by = top + 88, v = st.data[g], G = five(v), active = g === st.act;
      const p = active ? ph : 6;
      h += `<text x="4" y="${by + 4}" font-size="12.5" font-weight="700" fill="var(--ink)">${gname(g)}</text>`;
      h += `<line x1="${PADL}" x2="${W - PADR}" y1="${base + 8}" y2="${base + 8}" stroke="var(--line)"/>`;
      const stack = {};
      v.forEach((val, i) => {
        const k = stack[val] = (stack[val] || 0) + 1, cy = base - (k - 1) * 12;
        const sel = st.sel && st.sel.g === g && st.sel.i === i;
        h += `<circle cx="${X(val)}" cy="${cy}" r="5.5" fill="${g === "A" ? "var(--info)" : "var(--warm)"}" ${sel ? 'stroke="var(--ink)" stroke-width="2.5"' : ""}/>
          <circle data-dot="1" data-g="${g}" data-i="${i}" cx="${X(val)}" cy="${cy}" r="13" fill="transparent" style="cursor:ew-resize"><title>${fmt(val)}（ドラッグで値を変える）</title></circle>`;
      });
      if (active && ph === 6 && !st.compare) {
        [G.min, G.q1, G.q2, G.q3, G.max].forEach((val, j) => {
          const ps = [[0], q1p, q2p, q3p, [n - 1]][j];
          h += `<line class="nw" x1="${midX(ps)}" y1="${j === 1 || j === 3 ? 132 : 120}" x2="${X(val)}" y2="${by - 16}" stroke="var(--ink2)" stroke-dasharray="2 4" opacity=".55"/>`;
        });
      }
      h += boxSVG(G, by, p, g);
    });
    // 軸
    const ay = rowTop(rows.length) + 16;
    h += `<line x1="${PADL}" x2="${W - PADR}" y1="${ay}" y2="${ay}" stroke="var(--ink2)"/>`;
    for (let t = 0; t <= 100; t += 10) h += `<line x1="${X(t)}" x2="${X(t)}" y1="${ay}" y2="${ay + 5}" stroke="var(--ink2)"/><text x="${X(t)}" y="${ay + 19}" font-size="11" text-anchor="middle" fill="var(--ink2)">${t}</text>`;
    h += `<text x="${W - PADR}" y="${ay + 31}" font-size="11" text-anchor="end" fill="var(--ink2)">点</text>`;
    // 並べ替え係
    h += `<g class="sorterg" style="opacity:0"></g>`;
    svg.innerHTML = h;
    svg.querySelector(".sorterg").appendChild(sorter);
    renderHist(); renderTable();
  }
  function lab(x, t, c, y = 86) { return `<text x="${x}" y="${y}" font-size="12" font-weight="700" text-anchor="middle" fill="${c}">${t}</text>`; }
  function boxSVG(G, by, p, g) {
    const c = g === "A" ? "var(--info)" : "var(--warm)";
    let s = "";
    const tick = (v, t, k) => `<g${p === k ? ' class="nw"' : ""}><line x1="${X(v)}" x2="${X(v)}" y1="${by - 13}" y2="${by + 13}" stroke="var(--ink)" stroke-width="2"/>${p < 6 ? `<text x="${X(v)}" y="${by + 25}" font-size="10.5" text-anchor="middle" fill="var(--ink2)">${t}</text>` : ""}</g>`;
    if (p < 6) {
      if (p >= 2) s += tick(G.min, "最小", 2) + tick(G.max, "最大", 2);
      if (p >= 3) s += tick(G.q2, "Q2", 3);
      if (p >= 5) s += tick(G.q1, "Q1", 5) + tick(G.q3, "Q3", 5);
      return s;
    }
    const iqr = G.q3 - G.q1, lf = G.q1 - 1.5 * iqr, uf = G.q3 + 1.5 * iqr;
    const inside = G.s.filter(v => !st.fence || (v >= lf && v <= uf));
    const wl = st.fence ? Math.min(...inside, G.q1) : G.min, wh = st.fence ? Math.max(...inside, G.q3) : G.max;
    s += `<g class="${p === 6 ? "nw" : ""}">
      <line x1="${X(wl)}" x2="${X(G.q1)}" y1="${by}" y2="${by}" stroke="var(--ink)" stroke-width="2"/><line x1="${X(G.q3)}" x2="${X(wh)}" y1="${by}" y2="${by}" stroke="var(--ink)" stroke-width="2"/>
      <line x1="${X(wl)}" x2="${X(wl)}" y1="${by - 9}" y2="${by + 9}" stroke="var(--ink)" stroke-width="2"/><line x1="${X(wh)}" x2="${X(wh)}" y1="${by - 9}" y2="${by + 9}" stroke="var(--ink)" stroke-width="2"/>
      <rect x="${X(G.q1)}" y="${by - 13}" width="${Math.max(1, X(G.q3) - X(G.q1))}" height="26" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="2"/>
      <line x1="${X(G.q2)}" x2="${X(G.q2)}" y1="${by - 13}" y2="${by + 13}" stroke="var(--ink)" stroke-width="3"/>`;
    if (st.mean) s += `<path d="M${X(G.mean) - 5} ${by - 5} l10 10 m0 -10 l-10 10" stroke="var(--ng)" stroke-width="2.5"/>`;
    if (st.fence) {
      G.s.filter(v => v < lf || v > uf).forEach(v => { s += `<circle cx="${X(v)}" cy="${by}" r="5" fill="var(--surface)" stroke="var(--ng)" stroke-width="2"/>`; });
      [lf, uf].forEach(f => { if (f >= 0 && f <= 100) s += `<line x1="${X(f)}" x2="${X(f)}" y1="${by - 18}" y2="${by + 18}" stroke="var(--ng)" stroke-dasharray="3 3" opacity=".7"/>`; });
    }
    return s + "</g>";
  }

  // ---- ヒストグラム（同じ横軸で、下に箱ひげ図を添える）----
  const hv = document.createElement("div"); hv.className = "canvas"; hv.style.marginTop = "10px"; hv.hidden = true; left.appendChild(hv);
  function renderHist() {
    hv.hidden = !st.hist; if (!st.hist) return;
    const groups = ["A", "B"], side = !narrow, PW = side ? W / 2 : W, PH = 210, HH = side ? PH : PH * 2;
    const nb = Math.ceil(100 / st.bin), cnt = g => { const c = Array(nb).fill(0); st.data[g].forEach(v => c[Math.min(nb - 1, Math.floor(v / st.bin))]++); return c; };
    const C = { A: cnt("A"), B: cnt("B") }, maxC = Math.max(1, ...C.A, ...C.B);
    let h = `<svg viewBox="0 0 ${W} ${HH}" role="img" aria-label="ヒストグラムと箱ひげ図">`;
    groups.forEach((g, j) => {
      const ox = side ? j * PW : 0, oy = side ? 0 : j * PH, L = ox + 30, R = ox + PW - 12, T = oy + 36, B = oy + 140;
      const xs = v => L + v / 100 * (R - L), ys = c => B - c / maxC * (B - T);
      h += `<text x="${L}" y="${oy + 16}" font-size="12.5" font-weight="700" fill="var(--ink)">${gname(g)}のヒストグラム（階級の幅 ${st.bin}点）</text>`;
      C[g].forEach((c, k) => { const a = k * st.bin, b = Math.min(100, a + st.bin); if (c) h += `<rect x="${xs(a)}" y="${ys(c)}" width="${xs(b) - xs(a)}" height="${B - ys(c)}" fill="${g === "A" ? "var(--info)" : "var(--warm)"}" fill-opacity=".55" stroke="var(--surface)"/><text x="${(xs(a) + xs(b)) / 2}" y="${ys(c) - 3}" font-size="10" text-anchor="middle" fill="var(--ink2)">${c}</text>`; });
      h += `<line x1="${L}" x2="${R}" y1="${B}" y2="${B}" stroke="var(--ink2)"/>`;
      for (let t = 0; t <= 100; t += 20) h += `<text x="${xs(t)}" y="${B + 13}" font-size="10" text-anchor="middle" fill="var(--ink2)">${t}</text>`;
      const G = five(st.data[g]), by = B + 40, c = g === "A" ? "var(--info)" : "var(--warm)";
      h += `<line x1="${xs(G.min)}" x2="${xs(G.max)}" y1="${by}" y2="${by}" stroke="var(--ink)" stroke-width="1.5"/><rect x="${xs(G.q1)}" y="${by - 10}" width="${Math.max(1, xs(G.q3) - xs(G.q1))}" height="20" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="2"/><line x1="${xs(G.q2)}" x2="${xs(G.q2)}" y1="${by - 10}" y2="${by + 10}" stroke="var(--ink)" stroke-width="2.5"/>
        <line x1="${xs(G.min)}" x2="${xs(G.min)}" y1="${by - 7}" y2="${by + 7}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${xs(G.max)}" x2="${xs(G.max)}" y1="${by - 7}" y2="${by + 7}" stroke="var(--ink)" stroke-width="1.5"/>
        <text x="${R}" y="${by - 14}" font-size="10.5" text-anchor="end" fill="var(--ink2)">同じデータの箱ひげ図</text>`;
    });
    hv.innerHTML = h + "</svg>";
  }

  // ---- 並べ替え係（キャラ）----
  const sorter = char("sorter", { size: 34, title: "並べ替え係" }); sorter.setAttribute("x", -17); sorter.setAttribute("y", -30);
  const sorterG = () => svg.querySelector(".sorterg");

  // ---- ドラッグで値を変える ----
  let drag = null;
  svg.addEventListener("pointerdown", e => {
    const d = e.target.closest("[data-dot]"), c = e.target.closest(".card");
    if (d) { const g = d.dataset.g, i = +d.dataset.i; st.sel = { g, i }; st.act = g; drag = { g, i }; try { svg.setPointerCapture(e.pointerId); } catch {} e.preventDefault(); render(); syncCtl(); }
    else if (c) { st.sel = { g: st.act, i: +c.dataset.i }; render(); }
  });
  svg.addEventListener("pointermove", e => {
    if (!drag) return;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const m = svg.getScreenCTM(); if (!m) return;
    const v = Math.max(0, Math.min(100, Math.round(Xinv(pt.matrixTransform(m.inverse()).x))));
    if (st.data[drag.g][drag.i] !== v) { st.data[drag.g][drag.i] = v; render(); }
  });
  const endDrag = () => { if (drag) { simEvent(meta.id, "operate", { k: "drag", g: drag.g }); } drag = null; };
  svg.addEventListener("pointerup", endDrag); svg.addEventListener("pointercancel", endDrag);

  // ---- 操作パネル ----
  const ctl = document.createElement("div"); ctl.className = "panel"; ctl.style.marginTop = "10px"; left.appendChild(ctl);
  ctl.innerHTML = `
    <h3 style="margin-top:0">データと表示を変える</h3>
    <label class="field">データ<select data-k="preset">${Object.entries(PRESETS).map(([k, p]) => `<option value="${k}">${p.label}</option>`).join("")}</select></label>
    <div class="row" style="margin:6px 0"><span style="font-size:14px">作図する組：</span><div class="seg" data-k="act"><button data-v="A" style="min-height:44px"></button><button data-v="B" style="min-height:44px"></button></div></div>
    <div class="row"><label class="field" style="margin:0">値を追加（0〜100）<input type="number" min="0" max="100" value="50" data-k="newv" style="width:6em"></label>
      <button class="btn sm" data-a="add" style="min-height:44px">追加</button><button class="btn sm ghost" data-a="del" style="min-height:44px">選んだ点を削除</button></div>
    <p class="muted" style="font-size:12.5px;margin:.3em 0">点（●）を左右にドラッグすると値が変わります。カードや点をタップすると選べます。</p>
    <div class="row" style="gap:4px 14px">
      <label style="min-height:44px;display:flex;align-items:center;gap:6px"><input type="checkbox" data-k="compare"> 2組を並べて比較</label>
      <label style="min-height:44px;display:flex;align-items:center;gap:6px"><input type="checkbox" data-k="hist"> ヒストグラムも表示</label>
      <label style="min-height:44px;display:flex;align-items:center;gap:6px"><input type="checkbox" data-k="fence"> 外れ値の基準（1.5×IQR）</label>
      <label style="min-height:44px;display:flex;align-items:center;gap:6px"><input type="checkbox" data-k="mean"> 平均値（×）も表示</label></div>
    <label class="field">ヒストグラムの階級の幅：<b data-o="bin"></b>点<input type="range" min="0" max="3" value="2" data-k="bin" aria-label="階級の幅"></label>
    <hr><h3>四分位数の求め方（<span data-o="gn"></span>）</h3><div class="callout" data-o="how"></div>
    <div style="overflow-x:auto"><table data-o="tbl" style="border-collapse:collapse;font-size:13.5px;width:100%;min-width:320px"></table></div>`;
  const out = k => ctl.querySelector(`[data-o="${k}"]`);
  const BINS = [2, 5, 10, 20];
  function syncCtl() {
    ctl.querySelector('[data-k="preset"]').value = st.preset;
    [...ctl.querySelectorAll('[data-k="act"] button')].forEach(b => { b.textContent = gname(b.dataset.v); b.setAttribute("aria-pressed", b.dataset.v === st.act); });
    ["compare", "hist", "fence", "mean"].forEach(k => ctl.querySelector(`[data-k="${k}"]`).checked = st[k]);
    out("bin").textContent = st.bin;
  }
  function renderTable() {
    const F = five(st.data[st.act]), n = F.n, upStart = n % 2 ? F.h + 1 : F.h;
    out("gn").textContent = gname(st.act);
    out("how").innerHTML = `
      ① 小さい順に並べる（n＝${n}、${n % 2 ? "奇数" : "偶数"}）<br>
      ② Q2（中央値）＝${rankTxt(0, n)}＝<b>${fmt(F.q2)}</b><br>
      ③ 前半＝1〜${F.h}番目${n % 2 ? `（中央の${F.h + 1}番目は前半にも後半にも入れない）` : ""}、後半＝${upStart + 1}〜${n}番目<br>
      ④ Q1＝前半の中央値＝${rankTxt(0, F.h)}＝<b>${fmt(F.q1)}</b>、Q3＝後半の中央値＝${rankTxt(upStart, F.h)}＝<b>${fmt(F.q3)}</b><br>
      四分位範囲＝Q3−Q1＝${fmt(F.q3)}−${fmt(F.q1)}＝<b>${fmt(F.q3 - F.q1)}</b>`;
    const r = g => { const G = five(st.data[g]); return `<tr><th style="text-align:left;padding:4px 6px;border-bottom:1px solid var(--line)">${gname(g)}</th>${[G.n, G.min, G.q1, G.q2, G.q3, G.max, G.max - G.min, G.q3 - G.q1, Math.round(G.mean * 10) / 10].map(v => `<td style="padding:4px 6px;text-align:right;border-bottom:1px solid var(--line);font-family:var(--mono)">${fmt(v)}</td>`).join("")}</tr>`; };
    out("tbl").innerHTML = `<tr>${["", "人数", "最小", "Q1", "Q2", "Q3", "最大", "範囲", "四分位範囲", "平均"].map(t => `<th style="padding:4px 6px;font-weight:700;font-size:12px;text-align:right;color:var(--ink2)">${t}</th>`).join("")}</tr>${r("A")}${r("B")}`;
  }
  function loadPreset(k) { st.preset = k; st.data = { A: [...PRESETS[k].A], B: [...PRESETS[k].B] }; st.sel = null; st.act = "A"; }
  ctl.addEventListener("input", e => {
    const k = e.target.dataset.k; if (!k || k === "newv") return;
    if (k === "preset") loadPreset(e.target.value);
    else if (k === "bin") st.bin = BINS[+e.target.value];
    else st[k] = e.target.checked;
    syncCtl(); render(); simEvent(meta.id, "operate", { k });
  });
  ctl.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.v) { st.act = b.dataset.v; st.sel = null; }
    else if (b.dataset.a === "add") {
      const v = Math.max(0, Math.min(100, Math.round(+ctl.querySelector('[data-k="newv"]').value || 0)));
      if (st.data[st.act].length >= 30) return toast("1組30個までです");
      st.data[st.act].push(v); st.sel = { g: st.act, i: st.data[st.act].length - 1 };
    } else if (b.dataset.a === "del") {
      if (!st.sel) return toast("先に点かカードを選んでください");
      if (st.data[st.sel.g].length <= 4) return toast("4個未満にはできません");
      st.data[st.sel.g].splice(st.sel.i, 1); st.sel = null;
    } else return;
    syncCtl(); render(); simEvent(meta.id, "operate", { k: b.dataset.a || "act" });
  });
  function toast(t) { const d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 1600); }

  // ---- 観察（ステージ）: 段階はデータに依らず6つ。各段階は今のデータで描く ----
  const obs = document.createElement("div"); left.insertBefore(obs, hv); hv.after(ctl);

  // ---- ミッション（条件変更の段階で出す）----
  const msHost = document.createElement("div"); msHost.hidden = true; msHost.style.marginTop = "10px"; ctl.after(msHost);
  const TGT = [20, 40, 55, 70, 90];
  const MS = missionPanel(msHost, meta.id, [
    { id: "order", title: "注文どおりの箱ひげ図", goal: "作図中の組を<b>10個</b>にし、最小20・Q1 40・Q2 55・Q3 70・最大90 の箱ひげ図を作る。さらに<b>平均値はできるだけ小さく</b>（同じ箱ひげ図でも平均は動かせる）。", stars: [40, 75, 95] },
    { id: "fence", title: "ぎりぎりの外れ値", goal: "データ「2クラス」のB組に<b>値を1つ追加</b>して、1.5×IQR の基準で<b>大きい側の外れ値</b>にする。外れ値になる最小の値に近いほど高得点（追加するとQ1・Q3も変わる）。", stars: [55, 85, 100] },
  ]);
  const msBtns = document.createElement("div"); msBtns.className = "row"; msBtns.style.marginTop = "6px";
  msBtns.innerHTML = `<button class="btn sm" data-m="order" style="min-height:44px">「注文どおり」を判定</button><button class="btn sm" data-m="fence" style="min-height:44px">「ぎりぎりの外れ値」を判定</button>`;
  msHost.appendChild(msBtns);
  const isUpOut = vals => { const G = five(vals); return v => v > G.q3 + 1.5 * (G.q3 - G.q1); };
  msBtns.addEventListener("click", e => {
    const m = e.target.closest("[data-m]")?.dataset.m; if (!m) return;
    if (m === "order") {
      const v = st.data[st.act], G = five(v);
      if (G.n !== 10) return MS.report(m, 0, `${gname(st.act)}は${G.n}個（10個にしよう）`);
      const got = [G.min, G.q1, G.q2, G.q3, G.max], ok = got.filter((x, i) => x === TGT[i]).length;
      if (ok < 5) return MS.report(m, ok * 7, `一致 ${ok}/5（今：${got.map(fmt).join("・")}）`);
      MS.report(m, Math.round(Math.max(40, Math.min(100, 40 + 60 * (58.5 - G.mean) / 7))), `箱ひげ図は一致・平均値 ${fmt(G.mean)}`);
    } else {
      const base = PRESETS.class.B, v = st.data.B;
      if (st.preset !== "class" || v.length !== base.length + 1) return MS.report(m, 0, "データ「2クラス」のB組に1つだけ追加しよう");
      const rest = [...v]; for (const b of base) { const i = rest.indexOf(b); if (i < 0) return MS.report(m, 0, "もとのB組の値は変えずに、1つ追加だけ"); rest.splice(i, 1); }
      const add = rest[0];
      let vmin = null; for (let x = 0; x <= 100; x++) if (isUpOut([...base, x])(x)) { vmin = x; break; }
      if (!isUpOut(v)(add)) return MS.report(m, 0, `${add}点はまだ外れ値ではない（基準の線をこえていない）`);
      MS.report(m, Math.max(0, 100 - 15 * (add - vmin)), `${add}点を追加 → 外れ値（上側の基準 ${fmt(five(v).q3 + 1.5 * (five(v).q3 - five(v).q1))}）`);
    }
    simEvent(meta.id, "operate", { k: "mission", m });
  });
  const fadeNew = async () => { const els = [...svg.querySelectorAll(".nw")]; els.forEach(x => x.style.opacity = 0); await tween(450, p => els.forEach(x => x.style.opacity = p), stage); };
  const stepRun = k => async () => { phase = k; render(); await fadeNew(); };
  const stepSnap = k => () => { phase = k; render(); };
  const stage = createStage(obs, {
    reset() { phase = 0; render(); },
    onStep(i) { if (i > 0 && cycIdx === 1) { cyc.set(2); cycIdx = 2; } },
    steps: [
      { label: "① 並べ替え係が、データを小さい順に並べる", snap: stepSnap(1), run: async () => {
          phase = 0; render(); const vals = st.data[st.act], rk = ranksOf(vals), { cw, x0 } = cardGeom(vals.length);
          const cards = [...svg.querySelectorAll(".card")], sg = sorterG(); sg.style.opacity = 1;
          await tween(1300, p => { cards.forEach(c => { const i = +c.dataset.i, x = x0 + (i + (rk[i] - i) * p) * cw; c.setAttribute("transform", `translate(${x} 28)`); }); sg.setAttribute("transform", `translate(${x0 + p * cw * (vals.length - 1) + cw / 2} 26)`); }, stage);
          phase = 1; render(); } },
      { label: "② 両端を見る：いちばん左が最小値、いちばん右が最大値", run: stepRun(2), snap: stepSnap(2) },
      { label: "③ まん中の位置の値が中央値（第2四分位数 Q2）", run: stepRun(3), snap: stepSnap(3) },
      { label: "④ 中央値を境に、前半と後半に分ける", run: stepRun(4), snap: stepSnap(4) },
      { label: "⑤ 前半の中央値が Q1、後半の中央値が Q3", run: stepRun(5), snap: stepSnap(5) },
      { label: "⑥ Q1〜Q3 を箱、最小〜最大をひげにして箱ひげ図の完成", run: stepRun(6), snap: stepSnap(6) },
    ],
  });

  const lg = legend(["sorter"]); lg.querySelector(".lg span").innerHTML = "<b>並べ替え係</b> … データを比べて小さい順に並べる役（整列そのものを表す）";
  lg.insertAdjacentHTML("beforeend", `<div class="lg"><svg width="28" height="20" viewBox="0 0 28 20"><rect x="2" y="2" width="24" height="16" rx="3" fill="var(--surface)" stroke="var(--line)"/></svg><span><b>カード</b>・<b>●</b> … 1つのデータ（1人の点数）。カードは並び順、●は数直線上の位置を表す</span></div>`);
  left.appendChild(lg);
  note(left, "四分位数の求め方にはいくつかの流儀があります。ここでは教科書と同じく「中央値で前半・後半に分け（データが奇数個なら中央の値はどちらにも入れない）、それぞれの中央値を Q1・Q3 とする」方法です。表計算ソフトの QUARTILE 関数などは別の計算方法なので、値が少し異なることがあります。外れ値の基準（箱の長さの1.5倍）もよく使われる目安の一つで、唯一の定義ではありません。データはすべて架空です。");

  // ---- 学習サイクル ----
  const flow = document.createElement("div"); right.appendChild(flow);
  let cycIdx = 0;
  const waitFor = f => new Promise(res => { const t = setInterval(() => { if (dead) return clearInterval(t); if (f()) { clearInterval(t); res(); } }, 300); });
  (async () => {
    guide(flow, "これから、A組15人の点数から箱ひげ図を1段ずつ作ります。まず予測しよう。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "箱ひげ図の「箱」（Q1からQ3まで）の範囲に入るデータは、全体のおよそどれくらい？",
      choices: ["約4分の1（25%）", "約半分（50%）", "約4分の3（75%）", "データの散らばり方によって毎回大きく変わる"], answer: 1, k: ["k-quartile-boxplot"] };
    await ask(flow, P1); if (dead) return;
    cyc.set(1); cycIdx = 1;
    guide(flow, "左の ▶ で再生するか ▶| でコマ送りして、カードが並べ替えられ、区切りが見つかっていく様子を見よう。");
    await waitFor(() => stage.i >= stage.steps.length); if (dead) return;
    cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "Q2で全体を半分に、Q1・Q3でさらにその半分に分けるので、4つの区間にほぼ同じ個数ずつ入る。箱（Q1〜Q3）はまん中の2区間ぶん＝約半分。");
    guide(flow, "いちばん右の●（最大値）をさらに右へドラッグしてみよう。箱はどうなる？");
    await ask(flow, { simId: meta.id, type: "reason", q: "最大値の点を大きくしても、Q1・Q2・Q3（箱）がほとんど変わらないのはなぜ？",
      choices: ["四分位数は、値の大きさではなく「小さい順で何番目か」という位置で決まるから", "四分位数は平均値をもとに計算するから", "大きすぎる値は自動的に計算から除かれるから", "最大値はいつもQ3と同じ値になるから"], answer: 0,
      why: "並び順が変わらなければ、Q1・Q2・Q3にあたる位置のデータは同じ。動くのはひげ（最大値）だけ。これが「中央値や四分位数は外れ値の影響を受けにくい」理由（平均値は影響を受ける。「平均値（×）も表示」で比べよう）。", k: ["k-outlier-effect", "k-quartile-boxplot"] });
    if (dead) return; cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "データが16個（偶数）のとき、第1四分位数Q1の求め方として正しいのは？（「作図する組」をB組にすると確かめられる）",
      choices: ["小さい順で4番目の値", "小さい順で4番目と5番目の値の平均", "最小値と中央値の平均", "16 ÷ 4 ＝ 4 なので、値4以下のデータの個数"], answer: 1,
      why: "偶数個なら前半は1〜8番目の8個。その中央値は4番目と5番目の平均。中央値（Q2）も8番目と9番目の平均になる。", k: ["k-quartile-method"] });
    if (dead) return; cyc.set(5); cycIdx = 5;
    guide(flow, "条件を変えて再実験：データを「箱ひげ図が同じ2組（P組・Q組）」にし、「ヒストグラムも表示」をオンにしよう。");
    const P2 = { simId: meta.id, type: "predict", q: "P組とQ組は、最小・Q1・Q2・Q3・最大がまったく同じ（箱ひげ図が同じ）。ヒストグラムの形はどうなる？",
      choices: ["箱ひげ図が同じなら、ヒストグラムも必ず同じ形になる", "ヒストグラムの形は大きくちがうことがある", "ヒストグラムは作れない", "階級の幅を変えると箱ひげ図も変わる"], answer: 1, k: ["k-frequency-histogram", "k-boxplot-compare"] };
    await ask(flow, P2); if (dead) return;
    const auto = document.createElement("div"); auto.innerHTML = `<button class="btn sm ghost" style="min-height:44px">この条件にする</button>`; flow.appendChild(auto);
    auto.querySelector("button").onclick = () => { loadPreset("same"); st.hist = true; st.compare = true; syncCtl(); render(); };
    await waitFor(() => st.preset === "same" && st.hist); if (dead) return; auto.remove();
    revealPredict(flow, P2, "Q組は30台と60台に山が2つあり、まん中が空いている。箱ひげ図は5つの値しか表さないので、山がいくつあるか（分布の形）は分からない。分布の形を見るにはヒストグラム、5つの値やばらつきを複数の組で比べるには箱ひげ図が向いている。階級の幅を2〜20に変えると、ヒストグラムの見え方も変わることを確かめよう。");
    msHost.hidden = false; guide(flow, "条件パネルの下に<b>ミッション</b>が出た。四分位数の決まり方を使って挑戦しよう。");
    await ask(flow, { simId: meta.id, type: "apply", q: "各20人のA組・B組のテストの箱ひげ図から読み取った値は、A組：最小20, Q1 45, Q2 60, Q3 70, 最大95、B組：最小35, Q1 50, Q2 55, Q3 62, 最大80。確実に正しいと言えるのは？",
      choices: ["A組の平均点はB組の平均点より高い", "A組には60点以上の生徒が10人以上いる", "B組の四分位範囲はA組より大きい", "B組には80点の生徒はいない"], answer: 1,
      why: "20人なら Q2＝（10番目＋11番目）÷2＝60 なので、11番目は60点以上 → 11〜20番目の10人は60点以上。①箱ひげ図から平均は分からない（平均が描かれていない場合）。③ B組の四分位範囲は12、A組は25でA組が大きい。④最大値80なので80点の生徒は少なくとも1人いる。", k: ["k-quartile-boxplot", "k-boxplot-compare"] });
    if (dead) return; cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題・応用</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-quartile-boxplot">四分位数・箱ひげ図の問題</a><a class="btn sm ghost" href="#/practice/k/k-frequency-histogram">ヒストグラムの問題</a><a class="btn sm ghost" href="#/practice/k/k-outlier-effect">外れ値の問題</a></div>`;
    flow.appendChild(rel); cyc.set(7); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  syncCtl(); render();
  return { destroy() { dead = true; stage.destroy(); } };
}

// knowledge ids:
// k-quartile-boxplot   四分位数（Q1・Q2・Q3）と箱ひげ図（最小・Q1・Q2・Q3・最大）の意味と読み取り
// k-quartile-method    四分位数の求め方（中央値で前半・後半に分け各中央値。奇数個は中央を除く・偶数個は2つの平均）  ※新規
// k-boxplot-compare    複数の組を箱ひげ図で比べる／箱ひげ図から確実に言えること・言えないこと  ※新規
// k-frequency-histogram 度数分布表・ヒストグラム（階級の幅で見え方が変わる、分布の形が分かる）
// k-outlier-effect     外れ値が平均値・分散などに与える影響（中央値・四分位数は受けにくい）、1.5×IQR の目安
