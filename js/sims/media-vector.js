// ラスタ形式とベクタ形式：拡大したときのジャギー、データ量の決まり方、向いている画像。
import { createStage, tween } from "../core/stage.js";
import { stat } from "../core/hud.js";
import { char, legend } from "../core/chars.js";
import { simEvent, get, save } from "../core/store.js";
import { missionPanel } from "../ui/mission.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";

export const meta = {
  id: "media-vector", title: "ラスタ形式とベクタ形式：拡大するとどうなる？", unit: { major: "デジタル化・メディア", middle: "画像の表現形式" },
  knowledge: ["k-raster-vector", "k-pixel", "k-image-data-size", "k-vector-font"], level: 1, threeD: false,
  summary: "同じ図形を、画素の色の並び（ラスタ）と、図形の座標・大きさ・色の情報（ベクタ）で記録する。拡大したときの見え方と、データ量が何で決まるかを比べる。",
};

const S = 64;               // 図形の座標の範囲（0〜64）
const VIEW = 400;           // 表示の大きさ
const FOCUS = [35, 15];     // 拡大の中心（円の縁）
const SHAPES = [
  { t: "circle", cx: 24, cy: 26, r: 16, fill: "#e4572e" },
  { t: "polygon", pts: [[34, 58], [47, 30], [60, 58]], fill: "#2e86ab" },
  { t: "line", x1: 4, y1: 60, x2: 60, y2: 6, w: 2.5, stroke: "#1b2130" },
];
const hexRGB = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const segDist = (px, py, x1, y1, x2, y2) => { const dx = x2 - x1, dy = y2 - y1, t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy))); return Math.hypot(px - x1 - t * dx, py - y1 - t * dy); };
function inTri(px, py, P) { const s = (a, b) => (b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0]); const d1 = s(P[0], P[1]), d2 = s(P[1], P[2]), d3 = s(P[2], P[0]); return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0)); }
function logoColor(x, y) { // 点(x,y)の色（後に描いた図形が上）
  let c = [255, 255, 255];
  for (const s of SHAPES) {
    if (s.t === "circle" && Math.hypot(x - s.cx, y - s.cy) <= s.r) c = hexRGB(s.fill);
    if (s.t === "polygon" && inTri(x, y, s.pts)) c = hexRGB(s.fill);
    if (s.t === "line" && segDist(x, y, s.x1, s.y1, s.x2, s.y2) <= s.w / 2) c = hexRGB(s.stroke);
  }
  return c;
}
function photoColor(x, y, N) { // 写真のような画像：なめらかな変化＋細かいむら（画素ごとに違う色）
  const i = Math.floor(x / S * N), j = Math.floor(y / S * N);
  const h = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453, n = h - Math.floor(h);
  const u = x / S, v = y / S;
  return [Math.round(90 + 110 * u + 30 * n), Math.round(140 + 60 * Math.sin(v * 3) + 30 * n), Math.round(200 - 120 * v + 20 * n)];
}
const vecText = s => s.t === "circle" ? `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}" fill="${s.fill}"/>`
  : s.t === "polygon" ? `<polygon points="${s.pts.map(p => p.join(",")).join(" ")}" fill="${s.fill}"/>`
  : s.t === "rect" ? `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" fill="${s.fill}"/>`
  : `<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="${s.stroke}" stroke-width="${s.w}"/>`;

export function mount(el, ctx = {}) {
  const st = { z: 1, N: 32, kind: "logo", shown: Infinity, scan: 1 };
  el.innerHTML = `
    <style>
      .mvx-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
      @media (max-width:640px){.mvx-two{grid-template-columns:1fr}}
      .mvx-two canvas,.mvx-two svg.v{display:block;width:100%;height:auto;aspect-ratio:1;border:1px solid var(--line);border-radius:8px;background:#fff}
      .mvx-two h4{margin:.2em 0}
      .mvx-data{font-family:var(--mono);font-size:12.5px;background:var(--surface2);border-radius:8px;padding:6px 8px;max-height:130px;overflow:auto;white-space:pre-wrap;word-break:break-all}
      .mvx-data .hi{background:var(--hl)}
      .mvx-seg button{min-height:44px}
    </style>
    <div class="eyebrow">体験 · 画像の表現形式</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  const P = document.createElement("div"); P.className = "panel"; left.appendChild(P);
  P.innerHTML = `
    <div class="row" style="margin-bottom:8px"><div class="seg mvx-seg" role="group" aria-label="画像の種類"><button data-kind="logo" aria-pressed="true">ロゴ（図形）</button><button data-kind="photo" aria-pressed="false">写真のような画像</button></div></div>
    <label class="field">拡大率：<b data-o="z"></b><input type="range" min="1" max="16" step="0.5" value="1" data-k="z" aria-label="拡大率"></label>
    <div class="mvx-two">
      <div><h4>ラスタ形式</h4><canvas width="${VIEW}" height="${VIEW}" aria-label="ラスタ形式の画像"></canvas>
        <div class="row" style="margin-top:6px"><span style="font-size:13.5px">画素数</span><div class="seg mvx-seg" role="group" aria-label="ラスタの画素数">${[16, 32, 64].map(n => `<button data-n="${n}" aria-pressed="${n === st.N}">${n}×${n}</button>`).join("")}</div></div>
        <p style="font-size:13px;margin:.4em 0">記録しているもの：画素ごとの色</p><div class="mvx-data" data-o="rdata"></div></div>
      <div><h4>ベクタ形式</h4><svg class="v" viewBox="0 0 ${S} ${S}" aria-label="ベクタ形式の画像"><g class="vs"></g></svg>
        <div class="row" data-o="who" style="margin-top:6px;gap:6px;align-items:center"></div>
        <p style="font-size:13px;margin:.4em 0">記録しているもの：図形の種類・座標・大きさ・色</p><div class="mvx-data" data-o="vdata"></div></div>
    </div>
    <div class="obs"></div>
    <div class="callout" data-o="size" style="margin-top:8px"></div>`;
  const out = k => P.querySelector(`[data-o="${k}"]`);
  const cv = P.querySelector("canvas"), g = cv.getContext("2d"), vsv = P.querySelector("svg.v"), gV = vsv.querySelector(".vs");
  const drawer = char("runner", { size: 36, title: "描画係" }); out("who").appendChild(drawer);
  out("who").insertAdjacentHTML("beforeend", `<span style="font-size:12.5px">描画係：表示の大きさに合わせて図形を計算し直して描く</span>`);

  const win = () => { const w = S / st.z; let x0 = FOCUS[0] - w / 2, y0 = FOCUS[1] - w / 2; x0 = Math.max(0, Math.min(S - w, x0)); y0 = Math.max(0, Math.min(S - w, y0)); return [x0, y0, w]; };
  // ラスタ：画素の中心の色を記録（境目はくっきり2色。教育用に中間色は使わない）
  let raster = [];
  function buildRaster() {
    const N = st.N, u = S / N; raster = [];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) raster.push(st.kind === "logo" ? logoColor((i + .5) * u, (j + .5) * u) : photoColor((i + .5) * u, (j + .5) * u, N));
  }
  function vecShapes() {
    if (st.kind === "logo") return SHAPES;
    // 写真をベクタで表そうとすると：同じ色の四角を画素ごとに並べるしかない
    const N = st.N, u = S / N, arr = [];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const c = raster[j * N + i]; arr.push({ t: "rect", x: +(i * u).toFixed(2), y: +(j * u).toFixed(2), w: +u.toFixed(2), h: +u.toFixed(2), fill: "#" + c.map(v => v.toString(16).padStart(2, "0")).join("") }); }
    return arr;
  }
  function paint() {
    const [x0, y0, w] = win(), N = st.N, u = S / N, sc = VIEW / w;
    g.fillStyle = "#fff"; g.fillRect(0, 0, VIEW, VIEW);
    const rows = Math.ceil(N * st.scan);
    for (let j = 0; j < rows; j++) for (let i = 0; i < N; i++) {
      const X = (i * u - x0) * sc, Y = (j * u - y0) * sc, D = u * sc;
      if (X > VIEW || Y > VIEW || X + D < 0 || Y + D < 0) continue;
      const c = raster[j * N + i]; g.fillStyle = `rgb(${c})`; g.fillRect(Math.floor(X), Math.floor(Y), Math.ceil(D) + 1, Math.ceil(D) + 1);
    }
    if (u * sc >= 10) { g.strokeStyle = "rgba(0,0,0,.18)"; g.lineWidth = 1; g.beginPath(); for (let i = 0; i <= N; i++) { const X = Math.round((i * u - x0) * sc) + .5; g.moveTo(X, 0); g.lineTo(X, VIEW); const Y = Math.round((i * u - y0) * sc) + .5; g.moveTo(0, Y); g.lineTo(VIEW, Y); } g.stroke(); }
    vsv.setAttribute("viewBox", `${x0} ${y0} ${w} ${w}`);
    const vs = vecShapes().slice(0, st.shown);
    gV.innerHTML = `<rect x="0" y="0" width="${S}" height="${S}" fill="#fff"/>` + vs.map(vecText).join("");
    out("z").textContent = `${st.z}倍`;
    const allV = vecShapes().length;
    stat("拡大率", st.z + " 倍"); stat("画素1個の表示幅", (u * sc).toFixed(1) + " px"); stat("記録した画素", `${(Math.min(rows, N) * N).toLocaleString()}/${(N * N).toLocaleString()}`); stat("描いた図形", `${Math.min(st.shown, allV)}/${allV} 個`);
  }
  function paintData() {
    const N = st.N, vs = vecShapes();
    const rs = raster.slice(0, 6).map((c, k) => `画素${k + 1}: ${c.map(v => v.toString(16).padStart(2, "0").toUpperCase()).join("")}`).join("\n");
    out("rdata").textContent = `${rs}\n…（全部で ${N * N} 画素分）`;
    const lines = vs.slice(0, 6).map((s, k) => k < st.shown ? `<span class="${k === st.shown - 1 && st.shown < Infinity ? "hi" : ""}">${vecText(s).replace(/</g, "&lt;")}</span>` : "").join("\n");
    out("vdata").innerHTML = lines + (vs.length > 6 ? `\n…（全部で ${vs.length.toLocaleString()} 個の図形）` : "");
    const rBits = N * N * 24, rB = rBits / 8;
    const vB = new TextEncoder().encode(vs.map(vecText).join("\n")).length;
    stat("ラスタのデータ量", rB.toLocaleString() + " B"); stat("ベクタのデータ量", "約" + vB.toLocaleString() + " B");
    out("size").innerHTML = `ラスタ：${N}×${N}画素 × 24ビット ＝ ${rBits.toLocaleString()}ビット ＝ <b>${rB.toLocaleString()}バイト</b>（画素数で決まる）<br>
      ベクタ：上の図形情報を文字で書くと <b>約 ${vB.toLocaleString()}バイト</b>（図形の数と複雑さで決まり、表示の大きさには関係しない）<br>
      ${st.kind === "logo" ? "単純な図形なら、ベクタの方がずっと小さい。" : "<b>写真のように色が細かく変わる画像は、図形がとても多くなり、ベクタの方が大きくなる。</b>"}
      <br><span class="muted" style="font-size:13px">どちらも無圧縮の目安。ベクタの大きさは書き方（ファイル形式）で変わる。</span>`;
  }
  function refresh() { buildRaster(); stage.setSteps(steps()); st.shown = Infinity; st.scan = 1; paint(); paintData(); }
  P.addEventListener("input", e => { if (e.target.dataset.k === "z") { st.z = +e.target.value; paint(); simEvent(meta.id, "operate", { k: "z", v: st.z }); if (cycIdx === 1) { cyc.set(2); cycIdx = 2; } } });
  P.addEventListener("click", e => {
    const n = e.target.closest("[data-n]")?.dataset.n, k = e.target.closest("[data-kind]")?.dataset.kind;
    if (n) { st.N = +n; P.querySelectorAll("[data-n]").forEach(b => b.setAttribute("aria-pressed", b.dataset.n === n)); refresh(); simEvent(meta.id, "operate", { k: "N", v: st.N }); }
    if (k) { st.kind = k; P.querySelectorAll("[data-kind]").forEach(b => b.setAttribute("aria-pressed", b.dataset.kind === k)); refresh(); simEvent(meta.id, "operate", { k: "kind", v: k }); }
  });
  const setZ = z => { st.z = Math.round(z * 2) / 2; P.querySelector('[data-k="z"]').value = st.z; };

  const stage = createStage(P.querySelector(".obs"), { reset() { setZ(1); st.scan = 0; st.shown = 0; paint(); paintData(); }, steps: [] });
  function steps() {
    const nv = st.kind === "logo" ? SHAPES.length : 1;
    return [
      { label: `ラスタ：画像を ${st.N}×${st.N} の画素に分け、1画素ずつ色を記録する`, run: async () => { setZ(1); await tween(1200, p => { st.scan = p; paint(); }, stage); }, snap: () => { setZ(1); st.scan = 1; paint(); } },
      { label: "ベクタ：図形の種類・座標・大きさ・色を記録する", run: async () => { st.scan = 1; for (let k = 1; k <= (st.kind === "logo" ? nv : 1); k++) { st.shown = st.kind === "logo" ? k : Infinity; paint(); paintData(); await tween(450, () => {}, stage); } st.shown = Infinity; paintData(); }, snap: () => { st.scan = 1; st.shown = Infinity; paint(); paintData(); } },
      { label: "4倍に拡大する", run: async () => { const z0 = st.z; await tween(900, p => { setZ(z0 + (4 - z0) * p); paint(); }, stage); }, snap: () => { st.scan = 1; st.shown = Infinity; setZ(4); paint(); } },
      { label: "12倍に拡大する：ラスタは画素が大きな四角になりギザギザ（ジャギー）、ベクタは計算し直して滑らか", run: async () => { const z0 = st.z; await tween(1100, p => { setZ(z0 + (12 - z0) * p); paint(); }, stage); }, snap: () => { st.scan = 1; st.shown = Infinity; setZ(12); paint(); } },
    ];
  }
  const leg = legend(["runner"]); leg.querySelector("span").innerHTML = "<b>描画係</b> … ベクタの図形情報（座標や半径）から、いまの表示の大きさに合わせて形を計算して描く処理を表す"; P.appendChild(leg);
  note(P, "ここではラスタの各画素を「中心の色」1色で塗っています。実際の画像では境目を中間色でぼかす（アンチエイリアス）ことが多く、拡大するとギザギザに加えて、ぼやけて見えます。ベクタ形式も、画面に表示するときは最終的に画素に塗って表示します（表示のたびに、その大きさで計算し直すのが違い）。");

  // ---- ミッション（条件変更の段階で出す）----
  const msHost = document.createElement("div"); msHost.hidden = true; left.appendChild(msHost);
  const VB = new TextEncoder().encode(SHAPES.map(vecText).join("\n")).length, NB = Math.floor(Math.sqrt(VB / 3));
  const ITEMS = [["旅行で撮った風景写真", "r"], ["看板にも名刺にも使う会社のロゴ", "v"], ["スキャナで読み取った手書きの絵", "r"], ["拡大・縮小して使う地図の記号", "v"], ["どの大きさでも滑らかに表示するフォント", "v"], ["パソコン画面のスクリーンショット", "r"]];
  const MS = missionPanel(msHost, meta.id, [
    { id: "pick", title: "形式えらびの達人", goal: "6つの画像を、ラスタとベクタのどちらで作る・保存するのが向いているか分ける（2回目から1回ごとに−15点）。", stars: [60, 80, 100] },
    { id: "edge", title: "ラスタが勝つ境目", goal: `このロゴのベクタの図形情報は <b>${VB}バイト</b>。ロゴを <b>N×N画素・1画素24ビット</b>のラスタ（無圧縮）にしたとき、ベクタ<b>以下</b>のデータ量になる<b>最大のN</b>は？（ずれ1ごとに−30点、2回目から1回ごとに−15点）`, stars: [40, 70, 100] },
  ]);
  const mc = document.createElement("div"); mc.className = "panel"; msHost.appendChild(mc);
  mc.innerHTML = `${ITEMS.map(([t], i) => `<div class="row" style="justify-content:space-between;gap:6px;margin:4px 0"><span style="font-size:14px;flex:1;min-width:150px">${t}</span>
      <div class="seg mvx-seg" role="group" aria-label="${t}" data-it="${i}"><button data-f="r" aria-pressed="false">ラスタ</button><button data-f="v" aria-pressed="false">ベクタ</button></div></div>`).join("")}
    <div class="row"><button class="btn sm" data-m="pick" style="min-height:44px">「形式えらび」に提出</button></div><hr>
    <label class="row" style="gap:6px">N ＝ <input type="number" min="1" max="200" data-m-n style="width:6em;min-height:40px"> <button class="btn sm ghost" data-m="edge" style="min-height:44px">「境目」に提出</button></label>`;
  const pick = Array(ITEMS.length).fill(null);
  const tryN = mid => { const g = get().game; g.tries = g.tries || {}; const k = meta.id + "|" + mid; g.tries[k] = (g.tries[k] || 0) + 1; save(); return g.tries[k]; };
  mc.addEventListener("click", e => {
    const f = e.target.closest("[data-f]"); if (f) { const sg = f.parentElement, i = +sg.dataset.it; pick[i] = f.dataset.f; sg.querySelectorAll("[data-f]").forEach(b => b.setAttribute("aria-pressed", b === f)); return; }
    const m = e.target.closest("[data-m]")?.dataset.m;
    if (m === "pick") {
      if (pick.some(p => !p)) { e.target.textContent = "6つすべて選んでから提出"; return; }
      const n = tryN(m), c = ITEMS.filter(([, a], i) => pick[i] === a).length;
      MS.report("pick", Math.round(c / ITEMS.length * 100) - 15 * (n - 1), `${c}/${ITEMS.length}正解（${n}回目）`);
    }
    if (m === "edge") {
      const v = Math.floor(+mc.querySelector("[data-m-n]").value); if (!v) return;
      const n = tryN(m), rb = v * v * 3;
      MS.report("edge", 100 - 30 * Math.abs(v - NB) - 15 * (n - 1), `N＝${v}：${v}×${v}×24÷8＝${rb}バイト（${rb <= VB ? "以下" : "超える"}）・${n}回目`);
    }
    if (m) simEvent(meta.id, "operate", { k: "mission", v: m });
  });

  // ---- 学習サイクル ----
  const flow = document.createElement("div"); right.appendChild(flow);
  let cycIdx = 0;
  (async () => {
    guide(flow, "まず予測。同じロゴを、ラスタ形式とベクタ形式で記録した。大きく拡大すると…", "think");
    const PR = { simId: meta.id, type: "predict", q: "大きく拡大したとき、円のふちがギザギザ（ジャギー）に見えるのはどちら？",
      choices: ["ラスタ形式だけ", "ベクタ形式だけ", "両方", "どちらもギザギザにならない"], answer: 0, k: ["k-raster-vector"] };
    await ask(flow, PR);
    cyc.set(1); cycIdx = 1;
    guide(flow, "左の「拡大率」を動かしてみよう。そのあと ▶ で、記録のしかた→拡大 を順に観察しよう。");
    await waitPlay(stage); cyc.set(3); cycIdx = 3;
    revealPredict(flow, PR, "ラスタは画素ごとの色しか持たないので、拡大すると1画素が大きな四角になって見える。ベクタは円の中心と半径を持っているので、どの大きさでも計算し直して滑らかに描ける。");
    await ask(flow, { simId: meta.id, type: "reason", q: "ラスタ形式の画素数を 32×32 から 64×64 にすると、データ量（無圧縮）とジャギーはどうなる？（「画素数」を切り替えて確かめよう）",
      choices: ["データ量は4倍、ジャギーは同じ拡大率では目立ちにくくなるが、さらに拡大すればやはり現れる", "データ量は2倍、ジャギーは完全に消える", "データ量は変わらず、ジャギーも変わらない", "データ量は4倍、ジャギーはどれだけ拡大しても現れない"], answer: 0,
      why: "画素数は縦横それぞれ2倍で 2×2＝4倍、データ量も4倍。画素が細かくなるので同じ拡大率ではギザギザが小さくなるが、画素で記録している限り、拡大を続ければ必ず四角が見えてくる。", k: ["k-raster-vector", "k-image-data-size"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "ベクタ形式の画像が拡大しても滑らかなままである理由として最も適切なのは？",
      choices: ["画素数がとても多いから", "図形を座標・大きさ・色などの情報で記録していて、表示する大きさに合わせて計算し直して描くから", "圧縮されていないから", "画素の色を平均しているから"], answer: 1,
      why: "ベクタ形式は「中心(24,26)・半径16の円」のように形そのものを記録する。表示のたびにその大きさで計算するので、拡大してもギザギザにならない。", k: ["k-raster-vector"] });
    cyc.set(5); cycIdx = 5;
    msHost.hidden = false;
    guide(flow, "条件変更：左上で「写真のような画像」に切り替え、両方の形式のデータ量と、拡大したときの見え方を比べよう。");
    await ask(flow, { simId: meta.id, type: "reason", q: "色が細かく不規則に変わる写真を、ベクタ形式で表そうとするとどうなる？",
      choices: ["図形が少なくて済むので、ラスタより小さくなる", "同じ色の部分がほとんど無いので、図形がとても多くなり、ラスタより大きくなりやすい", "拡大してもギザギザにならない写真ができる", "白黒になる"], answer: 1,
      why: "写真は隣り合う画素でも色が少しずつ違うため、図形で表すと画素の数ほどの図形が必要になる。だから写真はラスタ形式、ロゴ・アイコン・図のような単純な形はベクタ形式が向いている。", k: ["k-raster-vector"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-raster-vector">ラスタとベクタの問題</a><a class="btn sm ghost" href="#/practice/k/k-image-data-size">画像のデータ量の問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    await ask(flow, { simId: meta.id, type: "apply", q: "パソコンで使われる「ベクタ形式のフォント（アウトラインフォント）」の説明として最も適当なものは？",
      choices: ["表示する文字の大きさごとに、別々のフォントデータを用意しておく必要がある", "1つのデータから、どの大きさでも滑らかな文字を表示できる", "拡大するとギザギザが目立つ", "写真の保存に向いている"], answer: 1,
      why: "ベクタ形式のフォントは文字の輪郭を線や曲線の情報で持つので、1つのデータを大きさに合わせて計算し直して表示できる。大きさごとにデータを用意する必要があるのは、画素で作ったフォント（ビットマップフォント）の場合。", k: ["k-vector-font", "k-raster-vector"] });
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  refresh();
  return { destroy() { stage.destroy(); } };
}
function waitPlay(stage) { return new Promise(res => { const t = setInterval(() => { if (!document.body.contains(stage.el)) { clearInterval(t); return; } if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(t); res(); } }, 300); }); }

/* knowledge ids:
 k-raster-vector    ラスタ（画素の並び）とベクタ（図形の座標・大きさ・色）。拡大時のジャギー、向いている画像、データ量の決まり方
 k-pixel            画素
 k-image-data-size  無圧縮画像のデータ量＝画素数×1画素のビット数
 k-vector-font      ベクタ形式（アウトライン）フォント：1つのデータでどの大きさでも滑らか ※新規id
*/
