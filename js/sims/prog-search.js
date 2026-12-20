// 線形探索と二分探索。2人のナラベが同じデータで同時に探し、調べた回数を比べる。データ数を変えて回数の増え方を見る。
import { createStage, tween } from "../core/stage.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { parse, run, fmt } from "./_dncl.js";
import { codeView, badgeOf, esc, waitEnd, injectStyle, pad2 } from "./_progui.js";
import { stat as hstat } from "../core/hud.js";
import { missionPanel } from "../ui/mission.js";
import { roundsGame, msStyle } from "./_progms.js";

export const meta = {
  id: "prog-search", title: "線形探索と二分探索：調べる回数を比べる", unit: { major: "プログラミング", middle: "探索のアルゴリズム" },
  knowledge: ["k-prog-linear-search", "k-prog-binary-search", "k-prog-search-count", "k-prog-binary-precondition"], level: 2, threeD: false,
  summary: "同じデータから同じ値を、線形探索（先頭から順に）と二分探索（真ん中を見て半分に絞る）で同時に探す。調べた回数を数え、データ数を増やしたときの増え方の違いを確かめる。",
};

const LIN = `kazu = 要素数(Data)
i = 0, mitsuketa = 0
i < kazu and mitsuketa == 0 の間繰り返す:
  もし Data[i] == atai ならば:
    mitsuketa = 1
  そうでなければ:
    i = i + 1
もし mitsuketa == 1 ならば:
  表示する(atai, "は", i, "番目")
そうでなければ:
  表示する(atai, "は見つからない")`;
const BIN = `kazu = 要素数(Data)
hidari = 0, migi = kazu - 1, basho = -1
hidari <= migi and basho == -1 の間繰り返す:
  naka = (hidari + migi) ÷ 2
  もし Data[naka] == atai ならば:
    basho = naka
  そうでなくもし Data[naka] < atai ならば:
    hidari = naka + 1
  そうでなければ:
    migi = naka - 1
もし basho >= 0 ならば:
  表示する(atai, "は", basho, "番目")
そうでなければ:
  表示する(atai, "は見つからない")`;
let W = 640, PER = 16; const PAD = 14, ROWH = 100;

function makeData(n, sorted) {
  let s = 11 + n * 7; const r = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const a = []; let v = 2 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) { a.push(v); v += 1 + Math.floor(r() * (n > 24 ? 3 : 5)); }
  if (!sorted) for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export function mount(el, ctx = {}) {
  injectStyle();
  const st = { n: 16, sorted: true, data: [], atai: 0 };
  st.data = makeData(st.n, true); st.atai = st.data[st.n - 1];
  el.innerHTML = `<div class="eyebrow">体験 · プログラミング</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); left.className = right.className = "pv-col"; grid.append(left, right);

  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  cv.innerHTML = `<svg role="img" aria-label="線形探索と二分探索のようす"><g class="lane0"></g><g class="lane1"></g></svg>`;
  const svg = cv.querySelector("svg"), lanes = [svg.querySelector(".lane0"), svg.querySelector(".lane1")];
  const stageHost = document.createElement("div"); left.appendChild(stageHost);
  const codes = document.createElement("div"); codes.style.cssText = "display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:8px"; left.appendChild(codes);
  const cA = document.createElement("div"), cB = document.createElement("div"); codes.append(cA, cB);
  const lg = legend(["sorter"]); lg.querySelector("span").innerHTML = "<b>ナラベ</b> … 探索の作業者。1回に1つのマスの値を <b>atai と比べる</b>（＝1回調べる）ことだけができる。上の段は線形探索、下の段は二分探索の担当。"; left.appendChild(lg);
  note(left, "「調べた回数」は、データの1つの値を探す値と比べた回数（プログラムの (04) / (05) 行目を実行した回数）として数えています。二分探索のプログラムは1回調べるときに「等しいか」「小さいか」の2つの比較をすることがありますが、同じマスを見ているので1回と数えます。数え方は問題文の定義に従ってください。");

  const flow = document.createElement("div"); right.appendChild(flow);
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
    <label class="field">データの数 N：<b data-o="n"></b><input type="range" min="4" max="32" value="${st.n}" data-k="n" style="width:100%" aria-label="データの数"></label>
    <p style="font-size:14px;margin:.4em 0">探す値 atai：<b class="mono" data-o="atai"></b>　<span class="muted" style="font-size:12.5px">（上の図のマスを押すとその値を探す）</span></p>
    <div class="row"><button class="btn sm ghost" data-a="last">最後の値</button><button class="btn sm ghost" data-a="first">先頭の値</button><button class="btn sm ghost" data-a="none">データに無い値</button></div>
    <label class="field" style="margin-top:8px"><input type="checkbox" data-k="unsorted"> データを整列しない（バラバラに並べる）</label>
    <div class="callout" data-o="res"></div>
    <h3>データ数と調べる回数（最大）</h3><div class="pv-wrap" data-o="tbl"></div>`;

  let views = [], R = [], probes = [];
  const stage = createStage(stageHost, { reset() { show(-1, false); }, steps: [] });

  function load() {
    const opt = { env: { Data: st.data, atai: st.atai } };
    const progs = [parse(LIN), parse(BIN)];
    R = progs.map(p => run(p, opt));
    probes = R.map((r, a) => r.events.map((e, k) => e.line === (a ? 4 : 3) ? k : -1).filter(k => k >= 0));
    cA.innerHTML = `<div class="eyebrow">線形探索</div>`; cB.innerHTML = `<div class="eyebrow">二分探索</div>`;
    views = [codeView(cA, progs[0], { scroll: false }), codeView(cB, progs[1], { scroll: false })];
    views.forEach((v, a) => v.setTarget([a ? 4 : 3]));
    drawLanes();
    const steps = [], m = Math.max(probes[0].length, probes[1].length);
    for (let j = 0; j < m; j++) steps.push({ label: `${j + 1}回目を調べる`, run: () => show(j, true), snap: () => show(j, false) });
    steps.push({ label: "結果", run: () => show(m, true), snap: () => show(m, false) });
    stage.setSteps(steps);
    ctl.querySelector('[data-o="n"]').textContent = st.n; ctl.querySelector('[data-o="atai"]').textContent = st.atai;
    drawTable();
  }
  // レーン（マス・ナラベ・ポインタ）
  const cw = () => (W - 2 * PAD) / Math.min(st.n, PER), X = i => PAD + (i % PER) * cw(), RY = i => Math.floor(i / PER) * ROWH;
  const LH = () => 52 + Math.ceil(st.n / PER) * ROWH;
  function drawLanes() {
    const narrow = (cv.clientWidth || 640) < 560; W = narrow ? 360 : 640; PER = narrow ? 8 : 16;
    svg.setAttribute("viewBox", `0 0 ${W} ${LH() * 2 + 8}`); lanes[1].setAttribute("transform", `translate(0 ${LH() + 8})`);
    lanes.forEach((g, a) => {
      g.innerHTML = `<text x="${PAD}" y="20" font-size="17" font-weight="700" fill="var(--ink)">${a ? "二分探索" : "線形探索"}</text><text class="cnt" x="${W - PAD}" y="20" font-size="16" text-anchor="end" fill="var(--ink)"></text>
        <g class="ptr"></g>` + st.data.map((v, i) => `<g class="cell" data-i="${i}" style="cursor:pointer"><rect x="${X(i) + 1}" y="${RY(i) + 76}" width="${cw() - 2}" height="34" rx="4" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/>
        <text x="${X(i) + cw() / 2}" y="${RY(i) + 98}" font-size="${st.n > 12 ? 14 : 16}" text-anchor="middle" font-family="var(--mono)" fill="var(--ink)">${v}</text>
        <text x="${X(i) + cw() / 2}" y="${RY(i) + 123}" font-size="11" text-anchor="middle" font-family="var(--mono)" fill="var(--ink2)">${i}</text></g>`).join("");
      const w = document.createElementNS("http://www.w3.org/2000/svg", "g"); w.setAttribute("class", "who"); const c = char("sorter", { size: 40, title: "ナラベ（" + (a ? "二分探索" : "線形探索") + "）" }); c.setAttribute("x", -20); c.setAttribute("y", -41); w.appendChild(c); g.appendChild(w);
      w.setAttribute("transform", `translate(${X(0) + cw() / 2} 74)`); w.dataset.x = X(0) + cw() / 2; w.dataset.y = 74;
    });
  }
  svg.addEventListener("click", e => {
    const c = e.target.closest(".cell"); if (!c) return;
    st.atai = st.data[+c.dataset.i]; load(); simEvent(meta.id, "operate", { atai: st.atai }); bump();
  });
  // j 回目の調べた時点の状態（j = probes 数以上なら終了状態）
  async function show(j, anim) {
    const jobs = [];
    R.forEach((r, a) => {
      const g = lanes[a], P = probes[a], done = j >= P.length;
      const k = j < 0 ? -1 : done ? r.events.length - 1 : P[j];
      const e = k >= 0 ? r.events[k] : null, env = e ? e.env : {};
      // 調べ済みのマス
      const seen = new Map(); for (let q = 0; q <= Math.min(j, P.length - 1); q++) { const pe = r.events[P[q]]; const rd = pe.reads.find(x => x.name === "Data"); if (rd) seen.set(rd.path[0], pe.cond); }
      g.querySelectorAll(".cell").forEach(c => {
        const i = +c.dataset.i, rect = c.querySelector("rect");
        let fill = "var(--surface)", stroke = "var(--line)", op = 1;
        if (a === 1 && e && "hidari" in env && (i < env.hidari || i > env.migi) && !(seen.get(i) === true)) op = .28;
        if (seen.has(i)) { fill = seen.get(i) ? "var(--ok-soft)" : "var(--surface2)"; stroke = seen.get(i) ? "var(--ok)" : "var(--ink2)"; }
        if (!done && j >= 0 && r.events[P[j]].reads.find(x => x.name === "Data")?.path[0] === i) { stroke = "var(--info)"; fill = seen.get(i) ? "var(--ok-soft)" : "var(--info-soft)"; }
        rect.setAttribute("fill", fill); rect.setAttribute("stroke", stroke); c.style.opacity = op;
        rect.setAttribute("stroke-width", stroke === "var(--line)" ? 1.5 : 2.5);
      });
      // ポインタ（二分探索の hidari / migi / naka、線形探索の i）
      const ptr = g.querySelector(".ptr"); ptr.innerHTML = "";
      const mk = (i, t, col, dy) => { if (i == null || i < 0 || i >= st.n) return; ptr.insertAdjacentHTML("beforeend", `<text x="${X(i) + cw() / 2}" y="${RY(i) + 137 + dy}" font-size="12" text-anchor="middle" fill="${col}" font-family="var(--mono)" font-weight="700">▲${t}</text>`); };
      if (e && !done) { if (a === 0) mk(env.i, "i", "var(--info)", 0); else { mk(env.hidari, "hidari", "var(--warm)", 0); mk(env.migi, "migi", "var(--warm)", env.migi === env.hidari ? 12 : 0); } }
      const cnt = Math.min(j + 1, P.length);
      g.querySelector(".cnt").textContent = j < 0 ? "調べた回数 0" : `調べた回数 ${cnt}${done ? (r.outputs.length ? "　→ " + r.outputs[r.outputs.length - 1] : "") : ""}`;
      // ナラベ移動
      const w = g.querySelector(".who"); const target = !done && j >= 0 ? r.events[P[j]].reads.find(x => x.name === "Data")?.path[0] : null;
      if (target != null) { const x0 = +w.dataset.x, y0 = +w.dataset.y, x1 = X(target) + cw() / 2, y1 = RY(target) + 74; w.dataset.x = x1; w.dataset.y = y1;
        if (anim) jobs.push(tween(Math.min(600, 150 + Math.hypot(x1 - x0, y1 - y0) * 1.2), p => w.setAttribute("transform", `translate(${x0 + (x1 - x0) * p} ${y0 + (y1 - y0) * p})`), stage)); else w.setAttribute("transform", `translate(${x1} ${y1})`); }
      else if (j < 0) { w.dataset.x = X(0) + cw() / 2; w.dataset.y = 74; w.setAttribute("transform", `translate(${w.dataset.x} 74)`); }
      // コード側
      const v = views[a]; if (v) { if (e) { v.setCur(e.line, badgeOf(e)); v.runnerTo(e.line, null, false); } else { v.setCur(-1); v.runnerTo(-1); } }
    });
    hstat("要素数 N", st.n + " 個"); hstat("探す値 atai", st.atai);
    R.forEach((r, a) => { const P = probes[a], k = j < 0 ? -1 : j >= P.length ? r.events.length - 1 : P[j];
      hstat((a ? "二分" : "線形") + "：調べた回数", `${j < 0 ? 0 : Math.min(j + 1, P.length)} / ${P.length} 回`);
      hstat((a ? "二分" : "線形") + "：実行行数", (k < 0 ? 0 : r.events.slice(0, k + 1).filter(e => e.line >= 0).length) + " 行"); });
    hstat("二分探索の上限", Math.floor(Math.log2(st.n)) + 1 + " 回");
    const res = ctl.querySelector('[data-o="res"]');
    if (j >= Math.max(probes[0].length, probes[1].length)) {
      res.innerHTML = `調べた回数：線形探索 <b>${probes[0].length}</b> 回、二分探索 <b>${probes[1].length}</b> 回（N = ${st.n}）` + (R[0].outputs.at(-1) !== R[1].outputs.at(-1) ? `<br><b style="color:var(--ng)">結果がちがう！</b> 線形「${esc(R[0].outputs.at(-1))}」／二分「${esc(R[1].outputs.at(-1))}」` : "");
    } else res.innerHTML = `▶ で2人が同時に探し始める。atai = <b>${st.atai}</b>`;
    await Promise.all(jobs);
  }
  // 表: 今のデータで全部の値を探したときの最大・平均 ＋ 大きな N の最大
  function drawTable() {
    const counts = [[], []];
    const targets = [...st.data, -1];
    targets.forEach(t => { const opt = { env: { Data: st.data, atai: t } };
      [LIN, BIN].forEach((src, a) => { const r = run(parse(src), opt); counts[a].push(r.events.filter(e => e.line === (a ? 4 : 3)).length); }); });
    const mx = a => Math.max(...counts[a]), av = a => (counts[a].slice(0, -1).reduce((x, y) => x + y, 0) / st.n).toFixed(1);
    const big = [8, 16, 32, 64, 128, 1024, 1000000];
    ctl.querySelector('[data-o="tbl"]').innerHTML = `<table class="pv-tt"><thead><tr><th>N</th><th>線形探索</th><th>二分探索</th></tr></thead><tbody>
      <tr style="background:var(--accent-soft)"><td>今の ${st.n}（実際に全部探した）</td><td>最大 ${mx(0)}・平均 ${av(0)}</td><td>最大 ${mx(1)}・平均 ${av(1)}</td></tr>
      ${big.map(n => `<tr><td class="mono">${n.toLocaleString()}</td><td class="mono">${n.toLocaleString()}</td><td class="mono">${Math.floor(Math.log2(n)) + 1}</td></tr>`).join("")}</tbody></table>
      <p class="muted" style="font-size:12px">表の下の行は最大回数の式：線形 N 回、二分 ⌊log₂N⌋＋1 回（整列済みのとき）。「平均」は、データにある値を1つずつ全部探したときの平均。</p>`;
  }
  ctl.addEventListener("input", e => { if (e.target.dataset.k === "n") ctl.querySelector('[data-o="n"]').textContent = e.target.value; });
  ctl.addEventListener("change", e => {
    const k = e.target.dataset.k;
    if (k === "n") { const old = st.data.indexOf(st.atai); st.n = +e.target.value; st.data = makeData(st.n, st.sorted); st.atai = old === st.data.length - 1 || old < 0 ? st.data[st.n - 1] : st.data[Math.min(old, st.n - 1)]; }
    if (k === "unsorted") { st.sorted = !e.target.checked; st.data = makeData(st.n, st.sorted); if (!st.data.includes(st.atai)) st.atai = st.data[st.n - 1]; }
    if (k) { load(); simEvent(meta.id, "operate", { [k]: e.target.value }); bump(); }
  });
  ctl.addEventListener("click", e => {
    const a = e.target.dataset.a; if (!a) return;
    if (a === "last") st.atai = st.data[st.n - 1];
    if (a === "first") st.atai = st.data[0];
    if (a === "none") { const s = [...st.data].sort((x, y) => x - y); let v = s[Math.floor(st.n / 2)] + 1; while (st.data.includes(v)) v++; st.atai = v; }
    load(); simEvent(meta.id, "operate", { atai: st.atai }); bump();
  });
  function bump() { if (cycIdx >= 1 && cycIdx < 5) return; if (cycIdx >= 5) cyc.set(Math.max(cycIdx, 5)); }

  // ---- ミッション（条件変更の段階で出す） ----
  msStyle();
  const msHost = document.createElement("div"); msHost.hidden = true; right.insertBefore(msHost, ctl.nextSibling);
  const MS = missionPanel(msHost, meta.id, [
    { id: "duel", title: "意地悪な出題者", goal: "整列済みのデータから、出題者の値を<b>あなたが</b>探す。出題者は答えを決めておらず、いつも<b>候補が多く残る側</b>を「答え」にしてくる。最少の回数（⌊log₂N⌋＋1）で当てれば100点、1回多いごとに−25。", stars: [50, 75, 100] },
    { id: "est", title: "最大回数の見積もり", goal: "データ数 N を見て、線形探索と二分探索の<b>最大の調べる回数</b>を答える。4問×2つ（1つ12.5点）。", stars: [50, 75, 100] },
  ]);
  const gHost = document.createElement("div"); gHost.className = "panel"; msHost.appendChild(gHost);
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const optOf = n => Math.floor(Math.log2(n)) + 1;
  // 意地悪な出題者：答えを固定せず、調べた位置より「残りが多い側」にあると答える（どんな探し方にも最悪の場合をつくる）
  const duel = document.createElement("div"); duel.className = "pm-game"; gHost.appendChild(duel);
  let D = null;
  function duelIdle() { duel.innerHTML = `<button class="btn sm" data-d="start">意地悪な出題者 に挑戦</button>`; }
  function duelDraw(msg) {
    duel.innerHTML = `<div class="pm-q"><div style="font-size:13.5px">整列済みの Data（N = <b>${D.n}</b>）。押したマスの値と atai を比べる。<span class="muted">最少 ${optOf(D.n)} 回</span></div>
      <div class="pm-cells" role="group" aria-label="調べるマス">${D.data.map((v, i) => `<button data-p="${i}" class="${D.mark[i] || ""}" ${D.done ? "disabled" : ""} aria-label="${i}番目 ${v}">${v}<small>${i}</small></button>`).join("")}</div>
      <div aria-live="polite" style="font-size:14px">調べた回数 <b class="mono">${D.probes}</b>${msg ? "　" + msg : ""}</div></div>
      ${D.done ? `<button class="btn sm" data-d="start" style="margin-top:6px">もう一度（N が変わる）</button>` : ""}`;
  }
  duel.addEventListener("click", e => {
    const b = e.target.closest("[data-d],[data-p]"); if (!b) return;
    if (b.dataset.d === "start") { const n = ri(20, 40); D = { n, data: makeData(n, true), lo: 0, hi: n - 1, probes: 0, mark: [], done: false }; duelDraw("どこから調べる？"); return; }
    if (!D || D.done) return;
    const i = +b.dataset.p, v = D.data[i]; D.probes++; let msg;
    if (i < D.lo || i > D.hi) msg = `atai は ${v} より${i < D.lo ? "大きい（右）" : "小さい（左）"}。<span style="color:var(--ng)">もう候補の外のマスだった</span>`;
    else if (D.lo === D.hi) { D.done = true; D.mark[i] = "hit"; msg = `<b>見つけた！</b>`; }
    else if (D.hi - i >= i - D.lo) { D.lo = i + 1; msg = `atai は ${v} より<b>大きい</b>（右）。候補は残り ${D.hi - D.lo + 1} 個`; }
    else { D.hi = i - 1; msg = `atai は ${v} より<b>小さい</b>（左）。候補は残り ${D.hi - D.lo + 1} 個`; }
    if (!D.mark[i]) D.mark[i] = "l";
    duelDraw(msg);
    if (D.done) { const o = optOf(D.n), sc = 100 - 25 * (D.probes - o); MS.report("duel", sc, `N=${D.n}：${D.probes}回（最少 ${o}回）`); simEvent(meta.id, "operate", { mission: "duel", probes: D.probes, n: D.n }); }
  });
  duelIdle();
  roundsGame(gHost, { label: "最大回数の見積もり に挑戦", rounds: 4,
    make: r => { const n = [ri(20, 60), ri(100, 999), ri(1000, 9999), ri(20000, 2000000)][r];
      return { html: `<p style="margin:.2em 0">整列済みのデータが <b class="mono">${n.toLocaleString()}</b> 個。データに無い値を探すときも含めて、調べる回数は最大で何回？</p>`,
        fields: [{ key: "l", label: "線形探索" }, { key: "b", label: "二分探索" }],
        check: v => { const b = optOf(n), p = (v.l === n) + (v.b === b);
          return { pts: p, max: 2, html: `線形 <b>${n.toLocaleString()}</b> 回${v.l === n ? " ✓" : `（あなた ${v.l}）`}、二分 <b>${b}</b> 回${v.b === b ? " ✓" : `（あなた ${v.b}）`}<br><span style="font-size:13px">2^${b - 1} = ${(2 ** (b - 1)).toLocaleString()} ≦ ${n.toLocaleString()} < 2^${b} なので ⌊log₂N⌋＋1 = ${b}</span>` }; } };
    },
    onDone: rs => { const p = rs.reduce((a, x) => a + x.pts, 0); MS.report("est", Math.round(p * 12.5), `8つ中${p}つ正解`); simEvent(meta.id, "operate", { mission: "est", p }); } });

  // 学習サイクル
  let cycIdx = 0;
  (async () => {
    guide(flow, "16個の整列済みデータから、<b>いちばん後ろの値</b>を探す。線形探索は先頭から16回。では二分探索は？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "N = 16 で最後の値を探すとき、二分探索が調べる回数は？", choices: ["1回", "4回", "5回", "16回"], answer: 2, k: ["k-prog-binary-search", "k-prog-search-count"] };
    await ask(flow, P1);
    cyc.set(1); cycIdx = 1;
    guide(flow, "▶ で2人のナラベが同時に探す。▶| で1回ずつ。下の段では、調べ終えて候補から外れたマスが薄くなる（hidari〜migi が残りの候補）。");
    await waitEnd(stage); cyc.set(2); cycIdx = 2;
    revealPredict(flow, P1, "二分探索は真ん中（naka）を見て、atai の方が大きければ右半分だけを残す。候補 16 → 8 → 4 → 2 → 1 と半分になり、5回目で見つかる。");
    cyc.set(3); cycIdx = 3;
    await ask(flow, { simId: meta.id, type: "reason", q: "N を 16 から 32 に2倍にすると、二分探索の最大回数はどうなる？（スライダーで確かめてよい）", choices: ["1回増える", "2倍になる", "4倍になる", "変わらない"], answer: 0,
      why: "1回調べると候補が半分になる。32個は1回調べると16個になるので、16個のときより1回多いだけ。線形探索の最大回数は N に比例して2倍になる。", k: ["k-prog-search-count"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "データ数が多いほど二分探索が有利になる理由として正しいのは？",
      choices: ["二分探索は2つのマスを同時に調べるから", "1回調べるごとに残りの候補がおよそ半分になるので、回数がデータ数の対数（log₂N）程度で済むから", "二分探索は先頭から順番に調べるから", "二分探索はデータを並べかえながら探すから"], answer: 1,
      why: "N 個を半分にしていき1個になるまでの回数は約 log₂N 回。N が1000倍になっても回数は約10回増えるだけ。線形探索は最悪 N 回。", k: ["k-prog-binary-search"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：「データを整列しない」にチェックを入れ、いろいろな値を探してみよう。二分探索の結果はいつも正しい？");
    await ask(flow, { simId: meta.id, type: "check", q: "整列していないデータで二分探索をすると、どうなることがある？", choices: ["いつも正しく見つかる", "データの中にある値なのに「見つからない」になることがある", "線形探索より必ず回数が多くなる", "プログラムがエラーで止まる"], answer: 1,
      why: "二分探索は「真ん中より atai が大きければ右側にある」という整列済みの性質を使って半分を捨てる。整列していないと、捨てた側に atai があることがある。二分探索の前提は「データが整列済み」。", k: ["k-prog-binary-precondition"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>探索の回数・二分探索のプログラムの問題で確かめよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-prog-binary-search">二分探索の問題</a><a class="btn sm ghost" href="#/practice/k/k-prog-linear-search">線形探索の問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    await ask(flow, { simId: meta.id, type: "apply", q: "整列済みの 1000 個のデータから二分探索で値を探す。調べる回数は最大で何回？", choices: ["10回", "100回", "500回", "1000回"], answer: 0,
      why: "2⁹ = 512 < 1000 ≦ 1024 = 2¹⁰。候補を半分ずつにして1個になるまで調べると最大 ⌊log₂1000⌋＋1 = 9＋1 = 10 回。", k: ["k-prog-search-count"] });
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  load();
  return { destroy() { stage.destroy(); } };
}

/* knowledge ids
 k-prog-linear-search       … 線形探索：先頭から順に比べる。最大 N 回
 k-prog-binary-search       … 二分探索：真ん中と比べて候補を半分に絞る（hidari, migi, naka）
 k-prog-search-count        … 探索の比較回数とデータ数の関係（N と log₂N）
 k-prog-binary-precondition … 二分探索はデータが整列済みであることが前提
*/
