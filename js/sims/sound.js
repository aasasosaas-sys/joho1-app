// 音のデジタル化（標本化→量子化→符号化）。見本となるシミュ。
import { createStage, tween } from "../core/stage.js";
import { stat } from "../core/hud.js";
import { char, legend } from "../core/chars.js";
import { simEvent, get, save } from "../core/store.js";
import { missionPanel } from "../ui/mission.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";

export const meta = {
  id: "sound", title: "音のデジタル化：標本化・量子化・符号化", unit: { major: "デザイン", middle: "音のデジタル化" },
  knowledge: ["k-sound-sampling", "k-sound-quantize", "k-sound-encode", "k-sound-data-size"], level: 1, threeD: false,
  summary: "波を一定間隔で測り（標本化）、段階に丸め（量子化）、2進数にする（符号化）。間隔と段階数を変えて、音の形とデータ量の関係を確かめる。",
};

const W = 720, H = 300, PAD = 36;
const wave = t => 0.62 * Math.sin(2 * Math.PI * t) + 0.28 * Math.sin(2 * Math.PI * 3 * t + 0.6); // t: 0..1 （表示区間=1周期分）

export function mount(el, ctx = {}) {
  const st = { fsN: 12, bits: 3, seconds: 1, ch: 1, rate: 8000, showRecon: true };
  el.innerHTML = `
    <div class="eyebrow">体験 · 音のデジタル化</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div");
  grid.append(left, right);

  // ---- canvas ----
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  cv.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="音の波形と標本点">
    <g class="grid"></g><path class="analog" fill="none" stroke="var(--ink2)" stroke-width="2.5" opacity=".55"/>
    <g class="samples"></g><path class="recon" fill="none" stroke="var(--accent)" stroke-width="3"/><g class="codes"></g><g class="actors"></g></svg>`;
  const svg = cv.querySelector("svg"), gGrid = svg.querySelector(".grid"), gS = svg.querySelector(".samples"), pRecon = svg.querySelector(".recon"), gCodes = svg.querySelector(".codes"), gAct = svg.querySelector(".actors");
  const X = t => PAD + t * (W - 2 * PAD), Y = v => H / 2 - v * (H / 2 - PAD);
  svg.querySelector(".analog").setAttribute("d", Array.from({ length: 241 }, (_, i) => (i ? "L" : "M") + X(i / 240).toFixed(1) + " " + Y(wave(i / 240)).toFixed(1)).join(""));

  // キャラ: 標本化係（ジッコウ）が一定間隔で測る
  const meas = char("runner", { size: 46, title: "標本化係" }); const mg = document.createElementNS("http://www.w3.org/2000/svg", "g"); mg.appendChild(meas); gAct.appendChild(mg);
  meas.setAttribute("x", -23); meas.setAttribute("y", -50); mg.style.opacity = 0;

  const levels = () => 2 ** st.bits;
  const q = v => { const L = levels(); const k = Math.round((v + 1) / 2 * (L - 1)); return { k, v: k / (L - 1) * 2 - 1 }; };
  const samples = () => Array.from({ length: st.fsN }, (_, i) => { const t = i / st.fsN, v = wave(t); return { t, v, ...q(v) }; });

  function drawGrid() {
    const L = levels(); gGrid.innerHTML = "";
    for (let k = 0; k < L; k++) { const y = Y(k / (L - 1) * 2 - 1); gGrid.insertAdjacentHTML("beforeend", `<line x1="${PAD}" x2="${W - PAD}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-dasharray="${L > 16 ? "1 6" : "3 4"}"/>${L <= 16 ? `<text x="4" y="${y + 4}" font-size="11" fill="var(--ink2)" font-family="var(--mono)">${k.toString(2).padStart(st.bits, "0")}</text>` : ""}`); }
  }
  function drawAll(phase = 3) { // phase 0:波だけ 1:標本化 2:量子化 3:符号化
    drawGrid(); const S = samples(); gS.innerHTML = ""; gCodes.innerHTML = "";
    S.forEach(s => {
      if (phase >= 1) gS.insertAdjacentHTML("beforeend", `<line x1="${X(s.t)}" x2="${X(s.t)}" y1="${Y(0)}" y2="${Y(s.v)}" stroke="var(--info)" stroke-width="1.5" opacity=".5"/><circle class="raw" cx="${X(s.t)}" cy="${Y(s.v)}" r="4.5" fill="var(--info)"/>`);
      if (phase >= 2) gS.insertAdjacentHTML("beforeend", `<circle cx="${X(s.t)}" cy="${Y(s.v2 = s.v)}" r="0"/><rect x="${X(s.t) - 5}" y="${Y(qv(s)) - 5}" width="10" height="10" fill="var(--warm)"/>`);
      if (phase >= 3 && st.fsN <= 24) gCodes.insertAdjacentHTML("beforeend", `<text x="${X(s.t)}" y="${H - 8}" font-size="${st.bits > 4 ? 9 : 11}" text-anchor="middle" font-family="var(--mono)" fill="var(--ink)">${s.k.toString(2).padStart(st.bits, "0")}</text>`);
    });
    pRecon.setAttribute("d", phase >= 2 && st.showRecon ? stair(S) : "");
    updateNums();
  }
  const qv = s => s.v === undefined ? 0 : q(s.v).v;
  const stair = S => S.map((s, i) => { const x0 = X(s.t), x1 = X(i + 1 < S.length ? S[i + 1].t : 1); return `${i ? "L" : "M"}${x0} ${Y(s.v === undefined ? 0 : q(s.v).v)} L${x1} ${Y(q(s.v).v)}`; }).join(" ");

  // ---- controls ----
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `
    <h3 style="margin-top:0">条件を変える</h3>
    <label class="field">標本化の細かさ（この区間で測る回数）：<b data-o="fsN"></b>
      <input type="range" min="2" max="48" value="${st.fsN}" data-k="fsN" aria-label="標本化の回数"></label>
    <label class="field">量子化ビット数：<b data-o="bits"></b>（段階数 <b data-o="levels"></b>）
      <input type="range" min="1" max="8" value="${st.bits}" data-k="bits" aria-label="量子化ビット数"></label>
    <hr>
    <h3>データ量の計算</h3>
    <div class="row"><label class="field">標本化周波数 Hz<select data-k="rate">${[8000, 22050, 44100, 48000].map(v => `<option ${v == st.rate ? "selected" : ""}>${v}</option>`).join("")}</select></label>
    <label class="field">秒数<input type="number" min="1" max="600" value="${st.seconds}" data-k="seconds" style="width:6em"></label>
    <label class="field">チャンネル<select data-k="ch"><option value="1">1（モノラル）</option><option value="2">2（ステレオ）</option></select></label></div>
    <div class="callout" data-o="calc"></div>
    <div class="row"><button class="btn sm ghost" data-a="listen">今の条件の音を聞く</button><button class="btn sm ghost" data-a="listenA">元の音を聞く</button></div>
    <p class="muted" style="font-size:12.5px">「音を聞く」は、上の波形（1周期）を440Hzで鳴らし、今の標本化・量子化をかけた音を作って再生します。</p>`;
  const out = k => ctl.querySelector(`[data-o="${k}"]`);
  function updateNums() {
    out("fsN").textContent = st.fsN + "回"; out("bits").textContent = st.bits + "ビット"; out("levels").textContent = levels();
    const bitsTotal = st.rate * st.bits * st.seconds * st.ch, bytes = bitsTotal / 8;
    stat("段階数", levels() + " 段階"); stat("1周期のデータ", `${st.fsN}回×${st.bits}bit＝${st.fsN * st.bits} bit`); stat("元の波とのずれ", errOf(st.fsN, st.bits).toFixed(3));
    stat("音声のデータ量", bytes >= 1e6 ? (bytes / 1e6).toFixed(2) + " MB" : (bytes / 1000).toFixed(1) + " KB"); hudProg();
    out("calc").innerHTML = `データ量 ＝ 標本化周波数 × 量子化ビット数 × 秒数 × チャンネル数<br>
      <span class="mono">${st.rate.toLocaleString()} × ${st.bits} × ${st.seconds} × ${st.ch} ＝ <b>${bitsTotal.toLocaleString()} ビット</b> ＝ ${bytes.toLocaleString()} バイト ≒ ${(bytes / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 })} KB</span>`;
  }
  ctl.addEventListener("input", e => {
    const k = e.target.dataset.k; if (!k) return;
    st[k] = k === "rate" || k === "ch" || k === "seconds" || k === "fsN" || k === "bits" ? +e.target.value : e.target.value;
    drawAll(3); cyc.set(Math.max(cycIdx, 5)); simEvent(meta.id, "operate", { k, v: st[k] }); msLive();
  });
  ctl.addEventListener("click", e => { const a = e.target.dataset.a; if (a === "listen") play(true); if (a === "listenA") play(false); });

  // ---- audio (WebAudio, その場で合成。外部ファイルなし) ----
  let ac = null;
  function play(degraded) {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const sr = ac.sampleRate, dur = 1.2, f = 440, buf = ac.createBuffer(1, sr * dur, sr), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      let ph = (i / sr * f) % 1;
      if (degraded) { ph = Math.floor(ph * st.fsN) / st.fsN; d[i] = q(wave(ph)).v * 0.25; } else d[i] = wave(ph) * 0.25;
    }
    const s = ac.createBufferSource(); s.buffer = buf; s.connect(ac.destination); s.start();
  }

  // ---- stage（観察: 標本化→量子化→符号化 を1点ずつ）----
  const obs = document.createElement("div"); left.appendChild(obs);
  let S = [];
  const stage = createStage(obs, {
    reset() { gS.innerHTML = ""; gCodes.innerHTML = ""; pRecon.setAttribute("d", ""); mg.style.opacity = 0; drawGrid(); S = samples(); hudProg(); },
    steps: [],
  });
  function buildSteps() {
    S = samples();
    const steps = [];
    S.forEach((s, i) => steps.push({
      label: `標本化 ${i + 1}/${S.length}：時刻ごとに波の高さを測る`,
      run: async () => { mg.style.opacity = 1; const x0 = i ? X(S[i - 1].t) : PAD; await tween(260, p => mg.setAttribute("transform", `translate(${x0 + (X(s.t) - x0) * p} ${Y(0) - 6})`), stage); dot(s); },
      snap: () => dot(s),
    }));
    steps.push({ label: "量子化：測った値を、決められた段階のどれかに丸める", run: async () => { mg.style.opacity = 0; for (const s of S) { await tween(90, p => {}, stage); square(s); } stairOn(); }, snap: () => { S.forEach(square); stairOn(); } });
    steps.push({ label: "符号化：段階の番号を2進数にする", run: async () => { codes(); }, snap: codes });
    return steps;
  }
  const dot = s => { gS.insertAdjacentHTML("beforeend", `<line x1="${X(s.t)}" x2="${X(s.t)}" y1="${Y(0)}" y2="${Y(s.v)}" stroke="var(--info)" stroke-width="1.5" opacity=".5"/><circle cx="${X(s.t)}" cy="${Y(s.v)}" r="4.5" fill="var(--info)"/>`); hudProg(); };
  const square = s => { gS.insertAdjacentHTML("beforeend", `<rect x="${X(s.t) - 5}" y="${Y(q(s.v).v) - 5}" width="10" height="10" fill="var(--warm)"/><line x1="${X(s.t)}" x2="${X(s.t)}" y1="${Y(s.v)}" y2="${Y(q(s.v).v)}" stroke="var(--warm)" stroke-width="2"/>`); hudProg(); };
  function hudProg() { stat("測った標本", `${gS.querySelectorAll('circle[r="4.5"]').length}/${st.fsN} 個`); stat("量子化した標本", gS.querySelectorAll("rect").length + " 個"); stat("符号にした標本", gCodes.childElementCount + " 個"); }
  const stairOn = () => pRecon.setAttribute("d", stair(S));
  const codes = () => { gCodes.innerHTML = ""; if (st.fsN <= 24) S.forEach(s => gCodes.insertAdjacentHTML("beforeend", `<text x="${X(s.t)}" y="${H - 8}" font-size="${st.bits > 4 ? 9 : 11}" text-anchor="middle" font-family="var(--mono)" fill="var(--ink)">${s.k.toString(2).padStart(st.bits, "0")}</text>`)); hudProg(); };

  const leg = legend(["runner"]); leg.querySelector("span").innerHTML = "<b>標本化係</b> … 一定の時間間隔で波の高さを測る役（標本化そのものを表す）"; left.appendChild(leg);
  note(left, "実際の音声は1秒に数千〜数万回測ります。ここでは見やすくするため、波1周期の中で測る回数を変えています。段階線のラベルは量子化した値の2進数（符号）です。");

  // ---- ミッション（条件変更の段階で出す）----
  const msHost = document.createElement("div"); msHost.hidden = true; right.appendChild(msHost);
  const TOL = 0.12, BUDGET = 600000;
  const MS = missionPanel(msHost, meta.id, [
    { id: "lean", title: "最小データで原音に近づけろ", goal: `元の波との<b>ずれ（誤差）${TOL}以下</b>を守りながら、1周期のデータ量（測る回数×ビット数）をできるだけ小さく。下の提出ボタンで採点（2回目から1回ごとに−5点）。`, stars: [50, 80, 100] },
    { id: "fit", title: "容量ぴったり録音", goal: `ステレオで<b>10秒</b>録る。容量は<b>${BUDGET.toLocaleString()}バイト以内</b>。容量を使い切るほど高音質＝高得点（超えたら0点）。右の計算で考えてから提出（2回目から1回ごとに−10点）。`, stars: [70, 90, 100] },
  ]);
  const mc = document.createElement("div"); mc.className = "panel"; msHost.appendChild(mc);
  mc.innerHTML = `<div class="callout" data-m="live" style="font-size:13.5px"></div>
    <div class="row"><button class="btn sm" data-m="lean" style="min-height:44px">「最小データ」に提出</button><button class="btn sm ghost" data-m="fit" style="min-height:44px">「容量ぴったり」に提出</button></div>`;
  // 再現した階段の波と元の波のずれ（RMS 誤差、振幅±1 に対する値）
  function errOf(fsN, bits) {
    const L = 2 ** bits, qq = v => Math.round((v + 1) / 2 * (L - 1)) / (L - 1) * 2 - 1, M = 480; let s = 0;
    for (let i = 0; i < M; i++) { const t = (i + .5) / M; s += (wave(t) - qq(wave(Math.floor(t * fsN) / fsN))) ** 2; }
    return Math.sqrt(s / M);
  }
  let OPT = 0; for (let f = 2; f <= 48; f++) for (let b = 1; b <= 8; b++) if (errOf(f, b) <= TOL && (!OPT || f * b < OPT)) OPT = f * b;
  const tryN = mid => { const g = get().game; g.tries = g.tries || {}; const k = meta.id + "|" + mid; g.tries[k] = (g.tries[k] || 0) + 1; save(); return g.tries[k]; };
  function msLive() {
    if (msHost.hidden) return;
    const e = errOf(st.fsN, st.bits), bytes = st.rate * st.bits * st.seconds * st.ch / 8;
    mc.querySelector('[data-m="live"]').innerHTML = `いまの設定：ずれ（元の波と緑の階段の差の大きさ、RMS）<b class="mono">${e.toFixed(3)}</b>（${e <= TOL ? "基準内" : "基準オーバー"}）・1周期 <b class="mono">${st.fsN}×${st.bits}＝${st.fsN * st.bits}ビット</b><br>録音：${st.ch === 2 ? "ステレオ" : "モノラル"}・${st.seconds}秒・<b class="mono">${bytes.toLocaleString()}バイト</b>`;
  }
  mc.addEventListener("click", e => {
    const m = e.target.closest("[data-m]")?.dataset.m; if (m !== "lean" && m !== "fit") return;
    const n = tryN(m);
    if (m === "lean") {
      const er = errOf(st.fsN, st.bits), b = st.fsN * st.bits, ok = er <= TOL;
      MS.report("lean", ok ? Math.round(100 * OPT / b) - 5 * (n - 1) : 0, ok ? `${st.fsN}回×${st.bits}ビット＝${b}ビット（ずれ${er.toFixed(3)}・${n}回目）` : `ずれ${er.toFixed(3)}で基準オーバー`);
    } else {
      const bytes = st.rate * st.bits * st.seconds * st.ch / 8, ok = st.ch === 2 && st.seconds === 10 && bytes <= BUDGET;
      MS.report("fit", ok ? Math.round(100 * bytes / BUDGET) - 10 * (n - 1) : 0, ok ? `${st.rate}Hz×${st.bits}ビット＝${bytes.toLocaleString()}バイト（${n}回目）` : st.ch !== 2 || st.seconds !== 10 ? "ステレオ・10秒になっていない" : `${bytes.toLocaleString()}バイトで容量オーバー`);
    }
    simEvent(meta.id, "operate", { k: "mission", v: m });
  });

  // ---- learning cycle（予測は操作より先に見えるよう、右列の先頭に置く）----
  const flow = document.createElement("div"); right.insertBefore(flow, ctl);
  let cycIdx = 0;
  (async () => {
    guide(flow, "まず予測。測る回数（標本化）を<b>減らす</b>と、もとの波の形はどうなる？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "標本化の回数を48回→4回に減らすと、階段状に再現した波（緑の線）は？",
      choices: ["もとの波にほぼ重なる", "細かい山や谷が消えて、形が大きく崩れる", "高さの段階が増える", "データ量が増える"], answer: 1, k: ["k-sound-sampling"] };
    await ask(flow, P1);
    cyc.set(1); cycIdx = 1;
    guide(flow, "左の「標本化の細かさ」を動かして確かめよう。そのあと ▶ で、測る→丸める→2進数にする の順を1つずつ見よう。");
    stage.setSteps(buildSteps());
    ctl.querySelector('[data-k="fsN"]').addEventListener("change", () => { stage.setSteps(buildSteps()); if (cycIdx < 2) { cyc.set(2); cycIdx = 2; } }, { once: false });
    ctl.querySelector('[data-k="bits"]').addEventListener("change", () => stage.setSteps(buildSteps()));
    await waitPlay(stage); cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "測る間隔が粗いと、その間の細かい変化は記録されない。だから標本化周波数が低いと高い音（細かい変化）を表せない。");
    await ask(flow, { simId: meta.id, type: "reason", q: "量子化ビット数を1増やすと、段階の数はどうなる？", choices: ["1つ増える", "2倍になる", "半分になる", "変わらない"], answer: 1,
      why: "nビットで表せるのは 2ⁿ 通り。1ビット増やすと 2ⁿ⁺¹ ＝ 2×2ⁿ で2倍。", k: ["k-sound-quantize"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "「量子化ビット数を大きくすると、もとの音に近くなるがデータ量は増える」理由として最も適切なのは？",
      choices: ["測る回数が増えるから", "段階が細かくなり丸めの誤差が小さくなる一方、1回の値を表すビット数が増えるから", "チャンネル数が増えるから", "圧縮されなくなるから"], answer: 1,
      why: "量子化ビット数は「1回測った値を何ビットで表すか」。段階が細かくなる＝丸め誤差が小さい、1標本あたりのビットが増える＝データ量が増える。", k: ["k-sound-quantize", "k-sound-data-size"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false; msLive();
    guide(flow, "条件を変えて再実験：ビット数を 1 にしたり 8 にしたりして、「今の条件の音を聞く」で音の違いも確かめよう。");
    await ask(flow, { simId: meta.id, type: "apply", q: "標本化周波数 44,100Hz、量子化ビット数 16ビット、ステレオ（2チャンネル）で 1秒録音したときのデータ量は？（右のデータ量の計算で確かめてよい）",
      choices: ["約 88KB", "約 176KB", "約 705KB", "約 1.4MB"], answer: 1,
      why: "44,100 × 16 × 1 × 2 ＝ 1,411,200 ビット ＝ 176,400 バイト ≒ 176KB（1KB＝1000バイトとして）。", k: ["k-sound-data-size"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題・応用</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-sound-data-size">データ量の問題</a><a class="btn sm ghost" href="#/practice/k/k-sound-sampling">標本化・量子化の問題</a></div>`;
    flow.appendChild(rel); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  drawAll(0); stage.setSteps(buildSteps());
  return { destroy() { stage.destroy(); try { ac && ac.close(); } catch {} } };
}
function waitPlay(stage) { return new Promise(res => { const t = setInterval(() => { if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(t); res(); } }, 300); }); }
