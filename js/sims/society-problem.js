// 問題解決の手順（問題の発見→整理と分析→解決策の立案→実行→評価）と PDCA サイクル、トレードオフ。
// 架空の学校「購買の昼休みの混雑」を題材に、確定的な簡単モデルで結果を数値化して評価・改善を回す。
import { createStage, tween } from "../core/stage.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "society-problem", title: "問題解決の手順：PDCAで購買の混雑を解決する",
  unit: { major: "情報社会", middle: "問題の発見と解決" },
  knowledge: ["k-problem", "k-problem-solving", "k-problem-process", "k-pdca", "k-ppdac", "k-brainstorming", "k-diverge-converge", "k-kj-method", "k-tradeoff-decision", "k-solution-evaluation"],
  level: 1, threeD: false,
  summary: "理想と現実のギャップ（問題）を見つけ、原因を式で整理し、計画→実行→評価→改善（PDCA）を回す。解決案ごとの効果・費用・公平性のトレードオフを数値で比べて選ぶ。",
};

// ---- 教育用モデル（確定的モデル。数値は架空）----
const N = 150, WIN = 30;            // 昼休みに購買に来る生徒の人数, 販売時間（分）
const GOAL = { lost: 0, wait: 8, cost: 5000, fair: 60 };
const BASE = { reg: 1, resv: 0, set: false };     // 現状
const PLAN1 = { reg: 1, resv: 0, set: true };     // 1周目の計画（生徒会の最初の案）
function model(p, n = N) {
  const s = p.set ? 12 : 20;                       // 1人の会計時間（秒）
  const nR = Math.round(n * p.resv), nW = n - nR;  // 予約して受け取るだけの人 / その場で会計する人
  const work = nW * s + nR * 5;                    // 全員の処理にかかる時間（レジ1台で換算, 秒）
  const cap = WIN * 60 * p.reg;                    // 販売時間内に処理できる時間（秒）
  const lost = work > cap ? Math.min(nW, Math.ceil((work - cap) / s)) : 0;
  const T = Math.min(work, cap) / p.reg;           // 最後の人の会計が終わる時刻（秒）
  const wait = T / 2 / 60;                         // 全員が昼休み開始直後に並ぶと仮定 → 平均待ち ≒ T/2
  const cost = (p.reg - 1) * 4000 + (p.resv > 0 ? 500 : 0) + (p.set ? 1000 : 0);
  const fair = Math.round(100 - 80 * p.resv);      // 予約分が先に確保される → 予約しない人の選択肢が減る（仮の点数）
  const choice = p.set ? 40 : 100;                 // 商品を自由に選べるか（仮の点数）
  return { p, s, nR, nW, work, cap, lost, T, wait, cost, fair, choice };
}
const meets = r => r.lost <= GOAL.lost && r.wait <= GOAL.wait && r.cost <= GOAL.cost && r.fair >= GOAL.fair;
const f1 = x => (Math.round(x * 10) / 10).toFixed(1);
const planText = p => `レジ ${p.reg}台・予約 ${Math.round(p.resv * 100)}%・セット販売 ${p.set ? "する" : "しない"}`;

const PROC = ["①問題の発見", "②整理と分析", "③解決策の立案", "④実行", "⑤評価"];
const PDCA = [{ k: "P", t: "計画", a: -90 }, { k: "D", t: "実行", a: 0 }, { k: "C", t: "評価", a: 90 }, { k: "A", t: "改善", a: 180 }];
const CARDS = [
  ["学年ごとに買いに行く時間をずらす", 0], ["セット販売にする", 1], ["レジを1台増やす", 2],
  ["弁当の持参を呼びかける", 0], ["キャッシュレス決済を使う", 1], ["生徒会が2台目のレジを担当する", 2],
  ["予約して受け取りだけにする", 1], ["教室への配達販売を始める", 0], ["購買の別窓口を開く", 2],
];
const GROUPS = ["その時間に並ぶ人数を減らす", "1人の会計時間を短くする", "同時に会計できる数（レジ）を増やす"];

const W = 720, H = 372, RC = { x: 125, y: 240, r: 80 };
const NS = "http://www.w3.org/2000/svg";

export function mount(el, ctx = {}) {
  const timers = [];
  el.innerHTML = `
    <div class="eyebrow">体験 · 問題の発見と解決</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div");
  grid.append(left, right);

  // ---- canvas ----
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  cv.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="問題解決の手順、PDCAサイクル、購買の行列">
    <defs><marker id="sp-arw" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="var(--ink2)"/></marker></defs>
    <g class="chain"></g><g class="ring"></g><g class="navi"></g>
    <text class="title" x="250" y="86" font-size="17" font-weight="700" fill="var(--ink)"></text>
    <text class="clock" x="345" y="106" font-size="15" fill="var(--ink2)"></text>
    <rect x="345" y="113" width="340" height="6" rx="3" fill="var(--surface2)"/><rect class="prog" x="345" y="113" width="0" height="6" rx="3" fill="var(--accent)"/>
    <text class="qlab" x="345" y="140" font-size="15" fill="var(--ink)"></text>
    <g class="regs"></g><g class="dots"></g>
    <text class="slab" x="345" y="268" font-size="15" fill="var(--ink)"></text>
  </svg>`;
  const svg = cv.querySelector("svg"), $ = s => svg.querySelector(s);
  const gChain = $(".chain"), gRing = $(".ring"), gNavi = $(".navi"), gRegs = $(".regs"), gDots = $(".dots");

  // 手順チェーン
  PROC.forEach((t, i) => {
    const x = 8 + i * 142;
    gChain.insertAdjacentHTML("beforeend", `<g data-i="${i}"><rect x="${x}" y="6" width="134" height="54" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>
      <text x="${x + 67}" y="${i >= 2 ? 30 : 39}" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="700">${t}</text>
      ${i >= 2 ? `<text x="${x + 67}" y="51" font-size="13" text-anchor="middle" fill="var(--ink2)">${["P（計画）", "D（実行）", "C（評価）"][i - 2]}</text>` : ""}</g>`);
    if (i < 4) gChain.insertAdjacentHTML("beforeend", `<path d="M${x + 135} 33 h6" stroke="var(--ink2)" stroke-width="2"/>`);
  });
  // PDCA リング（時計回り）
  const pt = (a, r = RC.r) => [RC.x + r * Math.cos(a * Math.PI / 180), RC.y + r * Math.sin(a * Math.PI / 180)];
  PDCA.forEach((q, i) => {
    const [x0, y0] = pt(q.a - 40), [x1, y1] = pt(q.a + 34), [lx, ly] = pt(q.a, 52);
    gRing.insertAdjacentHTML("beforeend", `<path data-k="${q.k}" d="M${x0} ${y0} A${RC.r} ${RC.r} 0 0 1 ${x1} ${y1}" fill="none" stroke="var(--line)" stroke-width="10" stroke-linecap="round" marker-end="url(#sp-arw)"/>
      <text data-t="${q.k}" x="${lx}" y="${ly}" font-size="20" text-anchor="middle" fill="var(--ink2)" font-weight="700">${q.k}<tspan x="${lx}" dy="15" font-size="12" font-weight="400">${q.t}</tspan></text>`);
  });
  gRing.insertAdjacentHTML("beforeend", `<text class="round" x="${RC.x}" y="${RC.y + 5}" font-size="14" text-anchor="middle" fill="var(--ink)"></text>`);
  const navi = char("guide", { size: 46, title: "問題解決チームの現在地" }); navi.setAttribute("x", -23); navi.setAttribute("y", -30);
  gNavi.appendChild(navi); gNavi.style.opacity = 0;
  // 生徒（●＝5人）30個
  const DOTS = [];
  for (let i = 0; i < 30; i++) { const c = document.createElementNS(NS, "circle"); c.setAttribute("r", 11); c.style.transition = "transform .35s, fill .35s"; gDots.appendChild(c); DOTS.push(c); }

  // ---- 表示状態（view）→ draw() ----
  let view = null, regDrawn = 0;
  function processed(v) { const r = v.res; return Math.round((N - r.lost) * Math.min(1, v.t * 60 / r.T)); }
  function drawRegs(n) {
    if (n === regDrawn) return; regDrawn = n; gRegs.innerHTML = "";
    for (let i = 0; i < n; i++) {
      const y = 190 + (i - (n - 1) / 2) * 46;
      gRegs.insertAdjacentHTML("beforeend", `<rect x="270" y="${y - 6}" width="52" height="26" rx="4" fill="var(--surface2)" stroke="var(--ink2)"/><text x="296" y="${y + 12}" font-size="12" text-anchor="middle" fill="var(--ink)">レジ</text>`);
      const c = char("clerk", { size: 40, title: "レジ係" }); c.setAttribute("x", 250); c.setAttribute("y", y - 42); gRegs.appendChild(c);
    }
  }
  function draw() {
    const v = view, r = v.res;
    [...gChain.querySelectorAll("g[data-i]")].forEach(g => {
      const i = +g.dataset.i, rc = g.querySelector("rect");
      rc.setAttribute("fill", i === v.proc ? "var(--accent-soft)" : i < v.proc ? "var(--surface2)" : "var(--surface)");
      rc.setAttribute("stroke", i === v.proc ? "var(--accent)" : "var(--line)");
    });
    PDCA.forEach(q => {
      const on = v.ring === q.k;
      const p = gRing.querySelector(`[data-k="${q.k}"]`); p.setAttribute("stroke", on ? "var(--accent)" : "var(--line)"); p.setAttribute("stroke-width", on ? 14 : 10);
      gRing.querySelector(`[data-t="${q.k}"]`).setAttribute("fill", on ? "var(--accent)" : "var(--ink2)");
    });
    gRing.querySelector(".round").textContent = v.round ? `${v.round}周目` : "";
    gNavi.style.opacity = v.ring ? 1 : 0;
    const [nx, ny] = pt(v.ang); gNavi.setAttribute("transform", `translate(${nx} ${ny})`);
    drawRegs(r.p.reg);
    $(".title").textContent = v.title;
    $(".clock").textContent = `経過 ${Math.round(v.t)}分 ／ 販売時間 ${WIN}分`;
    $(".prog").setAttribute("width", 340 * Math.min(1, v.t / WIN));
    const done = processed(v), end = v.t >= WIN, sd = Math.round(done / 5), wait = N - done;
    $(".qlab").textContent = end && r.lost ? `時間切れで買えない：${r.lost}人` : `並んでいる：${wait}人`;
    $(".qlab").setAttribute("fill", end && r.lost ? "var(--ng)" : "var(--ink)");
    $(".slab").textContent = `買えた：${done}人（●＝5人）`;
    DOTS.forEach((c, i) => {
      let x, y, fill;
      if (i < sd) { x = 357 + (i % 10) * 35; y = 290 + Math.floor(i / 10) * 29; fill = "var(--ok)"; }
      else { const j = i - sd; x = 357 + (j % 10) * 35; y = 162 + Math.floor(j / 10) * 32; fill = end ? "var(--ng)" : "var(--info)"; }
      c.style.transform = `translate(${x}px, ${y}px)`; c.setAttribute("fill", fill);
    });
    info.innerHTML = v.info || "";
    stat("PDCA", v.ring ? `${v.round}周目 ${v.ring}` : v.proc >= 0 ? PROC[v.proc] : "—"); stat("経過時刻", `${Math.round(v.t)} / ${WIN} 分`);
    stat("レジの台数", r.p.reg + " 台"); stat("1人の会計", r.s + " 秒"); stat("買えた人数", done + " 人"); stat("並んでいる", (end ? 0 : wait) + " 人");
    stat("買えない人数", (end ? r.lost : 0) + " 人"); stat("平均待ち（予測）", f1(r.wait) + " 分"); stat("費用", r.cost.toLocaleString() + " 円/日");
  }

  // ---- info / metrics HTML ----
  function metricRows(r) {
    const rows = [
      ["買えない人数", `${r.lost}人`, `${GOAL.lost}人`, r.lost <= GOAL.lost, r.lost / 60, true],
      ["平均待ち時間", `${f1(r.wait)}分`, `${GOAL.wait}分以下`, r.wait <= GOAL.wait, r.wait / 16, true],
      ["費用（1日）", `${r.cost.toLocaleString()}円`, `${GOAL.cost.toLocaleString()}円以下`, r.cost <= GOAL.cost, r.cost / 10000, true],
      ["公平性", `${r.fair}点`, `${GOAL.fair}点以上`, r.fair >= GOAL.fair, r.fair / 100, true],
      ["選べる自由", `${r.choice}点`, "（目標なし）", null, r.choice / 100, false],
    ];
    return `<div style="display:grid;gap:6px">${rows.map(([n, val, g, ok, w]) => `
      <div style="display:grid;grid-template-columns:6.2em 1fr 5.6em 1.6em;gap:6px;align-items:center;font-size:14px">
        <span>${n}</span><div class="meter"><i style="width:${Math.max(2, Math.min(100, w * 100))}%;background:${ok == null ? "var(--ink2)" : ok ? "var(--ok)" : "var(--ng)"}"></i></div>
        <span class="mono" style="text-align:right">${val}</span><b style="color:${ok == null ? "var(--ink2)" : ok ? "var(--ok)" : "var(--ng)"}">${ok == null ? "－" : ok ? "○" : "×"}</b></div>
      <div class="muted" style="font-size:12px;margin:-6px 0 0 6.6em">目標：${g}</div>`).join("")}</div>`;
  }
  function calcHTML(r) {
    const p = r.p;
    return `<b>分析の式</b>（全員の処理にかかる時間）<br><span class="mono">処理時間 ＝ 人数 × 1人の会計時間 ÷ レジ数</span><br>
      <span class="mono">${p.resv ? `（${r.nW}人×${r.s}秒 ＋ 予約${r.nR}人×受け取り5秒）` : `${N}人×${r.s}秒`} ÷ ${p.reg}台 ＝ ${(r.work / p.reg).toLocaleString(undefined, { maximumFractionDigits: 1 })}秒 ≒ ${f1(r.work / p.reg / 60)}分</span><br>
      販売時間は${WIN}分。${r.lost ? `<b style="color:var(--ng)">はみ出した分の ${r.lost}人が時間切れ</b>。` : "時間内に全員処理できる。"}平均待ち ≒ 最後の人が終わる時刻 ${f1(r.T / 60)}分 ÷ 2 ＝ <b>${f1(r.wait)}分</b>`;
  }
  const checkHTML = (r, round) => `<b>評価（Check）：${round}周目の結果を目標と比べる</b>${metricRows(r)}
    <p style="margin:.5em 0 0">${meets(r) ? "<b style='color:var(--ok)'>すべての目標を達成。</b>" : "<b style='color:var(--ng)'>目標に届かない指標がある（×）。</b>"}</p>`;

  // ---- フレーム（各ステップ終了時の状態）----
  const resBase = model(BASE);
  function frames(round, plan) {
    const r = model(plan), F = [];
    if (round === 1) {
      F.push({ label: "問題の発見：理想と現実のギャップ", proc: 0, ring: null, ang: -90, round: 0, t: WIN, res: resBase, title: "昨日の購買（現状のデータ）",
        info: `<b>①問題の発見</b>：問題＝理想と現実のギャップ<br>理想：全員が昼休み中に買える・平均待ち${GOAL.wait}分以下<br>現実：<b style="color:var(--ng)">${resBase.lost}人が買えない</b>・平均待ち ${f1(resBase.wait)}分（最後の人は${WIN}分待ち）` });
      F.push({ label: "整理と分析：データを集め、原因を式で表す", proc: 1, ring: null, ang: -90, round: 0, t: WIN, res: resBase, title: "昨日の購買（現状のデータ）",
        info: `<b>②問題の整理と分析</b>：レジの記録から「来た人数 ${N}人」「1人の会計 20秒」「レジ1台」「販売時間 ${WIN}分」を集め、問題を明確にする。<br>${calcHTML(resBase)}` });
    }
    const tag = `${round}周目 `;
    const base = { round, res: r, title: `${round}周目の計画：${planText(plan)}` };
    F.push({ ...base, label: tag + "Plan（計画）：解決策を決める", proc: 2, ring: "P", ang: -90, t: 0,
      info: `<b>③解決策の立案＝Plan</b>：${planText(plan)}<br>目標：買えない人 ${GOAL.lost}人・平均待ち ${GOAL.wait}分以下・費用 ${GOAL.cost.toLocaleString()}円/日以下・公平性 ${GOAL.fair}点以上` });
    [10, 20, 30].forEach((t, k) => F.push({ ...base, label: `${tag}Do（実行）：${t - 10}→${t}分`, proc: 3, ring: "D", ang: 0, t,
      info: `<b>④実行＝Do</b>：計画どおりに販売する。経過 ${t}分。レジ ${plan.reg}台で順に会計している。${k === 2 ? "<br>" + calcHTML(r) : ""}` }));
    F.push({ ...base, label: tag + "Check（評価）：目標と比べる", proc: 4, ring: "C", ang: 90, t: WIN, info: checkHTML(r, round) });
    F.push({ ...base, label: tag + "Act（改善）：次の周へ", proc: 4, ring: "A", ang: 180, t: WIN,
      info: meets(r)
        ? `<b>Act（改善）</b>：目標は達成。この方法を続けて定着させ、次は「選べる自由」や「公平性」など下がった指標の改善を次の周の課題にする。`
        : `<b>Act（改善）</b>：原因を見直す。式より、待ち時間を決めるのは <b>人数・会計時間・レジ数</b>。${round === 1 ? "会計時間だけ短くしてもレジ1台では30分かかる → 2周目は別の要素も変える。" : "条件を変えてもう一度計画しよう。"}` });
    return F;
  }
  function buildSteps(round, plan) {
    const F = frames(round, plan);
    return F.map((f, k) => ({
      label: f.label,
      run: async (stg) => {
        const prev = k ? F[k - 1] : { ...f, t: f.ring === "D" ? 0 : f.t, ang: f.ang };
        view = { ...f, t: prev.t, ang: prev.ang }; draw();
        let a0 = prev.ang, a1 = f.ang; if (a1 < a0) a1 += 360;
        await tween(f.ring === "D" ? 1100 : 600, p => { view.t = prev.t + (f.t - prev.t) * p; view.ang = a0 + (a1 - a0) * p; draw(); }, stg);
        view = { ...f }; draw();
      },
      snap: () => { view = { ...f }; draw(); },
    }));
  }

  // ---- stage ----
  const obs = document.createElement("div"); left.appendChild(obs);
  const info = document.createElement("div"); info.className = "callout"; info.setAttribute("aria-live", "polite");
  let curPlan = BASE, curRound = 1;
  const stage = createStage(obs, {
    reset() { view = { proc: -1, ring: null, ang: -90, round: 0, t: 0, res: model(curPlan), title: "▶ を押して手順を1つずつ進めよう", info: "▶（再生）か ▶|（コマ送り）で、問題解決の手順を1段階ずつ見よう。" }; draw(); },
    steps: [],
  });
  left.appendChild(info);

  const leg = legend(["guide", "clerk"]); const sp = leg.querySelectorAll(".lg span");
  sp[0].innerHTML = "<b>ナビ</b> … PDCAサイクルの上を時計回りに進み、今どの段階（計画・実行・評価・改善）にいるかを示す";
  sp[1].innerHTML = "<b>レジ係</b> … 1人＝レジ1台。同時に会計できるのはレジの台数分だけ（処理能力を表す）";
  leg.insertAdjacentHTML("beforeend", `<div class="lg"><svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="9" fill="var(--info)"/></svg><span><b>●</b> … 生徒5人（青＝並んでいる・緑＝買えた・赤＝時間切れで買えない）</span></div>`);
  left.appendChild(leg);
  note(left, "PDCAサイクルは問題解決のプロセスの一例です（統計的な問題解決では PPDAC：問題→計画→データ→分析→結論 もよく使われます）。待ち時間は「全員が昼休み開始直後に並ぶ」「会計時間は全員同じ」と単純化した確定的モデルで計算した架空の数値です。実際の来客はばらつくので、本当は確率的モデルで何度も試す必要があります。公平性・選べる自由の点数は比較のための仮の値です。");

  // ---- 条件変更パネル（2周目の計画）----
  const lev = { reg: 1, resv: 0, set: true };
  const ctl = document.createElement("div"); ctl.className = "panel"; ctl.hidden = true;
  const segBtn = (k, v, t) => `<button data-k="${k}" data-v="${v}" style="min-height:44px">${t}</button>`;
  ctl.innerHTML = `
    <h3 style="margin-top:0">2周目の計画（Plan）を立てる</h3>
    <label class="field">レジの台数：<b data-o="reg"></b>（1台増やすごとに費用 +4,000円/日）
      <input type="range" min="1" max="3" step="1" value="1" data-k="reg" aria-label="レジの台数"></label>
    <div class="field">予約して受け取るだけの人の割合（受け取り5秒。予約集計の費用 500円/日）<br>
      <div class="seg" role="group" aria-label="予約の割合">${segBtn("resv", 0, "0%")}${segBtn("resv", 0.25, "25%")}${segBtn("resv", 0.5, "50%")}</div></div>
    <div class="field">セット販売（会計 20秒→12秒。袋詰めの費用 1,000円/日）<br>
      <div class="seg" role="group" aria-label="セット販売">${segBtn("set", 0, "しない")}${segBtn("set", 1, "する")}</div></div>
    <div class="callout" data-o="calc" style="font-size:14px"></div>
    <div data-o="bars"></div>
    <div class="row" style="margin-top:10px"><button class="btn" data-a="run">この計画で2周目を実行（Do）</button></div>
    <div data-o="msg" aria-live="polite"></div>`;
  const out = k => ctl.querySelector(`[data-o="${k}"]`);
  function updateCtl() {
    out("reg").textContent = lev.reg + "台";
    ctl.querySelectorAll(".seg button").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.v === +(b.dataset.k === "set" ? +lev.set : lev[b.dataset.k]))));
    const r = model(lev); out("calc").innerHTML = calcHTML(r); out("bars").innerHTML = `<b style="font-size:14px">この計画の予想（実行前の見積もり）</b>` + metricRows(r);
  }
  ctl.addEventListener("input", e => { if (e.target.dataset.k === "reg") { lev.reg = +e.target.value; updateCtl(); simEvent(meta.id, "operate", { k: "reg", v: lev.reg }); } });
  ctl.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.k) { const k = b.dataset.k; lev[k] = k === "set" ? b.dataset.v === "1" : +b.dataset.v; updateCtl(); simEvent(meta.id, "operate", { k, v: lev[k] }); }
  });
  updateCtl();


  // ---- ミッション（ゲーム要素）：2周目の計画と同時に解禁 ----
  const msHost = document.createElement("div"); msHost.hidden = true;
  const ALL = []; for (const reg of [1, 2, 3]) for (const resv of [0, 0.25, 0.5]) for (const set of [false, true]) ALL.push({ reg, resv, set });
  const feas = n => ALL.map(p => model(p, n)).filter(r => r.lost <= GOAL.lost && r.wait <= GOAL.wait && r.fair >= GOAL.fair);
  const minCost = Math.min(...feas(N).filter(meets).map(r => r.cost)), minCost200 = Math.min(...feas(200).map(r => r.cost));
  const POL = [{ k: "choice", t: "生徒会の方針：<b>商品を選べる自由</b>をいちばん大事にしたい" }, { k: "fair", t: "生徒会の方針：<b>公平性</b>（予約しない人も買える）をいちばん大事にしたい" }];
  const pol = POL[Math.floor(Math.random() * POL.length)];
  const bestPol = Math.max(...feas(N).filter(meets).map(r => r[pol.k]));
  const MS = missionPanel(msHost, meta.id, [
    { id: "cheap", title: "最小コストで全目標", goal: "2周目を実行して<b>最後まで再生（評価まで）</b>したとき、全目標○なら採点。費用が安いほど高得点。目標に届かない実行は1回ごと −15。", stars: [60, 85, 100] },
    { id: "policy", title: "方針に合う案", goal: `${pol.t}。全目標を満たし、その指標が最も高くなる案を2周目で実行・評価する。届かない実行 −15。`, stars: [60, 80, 100] },
    { id: "n200", title: "来客200人に備える", goal: "来年は購買に来る人が200人に増える見込み（予想グラフは150人のまま）。<b>式で見積もって</b>、200人でも「買えない0・平均待ち8分以下・公平性60以上」を満たす<b>最も安い</b>計画をパネルで選び、下のボタンで提出（予算は気にしない）。まちがい1回 −20。", stars: [60, 80, 100] },
  ]);
  let msBuilt = null, fails = 0, fails200 = 0;
  const msx = document.createElement("div"); msx.className = "panel"; msHost.appendChild(msx);
  msx.innerHTML = `<div class="row"><button class="btn sm ghost" data-m="n200" style="min-height:44px">いまの計画を「200人用」として提出</button></div><div data-o="m2" aria-live="polite"></div>`;
  msx.addEventListener("click", e => {
    if (!e.target.closest('[data-m="n200"]')) return;
    const r = model(lev, 200), ok = r.lost <= GOAL.lost && r.wait <= GOAL.wait && r.fair >= GOAL.fair;
    let sc = 0; if (ok) sc = Math.max(0, (r.cost === minCost200 ? 100 : 60) - 20 * fails200); else fails200++;
    msx.querySelector('[data-o="m2"]').innerHTML = `<div class="callout ${ok ? (r.cost === minCost200 ? "ok" : "warm") : "ng"}" style="font-size:14px">200人で ${planText(lev)}：買えない ${r.lost}人・平均待ち ${f1(r.wait)}分・公平性 ${r.fair}点・費用 ${r.cost.toLocaleString()}円<br>${ok ? (r.cost === minCost200 ? "目標を満たす最も安い案！ 人数・会計時間・レジ数の3つの要素を組み合わせた。" : "目標は満たすが、もっと安い組み合わせがある。") : "目標に届かない。式（人数×会計時間÷レジ数）で処理時間を見積もり直そう。"}</div>`;
    MS.report("n200", sc, ok ? `${planText(lev)}・${r.cost.toLocaleString()}円` : "目標未達"); simEvent(meta.id, "operate", { k: "msN200", ok });
  });
  timers.push(setInterval(() => {
    if (!msBuilt || stage.steps !== msBuilt || stage.i < msBuilt.length) return;
    msBuilt = null; const r = model(curPlan);
    if (!meets(r)) { fails++; MS.report("cheap", 0, `目標未達（${planText(curPlan)}）`); MS.report("policy", 0, "目標未達"); return; }
    MS.report("cheap", Math.max(0, 100 - (r.cost - minCost) / 500 * 30 - 15 * fails), `${planText(curPlan)}・${r.cost.toLocaleString()}円/日`);
    MS.report("policy", Math.max(0, (r[pol.k] >= bestPol ? 100 : 40) - 15 * fails), `${pol.k === "choice" ? "選べる自由" : "公平性"} ${r[pol.k]}点`);
  }, 300));

  // ---- learning cycle ----
  const flow = document.createElement("div"); right.appendChild(flow); right.appendChild(ctl); right.appendChild(msHost);
  let alive = true;
  (async () => {
    guide(flow, "架空の「みなと高校」。昼休みの購買が混んで、<b>買えない生徒がいる</b>。生徒会が手順に沿って解決に挑む。まず予測から。", "think");
    const P1 = { simId: meta.id, type: "predict",
      q: `生徒会はまず、いちばん手軽な「セット販売」（1人の会計 20秒→12秒）だけを試すことにした（レジは1台のまま）。目標は「買えない人0人」「平均待ち${GOAL.wait}分以下」。結果はどうなると思う？`,
      choices: ["どちらの目標も達成できる", "買えない人はほぼいなくなるが、平均待ち時間は目標の8分を大きく超える", "買えない人も待ち時間も変わらない", "会計が速くなる分、来る人が増えて買えない人が増える"], answer: 1, k: ["k-pdca", "k-solution-evaluation"] };
    await ask(flow, P1); if (!alive) return;
    cyc.set(1);
    guide(flow, "解決策を考える前に、アイディアを広げよう（ブレーンストーミング）。");
    await ask(flow, { simId: meta.id, type: "check", q: "アイディア出しの最中に「それは予算的に無理だよ」と言った人がいた。守られていないブレーンストーミングのルールは？",
      choices: ["批判厳禁", "自由奔放", "質より量", "便乗歓迎"], answer: 0,
      why: "アイディアを広げる（発散）段階では良し悪しの判断を後回しにする（判断延期）。予算などで絞るのは、まとめる（収束）・評価の段階。", k: ["k-brainstorming"] });
    if (!alive) return;
    await kj(flow); if (!alive) return;
    cyc.set(2);
    guide(flow, "左の ▶ か ▶| で、手順を1段階ずつ見よう。①問題の発見 → ②整理と分析 → ③立案(P) → ④実行(D) → ⑤評価(C) → 改善(A)。");
    curPlan = PLAN1; curRound = 1; stage.setSteps(buildSteps(1, PLAN1));
    await waitDone(stage.steps); if (!alive) return;
    cyc.set(3);
    revealPredict(flow, P1, `会計時間を短くすると処理しきれる人数は増える（${N}人×12秒＝1800秒＝販売時間${WIN}分ちょうど）。でもレジ1台では${WIN}分かけて1人ずつ処理するので、昼休み直後に並んだ人の平均待ちは約${f1(model(PLAN1).wait)}分のまま。`);
    await ask(flow, { simId: meta.id, type: "reason", q: "セット販売にしても平均待ち時間が約15分のままだったのはなぜ？",
      choices: [`全員の会計が終わるまで ${N}人×12秒÷レジ1台＝1800秒（30分）かかり、販売時間いっぱい使うから`, "セット販売にすると会計が遅くなるから", "セット販売を始めたら来る生徒が増えたから", "販売時間が短くなったから"], answer: 0,
      why: "原因を式で分析すると、待ち時間を決めるのは「人数×会計時間÷レジ数」。会計時間だけでなく、並ぶ人数（予約で受け取りだけにする等）やレジ数も変えられる。", k: ["k-problem-process"] });
    if (!alive) return;
    cyc.set(4);
    await ask(flow, { simId: meta.id, type: "explain", q: `評価（Check）で「平均待ち ${f1(model(PLAN1).wait)}分＞目標 ${GOAL.wait}分」と分かった。次の改善（Act）として最も適切なのは？`,
      choices: ["評価で分かった原因（レジ1台では処理が追いつかない）をもとに計画を見直し、次の計画（Plan）につなげる", "目標を15分に下げて、達成したことにする", "評価の結果は気にせず、1周目の計画をそのまま続ける", "原因を調べずに、思いついた別の案をすぐ実行する"], answer: 0,
      why: "PDCAは計画→実行→評価→改善を繰り返す。評価で目標と結果の差と原因を確かめ、改善した計画で次の周を回す（1周で終わりではない）。", k: ["k-pdca"] });
    if (!alive) return;
    cyc.set(5);
    guide(flow, `下のパネルで2周目の計画を立てよう。目標：<b>買えない人0人・平均待ち${GOAL.wait}分以下・費用${GOAL.cost.toLocaleString()}円/日以下・公平性${GOAL.fair}点以上</b>。条件を変えると予想の数値がすぐ変わる。全部○になる案を探して「実行」。`);
    ctl.hidden = false; msHost.hidden = false;
    await round2(); if (!alive) return;
    await ask(flow, { simId: meta.id, type: "explain", q: "目標をすべて満たす案は「レジ2台＋セット販売」と「レジ2台＋予約50%」の2つある。この2案について正しい説明は？",
      choices: ["どちらも目標は満たすが、セット販売は「選べる自由」を、予約は「公平性」を下げる。何を優先するかで選ぶ（トレードオフ）", "目標を満たしたので、2つの案に違いはない", "費用が安い案がいつも正しい", "レジを3台にすれば、すべての指標が良くなる"], answer: 0,
      why: "ある指標を良くすると別の指標が悪くなる関係をトレードオフという。レジ3台は費用が予算を超える。案は目的と優先順位に照らして選び、実行後にまた評価する。", k: ["k-tradeoff-decision", "k-solution-evaluation"] });
    if (!alive) return;
    cyc.set(6);
    await order(flow); if (!alive) return;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-problem-process">問題解決の手順の問題</a><a class="btn sm ghost" href="#/practice/k/k-pdca">PDCAの問題</a><a class="btn sm ghost" href="#/practice/k/k-brainstorming">ブレーンストーミング・KJ法の問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7);
    await ask(flow, { simId: meta.id, type: "apply", q: "図書委員会が「返却期限を過ぎる本が多い」問題に取り組み、返却日を知らせる掲示を1か月続けた。次の「評価（Check）」で行うこととして最も適切なのは？",
      choices: ["掲示の前後で延滞冊数のデータを集め、目標と比べて効果と原因を確かめる", "掲示のデザインがきれいかどうかだけを確かめる", "とりあえず掲示をやめて別の案を始める", "問題があるかどうかを、もう一度ブレーンストーミングで話し合う"], answer: 0,
      why: "評価は、実行した結果をデータで集め、目標（理想）と比べて達成度と原因を確かめる段階。印象ではなくデータで判断し、次の改善につなげる。", k: ["k-pdca", "k-solution-evaluation"] });
    if (!alive) return;
    await ask(flow, { simId: meta.id, type: "apply", q: "統計的な問題解決でよく使われる PPDAC サイクルの順として正しいのは？",
      choices: ["問題 → 計画 → データ → 分析 → 結論", "計画 → 実行 → 評価 → 改善 → 結論", "データ → 問題 → 分析 → 計画 → 結論", "問題 → データ → 計画 → 結論 → 分析"], answer: 0,
      why: "PPDAC＝Problem（問題）→Plan（計画）→Data（データ）→Analysis（分析）→Conclusion（結論）。PDCAと同じく、問題解決のプロセスの一例。", k: ["k-ppdac"] });
    if (!alive) return;
    cyc.set(8); simEvent(meta.id, "done");
    guide(flow, "完了！ 問題＝理想と現実のギャップ。原因を分析し、計画→実行→評価→改善を回す。案の選択はトレードオフを数値で比べて決める。", "happy");
  })();

  // KJ法：カードのグループ化（発散→収束）
  function kj(host) {
    return new Promise(res => {
      const box = document.createElement("div"); box.className = "panel fade-in";
      const g = CARDS.map(() => -1); let tries = 0;
      box.innerHTML = `<div class="eyebrow">操作：発散→収束（KJ法）</div>
        <p style="margin:.2em 0 .6em">ブレーンストーミングで出たアイディア（<b>発散</b>）を、似たものどうしでグループにまとめよう（<b>収束</b>）。カードをタップするたびにグループが切り替わる。</p>
        <div class="muted" style="font-size:13px">${GROUPS.map((t, i) => `<span class="tag ${["info", "warm", "ok"][i]}">${"ABC"[i]}</span> ${t}`).join("<br>")}</div>
        <div class="choices" style="margin-top:8px"></div>
        <div class="row" style="margin-top:8px"><button class="btn sm" data-a="check" style="min-height:44px">グループ分けを確かめる</button></div><div class="fb" aria-live="polite"></div>`;
      const cs = box.querySelector(".choices"), fb = box.querySelector(".fb");
      const paint = (mark) => [...cs.children].forEach((b, i) => {
        b.querySelector(".no").innerHTML = g[i] < 0 ? "－" : `<span class="tag ${["info", "warm", "ok"][g[i]]}">${"ABC"[g[i]]}</span>`;
        b.classList.toggle("ok", !!mark && g[i] === CARDS[i][1]); b.classList.toggle("ng", !!mark && g[i] !== CARDS[i][1]);
      });
      CARDS.forEach(([t], i) => {
        const b = document.createElement("button"); b.className = "choice"; b.dataset.card = i;
        b.innerHTML = `<span class="no"></span><span>${t}</span>`;
        b.onclick = () => { if (box.dataset.done) return; g[i] = (g[i] + 2) % 4 - 1; paint(false); simEvent(meta.id, "operate", { k: "kj" }); };
        cs.appendChild(b);
      });
      paint(false);
      box.querySelector('[data-a="check"]').onclick = () => {
        if (box.dataset.done) return;
        const ok = g.every((x, i) => x === CARDS[i][1]); tries++;
        if (!ok && tries < 2) { paint(true); fb.innerHTML = `<div class="callout ng">赤いカードはグループがちがう。「その方法で何が変わるか」で考え直そう（あと1回で答えを表示）。</div>`; return; }
        CARDS.forEach((c, i) => g[i] = c[1]); paint(true); box.dataset.done = 1;
        simEvent(meta.id, "answer", { ok, k: ["k-kj-method", "k-diverge-converge"] });
        fb.innerHTML = `<div class="callout ${ok ? "ok" : "warm"}">${ok ? "正解。" : "正しいグループを表示しました。"}<br><b>関連付け</b>：3つのグループは、このあと分析で使う式<br><span class="mono">処理時間 ＝ 人数 × 1人の会計時間 ÷ レジ数</span><br>の3つの要素（A 人数・B 会計時間・C レジ数）に対応する。KJ法は「書き出す→グループ化→グループどうしを関連付ける」の順でまとめる。</div>`;
        box.querySelector('[data-a="check"]').disabled = true;
        res();
      };
      host.appendChild(box);
    });
  }
  // 2周目：実行→評価で全目標を満たすまで
  function round2() {
    return new Promise(res => {
      let built = null;
      ctl.querySelector('[data-a="run"]').onclick = () => {
        curPlan = { ...lev }; curRound = 2; built = buildSteps(2, curPlan); stage.setSteps(built); msBuilt = built;
        out("msg").innerHTML = `<div class="callout">左の ▶ で2周目を再生しよう（計画→実行→評価→改善）。</div>`;
        simEvent(meta.id, "operate", { k: "run2", plan: planText(curPlan) }); stage.play();
      };
      const t = setInterval(() => {
        if (!built || stage.steps !== built || stage.i < built.length) return;
        built = null; const r = model(curPlan);
        if (meets(r)) {
          clearInterval(t);
          out("msg").innerHTML = `<div class="callout ok">2周目で全目標を達成！（${planText(curPlan)}）。ほかに全部○になる案がないかも条件を変えて確かめてみよう。</div>`;
          res();
        } else out("msg").innerHTML = `<div class="callout ng">まだ×の指標がある。評価（Check）の表を見て原因を考え、条件を変えてもう一度「実行」しよう。</div>`;
      }, 300); timers.push(t);
    });
  }
  // 手順の並べ替え
  function order(host) {
    return new Promise(res => {
      const correct = ["問題の発見", "問題の整理と分析", "解決策の立案", "実行", "評価"];
      const shuffled = ["実行", "問題の発見", "評価", "解決策の立案", "問題の整理と分析"];
      const box = document.createElement("div"); box.className = "panel fade-in"; const picked = [];
      box.innerHTML = `<div class="eyebrow">確認：手順を並べる</div><p style="margin:.2em 0 .6em">問題の発見・解決のプロセスを、正しい順にタップしよう。</p>
        <div class="row" data-o="pool"></div><p class="mono" data-o="seq" style="min-height:1.7em"></p>
        <div class="row"><button class="btn sm ghost" data-a="redo" style="min-height:44px">やり直す</button></div><div class="fb" aria-live="polite"></div>`;
      const pool = box.querySelector('[data-o="pool"]'), seq = box.querySelector('[data-o="seq"]'), fb = box.querySelector(".fb");
      const paint = () => { seq.textContent = picked.map((s, i) => `${i + 1}.${s}`).join(" → "); [...pool.children].forEach(b => b.disabled = picked.includes(b.dataset.s) || !!box.dataset.done); };
      shuffled.forEach(s => {
        const b = document.createElement("button"); b.className = "btn sm plain"; b.style.minHeight = "44px"; b.dataset.s = s; b.textContent = s;
        b.onclick = () => {
          if (box.dataset.done || picked.includes(s)) return; picked.push(s); paint();
          if (picked.length === correct.length) {
            const ok = picked.every((x, i) => x === correct[i]); box.dataset.done = 1; paint();
            simEvent(meta.id, "answer", { ok, k: ["k-problem-process"] });
            fb.innerHTML = `<div class="callout ${ok ? "ok" : "ng"}">${ok ? "正解。" : "ちがいます。"} 正しくは ${correct.join(" → ")}。<br>③解決策の立案＝P（計画）、④実行＝D、⑤評価＝C、評価をもとに見直す＝A（改善）にあたり、改善した計画で次の周を回す。</div>`;
            res();
          }
        };
        pool.appendChild(b);
      });
      box.querySelector('[data-a="redo"]').onclick = () => { if (box.dataset.done) return; picked.length = 0; paint(); };
      paint(); host.appendChild(box);
    });
  }
  function waitDone(steps) {
    return new Promise(res => { const t = setInterval(() => { if (stage.steps === steps && stage.i >= steps.length) { clearInterval(t); res(); } }, 300); timers.push(t); });
  }

  simEvent(meta.id, "start");
  stage.reset(); // 観察のステップは予測と操作のあとで入れる（先に正解が見えないように）
  return { destroy() { alive = false; timers.forEach(clearInterval); stage.destroy(); } };
}

/* knowledge ids
 k-problem            問題＝理想と現実のギャップ
 k-problem-solving    問題解決＝ギャップを埋めること
 k-problem-process    問題の発見→整理と分析→解決策の立案→実行→評価
 k-pdca               PDCAサイクル（計画・実行・評価・改善を繰り返す）
 k-ppdac              PPDACサイクル（問題・計画・データ・分析・結論）
 k-brainstorming      ブレーンストーミングの4ルール（批判厳禁・自由奔放・質より量・便乗歓迎）
 k-diverge-converge   発散と収束
 k-kj-method          KJ法（書き出す→グループ化→関連付け）
 k-tradeoff-decision  解決策のトレードオフ（効果・費用・公平性などを比べて優先順位で選ぶ）［新規］
 k-solution-evaluation 評価はデータで目標と比べ、原因を確かめて改善につなげる［新規］
*/
