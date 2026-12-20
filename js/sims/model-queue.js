// 待ち行列のシミュレーション（購買のレジ）。乱数→累積相対度数→到着間隔、待ち人数・待ち時間、多数回試行の分布、確定的モデルとの比較。
import { createStage, tween } from "../core/stage.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "model-queue", title: "待ち行列のシミュレーション：レジに行列ができるわけ", unit: { major: "モデル化とシミュレーション", middle: "確率的モデルのシミュレーション" },
  knowledge: ["k-queue-model", "k-random-to-interval", "k-model-stochastic", "k-model-deterministic", "k-pseudo-random", "k-sim-discrete", "k-sim-repeat-trials"], level: 2, threeD: false,
  summary: "購買のレジに来る客の到着間隔を乱数で決め、待ち人数と待ち時間を1人ずつ追う。平均では間に合っているのに行列ができる理由と、何回も試行して分布で判断する意味を確かめる。",
};

// 到着間隔の分布（架空の記録：相対度数）。平均 = 2.5分
const CLASSES = [{ iv: 0, p: 0.10 }, { iv: 1, p: 0.15 }, { iv: 2, p: 0.25 }, { iv: 3, p: 0.25 }, { iv: 4, p: 0.15 }, { iv: 5, p: 0.10 }];
let acc = 0; CLASSES.forEach(c => { c.lo = acc; acc = Math.round((acc + c.p) * 100) / 100; c.cum = acc; });
const MEAN = CLASSES.reduce((s, c) => s + c.iv * c.p, 0); // 2.5
const lookup = r => CLASSES.findIndex(c => r < c.cum);
const fmt = v => (Math.round(v * 10) / 10).toString();

// 擬似乱数（シード付き：同じシードなら同じ乱数列）
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export function simulate({ N, svc, regs, mode, seed }) {
  const R = rng(seed), C = [], free = Array(regs).fill(0); let t = 0;
  for (let k = 0; k < N; k++) {
    let r = null, ci = -1, iv = 0;
    if (k > 0) { if (mode === "random") { r = Math.floor(R() * 100) / 100; ci = lookup(r); iv = CLASSES[ci].iv; } else iv = MEAN; }
    t += iv;
    let j = free.findIndex(f => f <= t); if (j < 0) { j = 0; for (let q = 1; q < regs; q++) if (free[q] < free[j]) j = q; }
    const start = Math.max(t, free[j]), end = start + svc; free[j] = end;
    C.push({ k: k + 1, r, ci, iv, arr: t, start, end, wait: start - t, reg: j });
  }
  const waitingAt = (tt) => C.filter(d => d.arr <= tt && d.start > tt);
  let maxQ = 0; C.forEach(c => { maxQ = Math.max(maxQ, waitingAt(c.arr).length); });
  const maxW = Math.max(...C.map(c => c.wait)), avgW = C.reduce((s, c) => s + c.wait, 0) / C.length;
  return { C, maxQ, maxW, avgW, waitingAt, tmax: Math.max(...C.map(c => c.end)) };
}

let W = 720; const SCN = 160, NS = "http://www.w3.org/2000/svg";

export function mount(el, ctx = {}) {
  W = (el.clientWidth || 800) < 620 ? 470 : 600;
  const st = { N: 10, svc: 2, regs: 1, mode: "random", seed: 7 };
  let cycIdx = 0, sim = simulate(st), prevHist = null, prevLabel = "";
  el.innerHTML = `
    <div class="eyebrow">体験 · モデル化とシミュレーション</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const setCyc = i => { if (i > cycIdx) { cycIdx = i; cyc.set(i); } };
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ---- canvas（上: 購買の様子 / 下: 客ごとの待ち時間・対応時間の図）----
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  cv.innerHTML = `<svg role="img" aria-label="レジの行列と、客ごとの待ち時間の図">
    <g class="scene"><rect x="0" y="0" width="${W}" height="${SCN}" fill="var(--surface2)" opacity=".55"/>
      <text x="14" y="${SCN - 12}" font-size="12" fill="var(--ink2)">入口 →</text>
      <text class="clock" x="${W - 14}" y="20" font-size="14" text-anchor="end" font-weight="700" fill="var(--ink)"></text>
      <text class="qn" x="${W - 14}" y="40" font-size="13" text-anchor="end" fill="var(--warm)"></text>
      <g class="regs"></g><g class="draw"></g><g class="cust"></g></g>
    <g class="gantt"></g></svg>`;
  const svg = cv.querySelector("svg"), gRegs = svg.querySelector(".regs"), gCust = svg.querySelector(".cust"), gG = svg.querySelector(".gantt"), gDraw = svg.querySelector(".draw");
  const clock = svg.querySelector(".clock"), qn = svg.querySelector(".qn");
  const nowBox = document.createElement("div"); nowBox.className = "callout"; nowBox.setAttribute("aria-live", "polite"); left.appendChild(nowBox);

  // 乱数係（ケイサン）
  const rk = char("alu", { size: 50, title: "乱数係" }); rk.setAttribute("x", 6); rk.setAttribute("y", 4); gDraw.appendChild(rk);
  const rkText = document.createElementNS(NS, "text"); rkText.setAttribute("x", 60); rkText.setAttribute("y", 34); rkText.setAttribute("font-size", "13"); rkText.setAttribute("fill", "var(--ink)"); rkText.setAttribute("font-family", "var(--mono)"); gDraw.appendChild(rkText);

  const REGX = W - 80, regY = (j) => st.regs === 1 ? 92 : st.regs === 2 ? [64, 122][j] : [48, 92, 136][j];
  let custEls = [];
  function buildScene() {
    gRegs.innerHTML = ""; gCust.innerHTML = ""; custEls = [];
    for (let j = 0; j < st.regs; j++) {
      const y = regY(j);
      gRegs.insertAdjacentHTML("beforeend", `<rect x="${REGX - 12}" y="${y - 16}" width="22" height="34" rx="3" fill="var(--surface)" stroke="var(--line)"/><text x="${REGX - 1}" y="${y + 30}" font-size="10" text-anchor="middle" fill="var(--ink2)">レジ${j + 1}</text>`);
      const c = char("clerk", { size: 48, title: "レジ係" }); c.setAttribute("x", REGX + 12); c.setAttribute("y", y - 30); gRegs.appendChild(c);
    }
    sim.C.forEach(c => {
      const g = document.createElementNS(NS, "g"); const ch = char("data", { size: 40, text: c.k, title: "客" + c.k });
      ch.setAttribute("x", -20); ch.setAttribute("y", -38); g.appendChild(ch); g.insertAdjacentHTML("beforeend", `<text x="0" y="16" font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)">${c.k}</text>`); g.style.opacity = 0; gCust.appendChild(g); custEls.push(g);
    });
  }
  // 時刻 tt で k 人目まで到着しているときの各客の位置
  function positions(tt, k) {
    const waiting = sim.C.filter((d, i) => i < k && d.arr <= tt && d.start > tt);
    const gap = Math.min(42, (REGX - 120) / Math.max(1, waiting.length));
    return sim.C.map((d, i) => {
      if (i >= k) return { x: 30, y: 92, o: 0 };
      if (d.end <= tt) return { x: W + 30, y: regY(d.reg) + 14, o: 0 };
      if (d.start <= tt) return { x: REGX - 40, y: regY(d.reg) + 14, o: 1 };
      const w = waiting.indexOf(d); return { x: REGX - 90 - w * gap, y: 106, o: 1 };
    });
  }
  const place = (P) => P.forEach((p, i) => { custEls[i].setAttribute("transform", `translate(${p.x} ${p.y})`); custEls[i].style.opacity = p.o; });

  // ガント図（客ごと：待ち＝橙、会計＝緑）
  const GX0 = 64, rowH = () => (st.N > 15 ? 16 : 20), gy0 = SCN + (W < 600 ? 50 : 34);
  const gH = () => gy0 + st.N * rowH() + 34;
  const XT = tt => GX0 + tt / Math.max(1, sim.tmax) * (W - GX0 - 16);
  function drawGantt(k, tt, p = 1, summary = false) {
    const rh = rowH(); let s = `<text x="10" y="${SCN + 20}" font-size="12.5" fill="var(--ink)" font-weight="700">客ごとの時間の流れ</text>
      <rect x="${W < 600 ? 10 : 170}" y="${SCN + (W < 600 ? 26 : 10)}" width="12" height="10" fill="var(--warm)"/><text x="${W < 600 ? 26 : 186}" y="${SCN + (W < 600 ? 35 : 19)}" font-size="11.5" fill="var(--ink2)">待ち時間</text>
      <rect x="${W < 600 ? 90 : 250}" y="${SCN + (W < 600 ? 26 : 10)}" width="12" height="10" fill="var(--accent)"/><text x="${W < 600 ? 106 : 266}" y="${SCN + (W < 600 ? 35 : 19)}" font-size="11.5" fill="var(--ink2)">会計（対応時間）</text>`;
    const step = sim.tmax > 40 ? 5 : sim.tmax > 20 ? 2 : 1;
    for (let m = 0; m <= sim.tmax + 0.001; m += step) s += `<line x1="${XT(m)}" x2="${XT(m)}" y1="${gy0 - 4}" y2="${gy0 + st.N * rh}" stroke="var(--line)"/><text x="${XT(m)}" y="${gy0 + st.N * rh + 14}" font-size="10" text-anchor="middle" fill="var(--ink2)">${m}</text>`;
    s += `<text x="${W - 16}" y="${gy0 + st.N * rh + 28}" font-size="10.5" text-anchor="end" fill="var(--ink2)">時刻（分）</text>`;
    sim.C.forEach((d, i) => {
      const y = gy0 + i * rh;
      s += `<text x="${GX0 - 8}" y="${y + rh * .7}" font-size="11" text-anchor="end" fill="var(--ink2)">客${d.k}</text>`;
      if (i >= k) return;
      const q = i === k - 1 ? p : 1;
      if (d.wait > 0) s += `<rect x="${XT(d.arr)}" y="${y + 3}" width="${Math.max(0, (XT(d.start) - XT(d.arr)) * q)}" height="${rh - 6}" fill="var(--warm)" opacity=".85"/>`;
      s += `<rect x="${XT(d.start)}" y="${y + 3}" width="${Math.max(0, (XT(d.end) - XT(d.start)) * q)}" height="${rh - 6}" fill="var(--accent)" opacity=".9"/>`;
      s += `<circle cx="${XT(d.arr)}" cy="${y + rh / 2}" r="3" fill="var(--ink)"/>`;
    });
    if (k > 0 && !summary) s += `<line x1="${XT(tt)}" x2="${XT(tt)}" y1="${gy0 - 8}" y2="${gy0 + st.N * rh}" stroke="var(--info)" stroke-width="2" stroke-dasharray="4 3"/>`;
    gG.innerHTML = s;
    svg.setAttribute("viewBox", `0 0 ${W} ${gH()}`);
  }

  function hudQ(k) {
    const n = Math.min(k, st.N), arrived = sim.C.slice(0, n), tt = n ? sim.C[n - 1].arr : 0;
    stat("到着した客", n + " / " + st.N + " 人");
    stat("いま待っている人", (n ? sim.waitingAt(tt).filter(d => d.k <= n).length : 0) + " 人");
    stat("待ち人数の最大", arrived.reduce((m, c) => Math.max(m, sim.waitingAt(c.arr).filter(d => d.k <= n).length), 0) + " 人");
    stat("最長の待ち時間", fmt(arrived.reduce((m, c) => Math.max(m, c.wait), 0)) + " 分");
    stat("引いた乱数", arrived.filter(c => c.r !== null).length + " 個");
    stat("経過時刻", fmt(tt) + " 分");
  }
  function drawInfo(k, summary) {
    hudQ(k);
    const tt = k ? sim.C[k - 1].arr : 0;
    clock.textContent = k ? `時刻 ${fmt(tt)} 分` : "時刻 0 分";
    const wq = k ? sim.waitingAt(tt).filter(d => d.k <= k).length : 0;
    qn.textContent = k ? `待っている人：${wq}人` : "";
    if (summary) {
      nowBox.innerHTML = `<b>結果（客${st.N}人・1回の試行）</b>：最大待ち人数 <b>${sim.maxQ}人</b> ／ 最長の待ち時間 <b>${fmt(sim.maxW)}分</b> ／ 平均の待ち時間 <b>${fmt(sim.avgW)}分</b><br><span class="muted" style="font-size:13px">待ち人数は「並んでいて、まだ会計が始まっていない人」の数（会計中の人は数えない）。</span>`;
      return;
    }
    if (!k) { nowBox.innerHTML = "▶ または ▶| で、客を1人ずつ来させよう。乱数係が乱数を引き、右の表で到着間隔に変換する。"; return; }
    const d = sim.C[k - 1], prev = sim.C[k - 2];
    const how = d.k === 1 ? "1人目は時刻0分に来るものとする。" : st.mode === "random"
      ? `乱数 <b class="mono">${d.r.toFixed(2)}</b> → ${CLASSES[d.ci].lo.toFixed(2)} ≦ r ＜ ${CLASSES[d.ci].cum.toFixed(2)} なので到着間隔 <b>${d.iv}分</b> → 到着時刻 ${fmt(prev.arr)} ＋ ${d.iv} ＝ <b>${fmt(d.arr)}分</b>。`
      : `確定的モデル：到着間隔はいつも <b>${fmt(MEAN)}分</b> → 到着時刻 ${fmt(prev.arr)} ＋ ${fmt(MEAN)} ＝ <b>${fmt(d.arr)}分</b>。`;
    const res = d.wait > 0 ? `レジ${d.reg + 1}が空くのは ${fmt(d.start)}分なので <b>${fmt(d.wait)}分待つ</b>。` : `レジ${d.reg + 1}が空いているので待たずに会計（${fmt(d.start)}〜${fmt(d.end)}分）。`;
    nowBox.innerHTML = `<b>客${d.k}</b>：${how}${res}`;
  }
  function render(k, summary = false) {
    const tt = k ? sim.C[k - 1].arr : 0;
    place(positions(tt, k)); drawGantt(k, tt, 1, summary); drawInfo(k, summary); hl(k && !summary ? sim.C[k - 1].ci : -1);
    rkText.textContent = k && !summary && sim.C[k - 1].r !== null ? `r = ${sim.C[k - 1].r.toFixed(2)} → ${sim.C[k - 1].iv}分` : st.mode === "fixed" ? "確定的：いつも2.5分" : "";
  }
  async function animate(k) {
    const d = sim.C[k - 1], t0 = k > 1 ? sim.C[k - 2].arr : 0;
    hl(d.ci); rkText.textContent = d.r !== null ? `r = ${d.r.toFixed(2)} → ${d.iv}分` : (k === 1 ? "1人目は時刻0分" : `いつも ${fmt(MEAN)}分`);
    drawInfo(k, false);
    await tween(380, p => rk.setAttribute("y", 4 - 6 * Math.sin(p * Math.PI)), stage);
    const A = positions(t0, k - 1), B = positions(d.arr, k); A[k - 1] = { x: 20, y: 106, o: 0 };
    clock.textContent = `時刻 ${fmt(d.arr)} 分`;
    await tween(700, p => place(A.map((a, i) => ({ x: a.x + (B[i].x - a.x) * p, y: a.y + (B[i].y - a.y) * p, o: a.o + (B[i].o - a.o) * p }))), stage);
    await tween(420, p => drawGantt(k, d.arr, p), stage);
    render(k);
  }

  // ---- stage ----
  const obs = document.createElement("div"); left.insertBefore(obs, nowBox);
  const stage = createStage(obs, { reset() { render(0); }, steps: [], onStep(i) { if (i > 0) setCyc(2); } });
  function buildSteps() {
    const steps = sim.C.map((d, i) => ({ label: `客${d.k}が来る（到着 ${fmt(d.arr)}分）`, run: () => animate(i + 1), snap: () => render(i + 1) }));
    steps.push({ label: "結果：最大待ち人数と待ち時間", run: async () => { place(positions(sim.tmax + 1, st.N)); render(st.N, true); }, snap: () => { render(st.N, true); place(positions(sim.tmax + 1, st.N)); } });
    return steps;
  }

  const leg = legend(["data", "clerk", "alu"]); const sp = leg.querySelectorAll(".lg span");
  sp[0].innerHTML = "<b>客（番号つき）</b> … 購買に来た1人の客。並ぶ→会計→出ていく";
  sp[1].innerHTML = "<b>レジ係</b> … 客1人の会計に「対応時間」だけかかる窓口。同時に1人しか対応できない";
  sp[2].innerHTML = "<b>乱数係</b> … 0以上1未満の乱数を引き、累積相対度数の表で到着間隔に変換する（確率的モデルの“ばらつき”を作る役）";
  left.appendChild(leg);
  note(left, "到着間隔は架空の記録（相対度数）を使い、0〜5分の整数に丸めています。客は1列に並び、空いたレジから順に呼ばれます。実際の店では、途中で並ぶのをやめる客や、会計時間のばらつきもあります。乱数はコンピュータが計算で作る擬似乱数で、同じシード（乱数列の番号）なら同じ列になります。");

  // ---- controls ----
  const ctl = document.createElement("div"); ctl.className = "panel"; ctl.style.marginTop = "var(--gap)"; left.insertBefore(ctl, leg);
  ctl.innerHTML = `
    <h3 style="margin-top:0">条件を変える</h3>
    <div class="field">到着間隔の決め方</div>
    <div class="seg" role="group" aria-label="到着間隔の決め方" style="flex-wrap:wrap">
      <button data-mode="random" aria-pressed="true">乱数で決める（確率的モデル）</button>
      <button data-mode="fixed" aria-pressed="false">いつも平均2.5分（確定的モデル）</button></div>
    <label class="field">1人あたりの対応時間：<b data-o="svc"></b>
      <input type="range" min="1" max="5" step="0.5" value="${st.svc}" data-k="svc" aria-label="対応時間"></label>
    <label class="field">レジの台数：<b data-o="regs"></b>
      <input type="range" min="1" max="3" step="1" value="${st.regs}" data-k="regs" aria-label="レジの台数"></label>
    <div class="row"><label class="field">客の人数<select data-k="N">${[10, 15, 20].map(v => `<option ${v == st.N ? "selected" : ""}>${v}</option>`).join("")}</select></label>
      <button class="btn sm ghost" data-a="seed">別の乱数列にする</button><span class="muted" data-o="seed" style="font-size:13px"></span></div>
    <h3>乱数 → 到着間隔 の変換表</h3>
    <div style="overflow-x:auto"><table class="qt" style="border-collapse:collapse;font-size:13.5px;width:100%">
      <thead><tr><th>到着間隔</th><th>相対度数</th><th>累積相対度数</th><th>乱数 r の範囲</th></tr></thead>
      <tbody>${CLASSES.map((c, i) => `<tr data-row="${i}"><td>${c.iv}分</td><td>${c.p.toFixed(2)}</td><td>${c.cum.toFixed(2)}</td><td class="mono">${c.lo.toFixed(2)} ≦ r ＜ ${c.cum.toFixed(2)}</td></tr>`).join("")}</tbody></table></div>
    <p class="muted" style="font-size:12.5px;margin:.4em 0 0">平均の到着間隔 ＝ Σ（到着間隔 × 相対度数）＝ ${fmt(MEAN)}分。r は0以上1未満の一様乱数（どの値も同じ確率で出る）。</p>
    <hr>
    <h3>同じ条件で何回も試す</h3>
    <button class="btn sm" data-a="many" disabled>100回試行する（客40人 × 100回）</button>
    <p class="muted" data-o="manyhint" style="font-size:12.5px">1回目の観察が終わると押せます。</p>
    <div class="canvas"><svg class="hist" viewBox="0 0 360 210" role="img" aria-label="最大待ち人数の分布"></svg></div>
    <div data-o="manysum" style="font-size:14px"></div>`;
  const style = document.createElement("style");
  style.textContent = `.qt th,.qt td{border-bottom:1px solid var(--line);padding:4px 6px;text-align:center}.qt tr.hl td{background:var(--hl);font-weight:700}`;
  ctl.appendChild(style);
  const out = k => ctl.querySelector(`[data-o="${k}"]`);
  function hl(i) { ctl.querySelectorAll(".qt tr[data-row]").forEach(tr => tr.classList.toggle("hl", +tr.dataset.row === i)); }
  function labels() { out("svc").textContent = fmt(st.svc) + "分"; out("regs").textContent = st.regs + "台"; out("seed").textContent = "乱数列 #" + st.seed; }
  function recompute() {
    sim = simulate(st); buildScene(); stage.setSteps(buildSteps());
    if (cycIdx >= 3) { render(st.N, true); place(positions(sim.tmax + 1, st.N)); nowBox.insertAdjacentHTML("beforeend", `<br><span class="muted" style="font-size:12.5px">（条件を変えた結果を表示中。▶で1人ずつ再生）</span>`); }
    labels(); if (cycIdx < 3) hudQ(stage.i);
  }
  ctl.addEventListener("input", e => {
    const k = e.target.dataset.k; if (!k) return;
    st[k] = +e.target.value; recompute(); simEvent(meta.id, "operate", { k, v: st[k] }); if (cycIdx >= 3) setCyc(5);
  });
  ctl.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.mode) { st.mode = b.dataset.mode; ctl.querySelectorAll("[data-mode]").forEach(x => x.setAttribute("aria-pressed", x === b)); recompute(); simEvent(meta.id, "operate", { k: "mode", v: st.mode }); }
    if (b.dataset.a === "seed") { st.seed = st.seed * 31 % 9973 + 11; recompute(); simEvent(meta.id, "operate", { k: "seed" }); }
    if (b.dataset.a === "many") manyTrials();
  });

  // ---- 多数回試行：最大待ち人数の分布 ----
  const hist = ctl.querySelector(".hist"); let manyTotal = 0;
  function manyTrials() {
    const T = 100, counts = {}; let sumQ = 0, sumW = 0;
    for (let i = 0; i < T; i++) { const s = simulate({ ...st, N: 40, seed: st.seed * 1000 + i * 7919 }); counts[s.maxQ] = (counts[s.maxQ] || 0) + 1; sumQ += s.maxQ; sumW += s.avgW; }
    stat("試行回数（累計）", (manyTotal += T) + " 回"); stat("最大待ち人数の平均", fmt(sumQ / T) + " 人");
    const label = `${st.mode === "random" ? "確率的" : "確定的"}・対応${fmt(st.svc)}分・レジ${st.regs}台`;
    drawHist(counts, label);
    out("manysum").innerHTML = `<b>${label}</b>：最大待ち人数の平均 <b>${fmt(sumQ / T)}人</b> ／ 待ち時間の平均 <b>${fmt(sumW / T)}分</b>${prevHist ? `<br><span class="muted">点線は前回（${prevLabel}）</span>` : ""}`;
    prevHist = counts; prevLabel = label; simEvent(meta.id, "operate", { k: "many" }); if (cycIdx >= 3) setCyc(4);
    manyDone && manyDone();
    if (!msHost.hidden) missionRun(counts, sumQ / T);
  }
  // ---- ミッション（条件変更の段階で出す）：100回試行の結果で採点 ----
  const wage = svc => Math.round(600 + 1200 / svc); // 1台1時間の人件費（円）：手早い店員ほど時給が高い（架空）
  const msHost = document.createElement("div"); msHost.hidden = true; msHost.style.marginTop = "var(--gap)"; ctl.after(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "cost", title: "行列を抑えて人件費を最小に", goal: "乱数で決める・100回試行で、<b>90回以上「最大待ち人数2人以下」</b>を守り、人件費（台数×時給）をできるだけ安く。試行は3回まで減点なし、以降1回ごとに−5点。", stars: [60, 85, 100] },
    { id: "trap", title: "平均の落とし穴", goal: "<b>確定的モデルなら行列0人</b>なのに、乱数で決めると<b>最大待ち人数の平均がいちばん大きくなる</b>条件を探す（100回試行で採点）。", stars: [50, 80, 100] },
  ]);
  const costInfo = document.createElement("p"); costInfo.className = "muted"; costInfo.style.cssText = "font-size:12.5px;margin:.4em 0 0";
  costInfo.innerHTML = "時給（架空）：対応時間 " + [1, 1.5, 2, 2.5, 3, 4, 5].map(v => `${v}分→${wage(v)}円`).join("、") + "。人件費＝レジの台数×時給。";
  msHost.appendChild(costInfo);
  let msRuns = 0;
  const CONF = []; for (let r = 1; r <= 3; r++) for (let v = 1; v <= 5; v += 0.5) CONF.push({ regs: r, svc: v });
  const okRate = (cf, seed) => { let ok = 0, q = 0; for (let i = 0; i < 100; i++) { const s = simulate({ ...cf, N: 40, mode: "random", seed: seed * 1000 + i * 7919 }); if (s.maxQ <= 2) ok++; q += s.maxQ; } return { ok, avgQ: q / 100 }; };
  function missionRun(counts, avgQ) {
    if (st.mode !== "random") { MS.report("cost", 0, "「乱数で決める」で試行しよう"); return; }
    msRuns++; const pen = 5 * Math.max(0, msRuns - 3);
    const ok = Object.entries(counts).reduce((a, [q, n]) => a + (+q <= 2 ? n : 0), 0), cost = st.regs * wage(st.svc);
    const all = CONF.map(cf => ({ ...cf, ...okRate(cf, st.seed) }));
    const best = Math.min(...all.filter(c => c.ok >= 90).map(c => c.regs * wage(c.svc)));
    MS.report("cost", ok >= 90 ? Math.round(100 * best / cost) - pen : 0, ok >= 90 ? `${st.regs}台・${fmt(st.svc)}分 → ${cost}円（守れた回数 ${ok}）` : `守れたのは${ok}回（90回以上必要）`);
    const fixed0 = cf => simulate({ ...cf, N: 40, mode: "fixed", seed: 1 }).maxQ === 0;
    if (!fixed0(st)) { MS.report("trap", 0, "この条件は確定的モデルでも行列ができる"); return; }
    const bestQ = Math.max(...all.filter(fixed0).map(c => c.avgQ));
    MS.report("trap", Math.round(100 * avgQ / bestQ) - pen, `確定的なら0人・乱数では平均 ${fmt(avgQ)}人`);
  }
  let manyDone = null;
  function drawHist(counts, label) {
    const keys = Object.keys({ ...counts, ...(prevHist || {}) }).map(Number);
    const xmax = Math.max(10, ...keys), x0 = 34, x1 = 350, y0 = 175, bw = (x1 - x0) / (xmax + 1);
    let s = `<line x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}" stroke="var(--ink2)"/>`;
    for (const v of [0, 25, 50, 75, 100]) { const y = y0 - v / 100 * 150; s += `<line x1="${x0}" x2="${x1}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-dasharray="2 4"/><text x="${x0 - 4}" y="${y + 4}" font-size="10" text-anchor="end" fill="var(--ink2)">${v}</text>`; }
    for (let q = 0; q <= xmax; q++) {
      const n = counts[q] || 0, x = x0 + q * bw;
      if (n) s += `<rect x="${x + 2}" y="${y0 - n / 100 * 150}" width="${bw - 4}" height="${n / 100 * 150}" fill="var(--accent)"/>`;
      if (prevHist && prevHist[q]) s += `<rect x="${x + 2}" y="${y0 - prevHist[q] / 100 * 150}" width="${bw - 4}" height="${prevHist[q] / 100 * 150}" fill="none" stroke="var(--warm)" stroke-width="2" stroke-dasharray="4 3"/>`;
      if (xmax <= 20 || q % 2 === 0) s += `<text x="${x + bw / 2}" y="${y0 + 13}" font-size="10" text-anchor="middle" fill="var(--ink2)">${q}</text>`;
    }
    s += `<text x="${x1}" y="${y0 + 28}" font-size="11" text-anchor="end" fill="var(--ink2)">最大待ち人数（人）</text><text x="4" y="14" font-size="11" fill="var(--ink2)">回数</text>`;
    hist.innerHTML = s; hist.setAttribute("aria-label", "最大待ち人数の分布：" + label);
  }
  drawHist({}, "");

  // ---- learning cycle ----
  const flow = document.createElement("div"); right.appendChild(flow);
  (async () => {
    guide(flow, "購買のレジ。客は<b>平均2.5分おき</b>に来て、会計は<b>1人2分</b>。平均だけ見れば、レジは間に合っているはず…？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "レジ1台・対応時間2分。到着間隔は平均2.5分だが、乱数で0〜5分にばらつく。10人来るとき、待つ人（行列）は？",
      choices: ["平均では間に合っているので、待つ人は出ない", "間隔の短い客が続くと、ときどき行列ができる", "客が来るたびに行列が1人ずつ必ず伸びていく", "乱数を使うので、何も言えない"], answer: 1, k: ["k-queue-model", "k-model-stochastic"] };
    await ask(flow, P1);
    setCyc(1);
    guide(flow, "左の ▶ か ▶| で客を1人ずつ来させよう。乱数がどの範囲に入るかで到着間隔が決まる（変換表の該当する行が光る）。");
    await waitPlay(stage); setCyc(3);
    revealPredict(flow, P1, `今回の最大待ち人数は ${sim.maxQ}人、最長の待ち時間は ${fmt(sim.maxW)}分。平均では間に合っていても、到着がばらつくと行列ができる。`);
    const btn = ctl.querySelector('[data-a="many"]'); btn.disabled = false; out("manyhint").textContent = "1回の結果は乱数で変わる。100回分の「最大待ち人数」を数えて、分布を見よう。";
    await ask(flow, { simId: meta.id, type: "reason", q: "到着間隔の平均（2.5分）は対応時間（2分）より長いのに、行列ができたのはなぜ？",
      choices: ["コンピュータの乱数に誤りがあるから", "短い間隔（0分・1分）で客が続くと、前の客の会計が終わる前に次の客が来るから", "レジ係がだんだん遅くなるから", "平均の計算に1人目が入っていないから"], answer: 1,
      why: "到着は平均のまわりで<b>ばらつく</b>。間隔の短い客が続いたときにたまった行列は、間隔が長いときにしか減らない。確率的モデルでは、このばらつきを乱数で再現する。", k: ["k-queue-model", "k-model-stochastic"] });
    guide(flow, "左の条件パネルの「100回試行する」を押そう。次に「いつも平均2.5分（確定的モデル）」に切り替えて、もう一度100回試行して比べよう。");
    await new Promise(res => { manyDone = res; });
    setCyc(4);
    await ask(flow, { simId: meta.id, type: "explain", q: "待ち行列のシミュレーションで、同じ条件のまま乱数列を変えて何回も試行する理由として最も適切なのは？",
      choices: ["1回の結果は乱数によって変わるので、多数回の結果の分布や平均から傾向を判断するため", "回数を増やすほど、待ち時間そのものが短くなるため", "確定的モデルに変えるため", "乱数を使わなくて済むようにするため"], answer: 0,
      why: "確率的モデルは結果が1つに定まらない。だから多数回試行して、分布（どのくらいの頻度で何人待つか）で判断する。確定的モデル（いつも2.5分）なら、何回試しても同じ結果になる。", k: ["k-sim-repeat-trials", "k-model-deterministic"] });
    setCyc(5);
    msHost.hidden = false;
    guide(flow, "「100回試行」の下に<b>ミッション</b>が出た。試行するたびに採点される。");
    guide(flow, "条件変更：「乱数で決める」に戻し、対応時間を<b>3分</b>にして100回試行。前回（点線）と比べよう。そのあとレジを2台にしたら？");
    await ask(flow, { simId: meta.id, type: "check", q: "到着間隔の平均は2.5分のまま、対応時間を3分にした。客の人数を増やしていくと、行列は？",
      choices: ["少し長くなるだけで、ある程度で落ち着く", "客が増えるほど伸び続ける（会計が到着に平均的に追いつかない）", "短くなる", "変わらない"], answer: 1,
      why: "1人3分かかるのに平均2.5分ごとに客が来るので、来る人数が処理できる人数を上回る。行列は時間とともに伸びる。レジを2台にすれば処理できる人数が2倍になり、行列はほとんどできなくなる。", k: ["k-queue-model"] });
    setCyc(6);
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-queue-model">待ち行列の問題</a><a class="btn sm ghost" href="#/practice/k/k-model-stochastic">確率的モデルの問題</a><a class="btn sm ghost" href="#/practice/k/k-sim-discrete">シミュレーションの分類</a></div>`;
    flow.appendChild(rel);
    setCyc(7);
    await ask(flow, { simId: meta.id, type: "apply", q: "同じ変換表を使う。乱数 r = 0.75 が出たとき、到着間隔は何分？（境界に注意）",
      choices: ["2分", "3分", "4分", "5分"], answer: 2,
      why: "3分の範囲は 0.50 ≦ r ＜ 0.75。0.75 は含まれないので、次の 0.75 ≦ r ＜ 0.90 → 4分。累積相対度数の「未満」の境界に注意。", k: ["k-random-to-interval"] });
    await ask(flow, { simId: meta.id, type: "apply", q: "このレジ待ちのシミュレーションの分類として最も適切なのは？",
      choices: ["連続型シミュレーション（時間とともに連続的に変わる量を式で計算）", "離散型シミュレーション（確率的に起こる出来事を扱う）", "物理シミュレーション（模型を使う）", "静的モデル（時間の影響がない）"], answer: 1,
      why: "客の到着のように、確率的に発生する出来事を順に処理するのは離散型シミュレーション（待ち行列型モデル）。到着間隔に乱数を使うので確率的モデルでもある。", k: ["k-sim-discrete", "k-model-stochastic"] });
    cyc.set(8); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  labels(); buildScene(); stage.setSteps(buildSteps()); hudQ(0);
  return { destroy() { stage.destroy(); clearInterval(waitTimer); } };
}
let waitTimer = null;
function waitPlay(stage) { return new Promise(res => { waitTimer = setInterval(() => { if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(waitTimer); res(); } }, 300); }); }

/* knowledge ids
k-queue-model        待ち行列モデル（到着・並ぶ・対応、待ち人数・待ち時間、処理能力と到着の関係）
k-random-to-interval 一様乱数を累積相対度数の表で到着間隔などの値に変換する方法
k-model-stochastic   確率的モデル（変動する要素があり結果が1つに定まらない）
k-model-deterministic 確定的モデル（変動する要素がなく結果が1つに定まる）
k-pseudo-random      乱数・擬似乱数（同じシードなら同じ乱数列）
k-sim-discrete       離散型シミュレーション（待ち行列型モデルなど）
k-sim-repeat-trials  確率的モデルは多数回試行し、分布・平均で判断する
*/
