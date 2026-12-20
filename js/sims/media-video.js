// 動画：フレームとフレームレート（fps）、動画のデータ量＝1フレームのデータ量×fps×秒数、前のフレームとの差分を使う圧縮の考え方。
import { createStage, tween, reducedMotion } from "../core/stage.js";
import { stat } from "../core/hud.js";
import { char, legend } from "../core/chars.js";
import { simEvent, get, save } from "../core/store.js";
import { missionPanel } from "../ui/mission.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";

export const meta = {
  id: "media-video", title: "動画：フレームレートとデータ量・差分による圧縮", unit: { major: "デジタル化・メディア", middle: "動画のデジタル化" },
  knowledge: ["k-frame", "k-fps", "k-video-data-size", "k-interframe-compression", "k-compression"], level: 2, threeD: false,
  summary: "動画は少しずつ違う静止画（フレーム）を次々に表示したもの。1秒あたりのフレーム数（fps）を変えて動きの滑らかさを比べ、データ量＝1フレームのデータ量×fps×秒数 を確かめる。前のフレームとの「差」だけを記録する圧縮の考え方も体験する。",
};

const NS = "http://www.w3.org/2000/svg";
const FPS = [15, 30, 60];
const LW = 600, LANE = 64, LH = LANE * 3 + 20, BALLR = 14;

export function mount(el, ctx = {}) {
  const st = { speed: 2, trail: true, t: 0, live: false, res: 2, fps: 30, sec: 10, cam: false };
  el.innerHTML = `
    <style>
      .mv-seg button{min-height:44px}
      .mv-dif .canvas svg{display:block;width:100%;height:auto}
      .mv-big{font-family:var(--mono)}
    </style>
    <div class="eyebrow">体験 · 動画のデジタル化</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ================= 1. フレームレート比較 =================
  const P1 = document.createElement("div"); P1.className = "panel"; left.appendChild(P1);
  P1.innerHTML = `<div class="eyebrow">同じ動きを 15・30・60 fps で表示</div>
    <div class="canvas"><svg viewBox="0 0 ${LW} ${LH}" aria-label="3つのフレームレートで動くボール"><g class="lanes"></g><g class="trail"></g><g class="balls"></g></svg></div>
    <div class="row" style="margin-top:8px"><button class="btn" data-a="live">▶ リアルタイムで動かす</button>
      <label><input type="checkbox" data-k="trail" checked> フレームの位置を残す</label></div>
    <label class="field">ボールの速さ：<b data-o="speed"></b><input type="range" min="1" max="6" value="${st.speed}" data-k="speed" aria-label="ボールの速さ"></label>
    <div class="obs1"></div>
    <p class="muted" data-o="tinfo" style="font-size:13.5px"></p>`;
  const svg1 = P1.querySelector("svg"), gL = svg1.querySelector(".lanes"), gT = svg1.querySelector(".trail"), gB = svg1.querySelector(".balls");
  const out1 = k => P1.querySelector(`[data-o="${k}"]`);
  gL.innerHTML = FPS.map((f, i) => `<rect x="0" y="${10 + i * LANE}" width="${LW}" height="${LANE - 6}" rx="8" fill="var(--surface2)"/><text x="10" y="${10 + i * LANE + 20}" font-size="15" font-weight="700" fill="var(--ink)">${f}fps</text><text x="10" y="${10 + i * LANE + 40}" font-size="11" fill="var(--ink2)">1コマ ${(1000 / f).toFixed(1)}ミリ秒</text>`).join("");
  // 位置（ボールは左右に往復）。px/秒
  const X0 = 150, X1 = LW - 24;
  const pos = t => { const span = X1 - X0, d = (t * st.speed * 180) % (2 * span); return X0 + (d < span ? d : 2 * span - d); };
  const frameT = (t, f) => Math.floor(t * f + 1e-9) / f;   // その時刻に表示されているフレームが撮られた時刻
  let trail = [[], [], []];
  function paintBalls() {
    gB.innerHTML = FPS.map((f, i) => `<circle cx="${pos(frameT(st.t, f))}" cy="${10 + i * LANE + (LANE - 6) / 2}" r="${BALLR}" fill="var(--warm)" stroke="var(--ink)" stroke-width="1.5"/>`).join("");
    gT.innerHTML = st.trail ? trail.map((arr, i) => arr.map(x => `<circle cx="${x}" cy="${10 + i * LANE + (LANE - 6) / 2}" r="${BALLR}" fill="none" stroke="var(--warm)" stroke-width="1.2" opacity=".55"/><line x1="${x}" x2="${x}" y1="${10 + i * LANE + 6}" y2="${10 + i * LANE + LANE - 12}" stroke="var(--warm)" opacity=".5"/>`).join("")).join("") : "";
    const jump = FPS.map(f => (st.speed * 180 / f).toFixed(0));
    out1("tinfo").innerHTML = `時刻 ${st.t.toFixed(3)} 秒。1コマごとにボールが進む距離：15fps は約${jump[0]}、30fps は約${jump[1]}、60fps は約${jump[2]}（画面上の単位）。`;
    out1("speed").textContent = `1秒に ${st.speed * 180}`;
    stat("時刻", st.t.toFixed(3) + " 秒"); stat("表示したコマ 15/30/60fps", FPS.map(f => Math.floor(st.t * f + 1e-9) + 1).join("／") + " 枚");
  }
  function addTrail() { FPS.forEach((f, i) => { const x = pos(frameT(st.t, f)); if (!trail[i].length || Math.abs(trail[i][trail[i].length - 1] - x) > 0.01) trail[i].push(x); }); }
  // リアルタイム再生
  let raf = 0, last = 0;
  function liveLoop(now) {
    if (!st.live) return;
    const dt = last ? (now - last) / 1000 : 0; last = now; st.t += dt; trail = [[], [], []]; paintBalls(); raf = requestAnimationFrame(liveLoop);
  }
  P1.addEventListener("click", e => {
    if (e.target.closest('[data-a="live"]')) {
      st.live = !st.live; e.target.closest("button").textContent = st.live ? "⏸ 止める" : "▶ リアルタイムで動かす";
      if (st.live) { stage1.stop(); last = 0; raf = requestAnimationFrame(liveLoop); opFr(); } else cancelAnimationFrame(raf);
      simEvent(meta.id, "operate", { k: "live", v: st.live });
    }
  });
  P1.addEventListener("input", e => { const k = e.target.dataset.k; if (k === "speed") { st.speed = +e.target.value; stage1.setSteps(steps1()); paintBalls(); opFr(); } if (k === "trail") { st.trail = e.target.checked; paintBalls(); } simEvent(meta.id, "operate", { k }); });
  const TICKS = 12;
  const stage1 = createStage(P1.querySelector(".obs1"), { reset() { st.t = 0; trail = [[], [], []]; addTrail(); paintBalls(); }, steps: [] });
  function steps1() {
    return Array.from({ length: TICKS }, (_, k) => {
      const t1 = (k + 1) / 60, upd = FPS.filter(f => Math.abs(t1 * f - Math.round(t1 * f)) < 1e-6);
      const apply = () => { st.t = t1; addTrail(); paintBalls(); };
      return {
        label: `時刻 ${(k + 1)}/60 秒：新しいコマに替わる → ${upd.map(f => f + "fps").join("・")}${upd.length < 3 ? `（${FPS.filter(f => !upd.includes(f)).map(f => f + "fps").join("・")} は前のコマのまま）` : ""}`,
        run: async () => { st.live = false; const t0 = st.t; await tween(200, p => { st.t = t0 + (t1 - t0) * p; paintBalls(); }, stage1); apply(); },
        snap: () => { st.live = false; stepTo(k + 1); },
      };
    });
  }
  function stepTo(n) { trail = [[], [], []]; for (let j = 0; j <= n; j++) { st.t = j / 60; addTrail(); } paintBalls(); }
  const leg0 = document.createElement("p"); leg0.className = "muted"; leg0.style.fontSize = "13px";
  leg0.innerHTML = "オレンジの丸＝いま表示されているフレームのボール。うすい丸＝これまでに表示したフレームのボールの位置。▶| で 1/60 秒ずつ時間を進められます。"; P1.appendChild(leg0);
  note(P1, "ここでは3本とも同じ動き（同じ時刻の位置）を、表示するコマの数だけ変えています。画面そのものの書き換えは多くの場合1秒に60回程度なので、それより高いfpsの違いはこの画面では見られません。一般に 24〜30fps で滑らかに見えるとされ、映画は24fps、テレビは約30fps（29.97fps）がよく使われます。");

  // ================= 2. データ量 =================
  const RES = [[640, 480, "640×480"], [1280, 720, "1280×720（HD）"], [1920, 1080, "1920×1080（フルHD）"], [3840, 2160, "3840×2160（4K）"]];
  const P2 = document.createElement("div"); P2.className = "panel"; right.appendChild(P2);
  P2.innerHTML = `<h3 style="margin-top:0">動画のデータ量（無圧縮）</h3>
    <div class="row"><label class="field">画素数<select data-k="res">${RES.map((r, i) => `<option value="${i}" ${i === st.res ? "selected" : ""}>${r[2]}</option>`).join("")}</select></label>
      <label class="field">fps<select data-k="fps">${[15, 24, 30, 60].map(v => `<option ${v === st.fps ? "selected" : ""}>${v}</option>`).join("")}</select></label>
      <label class="field">秒数<input type="number" min="1" max="3600" value="${st.sec}" data-k="sec" style="width:6em"></label></div>
    <p class="muted" style="font-size:13px;margin:.2em 0">1画素＝RGB各8ビット（24ビット）とする。</p>
    <div class="callout mv-big" data-o="calc"></div>`;
  const out2 = k => P2.querySelector(`[data-o="${k}"]`);
  const fmt = (x, d = 2) => x.toLocaleString(undefined, { maximumFractionDigits: d });
  function calc() {
    const [w, h] = RES[st.res], px = w * h, fb = px * 24, sb = fb * st.fps, tb = sb * st.sec, B = tb / 8;
    stat("1秒あたり", fmt(sb / 1e6) + " Mbit"); stat("動画のデータ量", B >= 1e9 ? fmt(B / 1e9) + " GB" : fmt(B / 1e6) + " MB");
    out2("calc").innerHTML = `1フレーム ＝ 画素数 × 1画素のビット数 ＝ ${w}×${h} × 24 ＝ ${fb.toLocaleString()}ビット（${fmt(fb / 8 / 1e6)}MB）<br>
      1秒分 ＝ 1フレーム × fps ＝ ${fb.toLocaleString()} × ${st.fps} ＝ ${sb.toLocaleString()}ビット<br>
      全体 ＝ 1秒分 × 秒数 ＝ <b>${tb.toLocaleString()}ビット</b><br>
      ＝ ${B.toLocaleString()}バイト（÷8）≒ <b>${B >= 1e9 ? fmt(B / 1e9) + "GB" : fmt(B / 1e6) + "MB"}</b><br>
      <span style="font-family:var(--font);font-size:13px" class="muted">1KB＝1000B、1MB＝1000KB、1GB＝1000MB として計算。1024倍で数える場合は値が少し小さくなる。実際の動画は圧縮して、この数十分の1〜数百分の1にしている。</span>`;
  }
  P2.addEventListener("input", e => { const k = e.target.dataset.k; if (!k) return; st[k] = k === "res" ? +e.target.value : Math.max(1, +e.target.value || 1); calc(); simEvent(meta.id, "operate", { k, v: st[k] }); });

  // ================= ミッション（条件変更の段階で出す） =================
  const msHost = document.createElement("div"); msHost.hidden = true; right.appendChild(msHost);
  const CARD = 1e9, LINE = 1e9; // 1GB（バイト）、1Gbps（ビット/秒）
  const bitsPerSec = () => RES[st.res][0] * RES[st.res][1] * 24 * st.fps;
  const MS = missionPanel(msHost, meta.id, [
    { id: "long", title: "1GBで最長録画", goal: "<b>HD（1280×720）以上・24fps以上</b>の無圧縮で、<b>1GB（10億バイト）以内</b>に収まる最も長い秒数を設定して提出。計算で求めよう（超えたら0点、2回目から1回ごとに−10点）。", stars: [60, 90, 100] },
    { id: "line", title: "1Gbps回線で生中継", goal: "無圧縮のまま<b>1秒あたり10億ビット（1Gbps）以内</b>で送る。<b>24fps以上</b>を守って、1秒あたりに送る画素の数（画素数×fps）をできるだけ多く（2回目から1回ごとに−10点）。", stars: [60, 85, 100] },
  ]);
  const mc = document.createElement("div"); mc.className = "panel"; msHost.appendChild(mc);
  mc.innerHTML = `<p class="muted" style="font-size:13px;margin:0 0 6px">上の「動画のデータ量」の画素数・fps・秒数を変えてから提出する。</p>
    <div class="row"><button class="btn sm" data-m="long" style="min-height:44px">「最長録画」に提出</button><button class="btn sm ghost" data-m="line" style="min-height:44px">「生中継」に提出</button></div>`;
  const tryN = mid => { const g = get().game; g.tries = g.tries || {}; const k = meta.id + "|" + mid; g.tries[k] = (g.tries[k] || 0) + 1; save(); return g.tries[k]; };
  // 最適値（条件を満たす組み合わせの中での最大）
  const FPSL = [15, 24, 30, 60];
  let bestSec = 0, bestPx = 0;
  RES.forEach(([w, h]) => FPSL.forEach(f => { const bps = w * h * 24 * f; if (w * h >= 1280 * 720 && f >= 24) bestSec = Math.max(bestSec, Math.floor(CARD * 8 / bps)); if (f >= 24 && bps <= LINE) bestPx = Math.max(bestPx, w * h * f); }));
  mc.addEventListener("click", e => {
    const m = e.target.closest("[data-m]")?.dataset.m; if (m !== "long" && m !== "line") return;
    const n = tryN(m), [w, h] = RES[st.res], bps = bitsPerSec();
    if (m === "long") {
      const B = bps * st.sec / 8, ok = w * h >= 1280 * 720 && st.fps >= 24 && B <= CARD;
      MS.report("long", ok ? Math.round(100 * st.sec / bestSec) - 10 * (n - 1) : 0, ok ? `${w}×${h}・${st.fps}fps・${st.sec}秒＝${(B / 1e6).toFixed(1)}MB（${n}回目）` : B > CARD ? `${(B / 1e9).toFixed(2)}GB で容量オーバー` : "HD以上・24fps以上になっていない");
    } else {
      const ok = st.fps >= 24 && bps <= LINE;
      MS.report("line", ok ? Math.round(100 * w * h * st.fps / bestPx) - 10 * (n - 1) : 0, ok ? `${w}×${h}・${st.fps}fps：${(bps / 1e6).toFixed(0)}Mビット/秒（${n}回目）` : bps > LINE ? `${(bps / 1e6).toFixed(0)}Mビット/秒で回線オーバー` : "24fps以上になっていない");
    }
    simEvent(meta.id, "operate", { k: "mission", v: m });
  });

  // ================= 3. 差分による圧縮 =================
  const GW = 16, GH = 10, NF = 6, CS = 18;
  const P3 = document.createElement("div"); P3.className = "panel mv-dif"; P3.style.display = "none"; left.appendChild(P3);
  P3.innerHTML = `<div class="eyebrow">前のフレームとの差分だけを記録する（16×10画素の動画、${NF}フレーム）</div>
    <div class="seg mv-seg" role="group" aria-label="場面"><button data-cam="0" aria-pressed="true">カメラ固定（ボールだけ動く）</button><button data-cam="1" aria-pressed="false">カメラが動く（背景も流れる）</button></div>
    <div class="canvas" style="margin-top:8px"><svg viewBox="0 0 ${2 * GW * CS + 60} ${GH * CS + 34}" aria-label="前のフレームと今のフレーム"><g class="fr"></g><g class="act"></g></svg></div>
    <div class="obs3"></div>
    <div class="callout" data-o="dif"></div>`;
  const svg3 = P3.querySelector("svg"), gF = svg3.querySelector(".fr"), gA = svg3.querySelector(".act");
  const cmp = char("sorter", { size: 40, title: "比べる係" }); const cmpG = document.createElementNS(NS, "g"); cmpG.appendChild(cmp); gA.appendChild(cmpG);
  cmp.setAttribute("x", GW * CS + 10); cmp.setAttribute("y", GH * CS / 2 - 10);
  const COLORS = ["#8ecae6", "#ffffff", "#5a9e4b", "#3b6e2e", "#e76f51", "#8d6e63"];
  function frame(f) { // 画素の色番号の2次元配列
    const off = st.cam ? f : 0, g = [];
    for (let y = 0; y < GH; y++) { const row = []; for (let x = 0; x < GW; x++) {
      const bx = x + off; let c = 0;
      if (y >= 7) c = ((bx + y) % 2) ? 3 : 2; else if ((y === 1 || y === 2) && ((bx + 1) % 4 < 2)) c = 1; else if (y >= 3 && y <= 6 && bx % 3 === 2) c = 5;
      row.push(c);
    } g.push(row); }
    const bx = 2 + f * 2; for (let y = 4; y <= 5; y++) for (let x = bx; x < bx + 2; x++) if (x < GW) g[y][x] = 4;
    return g;
  }
  let dv = { f: -1 }; // f: 表示中のフレーム番号（-1 なら未開始）
  const counts = () => { const r = [GW * GH]; for (let f = 1; f < NF; f++) { const a = frame(f - 1), b = frame(f); let n = 0; for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (a[y][x] !== b[y][x]) n++; r.push(n); } return r; };
  function paintDiff() {
    const f = dv.f;
    const drawGrid = (g, ox, prev, label) => {
      let s = `<text x="${ox}" y="${GH * CS + 24}" font-size="13" fill="var(--ink2)">${label}</text>`;
      if (!g) return s + `<rect x="${ox}" y="0" width="${GW * CS}" height="${GH * CS}" fill="var(--surface2)"/>`;
      for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
        const ch = prev && prev[y][x] !== g[y][x];
        s += `<rect x="${ox + x * CS}" y="${y * CS}" width="${CS}" height="${CS}" fill="${COLORS[g[y][x]]}" stroke="${ch ? "#d00000" : "rgba(0,0,0,.12)"}" stroke-width="${ch ? 3 : .6}"/>`;
      }
      return s;
    };
    const cur = f >= 0 ? frame(f) : null, prev = f > 0 ? frame(f - 1) : null;
    gF.innerHTML = drawGrid(prev, 0, null, f > 0 ? `前のフレーム（${f}枚目）` : "前のフレーム（なし）") + drawGrid(cur, GW * CS + 60, prev, f >= 0 ? `今のフレーム（${f + 1}枚目）：赤枠＝変化した画素` : "今のフレーム");
    cmpG.style.opacity = f > 0 ? 1 : 0;
    const c = counts(), all = GW * GH, done = c.slice(0, f + 1);
    const full = all * (f + 1), dif = done.reduce((a, b) => a + b, 0);
    stat("差分：フレーム", `${f + 1}/${NF} 枚`); stat("差分：記録した画素", f < 0 ? "0" : `${dif}/${full} 画素`);
    P3.querySelector('[data-o="dif"]').innerHTML = f < 0 ? "▶ で1フレームずつ進めて、記録する画素の数を比べよう。" :
      `記録する画素の数（${f + 1}フレーム分）<br>毎回すべて記録：${all} × ${f + 1} ＝ <b>${full}画素</b><br>
       差分だけ記録：1枚目は全部 ${all}${done.slice(1).map(n => " ＋ " + n).join("")} ＝ <b>${dif}画素</b>（約 ${(dif / full * 100).toFixed(0)}%）
       ${f === NF - 1 ? (st.cam ? "<br><b>背景全体が動くと、多くの画素が変化するので、差分を使ってもあまり小さくならない。</b>" : "<br><b>動く部分が少ない場面では、2枚目以降は変化した少しの画素だけで済む。</b>") : ""}`;
  }
  const stage3 = createStage(P3.querySelector(".obs3"), { reset() { dv.f = -1; paintDiff(); }, steps: [] });
  function steps3() {
    const c = counts();
    return Array.from({ length: NF }, (_, f) => ({
      label: f === 0 ? `1枚目：基準のフレームとして全${GW * GH}画素を記録` : `${f + 1}枚目：前と比べて変化した ${c[f]}画素 だけを記録`,
      run: async () => { dv.f = f; paintDiff(); if (f > 0 && !reducedMotion()) await tween(500, p => cmpG.setAttribute("transform", `translate(0 ${Math.sin(p * Math.PI) * -8})`), stage3); },
      snap: () => { dv.f = f; paintDiff(); },
    }));
  }
  P3.querySelector(".seg").addEventListener("click", e => { const c = e.target.closest("[data-cam]")?.dataset.cam; if (c == null) return; st.cam = c === "1"; P3.querySelectorAll("[data-cam]").forEach(b => b.setAttribute("aria-pressed", b.dataset.cam === c)); stage3.setSteps(steps3()); simEvent(meta.id, "operate", { k: "cam", v: st.cam }); });
  const leg = legend(["sorter"]); leg.querySelector("span").innerHTML = "<b>比べる係</b> … 前のフレームと今のフレームを画素ごとに比べ、変わった画素だけを記録に回す処理を表す"; P3.appendChild(leg);
  note(P3, "実際には「どこが変わったか」の位置の情報も記録が必要で、ここではそれを数えていません。実際の動画の圧縮では、ときどき全体を記録するフレームを入れたり、物の動き（どちらへ何画素動いたか）を記録したり、各フレームを画像として非可逆圧縮したりします。");

  // ================= 学習サイクル =================
  const flow = document.createElement("div"); right.insertBefore(flow, P2);
  let cycIdx = 0;
  function opFr() { if (cycIdx === 1) { cyc.set(2); cycIdx = 2; } }
  (async () => {
    guide(flow, "まず予測。同じ速さで動くボールを、1秒あたりのフレーム数（fps）だけ変えて表示すると…", "think");
    const PR = { simId: meta.id, type: "predict", q: "同じ速さで動くボールを 15fps で表示すると、60fps と比べてどう見える？",
      choices: ["1コマごとの移動が大きく、飛び飛びにカクカク動く", "ボールの動きがゆっくりになる", "ボールがぼやけて小さくなる", "違いはない"], answer: 0, k: ["k-fps"] };
    await ask(flow, PR);
    cyc.set(1); cycIdx = 1;
    guide(flow, "左の「リアルタイムで動かす」で3本を見比べ、速さも変えてみよう。そのあと止めて、▶| で 1/60 秒ずつ進め、どの行がいつ新しいコマに替わるか観察しよう。");
    await waitPlay(stage1); cyc.set(3); cycIdx = 3;
    revealPredict(flow, PR, "ボールの進む速さ（1秒あたりの距離）はどれも同じ。15fps は 1/15 秒ごとにしかコマが替わらないので、1コマで進む距離が60fpsの4倍になり、飛び飛びに見える。");
    await ask(flow, { simId: meta.id, type: "reason", q: "ほかの条件は同じまま fps を 30 → 60 にすると、無圧縮の動画のデータ量は？（右の計算で確かめよう）",
      choices: ["変わらない", "2倍", "4倍", "半分"], answer: 1, why: "データ量＝1フレームのデータ量×fps×秒数。1秒あたりのフレーム数が2倍なので、データ量も2倍。", k: ["k-video-data-size"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "「fpsを上げると動きが滑らかに見えるが、データ量は増える」理由として最も適切なのは？",
      choices: ["1フレームの画素数が増えるから", "1秒間に表示する静止画の枚数が増え、コマの間の変化が小さくなる一方、記録する静止画の枚数も増えるから", "ボールの速さが遅くなるから", "1画素のビット数が増えるから"], answer: 1,
      why: "fps は1秒あたりのフレーム（静止画）の数。枚数が多いほど1枚ごとの変化が小さく滑らかに見えるが、その枚数分のデータが必要になる。鮮明さ（画素数）とは別の指標。", k: ["k-fps", "k-video-data-size"] });
    cyc.set(5); cycIdx = 5;
    P3.style.display = ""; stage3.setSteps(steps3()); msHost.hidden = false;
    guide(flow, "条件変更：左下の差分の実験で ▶ を押し、「カメラ固定」と「カメラが動く」で記録する画素の数を比べよう。");
    await waitPlay(stage3);
    await ask(flow, { simId: meta.id, type: "reason", q: "カメラを大きく動かしながら撮った場面（背景全体が動く）では、前のフレームとの差分だけを記録する方法の効果はどうなる？",
      choices: ["効果が大きくなる", "変化する画素が多くなるので、効果は小さくなる", "効果は変わらない", "元に戻せなくなる"], answer: 1,
      why: "差分の方法は「前と同じ部分を記録しない」ことで減らす。背景全体が動くと、多くの画素が前と違うので減らせる部分が少ない。", k: ["k-interframe-compression"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-fps">フレームレートの問題</a><a class="btn sm ghost" href="#/practice/k/k-video-data-size">動画のデータ量の問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    await ask(flow, { simId: meta.id, type: "apply", q: "1280×720画素、1画素24ビット、30fps の動画 10秒分を無圧縮で記録すると、データ量はおよそいくつ？（1MB＝1000×1000バイトとする）",
      choices: ["約 27.6MB", "約 82.9MB", "約 829MB", "約 6,636MB"], answer: 2,
      why: "1280×720＝921,600画素。×24＝22,118,400ビット/フレーム。×30×10＝6,635,520,000ビット。÷8＝829,440,000バイト ≒ 829MB。①は30fpsを掛け忘れ（10秒×1フレーム/秒）、②は10秒を掛け忘れ、④は8で割り忘れ（ビットのまま）。", k: ["k-video-data-size"] });
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  stage1.setSteps(steps1()); calc();
  return { destroy() { st.live = false; cancelAnimationFrame(raf); stage1.destroy(); stage3.destroy(); } };
}
function waitPlay(stage) { return new Promise(res => { const t = setInterval(() => { if (!document.body.contains(stage.el)) { clearInterval(t); return; } if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(t); res(); } }, 300); }); }

/* knowledge ids:
 k-frame                  フレーム：動画を構成する1枚1枚の静止画
 k-fps                    fps（フレームレート）：1秒あたりのフレーム数。大きいほど滑らか（鮮明さ＝画素数とは別）
 k-video-data-size        無圧縮動画のデータ量＝画素数×1画素のビット数×fps×秒数 ※新規id
 k-interframe-compression 前のフレームとの差分（変化した部分）だけを記録する動画圧縮の考え方 ※新規id
 k-compression            圧縮
*/
