// ルーター・IPアドレス・経路（ルーティング）（ネットワーク）
import { createStage } from "../core/stage.js";
import { legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { el, injectStyle, drawTown, label, actor, place, schedule, posAt, timeSteps, waitDone, seg } from "./_net-town.js";
import { missionPanel } from "../ui/mission.js";
import { judgeButton } from "./_net-mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "net-route", title: "ルーターと経路：IPアドレスを見て次の道を選ぶ", unit: { major: "ネットワーク", middle: "IPアドレスとルーティング" },
  knowledge: ["k-net-router", "k-net-routing", "k-net-routing-update", "k-net-ip-address", "k-net-ipv6"], level: 2, threeD: false,
  summary: "パケットは宛先IPアドレスを持って進む。ルーターは自分の経路表だけを見て「次にどのルーターへ渡すか」を決める。道が切れると、ルーター同士が経路情報を交換して経路表を書きかえ、別の道で届ける。",
};

const W = 760, H = 440;
const N = {
  A: { x: 52, y: 220, kind: "house", label: "A（送信）", sub: "192.168.1.5" },
  R1: { x: 160, y: 220, kind: "router", label: "R1" },
  R2: { x: 300, y: 110, kind: "router", label: "R2" },
  R3: { x: 300, y: 330, kind: "router", label: "R3" },
  R4: { x: 460, y: 110, kind: "router", label: "R4" },
  R5: { x: 460, y: 330, kind: "router", label: "R5" },
  R6: { x: 590, y: 220, kind: "router", label: "R6" },
  X: { x: 700, y: 70, kind: "server", label: "Xネット", sub: "192.0.2.○" },
  Y: { x: 700, y: 220, kind: "server", label: "Yネット", sub: "198.51.100.○" },
  Z: { x: 700, y: 370, kind: "server", label: "Zネット", sub: "203.0.113.○" },
};
const RL = [["R1", "R2"], ["R1", "R3"], ["R2", "R3"], ["R2", "R4"], ["R3", "R5"], ["R4", "R5"], ["R4", "R6"], ["R5", "R6"]]; // 切れる道（ルーター間）
const LINKS = [["A", "R1"], ...RL, ["R4", "X"], ["R6", "Y"], ["R5", "Z"]];
const ROUTERS = ["R1", "R2", "R3", "R4", "R5", "R6"];
const NETS = [ // 宛先ネットワーク（文書用に予約されたアドレス範囲を使用）
  { id: "X", net: "192.0.2.○", host: "192.0.2.25", at: "R4" },
  { id: "Y", net: "198.51.100.○", host: "198.51.100.7", at: "R6" },
  { id: "Z", net: "203.0.113.○", host: "203.0.113.80", at: "R5" },
];
const key = (a, b) => a < b ? a + "-" + b : b + "-" + a;

/** 経路表を作る：宛先ネットワークごとに、つながっているルーターまでの最小ルーター数（BFS）と次のルーター */
function tables(broken) {
  const live = RL.filter(([a, b]) => !broken.has(key(a, b)));
  const nb = r => live.filter(l => l.includes(r)).map(l => l[0] === r ? l[1] : l[0]).sort();
  const T = {}; ROUTERS.forEach(r => T[r] = {});
  NETS.forEach(n => {
    const d = { [n.at]: 1 }, q = [n.at];
    while (q.length) { const r = q.shift(); nb(r).forEach(s => { if (d[s] == null) { d[s] = d[r] + 1; q.push(s); } }); }
    ROUTERS.forEach(r => {
      if (d[r] == null) T[r][n.id] = { next: null, hops: null };
      else if (r === n.at) T[r][n.id] = { next: "直接", hops: 1 };
      else T[r][n.id] = { next: nb(r).find(s => d[s] === d[r] - 1), hops: d[r] };
    });
  });
  return T;
}
function routeOf(T, dest) {
  const path = ["A", "R1"]; let r = "R1";
  for (let i = 0; i < 10; i++) {
    const e = T[r][dest];
    if (!e.next) return { path, ok: false };
    if (e.next === "直接") { path.push(dest); return { path, ok: true }; }
    r = e.next; path.push(r);
  }
  return { path, ok: false };
}
const bin8 = n => n.toString(2).padStart(8, "0");

export function mount(el0, ctx = {}) {
  injectStyle();
  const st = { dest: "X", broken: new Set(), prevBroken: new Set(), viewR: "R1" };
  el0.classList.add("netsim");
  el0.innerHTML = `<div class="eyebrow">体験 · ネットワーク</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el0);
  const grid = document.createElement("div"); grid.className = "split"; el0.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ---- 地図 ----
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "送信者AからルーターR1〜R6を通って、3つの宛先ネットワークX・Y・Zへ向かう街の地図。道路をタップすると切断・復旧できる" }, cv);
  const T = drawTown(svg, N, LINKS, { blocks: [[90, 30, 160, 120], [350, 170, 70, 110], [90, 290, 160, 120], [510, 270, 120, 140]] });
  const trail = el("polyline", { fill: "none", stroke: "var(--info)", "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: .5 }, T.gOver);
  const gEx = el("g", {}, T.gOver);
  const pk = actor(T.gAct, "packet", { size: 42, badge: "", badgeFill: "var(--info)" });
  const dropMark = label(T.gTop, "", N.R1.x + 10, N.R1.y + 66, 15, 700, "var(--ng)");
  const hopText = label(svg, "", 14, H - 14, 16, 700, "var(--ink)"); hopText.setAttribute("text-anchor", "start");
  RL.forEach(([a, b]) => { const r = T.roads.get(a + "-" + b); r.g.classList.add("click"); r.g.setAttribute("role", "button"); r.g.setAttribute("aria-label", `${a}–${b} の道を切る／つなぐ`); r.g.addEventListener("click", () => toggle(key(a, b))); });
  ROUTERS.forEach(r => { const g = T.nodeEls[r]; g.style.cursor = "pointer"; g.addEventListener("click", () => { st.viewR = r; renderTable(curTables, r, null); }); });

  // ---- 右：操作 ----
  const flow = document.createElement("div"); right.appendChild(flow);
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
    <div class="field">宛先（パケットに書かれた宛先IPアドレス）</div><div data-h="dest" style="margin-bottom:8px"></div>
    <div class="field">道を切る／つなぐ（地図の道路をタップしてもよい）</div>
    <div class="row" data-o="links" style="gap:6px;margin-bottom:8px"></div>
    <div class="net-kpi" data-o="kpi"></div>
    <h3>経路表 <span class="muted" data-o="rtname" style="font-size:14px"></span></h3>
    <div data-o="rt"></div>
    <p class="muted" style="font-size:12.5px;margin:.4em 0 0">地図のルーターをタップすると、そのルーターの経路表を見られます。</p>
    <hr><h3>宛先IPアドレス（IPv4）</h3><div data-o="ip"></div>`;
  const out = k => ctl.querySelector(`[data-o="${k}"]`);
  const dseg = seg(ctl.querySelector('[data-h="dest"]'), NETS.map(n => [n.id, n.host]), st.dest, v => { st.dest = v; changed("dest"); }, "宛先");
  dseg.style.flexWrap = "wrap"; dseg.style.maxWidth = "100%";
  out("links").innerHTML = RL.map(([a, b]) => `<button class="btn sm plain" data-l="${key(a, b)}" aria-pressed="false">${a}–${b}</button>`).join("");
  out("links").addEventListener("click", e => { const b = e.target.closest("[data-l]"); if (b) toggle(b.dataset.l); });

  function toggle(k) {
    st.prevBroken = new Set(st.broken);
    st.broken.has(k) ? st.broken.delete(k) : st.broken.add(k);
    changed("link", k);
  }

  // ---- モデル ----
  let M = null, curTables = null, nUpd = 0;
  function build() {
    const oldT = tables(st.prevBroken), newT = tables(st.broken);
    const exch = [...st.prevBroken].sort().join() !== [...st.broken].sort().join();
    const m = { oldT, newT, exch, tEx: exch ? 1.4 : 0, marks: [] };
    if (exch) nUpd++;
    m.diff = ROUTERS.reduce((s, r) => s + NETS.filter(n => JSON.stringify(oldT[r][n.id]) !== JSON.stringify(newT[r][n.id])).length, 0);
    const R = routeOf(newT, st.dest); m.route = R;
    const t0 = m.tEx + 0.2;
    const dn = NETS.find(n => n.id === st.dest);
    if (exch) m.marks.push({ label: "経路情報の交換：ルーター同士がとなりと情報をやりとりし、経路表を書きかえる", t: m.tEx });
    if (R.ok) {
      m.pts = schedule(N, R.path, t0, { speed: 200, proc: 0.8 });
      R.path.slice(1, -1).forEach(r => {
        const dep = m.pts.filter(p => p.id === r)[1].t; const e = newT[r][st.dest];
        m.marks.push({ label: `${r}：経路表で宛先 ${dn.net} を探す →「${e.next === "直接" ? "直接つながっている。届ける" : "次は " + e.next}」`, t: dep });
      });
      m.tArr = m.pts[m.pts.length - 1].t;
      m.marks.push({ label: `到着：通ったルーターは ${R.path.length - 2} 台（${R.path.join("→")}）`, t: m.tArr + 0.1 });
    } else {
      m.pts = schedule(N, ["A", "R1"], t0, { speed: 200 });
      const ta = m.pts[m.pts.length - 1].t; m.pts.push({ t: ta + 0.8, x: N.R1.x, y: N.R1.y, id: "R1" });
      m.tDrop = ta + 0.8;
      m.marks.push({ label: `R1：経路表に ${dn.net} へ行く道がない（到達不能）→ パケットは捨てられる`, t: m.tDrop + 0.2 });
    }
    M = m;
  }

  let lastTableKey = "";
  function renderTable(Tb, r, hit) {
    const k = JSON.stringify([Tb === M.oldT, r, hit, st.dest, [...st.broken]]);
    if (k === lastTableKey) return; lastTableKey = k;
    out("rtname").textContent = `（${r}${Tb === M.oldT && M.exch ? "・更新前" : ""}）`;
    out("rt").innerHTML = `<table class="rt"><tr><th>宛先ネットワーク</th><th>次に渡す先</th><th>通るルーター数</th></tr>${NETS.map(n => {
      const e = Tb[r][n.id];
      return `<tr class="${hit === n.id ? "hit" : ""}"><td class="mono">${n.net}</td><td>${e.next == null ? '<span class="tag ng">到達不能</span>' : e.next}</td><td class="mono">${e.hops ?? "—"}</td></tr>`;
    }).join("")}</table>`;
  }
  function renderIP() {
    const n = NETS.find(x => x.id === st.dest), o = n.host.split(".").map(Number);
    out("ip").innerHTML = `<div class="mono" style="font-size:18px;font-weight:700">${n.host}</div>
      <div class="mono" style="font-size:13.5px;line-height:1.9;word-break:break-all">${o.map((v, i) => `<span class="hdr" style="${i < 3 ? "background:var(--info-soft)" : "background:var(--warm-soft)"}">${bin8(v)}</span>`).join(".")}</div>
      <p style="font-size:13.5px;margin:.3em 0">IPv4 は <b>32ビット</b>（8ビット×4 を10進数にしてドットで区切る）。表せる数は 2<sup>32</sup> ≒ <b>約43億</b>通り。
      <span class="tag info">青＝ネットワーク部（どの街か）</span> <span class="tag warm">橙＝ホスト部（街の中のどの機器か）</span></p>
      <p style="font-size:13.5px;margin:.3em 0">アドレス不足のため導入された <b>IPv6 は128ビット</b>（16ビットずつ8つを16進数で書き、コロンで区切る）。例：<span class="mono">2001:0db8:0000:0000:0000:0000:0000:0019</span></p>`;
  }

  // ---- 描画（時刻 t）----
  function draw(t) {
    const m = M;
    // 道路の状態
    RL.forEach(([a, b]) => { const r = T.roads.get(a + "-" + b), br = st.broken.has(key(a, b)); r.base.setAttribute("stroke", br ? "var(--ng-soft)" : "var(--line)"); r.base.setAttribute("stroke-dasharray", br ? "4 10" : ""); r.x.style.display = br ? "" : "none"; });
    ctl.querySelectorAll("[data-l]").forEach(b => { const br = st.broken.has(b.dataset.l); b.setAttribute("aria-pressed", String(br)); b.style.borderColor = br ? "var(--ng)" : ""; b.style.color = br ? "var(--ng)" : ""; b.textContent = b.dataset.l.replace("-", "–") + (br ? " ✕" : ""); });
    // 経路情報の交換（となりどうしで情報の小包が行き来する）
    gEx.innerHTML = "";
    if (m.exch && t > 0 && t < m.tEx) {
      const p = (t % 0.7) / 0.7;
      RL.filter(([a, b]) => !st.broken.has(key(a, b))).forEach(([a, b]) => {
        const A = N[a], B = N[b];
        el("circle", { cx: A.x + (B.x - A.x) * p, cy: A.y + (B.y - A.y) * p, r: 6, fill: "var(--warm)" }, gEx);
        el("circle", { cx: B.x + (A.x - B.x) * p, cy: B.y + (A.y - B.y) * p, r: 6, fill: "var(--warm)" }, gEx);
      });
    }
    // パケット
    const dn = NETS.find(n => n.id === st.dest);
    pk._badge.textContent = "→" + dn.host;
    const start = m.pts[0].t;
    let atR = null, passed = 0;
    if (t < start) place(pk, 0, 0, false);
    else if (m.tDrop != null && t >= m.tDrop) place(pk, 0, 0, false);
    else if (m.tArr != null && t >= m.tArr) place(pk, 0, 0, false);
    else { const p = posAt(m.pts, t); place(pk, p.x, p.y, true); }
    // どのルーターにいるか／通った数
    const done = m.pts.filter(p => p.t <= t);
    const seen = [...new Set(done.map(p => p.id))];
    passed = seen.filter(id => id[0] === "R").length;
    const cur = done.length ? done[done.length - 1] : null;
    if (cur && cur.id[0] === "R" && t >= start) {
      const pair = m.pts.filter(p => p.id === cur.id); // [到着, 出発]
      if (t <= pair[pair.length - 1].t + 1e-9 || m.tDrop != null) atR = cur.id;
    }
    trail.setAttribute("points", t >= start ? seen.map(id => `${N[id].x},${N[id].y}`).join(" ") + (atR ? "" : (() => { const p = posAt(m.pts, t); return ` ${p.x},${p.y}`; })()) : "");
    dropMark.textContent = m.tDrop != null && t >= m.tDrop ? "✕ 行き先の道がない：破棄" : "";
    const arrived = m.tArr != null && t >= m.tArr;
    hopText.textContent = t < start ? (m.exch && t < m.tEx ? "経路情報を交換中…" : "") : arrived ? `到着！ 通ったルーター ${passed} 台（ホップ数）` : `通ったルーター：${passed} 台`;
    // 経路表
    curTables = t < m.tEx ? m.oldT : m.newT;
    if (atR) st.viewR = atR;
    renderTable(curTables, st.viewR, atR ? st.dest : null);
    // 情報パネル（時刻 t から計算）
    stat("宛先", dn.host);
    stat("経路のホップ数", m.route.ok ? (m.route.path.length - 2) + " 台" : "到達不能");
    stat("通過ルーター", passed + " 台");
    stat("切断中の道", st.broken.size + " 本");
    stat("経路表の更新回数", nUpd + " 回");
    stat("書きかわった経路", (m.exch && t >= m.tEx ? m.diff : 0) + " 行");
    stat("破棄パケット", (m.tDrop != null && t >= m.tDrop ? 1 : 0) + " 個");
    stat("経過時刻", Math.max(0, t).toFixed(1) + " 単位");
  }
  svg.__draw = t => draw(t); // テスト用

  function updateNums() {
    const R = M.route;
    out("kpi").innerHTML = `<div><span>宛先</span><b style="font-size:1rem">${NETS.find(n => n.id === st.dest).host}</b></div><div><span>ホップ数（通るルーター数）</span><b>${R.ok ? R.path.length - 2 : "届かない"}</b></div><div style="grid-column:1/-1"><span>経路</span><b style="font-size:1rem">${R.ok ? R.path.join("→") : "A→R1 ✕（到達不能）"}</b></div>`;
    renderIP();
  }

  // ---- stage ----
  const obs = document.createElement("div"); left.appendChild(obs);
  const stage = createStage(obs, { reset() { lastTableKey = ""; st.viewR = "R1"; draw(0); }, steps: [] });
  function rebuild() { build(); lastTableKey = ""; stage.setSteps(timeSteps(stage, M.marks, draw, 650)); draw(0); updateNums(); }
  let cycIdx = 0;
  function changed(k, v) { rebuild(); simEvent(meta.id, "operate", { k, v: v ?? st[k] }); if (cycIdx === 1) { cyc.set(2); cycIdx = 2; } }

  const leg = legend(["packet", "router"]); left.appendChild(leg);
  leg.insertAdjacentHTML("beforeend", `<div class="lg"><span class="tag warm">橙の点</span><span>ルーター同士が交換する経路情報</span></div><div class="lg"><span class="tag info">青い線</span><span>パケットがここまで通った道</span></div>`);
  note(left, "ルーターは道すじ全体を知っているわけではなく、自分の経路表で「次に渡す先」だけを決めます（バケツリレー）。ここでは経路を「通るルーターの数が最小」で選び、同じ数ならR番号の小さい方にしています。実際の経路表は「192.0.2.0/24」のようにネットワーク部で照合し、回線の速さなども考えて選ぶことがあります。経路情報の交換は、実際には一定時間ごとや変化があったときに自動で行われます。AのアドレスはLAN内のプライベートIPアドレスの例で、実際にはインターネットに出るときにグローバルIPアドレスに変換されます。");

  // ---- ミッション（条件変更の段階から）：自分で道を切った結果だけを採点。▶で最後まで流してから判定 ----
  const msHost = document.createElement("div"); msHost.hidden = true; ctl.after(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "isolate", title: "Xだけ孤立", goal: "<b>Xネットだけ</b>に届かず、YとZには届く状態を、<b>切る道をできるだけ少なく</b>して作る。宛先Xで ▶ を最後まで流してから判定。", stars: [60, 80, 100] },
    { id: "detour", title: "大回りルート", goal: "宛先 <b>Yネット</b> に届けたまま、ホップ数（通るルーター数）を<b>できるだけ多く</b>する。ルーターは最短の道を選ぶので、切り方を工夫しよう。最大まで増やせたら、切る道の少なさも採点。宛先Yで ▶ を最後まで流してから判定。", stars: [40, 70, 100] },
  ]);
  const played = d => st.dest === d && stage.steps.length && stage.i >= stage.steps.length && !stage.playing;
  const live = () => tables(st.broken);
  judgeButton(msHost, MS, "isolate", "「Xだけ孤立」を判定", () => {
    if (!played("X")) return { msg: "宛先をXにして ▶ で最後まで流してから" };
    const R = live(), c = st.broken.size, reach = d => routeOf(R, d).ok;
    const ok = !reach("X") && reach("Y") && reach("Z");
    // 最少は3本（R4につながる R2–R4・R4–R5・R4–R6）。1本多いごとに −20
    return { ok, score: 100 - 20 * Math.max(0, c - 3), detail: ok ? `${c}本切って成功` : (reach("X") ? "Xにまだ届く" : "YかZにも届かない") };
  });
  judgeButton(msHost, MS, "detour", "「大回りルート」を判定", () => {
    if (!played("Y")) return { msg: "宛先をYにして ▶ で最後まで流してから" };
    const R = routeOf(live(), "Y"), c = st.broken.size;
    if (!R.ok) return { ok: false, score: 0, detail: "Yに届かない" };
    const h = R.path.length - 2; // 4〜6台
    const sc = h >= 6 ? 70 + Math.max(0, 30 - 15 * (c - 3)) : h === 5 ? 40 : 0;
    return { ok: true, score: sc, detail: `ホップ数${h}・${c}本切った` };
  });

  // ---- 学習サイクル ----
  (async () => {
    guide(flow, "宛先 <b>192.0.2.25</b>（Xネット）へのパケットは、今 R1→R2→R4 を通る。もし <b>R2–R4 の道が切れたら</b>？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "R2–R4 の道が切れたとき、192.0.2.25 宛てのパケットは？",
      choices: ["もう届かなくなる", "別の道を遠回りして届き、通るルーターの数が増える", "R2でずっと待ち、道が直ったら届く", "Aが自分で道すじ全体を決め直して届ける"], answer: 1, k: ["k-net-routing-update"] };
    await ask(flow, P1);
    cyc.set(1); cycIdx = 1;
    guide(flow, "まず ▶ で今の経路を見よう（ルーターごとに経路表の行が光る）。次に右の <b>R2–R4</b> を押して道を切り、もう一度 ▶。");
    await new Promise(res => { const iv = setInterval(() => { if (st.broken.has("R2-R4") && stage.steps.length && stage.i >= stage.steps.length && !stage.playing) { clearInterval(iv); res(); } }, 300); });
    cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "R2–R4 が切れると、ルーター同士が経路情報を交換して経路表を書きかえ、R1→R3→R5→R4 の別の道で届く。通るルーターは3台→4台に増えた。");
    await ask(flow, { simId: meta.id, type: "reason", q: "道が切れたことを、離れた R1 の経路表にまで反映できたのはなぜ？",
      choices: ["Aが新しい道すじを全ルーターに教えたから", "ルーター同士がとなりと経路情報を交換し、それをもとに経路表を更新したから", "パケットが道を探して試しに全部の道を走ったから", "R1は最初からすべての道の状態を見ているから"], answer: 1,
      why: "ルーターはつながっているルーターと経路情報を交換し合い、その情報をもとに目的地への経路を選ぶ（ルーティング）。", k: ["k-net-routing-update", "k-net-routing"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "ルーターの働きの説明として最も適切なのは？",
      choices: ["パケットの中身（データ）を読んで、重要なものから先に送る", "宛先IPアドレスを見て、経路表から次に送る先を選んで転送する", "ドメイン名をIPアドレスに変換する", "送信元から宛先までの道すじを最初に予約する"], answer: 1,
      why: "ルーターが見るのは宛先IPアドレスと自分の経路表。ドメイン名の変換はDNSサーバの役割、道すじの予約は回線交換の考え方。", k: ["k-net-router"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：宛先を <b>198.51.100.7</b>（Yネット）にして、<b>R2–R4 と R3–R5</b> を両方切ってみよう。");
    await ask(flow, { simId: meta.id, type: "check", q: "（再実験の確認）R2–R4 と R3–R5 が両方切れたとき、198.51.100.7 宛てのパケットは？",
      choices: ["R1→R2→R3→… と回って届く", "R1の経路表で「到達不能」になり、届かない", "R2–R4 が自動で直る", "ホップ数が1つ増えて届く"], answer: 1,
      why: "R1・R2・R3 から R4・R5・R6 側へ出る道がすべて切れたので、どの経路表にも行き先がない。経路がなければルーターでも届けられない。", k: ["k-net-routing"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-net-routing">ルーティングの問題</a><a class="btn sm ghost" href="#/practice/k/k-net-ip-address">IPアドレスの問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    await ask(flow, { simId: meta.id, type: "apply", q: "IPv4 アドレスは32ビット、IPv6 アドレスは128ビット。IPv6 で表せるアドレスの数は IPv4 の何倍？",
      choices: ["4倍", "96倍", "2<sup>4</sup>倍", "2<sup>96</sup>倍"], answer: 3,
      why: "IPv4 は 2<sup>32</sup> 通り、IPv6 は 2<sup>128</sup> 通り。2<sup>128</sup> ÷ 2<sup>32</sup> ＝ 2<sup>96</sup> 倍。ビット数が4倍でも、表せる数は4倍ではない（1ビット増えるごとに2倍）。", k: ["k-net-ipv6", "k-net-ip-address"] });
    cyc.set(8); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  rebuild();
  return { destroy() { stage.destroy(); } };
}
/* knowledge ids:
 k-net-router          … ルーター：宛先IPアドレスと経路表を見て、次に送る先を選んで転送する
 k-net-routing         … ルーティング：目的地までの経路を選ぶこと。経路がなければ届かない（到達不能）
 k-net-routing-update  … ルーター同士が経路情報を交換し、障害時は経路表を更新して別経路で届ける
 k-net-ip-address      … IPv4は32ビット（8ビット×4を10進・ドット区切り）、約43億。ネットワーク部とホスト部
 k-net-ipv6            … IPv6は128ビット（16ビット×8を16進・コロン区切り）。アドレス不足対策
*/
