// 通信速度・遅延・混雑：転送時間の計算とアニメを連動させる（ネットワーク）
import { createStage } from "../core/stage.js";
import { legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { el, injectStyle, drawTown, label, actor, place, posAt, timeSteps, waitDone } from "./_net-town.js";
import { missionPanel } from "../ui/mission.js";
import { quiz, judgeButton } from "./_net-mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "net-speed", title: "通信速度・遅延・混雑：転送時間はどう決まる？", unit: { major: "ネットワーク", middle: "通信速度" },
  knowledge: ["k-net-bps", "k-net-transfer-time", "k-net-latency", "k-net-congestion"], level: 2, threeD: false,
  summary: "同じファイルを2つの条件（A・B）で同時に送り、どちらが先に届くか比べる。通信速度（bps）・伝送効率・ファイルサイズ・遅延・混雑を変えると、道の太さとかかる時間、計算式がいっしょに変わる。",
};

const W = 760, H = 440, LA = 110, LB = 330, K = 8, UNITS = 10, UNIT_MS = 600;
const SIZES = [0.01, 1, 10, 50, 100, 200, 500, 1000], BWS = [1, 10, 20, 50, 100, 200, 1000], LATS = [1, 20, 100, 500];
const N = {
  CA: { x: 70, y: LA, kind: "pc", label: "送信PC" }, RA: { x: 380, y: LA, kind: "router", label: "ルーター" }, SA: { x: 690, y: LA, kind: "server", label: "サーバ" }, XA: { x: 230, y: 32, kind: "house", label: "他の利用者" },
  CB: { x: 70, y: LB, kind: "pc", label: "送信PC" }, RB: { x: 380, y: LB, kind: "router", label: "ルーター" }, SB: { x: 690, y: LB, kind: "server", label: "サーバ" }, XB: { x: 230, y: 252, kind: "house", label: "他の利用者" },
};
const LINKS = [["CA", "RA"], ["RA", "SA"], ["XA", "RA"], ["CB", "RB"], ["RB", "SB"], ["XB", "RB"]];
const fmt = n => n.toLocaleString("ja-JP", { maximumFractionDigits: 3 });
const fmtS = s => s >= 100 ? s.toFixed(1) : s >= 1 ? s.toFixed(2) : s.toFixed(3);

// 1つの条件の計算
export function calc(c) {
  const bytes = c.size * 1e6, bits = bytes * 8;
  const eff = c.bw * 1e6 * (c.eff / 100) / (c.n + 1); // bps
  const X = bits / eff, L = c.lat / 1000;
  return { bytes, bits, effBps: eff, X, L, T: L + X };
}

export function mount(el0, ctx = {}) {
  injectStyle();
  const cond = { A: { size: 100, bw: 50, eff: 80, lat: 20, n: 0 }, B: { size: 100, bw: 100, eff: 80, lat: 20, n: 0 } };
  el0.classList.add("netsim");
  el0.innerHTML = `<div class="eyebrow">体験 · ネットワーク</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el0);
  const grid = document.createElement("div"); grid.className = "split"; el0.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ---- 地図（2本の道）----
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "条件Aと条件Bの2本の道で、送信PCからルーターを通ってサーバへファイルを送る様子" }, cv);
  const T = drawTown(svg, N, LINKS, { blocks: [[110, 150, 230, 60], [430, 150, 220, 60], [110, 370, 230, 50], [430, 370, 220, 50]] });
  const lanes = {};
  ["A", "B"].forEach(k => {
    const y = k === "A" ? LA : LB, C = N["C" + k], R = N["R" + k], S = N["S" + k], X = N["X" + k];
    label(T.gTop, "条件" + k, 22, y - 48, 18, 700, k === "A" ? "var(--info)" : "var(--warm)").setAttribute("text-anchor", "start");
    const lanesG = el("g", {}, T.gOver);
    const queue = el("g", {}, T.gNodes);
    const qLabel = label(T.gNodes, "", X.x - 32, X.y + 8, 13, 700, "var(--ink2)"); qLabel.setAttribute("text-anchor", "end");
    const prog = el("g", {}, T.gTop);
    const own = Array.from({ length: K }, (_, j) => actor(T.gAct, "packet", { size: 30, badge: j + 1, badgeFill: k === "A" ? "var(--info)" : "var(--warm)" }));
    const others = [];
    lanes[k] = { y, C, R, S, X, lanesG, queue, qLabel, prog, own, others };
  });
  const clock = label(T.gTop, "", W - 12, 22, 15, 700, "var(--ink)", "mono"); clock.setAttribute("text-anchor", "end");
  const scaleTxt = label(T.gTop, "", W - 12, 42, 12.5, 400, "var(--ink2)"); scaleTxt.setAttribute("text-anchor", "end");

  // ---- 右：操作 ----
  const flow = document.createElement("div"); right.appendChild(flow);
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  const opt = (arr, cur, f) => arr.map(v => `<option value="${v}" ${v == cur ? "selected" : ""}>${f(v)}</option>`).join("");
  const col = k => { const c = cond[k]; return `<div><h3 style="margin:0 0 4px;color:var(${k === "A" ? "--info" : "--warm"})">条件${k}</h3>
      <label class="field">ファイルサイズ<select data-c="${k}" data-k="size" style="width:100%">${opt(SIZES, c.size, v => v < 1 ? v * 1000 + " KB" : v + " MB")}</select></label>
      <label class="field">通信速度<select data-c="${k}" data-k="bw" style="width:100%">${opt(BWS, c.bw, v => v >= 1000 ? "1 Gbps" : v + " Mbps")}</select></label>
      <label class="field">伝送効率 <b data-o="eff${k}"></b><input type="range" min="10" max="100" step="10" value="${c.eff}" data-c="${k}" data-k="eff" aria-label="条件${k}の伝送効率"></label>
      <label class="field">遅延<select data-c="${k}" data-k="lat" style="width:100%">${opt(LATS, c.lat, v => v + " ms")}</select></label>
      <label class="field">混雑（他の通信）<b data-o="n${k}"></b><input type="range" min="0" max="4" step="1" value="${c.n}" data-c="${k}" data-k="n" aria-label="条件${k}の混雑"></label></div>`; };
  ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${col("A")}${col("B")}</div>
    <div class="row" style="margin:8px 0">
      <button class="btn sm plain" data-p="same">BをAと同じに</button><button class="btn sm plain" data-p="bw2">Bの速度を2倍</button>
      <button class="btn sm plain" data-p="size2">Bのファイルを2倍</button><button class="btn sm plain" data-p="cong">Bに混雑1</button><button class="btn sm plain" data-p="tiny">小さいファイル＋遅延</button></div>
    <div class="net-kpi" data-o="kpi"></div>
    <div class="callout" data-o="fA" style="font-size:13.5px;border-color:var(--info)"></div>
    <div class="callout warm" data-o="fB" style="font-size:13.5px"></div>
    <p class="muted" style="font-size:12.5px;margin:0">ここでは 1MB＝10<sup>6</sup>バイト、1Mbps＝10<sup>6</sup>bps として計算。問題によっては 1MB＝2<sup>20</sup>バイト などとすることもあるので、問題文の約束に従う。</p>`;
  const out = k => ctl.querySelector(`[data-o="${k}"]`);

  // ---- モデル ----
  let R = {}, Tmax = 1;
  function build() {
    ["A", "B"].forEach(k => {
      const c = cond[k], r = calc(c), ln = lanes[k];
      R[k] = r;
      // 道の太さ・車線数 ∝ 通信速度（対数で表示）
      const lg = Math.log10(c.bw), wid = 8 + 6 * lg;
      ["C" + k + "-R" + k, "R" + k + "-S" + k].forEach(id => { const rd = T.roads.get(id); rd.base.setAttribute("stroke-width", wid); rd.mid.style.display = "none"; });
      T.roads.get("X" + k + "-R" + k).base.setAttribute("stroke-width", 8);
      T.roads.get("X" + k + "-R" + k).g.style.opacity = c.n ? 1 : 0.25;
      ln.lanesG.innerHTML = "";
      const nl = Math.max(1, Math.round(lg) + 1);
      for (let i = 1; i < nl; i++) { const dy = -wid / 2 + (wid * i) / nl; el("line", { x1: ln.C.x, x2: ln.S.x, y1: ln.y + dy, y2: ln.y + dy, stroke: "var(--surface)", "stroke-width": 1.2, "stroke-dasharray": "8 8", opacity: .8 }, ln.lanesG); }
      label(ln.lanesG, (c.bw >= 1000 ? "1 Gbps" : c.bw + " Mbps") + "（道の太さ）", (ln.R.x + ln.S.x) / 2, ln.y - wid / 2 - 8, 14, 700, "var(--ink2)");
      // 他の通信（灰色の荷物）
      ln.others.splice(0).forEach(g => g.remove());
      for (let m = 0; m < c.n * K; m++) { const g = el("g", {}, T.gAct); el("rect", { x: -7, y: -7, width: 14, height: 14, rx: 3, fill: "var(--ink2)", opacity: .75 }, g); g.style.display = "none"; ln.others.push(g); }
      ln.queue.innerHTML = "";
      ln.qLabel.textContent = c.n ? `他の通信 ${c.n}件` : "（他の通信なし）";
    });
    Tmax = Math.max(R.A.T, R.B.T);
  }
  // 荷物 j の通過点（実時間）。出発は割り当てられた時間枠、届くのは 遅延＋1個分の送信時間 のあと
  function pts(ln, r, n, j, other) {
    const slotW = r.X / (K * (n + 1));
    const slot = other ? (Math.floor(j / n) * (n + 1) + 1 + (j % n)) : j * (n + 1);
    const dep = slot * slotW, arr = dep + slotW * (n + 1) + r.L;
    const from = other ? ln.X : ln.C;
    const d1 = Math.hypot(ln.R.x - from.x, ln.R.y - from.y), d2 = Math.hypot(ln.S.x - ln.R.x, 0);
    return [{ t: dep, x: from.x, y: from.y }, { t: dep + (arr - dep) * d1 / (d1 + d2), x: ln.R.x, y: ln.R.y }, { t: arr, x: ln.S.x, y: ln.S.y }];
  }
  function draw(u) {
    const t = u * Tmax / UNITS; // 実時間（秒）
    clock.textContent = `経過 ${fmtS(t)} 秒`;
    const sp = Tmax / (UNITS * UNIT_MS / 1000);
    scaleTxt.textContent = "表示は実時間の" + (sp >= 1 ? `約${fmt(+sp.toPrecision(2))}倍速` : `約${fmt(+(1 / sp).toPrecision(2))}分の1（スロー）`) + "（速さ1×のとき）";
    ["A", "B"].forEach(k => {
      const c = cond[k], r = R[k], ln = lanes[k];
      ln.own.forEach((g, j) => { const P = pts(ln, r, c.n, j, false); if (t < P[0].t || t >= P[2].t) place(g, 0, 0, false); else { const p = posAt(P, t); place(g, p.x, p.y - 4, true); } });
      ln.others.forEach((g, m) => { const P = pts(ln, r, c.n, m, true); if (t < P[0].t || t >= P[2].t) place(g, 0, 0, false); else { const p = posAt(P, t); place(g, p.x, p.y + 6, true); } });
      // ルーターで順番待ちする他の通信
      ln.queue.innerHTML = "";
      const active = t < r.T;
      for (let q = 0; q < c.n; q++) el("rect", { x: ln.R.x - 34 - q * 14, y: ln.y - 46, width: 11, height: 11, rx: 2, fill: "var(--ink2)", opacity: active ? .7 : .25 }, ln.queue);
      if (c.n) label(ln.queue, "順番待ち", ln.R.x - 34 - (c.n - 1) * 7, ln.y - 52, 11.5, 700, "var(--ink2)");
      // 受信の進み具合
      const got = Math.max(0, Math.min(1, (t - r.L) / r.X));
      ln.prog.innerHTML = "";
      const bx = ln.S.x - 60, by = ln.y + 66;
      el("rect", { x: bx, y: by, width: 120, height: 12, rx: 6, fill: "var(--surface2)", stroke: "var(--line)" }, ln.prog);
      el("rect", { x: bx, y: by, width: 120 * got, height: 12, rx: 6, fill: k === "A" ? "var(--info)" : "var(--warm)" }, ln.prog);
      label(ln.prog, t >= r.T ? `完了 ${fmtS(r.T)}秒` : `受信 ${Math.floor(got * 100)}%`, ln.S.x, by + 32, 15, 700, t >= r.T ? "var(--ok)" : "var(--ink)");
      // 情報パネル（時刻 t から計算）
      stat("転送時間" + k, fmtS(r.T) + " 秒");
      stat("実効速度" + k, fmt(+(r.effBps / 1e6).toPrecision(3)) + " Mbps");
      stat("受信済み" + k, fmt(+(r.bytes * got / 1e6).toPrecision(3)) + " MB（" + Math.floor(got * 100) + "%）");
    });
    stat("データ量A/B", fmt(R.A.bits / 1e6) + " / " + fmt(R.B.bits / 1e6) + " Mbit");
    stat("経過（実時間）", fmtS(t) + " 秒");
  }
  svg.__draw = u => draw(u); // テスト用

  function marks() {
    const toU = s => Math.min(UNITS, s / Tmax * UNITS);
    const first = Math.min(...["A", "B"].map(k => R[k].L + R[k].X / (K * (cond[k].n + 1)) * (cond[k].n + 1)));
    const [a, b] = [R.A.T, R.B.T], lo = Math.min(a, b), win = a <= b ? "A" : "B", lose = win === "A" ? "B" : "A";
    const ms = [];
    if (toU(first) < toU(lo) - 0.3) ms.push({ label: "送り始め：最初の荷物が届くまでに、遅延＋1個分の送信時間がかかる", t: toU(first) });
    if (Math.abs(a - b) < 1e-9) ms.push({ label: "AとBが同時に全部届いた", t: UNITS });
    else {
      ms.push({ label: `先に条件${win}が全部届いた（${fmtS(lo)}秒）`, t: toU(lo) });
      ms.push({ label: `条件${lose}も全部届いた（${fmtS(Math.max(a, b))}秒）`, t: UNITS });
    }
    return ms;
  }
  function formula(k) {
    const c = cond[k], r = R[k];
    return `<b>条件${k}</b>　データ量 ＝ ${fmt(c.size)} MB × 10<sup>6</sup> × 8 ＝ <b>${fmt(r.bits)} ビット</b><br>
      実際に使える速さ ＝ ${fmt(c.bw)} Mbps × ${c.eff / 100}${c.n ? ` ÷ ${c.n + 1}（${c.n + 1}つの通信で分け合う）` : ""} ＝ <b>${fmt(r.effBps / 1e6)} Mbps</b><br>
      転送時間 ＝ 遅延 ${fmt(r.L)}秒 ＋ ${fmt(r.bits)} ÷ ${fmt(r.effBps)} ＝ <b>${fmtS(r.T)} 秒</b>`;
  }
  function updateNums() {
    ["A", "B"].forEach(k => { out("eff" + k).textContent = cond[k].eff + "%"; out("n" + k).textContent = cond[k].n + "件"; out("f" + k).innerHTML = formula(k); });
    const ratio = R.B.T / R.A.T;
    out("kpi").innerHTML = `<div><span>Aの転送時間</span><b>${fmtS(R.A.T)} 秒</b></div><div><span>Bの転送時間</span><b>${fmtS(R.B.T)} 秒</b></div><div><span>B ÷ A</span><b>${fmt(+ratio.toPrecision(3))} 倍</b></div>`;
  }

  // ---- stage ----
  const obs = document.createElement("div"); left.appendChild(obs);
  const stage = createStage(obs, { reset() { draw(0); }, steps: [] });
  function rebuild() { build(); stage.setSteps(timeSteps(stage, marks(), draw, UNIT_MS)); draw(0); updateNums(); }
  function syncInputs() {
    ctl.querySelectorAll("[data-c]").forEach(i => { i.value = cond[i.dataset.c][i.dataset.k]; });
  }
  let cycIdx = 0;
  ctl.addEventListener("input", e => {
    const c = e.target.dataset.c, k = e.target.dataset.k; if (!c || !k) return;
    cond[c][k] = +e.target.value; rebuild(); simEvent(meta.id, "operate", { c, k, v: cond[c][k] });
  });
  ctl.addEventListener("click", e => {
    const p = e.target.closest("[data-p]")?.dataset.p; if (!p) return;
    const A = cond.A, B = cond.B; Object.assign(B, A);
    if (p === "bw2") B.bw = BWS.includes(A.bw * 2) ? A.bw * 2 : A.bw;
    if (p === "size2") B.size = SIZES.includes(A.size * 2) ? A.size * 2 : A.size;
    if (p === "cong") B.n = 1;
    if (p === "tiny") { Object.assign(A, { size: 0.01, bw: 100, eff: 80, lat: 20, n: 0 }); Object.assign(B, { size: 0.01, bw: 1000, eff: 80, lat: 500, n: 0 }); }
    syncInputs(); rebuild(); simEvent(meta.id, "operate", { preset: p });
  });

  const leg = legend(["packet", "router", "server"]); left.appendChild(leg);
  leg.insertAdjacentHTML("beforeend", `<div class="lg"><span class="tag">灰色の四角</span><span>同じ道を使う他の人の通信。ルーターの先の道を分け合うので、1つあたりの速さが下がる</span></div><div class="lg"><span class="tag">道の太さ</span><span>通信速度（1秒に送れるビット数）。太いほど同じ時間にたくさん流せる</span></div>`);
  note(left, "ファイルは8個の荷物に分けて描いています（実際はもっと細かいパケット）。道の太さは速度を対数で表したものです。混雑は「n件の他の通信と帯域を均等に分け合う」と単純化しています。遅延は電気信号の伝わる時間や機器での処理・待ち時間をまとめた固定値として扱っています。");

  // ---- ミッション（条件変更の段階から）----
  const msHost = document.createElement("div"); msHost.hidden = true; ctl.after(msHost);
  const COST = { bw: { 1: 0, 10: 1, 20: 2, 50: 3, 100: 4, 200: 5, 1000: 8 }, lat: { 500: 0, 100: 2, 20: 4, 1: 7 } }, BUDGET = 8;
  const MS = missionPanel(msHost, meta.id, [
    { id: "calc", title: "転送時間を計算で当てる", goal: "出された条件の転送時間を、▶ で見る<b>前に</b>計算して入力（3問・1問1回）。誤差3%以内で満点。", stars: [50, 80, 100] },
    { id: "budget", title: "予算内で最速の回線", goal: `Webページ用の小さなファイル（10KB）を<b>50回</b>と、10MBを<b>1回</b>送る。合計時間が最短になる回線を<b>条件B</b>で選ぼう（伝送効率80%・混雑なしとして計算）。<br>費用：速度 ${Object.entries(COST.bw).map(([k, v]) => (k >= 1000 ? "1G" : k + "M") + "=" + v).join("・")}／遅延 ${Object.entries(COST.lat).map(([k, v]) => k + "ms=" + v).join("・")}（予算 ${BUDGET}）。判定は2回目から減点なので、計算してから。`, stars: [60, 85, 100] },
  ]);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const fileTotal = (bw, lat) => { const r1 = calc({ size: 0.01, bw, eff: 80, lat, n: 0 }), r2 = calc({ size: 10, bw, eff: 80, lat, n: 0 }); return 50 * r1.T + r2.T; };
  const hideNums = on => ["kpi", "fA", "fB"].forEach(k => out(k).style.visibility = on ? "hidden" : "");
  quiz(msHost, MS, "calc", {
    rounds: 3, label: "転送時間を計算で当てる",
    make() {
      const c = { size: pick([1, 10, 50, 100, 200, 500]), bw: pick([10, 20, 50, 100, 200]), eff: pick([50, 80, 100]), lat: pick([20, 100, 500]), n: pick([0, 0, 1, 3]) };
      return { kind: "num", unit: "秒", answer: calc(c).T,
        html: `ファイル <b>${c.size} MB</b>・通信速度 <b>${c.bw} Mbps</b>・伝送効率 <b>${c.eff}%</b>・遅延 <b>${c.lat} ms</b>・混雑 <b>他の通信${c.n}件</b>（均等に分け合う）。転送時間は何秒？（1MB＝10⁶バイト）`,
        why: "転送時間 ＝ 遅延 ＋ データ量(ビット) ÷ (速度 × 効率 ÷ 通信の数)。答え合わせのあと、この条件を条件Aにセットしたので ▶ で確かめよう。",
        apply() { Object.assign(cond.A, c); syncInputs(); rebuild(); } };
    },
    onOpen: () => hideNums(true), onClose: () => hideNums(false),
  });
  let best = Infinity; for (const b in COST.bw) for (const l in COST.lat) if (COST.bw[b] + COST.lat[l] <= BUDGET) best = Math.min(best, fileTotal(+b, +l));
  judgeButton(msHost, MS, "budget", "条件Bの回線で判定", () => {
    const B = cond.B, cost = COST.bw[B.bw] + COST.lat[B.lat];
    if (cost > BUDGET) return { ok: false, score: 0, detail: `費用${cost}で予算オーバー` };
    const t = fileTotal(B.bw, B.lat);
    return { ok: true, score: Math.round(100 * best / t), detail: `${B.bw >= 1000 ? "1G" : B.bw + "M"}bps・遅延${B.lat}ms・費用${cost}：合計${fmtS(t)}秒` };
  }, true);

  // ---- 学習サイクル ----
  (async () => {
    guide(flow, "まず予測。Aは 50Mbps、Bは 100Mbps。ファイル（100MB）や他の条件は同じ。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "通信速度を2倍（50Mbps→100Mbps）にすると、100MBのファイルを送る時間はおよそどうなる？",
      choices: ["ほぼ同じ", "およそ半分", "およそ4分の1", "およそ2倍"], answer: 1, k: ["k-net-transfer-time"] };
    await ask(flow, P1);
    cyc.set(1); cycIdx = 1;
    guide(flow, "▶ で再生（▶| でコマ送り）。2本の道は同じ時計で動いている。どちらが先に「完了」になるか見よう。");
    await waitDone(stage); cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "転送時間 ＝ データ量 ÷ 速さ。速さが2倍なら時間は半分（遅延の分はほとんど変わらない）。右の計算式でも確かめよう。");
    await ask(flow, { simId: meta.id, type: "reason", q: "「100MBのファイルを100Mbpsで送ると1秒」と考えるのは誤り。どこが誤り？（伝送効率100%、遅延は無視）",
      choices: ["MB（メガバイト）と Mbps（メガビット毎秒）の単位がそろっていない。1バイト＝8ビットなので8秒かかる", "100Mbpsは1分あたりの量だから", "ファイルは圧縮されるので1秒より短い", "誤りではない。1秒で正しい"], answer: 0,
      why: "通信速度の単位 bps は「1秒あたりのビット数」。ファイルサイズはバイトなので ×8 してビットにそろえる：100×10⁶×8 ÷ (100×10⁶) ＝ 8秒。", k: ["k-net-bps"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "同じ回線で、他の利用者の通信が増える（混雑する）と転送に時間がかかる理由として最も適切なのは？",
      choices: ["ファイルのデータ量が増えるから", "回線の帯域（1秒に送れるビット数）を複数の通信で分け合い、1つの通信が使える速さが下がる・ルーターで順番待ちが起きるから", "遅延がなくなるから", "伝送効率が上がるから"], answer: 1,
      why: "データ量は変わらない。1つの通信あたりの実効速度が下がり、ルーターでは送り出しの順番待ち（待ち行列）ができる。", k: ["k-net-congestion"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：ボタン<b>「Bに混雑1」</b>や<b>「小さいファイル＋遅延」</b>を押して ▶。小さいファイルでは、速度より遅延が効いてくることも確かめよう。");
    await ask(flow, { simId: meta.id, type: "check", q: "（再実験の確認）「小さいファイル＋遅延」で、10KBを送るとき B（1Gbps・遅延500ms）は A（100Mbps・遅延20ms）より速かった？",
      choices: ["Bの方が速い（速度が10倍だから）", "Aの方が速い（ファイルが小さいと、送る時間より遅延の方がずっと大きいから）", "まったく同じ", "どちらも届かない"], answer: 1,
      why: "10KB＝80,000ビット。100Mbps×0.8なら約0.001秒、1Gbps×0.8なら約0.0001秒で、どちらも遅延（0.02秒と0.5秒）よりずっと小さい。合計は A≒0.021秒、B≒0.500秒。", k: ["k-net-latency"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-net-transfer-time">転送時間の計算</a><a class="btn sm ghost" href="#/practice/k/k-net-bps">bps と単位の問題</a><a class="btn sm ghost" href="#/practice/k/k-net-congestion">混雑・遅延の問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    await ask(flow, { simId: meta.id, type: "apply", q: "100MBのファイルを、通信速度100Mbps、伝送効率80%の回線で送るのにかかる時間は？（1MB＝10⁶バイト、遅延などは考えない）",
      choices: ["1.25秒", "8秒", "10秒", "80秒"], answer: 2,
      why: "100×10⁶×8 ＝ 8×10⁸ビット。実際の速さ 100×10⁶×0.8 ＝ 8×10⁷bps。8×10⁸ ÷ 8×10⁷ ＝ 10秒。（×8を忘れると1.25秒、効率を忘れると8秒になる）", k: ["k-net-transfer-time", "k-net-bps"] });
    cyc.set(8); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  rebuild();
  return { destroy() { stage.destroy(); } };
}
/* knowledge ids:
 k-net-bps           … 通信速度 bps＝1秒あたりのビット数。バイト→ビットは×8
 k-net-transfer-time … 転送時間＝データ量(ビット)÷(通信速度×伝送効率)
 k-net-latency       … 遅延：データ量によらずかかる時間。小さいデータでは遅延が支配的
 k-net-congestion    … 混雑：帯域を分け合い1通信あたりの速さが下がる、ルーターで順番待ち
*/
