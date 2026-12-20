// パケットの分割と再構成／回線交換との比較（ネットワーク）
import { createStage } from "../core/stage.js";
import { legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { el, esc, injectStyle, drawTown, label, actor, place, schedule, posAt, timeSteps, waitDone, seg } from "./_net-town.js";
import { missionPanel } from "../ui/mission.js";
import { quiz } from "./_net-mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "net-packet", title: "パケットの分割と再構成：パケット交換と回線交換", unit: { major: "ネットワーク", middle: "パケット通信" },
  knowledge: ["k-net-packet", "k-net-packet-order", "k-net-packet-resend", "k-net-circuit-switching"], level: 1, threeD: false,
  summary: "データを番号つきのパケットに分けて送ると、道ごとに混み具合が違うので届く順番が入れかわる。番号で並べ直して元に戻し、欠けたら再送してもらう。回線を予約して占有する回線交換とも比べる。",
};

const W = 760, H = 500;
const N = {
  A: { x: 60, y: 140, kind: "house", label: "A（送信）" },
  C: { x: 60, y: 350, kind: "house", label: "C（送信）" },
  R1: { x: 190, y: 245, kind: "router", label: "R1" },
  R2: { x: 330, y: 245, kind: "router", label: "R2" },
  R3: { x: 480, y: 150, kind: "router", label: "R3" },
  R4: { x: 480, y: 345, kind: "router", label: "R4" },
  R5: { x: 610, y: 245, kind: "router", label: "R5" },
  B: { x: 705, y: 140, kind: "house", label: "B（受信）" },
  D: { x: 705, y: 350, kind: "house", label: "D（受信）" },
};
const LINKS = [["A", "R1"], ["C", "R1"], ["R1", "R2"], ["R2", "R3"], ["R2", "R4"], ["R3", "R5"], ["R4", "R5"], ["R5", "B"], ["R5", "D"]];
const UP = ["A", "R1", "R2", "R3", "R5", "B"], LOW = ["A", "R1", "R2", "R4", "R5", "B"];
const C_PATH = ["C", "R1", "R2", "R4", "R5", "D"], C_PATH_UP = ["C", "R1", "R2", "R3", "R5", "D"];
const MSGS = ["あしたはれたらうみへいこう", "じょうほういちでまんてん", "パケットはばらばらにとどく", "HELLO_NETWORK!"];
const SPEED = 170; // 1時間単位に進む距離（表示用）

export function mount(el0, ctx = {}) {
  injectStyle();
  const st = { mode: "packet", msg: MSGS[0], size: 2, cong: 2, loss: false, other: true };
  el0.classList.add("netsim");
  el0.innerHTML = `<div class="eyebrow">体験 · ネットワーク</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el0);
  const grid = document.createElement("div"); grid.className = "split"; el0.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ---- 地図 ----
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "送信者AとCから、ルーターR1〜R5の道を通って受信者BとDへデータを送る街の地図" }, cv);
  const gStripTop = el("g", {}, svg);
  const T = drawTown(svg, N, LINKS, { blocks: [[100, 60, 200, 110], [380, 190, 180, 110], [100, 290, 200, 90], [540, 60, 120, 60]] });
  const gStripBot = el("g", {}, svg);
  // 混雑の表示（R4 の前にたまる他の通信）
  const gQueue = el("g", {}, T.gNodes);
  const congLabel = label(T.gNodes, "", N.R4.x - 120, N.R4.y + 40, 14, 700, "var(--warm)");
  // 回線予約の上書き線
  const resA = el("polyline", { fill: "none", stroke: "var(--info)", "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: .55 }, T.gOver);
  const resC = el("polyline", { fill: "none", stroke: "var(--warm)", "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: .55 }, T.gOver);
  const busy = label(T.gTop, "", N.R1.x + 20, N.R1.y - 44, 16, 700, "var(--ng)");
  const lossMark = label(T.gTop, "", N.R4.x + 34, N.R4.y - 22, 22, 700, "var(--ng)");
  const lossText = label(T.gTop, "", N.R4.x + 40, N.R4.y - 48, 15, 700, "var(--ng)");

  // ---- 右：操作 ----
  const flow = document.createElement("div"); right.appendChild(flow);
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
    <div class="field" style="margin-bottom:8px">方式：<span data-h="mode"></span></div>
    <label class="field">送るデータ（16文字まで）<input type="text" maxlength="16" value="${esc(st.msg)}" data-k="msg" style="width:100%"></label>
    <div class="row" style="margin:4px 0 8px">${MSGS.map((m, i) => `<button class="btn sm plain" data-msg="${i}">例${i + 1}</button>`).join("")}</div>
    <label class="field">1パケットに入れる文字数：<b data-o="size"></b>（パケット数 <b data-o="n"></b>個）
      <input type="range" min="2" max="8" value="${st.size}" data-k="size" aria-label="1パケットの文字数"></label>
    <label class="field">下の道（R4）の混雑：<b data-o="cong"></b>
      <input type="range" min="0" max="3" value="${st.cong}" data-k="cong" aria-label="R4の混雑"></label>
    <label class="row"><input type="checkbox" data-k="loss" style="width:22px;height:22px"> 途中でパケットが1個失われる（パケット交換のみ）</label>
    <label class="row"><input type="checkbox" data-k="other" checked style="width:22px;height:22px"> 同時にCもDへ送る</label>
    <div class="net-kpi" data-o="kpi"></div>
    <div class="callout" data-o="expl" style="font-size:14px"></div>`;
  const out = k => ctl.querySelector(`[data-o="${k}"]`);
  const modeSeg = seg(ctl.querySelector('[data-h="mode"]'), [["packet", "パケット交換"], ["circuit", "回線交換"]], st.mode, v => { st.mode = v; changed("mode"); }, "通信方式");

  // ---- モデル計算 ----
  let M = null;
  const actors = [];
  function chunks() { const s = [...(st.msg || "?")]; const out = []; for (let i = 0; i < s.length; i += st.size) out.push(s.slice(i, i + st.size).join("")); return out; }
  function build() {
    actors.splice(0).forEach(a => a.g.remove());
    const parts = chunks(), n = parts.length, m = { parts, n, movers: [], marks: [], lost: -1 };
    const qDelay = id => id === "R4" ? st.cong * 0.75 : 0;
    const qOff = k => id => id === "R4" ? [((k % 3) - 1) * 16, 26 + Math.floor(k / 3) * 6] : [0, 0];
    const tSplit = 1, gap = 0.7;
    if (st.mode === "packet") {
      // Aのパケット：交互に上/下の道（ルーターが空いている道へ振り分ける、という簡略モデル）
      parts.forEach((p, i) => {
        const path = i % 2 === 0 ? UP : LOW;
        const pts = schedule(N, path, tSplit + i * gap, { speed: SPEED, wait: qDelay, offset: qOff(i) });
        const g = actor(T.gAct, "packet", { size: 40, badge: (i + 1) + "/" + n });
        const mv = { g, pts, num: i, who: "A", arrive: pts[pts.length - 1].t };
        m.movers.push(mv);
      });
      if (st.loss && n >= 2) {
        // 下の道を通る最初のパケット（2番）が R4 で失われる
        const mv = m.movers[1]; const k = mv.pts.findIndex(p => p.id === "R4");
        mv.pts = mv.pts.slice(0, k + 2); mv.lostAt = mv.pts[mv.pts.length - 1].t; mv.arrive = Infinity; m.lost = 1;
      }
      if (st.other) [0, 1, 2].forEach(j => {
        const pts = schedule(N, j % 2 ? C_PATH_UP : C_PATH, tSplit + 0.35 + j * gap, { speed: SPEED, wait: qDelay, offset: qOff(j + 4) });
        const g = actor(T.gAct, "packet", { size: 32, badge: "C" + (j + 1), badgeFill: "var(--warm)" });
        m.movers.push({ g, pts, who: "C", num: j, arrive: pts[pts.length - 1].t });
      });
      const aArr = m.movers.filter(x => x.who === "A" && isFinite(x.arrive));
      const tLast = Math.max(...m.movers.filter(x => isFinite(x.arrive)).map(x => x.arrive), ...(m.lost >= 0 ? [m.movers[1].lostAt] : []));
      let tEnd = tLast;
      m.marks.push({ label: "分割：データを番号つきのパケットに分ける（宛先と「何番目／全部で何個」を書く）", t: tSplit });
      const tFork = m.movers[Math.min(n - 1, 3)].pts.find(p => p.id === "R2").t + 0.15;
      m.marks.push({ label: "送出：パケットは1個ずつ出発。R2で上の道・下の道に分かれる" + (st.other ? "（Cのパケットも同じ道を混在して走る）" : ""), t: Math.min(tFork, tLast - 0.2) });
      m.marks.push({ label: "到着：道の混み具合で、届く順番が入れかわる" + (m.lost >= 0 ? "／1個が途中で失われた" : ""), t: tLast });
      if (m.lost >= 0) {
        const tReq = tLast + 0.3;
        const req = schedule(N, [...UP].reverse(), tReq, { speed: SPEED * 1.4, proc: 0.05 });
        const rg = actor(T.gAct, "data", { size: 28, tag: "2番が来ていない", tagFill: "var(--ng)" });
        m.movers.push({ g: rg, pts: req, who: "req", arrive: req[req.length - 1].t, hideAfter: true });
        const tRe = req[req.length - 1].t + 0.2;
        const re = schedule(N, UP, tRe, { speed: SPEED, wait: qDelay });
        const g2 = actor(T.gAct, "packet", { size: 40, badge: "2/" + n, tag: "再送", tagFill: "var(--ok)" });
        const mv = { g: g2, pts: re, who: "A", num: 1, arrive: re[re.length - 1].t, resend: true };
        m.movers.push(mv);
        m.marks.push({ label: "再送要求：Bは番号を見て「2番が足りない」と気づき、Aに送り直しを頼む", t: req[req.length - 1].t });
        m.marks.push({ label: "再送：Aは失われた2番だけを送り直す（全部は送り直さない）", t: mv.arrive });
        tEnd = mv.arrive;
      }
      m.tSort = tEnd + 0.2;
      m.marks.push({ label: "再構成：Bは番号順に並べ直して、元のデータに戻す", t: m.tSort + 1.2 });
      m.tB = m.tSort + 1.2;
      m.tD = st.other ? Math.max(...m.movers.filter(x => x.who === "C").map(x => x.arrive)) : null;
      m.arrOrder = m.movers.filter(x => x.who === "A" && isFinite(x.arrive)).sort((a, b) => a.arrive - b.arrive);
    } else {
      // 回線交換：A〜Bの道を予約 → 文字が一続きに同じ道を流れる。予約中は幹線R1–R2をCが使えない（このモデルでは幹線は1回線）。
      const chars = [...(st.msg || "?")]; const tRes = 1, cg = 0.22, pause = 1.4, half = Math.ceil(chars.length / 2);
      chars.forEach((c, i) => {
        const t0 = tRes + i * cg + (i >= half ? pause : 0);
        const pts = schedule(N, UP, t0, { speed: SPEED, proc: 0 });
        const g = el("g", { class: "actor" }, T.gAct); g.style.display = "none";
        el("rect", { x: -11, y: -11, width: 22, height: 22, rx: 4, fill: "var(--info)" }, g);
        const tx = el("text", { y: 5, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#fff" }, g); tx.textContent = c;
        m.movers.push({ g, pts, who: "A", num: i, arrive: pts[pts.length - 1].t, hideAfter: true });
      });
      const tAEnd = Math.max(...m.movers.map(x => x.arrive)) + 0.1;
      m.resA = [tRes - 1, tRes, tAEnd, tAEnd + 0.4];
      m.marks.push({ label: "回線の予約：A〜Bの道すじを、通信が終わるまでAとB専用にする", t: tRes });
      m.marks.push({ label: "送信：データが一続きで、同じ道を順番どおりに流れる", t: tRes + half * cg + 0.9 });
      m.marks.push({ label: "Aが途中で休んでも、回線はAのまま（空いていても他の人は使えない）", t: tRes + half * cg + pause });
      m.marks.push({ label: "送信終了：回線を解放する", t: tAEnd + 0.4 });
      m.tB = tAEnd;
      if (st.other) {
        const tC = tAEnd + 0.5; // 解放後に予約
        const cchars = ["で", "ん", "わ"];
        m.resC = [tC, tC + 0.6];
        // Cの最初の文字はR1まで来て待つ（話し中）
        cchars.forEach((c, j) => {
          const pts = j === 0 ? [{ t: 1.15, x: N.C.x, y: N.C.y }, { t: 1.15 + 0.6, x: N.R1.x - 30, y: N.R1.y + 22 }, { t: tC + 0.6, x: N.R1.x - 30, y: N.R1.y + 22 }, ...schedule(N, C_PATH.slice(1), tC + 0.6 + 0.2, { speed: SPEED, proc: 0 })] : schedule(N, C_PATH, tC + 0.6 + j * cg, { speed: SPEED, proc: 0 });
          const g = el("g", { class: "actor" }, T.gAct); g.style.display = "none";
          el("rect", { x: -11, y: -11, width: 22, height: 22, rx: 4, fill: "var(--warm)" }, g);
          const tx = el("text", { y: 5, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#fff" }, g); tx.textContent = c;
          m.movers.push({ g, pts, who: "C", num: j, arrive: pts[pts.length - 1].t, hideAfter: true });
        });
        m.busy = [1.75, tC + 0.6];
        m.tD = Math.max(...m.movers.filter(x => x.who === "C").map(x => x.arrive));
        m.marks.push({ label: "Cはやっと回線を予約して、Dへ送る（それまでR1で「話し中」）", t: m.tD + 0.2 });
      } else m.tD = null;
    }
    m.movers.forEach(x => actors.push(x));
    m.tEnd = m.marks[m.marks.length - 1].t;
    M = m;
  }

  // ---- 描画（時刻 t の状態。冪等）----
  const poly = (path, p) => { // 経路を割合 p まで
    const pts = path.map(id => N[id]); const L = []; let tot = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); L.push(d); tot += d; }
    let rem = tot * Math.max(0, Math.min(1, p)); const o = [`${pts[0].x},${pts[0].y}`];
    for (let i = 1; i < pts.length && rem > 0; i++) { const f = Math.min(1, rem / L[i - 1]); o.push(`${pts[i - 1].x + (pts[i].x - pts[i - 1].x) * f},${pts[i - 1].y + (pts[i].y - pts[i - 1].y) * f}`); rem -= L[i - 1]; }
    return p <= 0 ? "" : o.join(" ");
  };
  function draw(t) {
    const m = M;
    // 上の帯：送るデータと分割
    gStripTop.innerHTML = "";
    if (st.mode === "packet") {
      const p = Math.max(0, Math.min(1, t)); const cw = m.parts.length > 6 ? 82 : 96;
      label(gStripTop, "送るデータ", 50, 31, 15, 700, "var(--ink2)");
      let x = 100;
      m.parts.forEach((s, i) => {
        const gx = x + i * (cw * 0.62 + p * cw * 0.38);
        el("rect", { x: gx, y: 10, width: cw * 0.62 + (p > 0 ? -4 : 0), height: 30, rx: p > 0.3 ? 6 : 0, fill: p > 0.3 ? "var(--accent-soft)" : "var(--surface2)", stroke: p > 0.3 ? "var(--accent)" : "none" }, gStripTop);
        label(gStripTop, s, gx + cw * 0.31, 32, 16, 700);
        if (p > 0.3) label(gStripTop, String(i + 1), gx + 6, 52, 11, 700, "var(--accent)", "mono");
      });
    } else {
      label(gStripTop, "送るデータ", 50, 31, 15, 700, "var(--ink2)");
      label(gStripTop, st.msg + "（分割しない・番号なし）", 110, 31, 15, 700).setAttribute("text-anchor", "start");
    }
    // 回線予約
    if (st.mode === "circuit") {
      const [a0, a1, b0, b1] = m.resA;
      resA.setAttribute("points", t < b0 ? poly(UP, (t - a0) / (a1 - a0)) : t < b1 ? poly(UP, 1 - (t - b0) / (b1 - b0)) : "");
      resC.setAttribute("points", m.resC ? (t < m.tD + 0.1 ? poly(C_PATH, (t - m.resC[0]) / (m.resC[1] - m.resC[0])) : "") : "");
      busy.textContent = m.busy && t >= m.busy[0] && t < m.busy[1] ? "C：話し中（幹線が予約済み）" : "";
    } else { resA.setAttribute("points", ""); resC.setAttribute("points", ""); busy.textContent = ""; }
    // 移動体
    m.movers.forEach(mv => {
      const start = mv.pts[0].t;
      if (t < start || (st.mode === "packet" && t < 1)) { place(mv.g, 0, 0, false); return; }
      if (mv.lostAt != null && t >= mv.lostAt) { place(mv.g, 0, 0, false); return; }
      if ((mv.hideAfter || mv.who === "A" || mv.who === "C") && t >= mv.arrive) { place(mv.g, 0, 0, false); return; }
      const p = posAt(mv.pts, t); place(mv.g, p.x, p.y, true);
    });
    const lostShown = st.mode === "packet" && M.lost >= 0 && t >= M.movers[1].lostAt;
    lossMark.textContent = lostShown ? "✕" : ""; lossText.textContent = lostShown ? "2番がR4で失われた" : "";
    // 混雑の表示
    gQueue.innerHTML = "";
    congLabel.textContent = st.cong ? "混雑：他の通信が" + st.cong * 3 + "個待ち" : "";
    for (let k = 0; k < st.cong * 3; k++) el("rect", { x: N.R4.x - 62 - (k % 3) * 12, y: N.R4.y - 8 + Math.floor(k / 3) * 12, width: 9, height: 9, rx: 2, fill: "var(--ink2)", opacity: .45 }, gQueue);
    // 下の帯：受信トレイ
    gStripBot.innerHTML = "";
    el("rect", { x: 8, y: 408, width: W - 16, height: 86, rx: 8, fill: "var(--surface2)" }, gStripBot);
    if (st.mode === "packet") {
      const arrived = M.movers.filter(x => x.who === "A" && t >= x.arrive).sort((a, b) => a.arrive - b.arrive);
      const sortP = Math.max(0, Math.min(1, (t - M.tSort) / 1.0));
      label(gStripBot, sortP > 0 ? "番号順に" : "Bが", 70, 430, 14, 700, "var(--ink2)"); label(gStripBot, sortP > 0 ? "並べ直す" : "受け取った順", 70, 448, 14, 700, "var(--ink2)");
      const bw = Math.min(70, (W - 160) / M.n);
      for (let i = 0; i < M.n; i++) { // 空き枠（番号の位置）
        const x = 140 + i * bw;
        if (sortP > 0) el("rect", { x, y: 414, width: bw - 6, height: 44, rx: 6, fill: "none", stroke: "var(--line)", "stroke-dasharray": "4 3" }, gStripBot);
      }
      arrived.forEach((a, j) => {
        const x = 140 + (j + (a.num - j) * sortP) * bw;
        el("rect", { x, y: 414, width: bw - 6, height: 44, rx: 6, fill: "var(--accent-soft)", stroke: "var(--accent)" }, gStripBot);
        label(gStripBot, String(a.num + 1), x + 12, 430, 12, 700, "var(--accent)", "mono");
        label(gStripBot, M.parts[a.num], x + (bw - 6) / 2, 451, 16, 700);
      });
      const missing = M.n - arrived.length;
      if (missing && t >= M.marks[2].t && sortP === 0) label(gStripBot, `${missing}個足りない：2番が来ていない`, 140, 482, 15, 700, "var(--ng)").setAttribute("text-anchor", "start");
      if (t >= M.tB) label(gStripBot, "→ 元のデータ「" + st.msg + "」に戻った", 140, 482, 16, 700, "var(--ok)").setAttribute("text-anchor", "start");
    } else {
      const got = M.movers.filter(x => x.who === "A" && t >= x.arrive).sort((a, b) => a.num - b.num).map(x => [...st.msg][x.num]).join("");
      const gotC = M.movers.filter(x => x.who === "C" && t >= x.arrive).map(x => ["で", "ん", "わ"][x.num]).join("");
      label(gStripBot, "Bが受け取ったデータ：", 20, 438, 15, 700, "var(--ink2)").setAttribute("text-anchor", "start");
      label(gStripBot, got || "…", 190, 439, 17, 700).setAttribute("text-anchor", "start");
      if (st.other) { label(gStripBot, "Dが受け取ったデータ：", 20, 472, 15, 700, "var(--ink2)").setAttribute("text-anchor", "start"); label(gStripBot, gotC || "…（Cは待ち）", 190, 473, 17, 700, "var(--warm)").setAttribute("text-anchor", "start"); }
    }
    hud(t);
  }
  function hud(t) { // 情報パネル：時刻 t の状態から計算（戻っても一貫）
    const A = M.movers.filter(x => x.who === "A"), pk = st.mode === "packet";
    const sent = A.filter(x => t >= x.pts[0].t && (!pk || t >= 1)).length;
    const got = A.filter(x => t >= x.arrive).sort((a, b) => a.arrive - b.arrive);
    let inv = 0; got.forEach((a, i) => got.slice(i + 1).forEach(b => { if (b.num < a.num) inv++; }));
    stat("方式", pk ? "パケット交換" : "回線交換");
    stat(pk ? "送信パケット" : "送信文字", sent + " / " + (pk ? M.n + (M.lost >= 0 ? 1 : 0) : A.length) + " 個");
    stat("Bに到着", got.length + " 個");
    stat("再送", (pk && A.some(x => x.resend && t >= x.pts[0].t) ? 1 : 0) + " 個");
    stat("失われた", (pk && M.lost >= 0 && t >= M.movers[1].lostAt ? 1 : 0) + " 個");
    stat("順番入れかわり", inv + " 組");
    stat("経過時刻", Math.max(0, t).toFixed(1) + " 単位");
  }

  svg.__draw = t => draw(t); // テスト用（任意時刻の状態を描く）
  function updateNums() {
    out("size").textContent = st.size + "文字"; out("n").textContent = Math.ceil([...(st.msg || "?")].length / st.size);
    out("cong").textContent = ["なし", "少し", "中くらい", "ひどい"][st.cong];
    const f = v => v == null ? "—" : (v).toFixed(1);
    const order = st.mode === "packet" ? M.arrOrder.map(x => x.num + 1).join("→") + (M.lost >= 0 ? "（2番は失われ、あとで再送）" : "") : "1文字目から順番どおり";
    out("kpi").innerHTML = `<div><span>Bが全部そろう時刻</span><b>${f(M.tB)}</b></div><div><span>Dが全部受け取る時刻</span><b>${st.other ? f(M.tD) : "—"}</b></div><div style="grid-column:1/-1"><span>Bに届いた順</span><b style="font-size:1rem">${order}</b></div>`;
    out("expl").innerHTML = st.mode === "packet"
      ? `パケット交換：1個ずつ空いている道へ送り出す。どの道も特定の通信が占有しないので、<b>Cのパケットも同じ道を混在して</b>流れる。届く順は道の混み具合しだい。`
      : `回線交換：通信の前に道すじを<b>予約して占有</b>する。順番どおり安定して届くが、使っていない間も他の人は使えない（Cは「話し中」で待つ）。`;
    ctl.querySelector('[data-k="loss"]').disabled = st.mode !== "packet";
  }

  // ---- stage ----
  const obs = document.createElement("div"); left.appendChild(obs);
  const stage = createStage(obs, { reset() { draw(0); }, steps: [] });
  function rebuild() { build(); stage.setSteps(timeSteps(stage, M.marks, draw, 650)); draw(0); updateNums(); }

  let cycIdx = 0;
  function changed(k) {
    rebuild(); simEvent(meta.id, "operate", { k, v: st[k] });
    if (cycIdx >= 5) { cyc.set(Math.max(cycIdx, 5)); }
  }
  ctl.addEventListener("input", e => {
    const k = e.target.dataset.k; if (!k) return;
    if (k === "msg") st.msg = e.target.value || "?"; else if (k === "loss" || k === "other") st[k] = e.target.checked; else st[k] = +e.target.value;
    changed(k);
  });
  ctl.addEventListener("click", e => { const b = e.target.closest("[data-msg]"); if (!b) return; st.msg = MSGS[+b.dataset.msg]; ctl.querySelector('[data-k="msg"]').value = st.msg; changed("msg"); });

  const leg = legend(["packet", "router"]); left.appendChild(leg);
  leg.insertAdjacentHTML("beforeend", `<div class="lg"><span class="tag info">青い四角</span><span>回線交換で流れるデータ（パケットに分けず、番号もない）</span></div><div class="lg"><span class="tag warm">Cの荷物</span><span>別の人（C→D）の通信。同じ道を使う</span></div>`);
  note(left, "時刻は目安の単位で、実際のパケットは1秒に数千〜数百万個流れます。道の振り分けは「交互に空いている道へ」と単純化しています（実際はルーターが経路表に従って転送し、同じ道を通ることも多い）。再送は、実際にはTCPが受信確認（確認応答）と時間切れで判断します。回線交換の「幹線は1回線だけ予約できる」は、占有を見やすくするための設定です。");

  // ---- ミッション（条件変更の段階から）：ランダムな条件で、Bに届く順を ▶ の前に当てる ----
  const msHost = document.createElement("div"); msHost.hidden = true; ctl.after(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "order", title: "届く順を読む", goal: "混雑の度合いとパケット数から、<b>Bに届く順番</b>を見る前に当てる（3問・1問1回）。偶数番は下の道（R4）を通る。", stars: [50, 80, 100] },
    { id: "resend", title: "失われても読む", goal: "1個失われる条件で、<b>再送も含めて</b>Bに届く順番を当てる（3問・1問1回）。", stars: [50, 80, 100] },
  ]);
  const rnd = n => Math.floor(Math.random() * n);
  function scenario(loss) {
    const msg = MSGS[rnd(MSGS.length)], L = [...msg].length, n = 3 + rnd(3), size = Math.max(2, Math.min(8, Math.ceil(L / n)));
    const conf = { mode: "packet", msg, size, cong: loss ? rnd(4) : 1 + rnd(3), loss, other: Math.random() < .5 };
    const keep = { ...st }; Object.assign(st, conf); build(); const order = M.arrOrder.map(x => x.num), cnt = M.n; Object.assign(st, keep); rebuild();
    return { conf, order, cnt };
  }
  function applyConf(c) {
    Object.assign(st, c); modeSeg.querySelector('[data-v="packet"]').click();
    ctl.querySelector('[data-k="msg"]').value = c.msg; ctl.querySelector('[data-k="size"]').value = c.size; ctl.querySelector('[data-k="cong"]').value = c.cong;
    ctl.querySelector('[data-k="loss"]').checked = c.loss; ctl.querySelector('[data-k="other"]').checked = c.other; rebuild();
  }
  const mk = loss => () => {
    const S = scenario(loss), c = S.conf;
    return { kind: "order", choices: Array.from({ length: S.cnt }, (_, i) => `${i + 1}番`), answer: S.order, apply: () => applyConf(c),
      html: `「${esc(c.msg)}」を ${c.size}文字ずつ → <b>${S.cnt}個</b>のパケット（${S.cnt}個を間隔0.7で順に出発、奇数番は上の道・偶数番は下の道）。下の道の混雑：<b>${["なし", "少し", "中くらい", "ひどい"][c.cong]}</b>${c.other ? "・Cも同時に送る" : ""}${loss ? "・<b>2番が途中で失われる</b>" : ""}。<br>Bに届く順に番号をタップ${loss ? "（再送された2番も含める）" : ""}。`,
      why: "下の道は混雑で待たされるので、偶数番があとに回りやすい。" + (loss ? "失われた2番は、Bが番号の抜けに気づいて頼んだ再送で最後に届く。" : "") + "この条件をセットしたので ▶ で確かめよう。" };
  };
  quiz(msHost, MS, "order", { rounds: 3, label: "届く順を読む", onOpen: () => out("kpi").style.visibility = "hidden", onClose: () => out("kpi").style.visibility = "", make: mk(false) });
  quiz(msHost, MS, "resend", { rounds: 3, label: "失われても読む", onOpen: () => out("kpi").style.visibility = "hidden", onClose: () => out("kpi").style.visibility = "", make: mk(true) });

  // ---- 学習サイクル ----
  (async () => {
    guide(flow, "まず予測。Aがメッセージを番号つきのパケットに分けてBへ送る。下の道（R4）が混んでいたら？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "パケットに分けて送ったとき、Bに届く順番は？（下の道は混雑中）",
      choices: ["必ず送った順番どおりに届く", "道の混み具合によって、順番が入れかわることがある", "全部が1つにまとまってから届く", "混雑していると1個も届かない"], answer: 1, k: ["k-net-packet-order"] };
    await ask(flow, P1);
    cyc.set(1); cycIdx = 1;
    guide(flow, "▶ で再生（▶| でコマ送り）。下の帯の「Bが受け取った順」に注目。混雑のスライダーを0にしたり3にしたりしても確かめよう。");
    await waitDone(stage); cyc.set(2); cycIdx = 2;
    cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "パケットは1個ずつ別々に転送されるので、混んだ道を通ったパケットは後から届く。混雑0なら送った順に届くことも確かめられる。");
    await ask(flow, { simId: meta.id, type: "reason", q: "順番がバラバラに届いても、Bが元のデータに戻せるのはなぜ？",
      choices: ["ルーターが並べ直してから届けるから", "各パケットに「何番目か」という情報がついていて、受信側が番号順に並べ直すから", "全部同じ道を通るから", "Aがもう一度全部まとめて送るから"], answer: 1,
      why: "パケットには宛先のほか、順番を示す番号がついている。受信側はその番号で並べ直し（再構成）、足りない番号があれば再送してもらう。", k: ["k-net-packet-order"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "パケット交換方式が「回線を効率よく使える」理由として最も適切なのは？",
      choices: ["通信の前に道すじを予約して、終わるまで専用にするから", "データを大きな1つのかたまりにまとめて一度に送るから", "1つの通信が回線を占有せず、送信元や宛先の異なるパケットを混在させて流せるから", "パケットが失われることが絶対にないから"], answer: 2,
      why: "パケット交換では回線を占有しないので、空いている時間に他の通信のパケットも流せる。予約して占有するのは回線交換。パケットは失われることもあり、そのときは再送する。", k: ["k-net-packet", "k-net-circuit-switching"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：<b>「回線交換」</b>に切り替えて、Cがどうなるか見よう。パケット交換に戻して<b>「1個失われる」</b>をONにすると、何が送り直される？");
    await ask(flow, { simId: meta.id, type: "check", q: "（再実験の確認）「1個失われる」をONにしたとき、Aが送り直したのは？",
      choices: ["全部のパケット", "失われた2番のパケットだけ", "何も送り直さない", "Cのパケット"], answer: 1,
      why: "受信側は番号で欠けた分がわかるので、失われたパケットだけ再送すればよい。全部送り直すより効率的。", k: ["k-net-packet-resend"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-net-packet">パケット通信の問題</a><a class="btn sm ghost" href="#/practice/k/k-net-circuit-switching">回線交換との比較</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    await ask(flow, { simId: meta.id, type: "apply", q: "災害時、固定電話（回線交換）はつながりにくかったが、インターネットのSNSは比較的使えた。パケット交換のどの性質で説明できる？",
      choices: ["回線を予約して安定した通信を確保するから", "回線を占有せず多くの通信のパケットを混在させて流せ、欠けても再送できるから", "データを圧縮しているから", "通信速度が必ず速いから"], answer: 1,
      why: "回線交換は利用者が急増すると予約できる回線が足りなくなる（話し中）。パケット交換は回線を共有して混在させて流し、失われても再送するので、遅くはなってもつながりやすい。", k: ["k-net-packet", "k-net-circuit-switching"] });
    cyc.set(8); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  rebuild();
  return { destroy() { stage.destroy(); } };
}
/* knowledge ids:
 k-net-packet            … データをパケットに分割して送る／回線を占有せず混在させて流す（パケット交換）
 k-net-packet-order      … パケットは別々に転送され到着順が入れかわる。番号で並べ直して再構成する
 k-net-packet-resend     … 欠けたパケットだけを再送する（TCPの再送制御）
 k-net-circuit-switching … 回線交換：通信前に回線を確保し占有する。安定だが他の通信は使えない
*/
