// 論理回路：AND・OR・NOT・XOR の動作と真理値表、配線して半加算器（→全加算器）を組み立てる。信号の 0/1 が配線を伝わる様子を観察。
import { createStage, tween } from "../core/stage.js";
import { stat } from "../core/hud.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";

export const meta = {
  id: "logic-gates", title: "論理回路：基本回路から半加算器を組み立てる", unit: { major: "コンピュータとプログラミング", middle: "論理回路と演算" },
  knowledge: ["k-logic-and-or-not", "k-logic-xor", "k-logic-truth-table", "k-logic-combination", "k-logic-half-adder", "k-logic-full-adder"], level: 2, threeD: false,
  summary: "AND・OR・NOT・XOR に 0/1 を入れて真理値表を作り、自分で配線して「1桁の2進数の足し算」をする半加算器を組み立てる。信号が入力から出力へ伝わる順に光る。",
};

const NS = "http://www.w3.org/2000/svg";
const GATE = {
  AND: { n: 2, f: (a, b) => a & b, jp: "論理積" }, OR: { n: 2, f: (a, b) => a | b, jp: "論理和" },
  NOT: { n: 1, f: a => 1 - a, jp: "否定" }, XOR: { n: 2, f: (a, b) => a ^ b, jp: "排他的論理和" },
};
const LAYOUTS = {
  half: {
    title: "半加算器", H: 390,
    inputs: [{ id: "A", x: 46, y: 90 }, { id: "B", x: 46, y: 250 }],
    outputs: [{ id: "C", x: 556, y: 90, name: "C（桁上がり）" }, { id: "S", x: 556, y: 250, name: "S（和）" }],
    gates: [{ id: "g1", t: "AND", x: 200, y: 90 }, { id: "g2", t: "OR", x: 200, y: 210 }, { id: "g3", t: "NOT", x: 320, y: 140 }, { id: "g4", t: "AND", x: 440, y: 250 }, { id: "g5", t: "XOR", x: 200, y: 340 }],
    expect: v => ({ C: v.A & v.B, S: v.A ^ v.B }),
    answer: { "g1.0": "A", "g1.1": "B", "g2.0": "A", "g2.1": "B", "g3.0": "g1", "g4.0": "g2", "g4.1": "g3", "out.C": "g1", "out.S": "g4" },
  },
  full: {
    title: "全加算器", H: 390,
    inputs: [{ id: "A", x: 46, y: 80 }, { id: "B", x: 46, y: 190 }, { id: "Cin", x: 46, y: 320 }],
    outputs: [{ id: "S", x: 556, y: 120, name: "S（和）" }, { id: "Cout", x: 556, y: 290, name: "Cout（桁上がり）" }],
    gates: [{ id: "x1", t: "XOR", x: 190, y: 100 }, { id: "a1", t: "AND", x: 190, y: 220 }, { id: "x2", t: "XOR", x: 340, y: 120 }, { id: "a2", t: "AND", x: 340, y: 300 }, { id: "o1", t: "OR", x: 460, y: 290 }],
    expect: v => ({ S: v.A ^ v.B ^ v.Cin, Cout: (v.A & v.B) | ((v.A ^ v.B) & v.Cin) }),
    answer: { "x1.0": "A", "x1.1": "B", "x2.0": "x1", "x2.1": "Cin", "a1.0": "A", "a1.1": "B", "a2.0": "x1", "a2.1": "Cin", "o1.0": "a1", "o1.1": "a2", "out.S": "x2", "out.Cout": "o1" },
  },
};

// ---- 図記号（ANSI 形式）。(x,y) は記号の中心 ----
function gateShape(t, x, y, on) {
  const fill = on === 1 ? "var(--warm-soft)" : "var(--surface)", st = `fill="${fill}" stroke="var(--ink)" stroke-width="2.5"`;
  const stub = (x1, y1, x2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y1}" stroke="var(--ink)" stroke-width="2.5"/>`;
  let s = "";
  if (t === "AND") s = `<path d="M${x - 35} ${y - 25} h30 a25 25 0 0 1 0 50 h-30z" ${st}/>`;
  if (t === "OR" || t === "XOR") s = `<path d="M${x - 35} ${y - 25} q20 25 0 50 q38 0 55 -25 q-17 -25 -55 -25z" ${st}/>` + (t === "XOR" ? `<path d="M${x - 44} ${y - 25} q20 25 0 50" fill="none" stroke="var(--ink)" stroke-width="2.5"/>` : "");
  if (t === "NOT") s = `<path d="M${x - 30} ${y - 20} L${x + 10} ${y} L${x - 30} ${y + 20}z" ${st}/><circle cx="${x + 16}" cy="${y}" r="6" ${st}/>`;
  if (GATE[t].n === 2) s += stub(x - 45, y - 13, t === "AND" ? x - 35 : x - 28) + stub(x - 45, y + 13, t === "AND" ? x - 35 : x - 28);
  else s += stub(x - 45, y, x - 30);
  s += stub(t === "NOT" ? x + 22 : x + 20, y, x + 40);
  s += `<text x="${x - 6}" y="${y + 42}" font-size="13" text-anchor="middle" fill="var(--ink2)" font-family="var(--mono)">${t}</text>`;
  return s;
}
const inPort = (t, x, y, k) => GATE[t].n === 1 ? [x - 45, y] : [x - 45, y + (k ? 13 : -13)];
const outPort = (x, y) => [x + 40, y];
const wirePath = (sx, sy, tx, ty) => { const dx = Math.max(30, Math.abs(tx - sx) / 2); return `M${sx} ${sy} C${sx + dx} ${sy} ${tx - dx} ${ty} ${tx} ${ty}`; };
const wStyle = v => v === 1 ? `stroke="var(--warm)" stroke-width="4.5"` : v === 0 ? `stroke="var(--ink2)" stroke-width="2.5" opacity=".75"` : `stroke="var(--ink2)" stroke-width="2" stroke-dasharray="5 5" opacity=".6"`;
const dot = v => `<circle r="9" fill="${v ? "var(--warm)" : "var(--surface)"}" stroke="${v ? "var(--warm)" : "var(--ink2)"}" stroke-width="2.5"/><text y="4.5" font-size="12" font-weight="700" text-anchor="middle" fill="${v ? "#fff" : "var(--ink)"}" font-family="var(--mono)">${v}</text>`;

export function mount(el, ctx = {}) {
  el.innerHTML = `
    <style>
      .lg-tt{width:100%;border-collapse:collapse;font-family:var(--mono);text-align:center;font-size:15px}
      .lg-tt th{font-family:var(--font);font-size:12.5px;color:var(--ink2);font-weight:700;padding:4px 2px;border-bottom:2px solid var(--line)}
      .lg-tt td{padding:4px 2px;border-bottom:1px solid var(--line)}
      .lg-tt tr.cur td{background:var(--hl)}
      .lg-tt td.v1{color:var(--warm);font-weight:700}
      .lg-tt td.sep{border-left:2px solid var(--line)}
      .lg-in{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}
      .lg-in button{min-width:92px;min-height:46px;border-radius:10px;border:1.5px solid var(--line);background:var(--surface2);font-weight:700;cursor:pointer}
      .lg-in button[aria-pressed="true"]{background:var(--warm);border-color:var(--warm);color:#fff}
      .lg-wires{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:4px 12px;font-size:13.5px}
      .lg-wires label{display:flex;align-items:center;justify-content:space-between;gap:6px}
      .lg-wires select{min-height:38px;padding:4px 6px}
      .lg-svg .port{cursor:pointer}
      .lg-svg .term{cursor:pointer}
    </style>
    <div class="eyebrow">体験 · 論理・数値</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  let cycIdx = 0; const setCyc = i => { if (i > cycIdx) { cycIdx = i; cyc.set(i); } };
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right); left.style.minWidth = right.style.minWidth = "0";
  const destroyers = [];

  // =========================================================
  // 1) 基本回路の実験台：同じ A・B を AND / OR / XOR に、A を NOT に入れる
  // =========================================================
  const pg = document.createElement("div"); pg.className = "panel"; left.appendChild(pg);
  pg.innerHTML = `<h3 style="margin-top:0">基本回路の実験台</h3>
    <p class="muted" style="margin:0;font-size:13.5px">A・B を押して 0/1 を切り替える。同じ入力が4つの回路に同時に入る（NOT には A だけ）。</p>
    <div class="lg-in" role="group" aria-label="入力"><button data-in="A" aria-pressed="false">A ＝ 0</button><button data-in="B" aria-pressed="false">B ＝ 0</button></div>
    <div class="canvas"><svg class="lg-svg" viewBox="0 0 600 350" role="img" aria-label="AND・OR・XOR・NOT の回路"><g class="w"></g><g class="g"></g><g class="f"></g></svg></div>`;
  const PG = { A: 0, B: 0, shown: true, tried: new Set() }; let predicted = false;
  const pgMsg = document.createElement("p"); pgMsg.className = "muted"; pgMsg.style.cssText = "font-size:13px;margin:0;min-height:1.2em"; pg.querySelector(".lg-in").after(pgMsg);
  const pgGates = [{ t: "AND", y: 55 }, { t: "OR", y: 135 }, { t: "XOR", y: 215 }, { t: "NOT", y: 300 }];
  const pgSvg = pg.querySelector("svg"), pgW = pgSvg.querySelector(".w"), pgG = pgSvg.querySelector(".g"), pgF = pgSvg.querySelector(".f");
  const GX = 300, LX = 500;
  const pgVal = (t, A, B) => t === "NOT" ? GATE.NOT.f(A) : GATE[t].f(A, B);
  const pgWires = () => { // [{from:'A'|'B'|t, to:[x,y], path, val}]
    const w = [];
    pgGates.forEach(g => {
      const ins = g.t === "NOT" ? ["A"] : ["A", "B"];
      ins.forEach((src, k) => { const [tx, ty] = inPort(g.t, GX, g.y, k); const sy = src === "A" ? 110 : 230; w.push({ src, d: wirePath(84, sy, tx, ty), val: PG[src], lvl: 0 }); });
      const [ox, oy] = outPort(GX, g.y); w.push({ src: g.t, d: `M${ox} ${oy} H${LX - 18}`, val: pgVal(g.t, PG.A, PG.B), lvl: 1 });
    });
    return w;
  };
  function pgRender(stage = 2) { // stage 0: 入力だけ 1: ゲートまで 2: 出力まで
    pgW.innerHTML = pgWires().map(w => `<path d="${w.d}" fill="none" ${wStyle(stage > w.lvl ? w.val : stage === w.lvl ? (w.lvl === 0 ? w.val : undefined) : undefined)} data-l="${w.lvl}"/>`).join("");
    let g = "";
    [["A", 110], ["B", 230]].forEach(([k, y]) => g += `<g class="term" data-in="${k}"><rect x="14" y="${y - 22}" width="56" height="44" rx="9" fill="${PG[k] ? "var(--warm)" : "var(--surface2)"}" stroke="var(--ink2)"/><text x="42" y="${y + 6}" font-size="18" font-weight="700" text-anchor="middle" fill="${PG[k] ? "#fff" : "var(--ink)"}">${k}=${PG[k]}</text><line x1="70" x2="84" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="2.5"/></g>`);
    pgGates.forEach(G => {
      const v = pgVal(G.t, PG.A, PG.B), sh = stage >= 2;
      g += gateShape(G.t, GX, G.y, sh ? v : undefined);
      g += `<circle cx="${LX}" cy="${G.y}" r="17" fill="${sh && v ? "var(--warm)" : "var(--surface2)"}" stroke="var(--ink2)" stroke-width="2"/><text x="${LX}" y="${G.y + 6}" font-size="16" font-weight="700" text-anchor="middle" fill="${sh && v ? "#fff" : "var(--ink)"}" font-family="var(--mono)">${sh ? v : "?"}</text>`;
      g += `<text x="${LX + 26}" y="${G.y + 5}" font-size="14" fill="var(--ink)">${G.t}${G.t === "NOT" ? "(A)" : ""}</text>`;
    });
    pgG.innerHTML = g;
    stat("入力 A・B", `${PG.A}・${PG.B}`); stat("出力 AND/OR/XOR/NOT", stage >= 2 ? pgGates.map(G => pgVal(G.t, PG.A, PG.B)).join("/") : "伝わり中");
    stat("真理値表の試した行", PG.tried.size + "/4 行");
    pg.querySelectorAll("button[data-in]").forEach(b => { const k = b.dataset.in; b.setAttribute("aria-pressed", !!PG[k]); b.textContent = `${k} ＝ ${PG[k]}`; });
    paintTT();
  }
  async function pgFlow(st) { // 信号が入力→ゲート→ランプへ伝わる
    pgRender(0);
    for (const L of [0, 1]) {
      const ws = pgWires().filter(w => w.lvl === L), paths = [...pgW.querySelectorAll(`[data-l="${L}"]`)];
      pgF.innerHTML = ws.map(w => `<g>${dot(w.val)}</g>`).join("");
      const ds = [...pgF.children];
      await tween(L ? 380 : 520, p => paths.forEach((pa, i) => { const len = pa.getTotalLength(), pt = pa.getPointAtLength(len * p); ds[i].setAttribute("transform", `translate(${pt.x} ${pt.y})`); }), st);
      pgF.innerHTML = ""; pgRender(L + 1);
    }
  }
  pg.addEventListener("click", e => {
    const k = e.target.closest("[data-in]")?.dataset.in; if (!k) return;
    if (!predicted) { pgMsg.textContent = "まず「予測しよう」に答えてから試そう。"; return; }
    PG[k] ^= 1; PG.tried.add(`${PG.A}${PG.B}`);
    pgFlow(null); simEvent(meta.id, "operate", { k: "pg", A: PG.A, B: PG.B });
  });

  // 真理値表（試した行だけ埋まる）
  const tt = document.createElement("div"); tt.style.marginTop = "10px"; pg.appendChild(tt);
  function paintTT() {
    const rows = [[0, 0], [0, 1], [1, 0], [1, 1]];
    tt.innerHTML = `<table class="lg-tt" aria-label="真理値表"><tr><th colspan="2">入力</th><th class="sep" colspan="4">出力</th></tr><tr><th>A</th><th>B</th><th class="sep">AND</th><th>OR</th><th>XOR</th><th>NOT A</th></tr>
      ${rows.map(([a, b]) => { const seen = PG.tried.has(`${a}${b}`), cur = a === PG.A && b === PG.B; return `<tr class="${cur ? "cur" : ""}"><td>${a}</td><td>${b}</td>${["AND", "OR", "XOR", "NOT"].map((t, i) => { const v = pgVal(t, a, b); return `<td class="${i ? "" : "sep "}${seen && v ? "v1" : ""}">${seen ? v : "・"}</td>`; }).join("")}</tr>`; }).join("")}</table>
      <p class="muted" style="font-size:12.5px;margin:4px 0 0">真理値表＝考えられるすべての入力の組み合わせと、そのときの出力をまとめた表。試した行だけ埋まる（「・」は未確認）。</p>`;
  }
  const pgObs = document.createElement("div"); pg.appendChild(pgObs);
  const pgStage = createStage(pgObs, { reset() { PG.A = 0; PG.B = 0; pgF.innerHTML = ""; pgRender(2); }, steps: [] });
  destroyers.push(() => pgStage.destroy());
  const pgSteps = () => [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => ({
    label: `A=${a}, B=${b} を入れる → 信号がゲートを通ってランプへ`,
    run: async st => { PG.A = a; PG.B = b; PG.tried.add(`${a}${b}`); await pgFlow(st); },
    snap: () => { PG.A = a; PG.B = b; PG.tried.add(`${a}${b}`); pgRender(2); },
  }));

  const leg = document.createElement("div"); leg.className = "legend"; leg.innerHTML = `<b>図の見かた</b>
    <div class="lg"><svg width="40" height="22" viewBox="0 0 40 22"><line x1="2" x2="38" y1="11" y2="11" stroke="var(--warm)" stroke-width="4.5"/></svg><span>オレンジの太線・玉 … 信号 1（電圧が高い状態）</span></div>
    <div class="lg"><svg width="40" height="22" viewBox="0 0 40 22"><line x1="2" x2="38" y1="11" y2="11" stroke="var(--ink2)" stroke-width="2.5"/></svg><span>灰色の線・白い玉 … 信号 0（電圧が低い状態）</span></div>
    <div class="lg"><svg width="40" height="22" viewBox="0 0 40 22"><line x1="2" x2="38" y1="11" y2="11" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="5 5"/></svg><span>点線 … まだ値が決まっていない／つながっていない</span></div>`;
  pg.appendChild(leg);

  // =========================================================
  // 2) 配線して組み立てる（半加算器 → 全加算器）
  // =========================================================
  const bd = document.createElement("div"); bd.className = "panel"; bd.style.marginTop = "var(--gap)"; left.appendChild(bd);
  bd.innerHTML = `<div class="row" style="justify-content:space-between"><h3 style="margin:0" data-o="title"></h3>
      <div class="seg" role="group" aria-label="作る回路"><button data-lay="half">半加算器</button><button data-lay="full">全加算器（挑戦）</button></div></div>
    <div class="row" style="margin:6px 0;align-items:flex-start" data-o="aluRow"></div>
    <div class="callout" data-o="goal" style="margin-top:4px"></div>
    <p class="muted" style="font-size:13px;margin:4px 0">配線のしかた：<b>出力側の端子（ゲートの右・入力 A,B）</b>を押してから、<b>入力側の端子（ゲートの左・出力 C,S）</b>を押す。入力側の端子をもう一度押すと配線を外せる。下の「配線表」からも選べる。左の入力端子を押すと 0/1 が切り替わる。</p>
    <div class="canvas"><svg class="lg-svg" viewBox="0 0 600 390" role="img" aria-label="配線して組み立てる回路"><g class="w"></g><g class="g"></g><g class="f"></g></svg></div>
    <div class="row" style="margin-top:6px"><button class="btn sm ghost" data-a="clear">配線を全部外す</button><button class="btn sm ghost" data-a="hint">ヒント</button><button class="btn sm plain" data-a="answer">答えの配線を見る</button><span class="muted" data-o="msg" style="font-size:13.5px"></span></div>
    <details style="margin-top:8px"><summary>配線表（選んで配線する）</summary><div class="lg-wires" data-o="wires" style="margin-top:6px"></div></details>
    <div data-o="obs"></div>
    <div data-o="res"></div>`;
  const bo = k => bd.querySelector(`[data-o="${k}"]`);
  const bSvg = bd.querySelector("svg"), bW = bSvg.querySelector(".w"), bG = bSvg.querySelector(".g"), bF = bSvg.querySelector(".f");
  const aluC = char("alu", { size: 46, title: "ケイサン" }); bo("aluRow").appendChild(aluC);
  bo("aluRow").insertAdjacentHTML("beforeend", `<span style="flex:1;font-size:13.5px"><b>ケイサン（演算装置）</b>の足し算は、ここで組む回路を桁の数だけつなげてできている。テストで全部の行が正しくなると、ケイサンが計算できるようになる（表情で表示）。</span>`);
  const BS = { lay: "half", wires: {}, sel: null, inVals: {}, shown: null, results: [], hint: 0, passed: { half: false, full: false } };
  const L = () => LAYOUTS[BS.lay];
  const nodeName = id => { const g = L().gates.find(g => g.id === id); return g ? `${g.t}（${g.id}）` : `入力 ${id}`; };
  function portXY(key) { // key: 'A' / 'g1' (出力側), 'g1.0' / 'out.S' (入力側)
    const lay = L();
    const inp = lay.inputs.find(i => i.id === key); if (inp) return [inp.x + 36, inp.y];
    const g = lay.gates.find(g => g.id === key); if (g) return outPort(g.x, g.y);
    const [id, k] = key.split(".");
    if (id === "out") { const o = lay.outputs.find(o => o.id === k); return [o.x - 34, o.y]; }
    const g2 = lay.gates.find(g => g.id === id); return inPort(g2.t, g2.x, g2.y, +k);
  }
  const sinks = () => L().gates.flatMap(g => Array.from({ length: GATE[g.t].n }, (_, k) => `${g.id}.${k}`)).concat(L().outputs.map(o => `out.${o.id}`));
  function evaluate(inVals) { // → {vals:{id:0/1/undefined}, loop:boolean, lvl:{id:n}}
    const vals = {}, lvl = {}, visiting = new Set(); let loop = false;
    const ev = id => {
      if (id in vals) return vals[id];
      const inp = L().inputs.find(i => i.id === id); if (inp) { lvl[id] = 0; return vals[id] = inVals[id]; }
      const g = L().gates.find(g => g.id === id); if (!g) return undefined;
      if (visiting.has(id)) { loop = true; return undefined; }
      visiting.add(id);
      const ins = Array.from({ length: GATE[g.t].n }, (_, k) => { const s = BS.wires[`${id}.${k}`]; return s ? ev(s) : undefined; });
      visiting.delete(id);
      lvl[id] = 1 + Math.max(0, ...Array.from({ length: GATE[g.t].n }, (_, k) => { const s = BS.wires[`${id}.${k}`]; return s && lvl[s] !== undefined ? lvl[s] : 0; }));
      return vals[id] = ins.some(v => v === undefined) ? undefined : GATE[g.t].f(...ins);
    };
    L().inputs.forEach(i => ev(i.id)); L().gates.forEach(g => ev(g.id));
    const outs = {}; L().outputs.forEach(o => { const s = BS.wires[`out.${o.id}`]; outs[o.id] = s ? vals[s] : undefined; });
    return { vals, outs, loop, lvl };
  }
  function bRender() {
    const lay = L(), E = evaluate(BS.inVals), shown = BS.shown; // shown: null=全部表示 / Set(表示してよいノード)
    const vis = id => shown === null || shown.has(id);
    bSvg.setAttribute("viewBox", `0 0 600 ${lay.H}`);
    // 配線
    bW.innerHTML = Object.entries(BS.wires).map(([sink, src]) => { const [sx, sy] = portXY(src), [tx, ty] = portXY(sink); return `<path d="${wirePath(sx, sy, tx, ty)}" fill="none" ${wStyle(vis(src) ? E.vals[src] : undefined)} data-src="${src}" data-sink="${sink}"/>`; }).join("");
    let g = "";
    lay.gates.forEach(G => {
      g += gateShape(G.t, G.x, G.y, vis(G.id) ? E.vals[G.id] : undefined);
      if (vis(G.id) && E.vals[G.id] !== undefined) g += `<text x="${G.x + 46}" y="${G.y - 8}" font-size="13" font-weight="700" fill="${E.vals[G.id] ? "var(--warm)" : "var(--ink2)"}" font-family="var(--mono)">${E.vals[G.id]}</text>`;
      g += `<text x="${G.x - 6}" y="${G.y - 32}" font-size="11" text-anchor="middle" fill="var(--ink2)">${G.id}</text>`;
    });
    lay.inputs.forEach(I => { const v = BS.inVals[I.id]; g += `<g class="term" data-tin="${I.id}" role="button" aria-label="入力${I.id}を切り替え"><rect x="${I.x - 34}" y="${I.y - 22}" width="62" height="44" rx="9" fill="${v ? "var(--warm)" : "var(--surface2)"}" stroke="var(--ink2)"/><text x="${I.x - 3}" y="${I.y + 6}" font-size="${I.id.length > 1 ? 14 : 17}" font-weight="700" text-anchor="middle" fill="${v ? "#fff" : "var(--ink)"}">${I.id}=${v}</text></g><line x1="${I.x + 28}" x2="${I.x + 36}" y1="${I.y}" y2="${I.y}" stroke="var(--ink)" stroke-width="2.5"/>`; });
    lay.outputs.forEach(O => { const v = vis("out." + O.id) ? E.outs[O.id] : undefined; g += `<line x1="${O.x - 34}" x2="${O.x - 18}" y1="${O.y}" y2="${O.y}" stroke="var(--ink)" stroke-width="2.5"/><circle cx="${O.x}" cy="${O.y}" r="18" fill="${v ? "var(--warm)" : "var(--surface2)"}" stroke="var(--ink2)" stroke-width="2"/><text x="${O.x}" y="${O.y + 6}" font-size="16" font-weight="700" text-anchor="middle" fill="${v ? "#fff" : "var(--ink)"}" font-family="var(--mono)">${v === undefined ? "?" : v}</text><text x="${O.x + 22}" y="${O.y - 24}" font-size="13" text-anchor="end" fill="var(--ink)" font-weight="700">${O.name}</text>`; });
    // 端子（押せる）
    const srcs = lay.inputs.map(i => i.id).concat(lay.gates.map(g => g.id));
    srcs.forEach(id => { const [x, y] = portXY(id), on = BS.sel === id; g += `<g class="port" data-src="${id}" role="button" aria-label="${nodeName(id)}の出力端子"><circle cx="${x}" cy="${y}" r="20" fill="transparent"/><circle cx="${x}" cy="${y}" r="${on ? 9 : 6}" fill="${on ? "var(--info)" : "var(--surface)"}" stroke="var(--info)" stroke-width="2.5"/></g>`; });
    sinks().forEach(k => { const [x, y] = portXY(k), has = !!BS.wires[k]; g += `<g class="port" data-sink="${k}" role="button" aria-label="入力端子 ${k}"><circle cx="${x}" cy="${y}" r="18" fill="transparent"/><rect x="${x - 6}" y="${y - 6}" width="12" height="12" rx="2" fill="${has ? "var(--ink2)" : "var(--surface)"}" stroke="${BS.sel ? "var(--info)" : "var(--ink2)"}" stroke-width="${BS.sel ? 2.5 : 1.5}"/></g>`; });
    bG.innerHTML = g;
    stat("回路：配線", Object.keys(BS.wires).length + " 本"); stat("回路：使ったゲート", usedGates().length + " 個"); stat("回路：ループ", E.loop ? "あり" : "なし");
    bo("msg").textContent = E.loop ? "出力を自分の入力へ戻すループがある。外そう。" : BS.sel ? `${nodeName(BS.sel)} を選択中 → つなぐ先（四角い端子）を押す` : "";
    paintWireTable();
  }
  function paintWireTable() {
    const srcs = L().inputs.map(i => i.id).concat(L().gates.map(g => g.id));
    bo("wires").innerHTML = sinks().map(k => { const [id, n] = k.split("."); const nm = id === "out" ? `出力 ${L().outputs.find(o => o.id === n).name}` : `${nodeName(id)} の入力${+n + 1}`;
      return `<label>${nm} ←<select data-wsink="${k}"><option value="">（なし）</option>${srcs.filter(s => s !== id).map(s => `<option value="${s}" ${BS.wires[k] === s ? "selected" : ""}>${nodeName(s)}</option>`).join("")}</select></label>`; }).join("");
  }
  function wiringChanged() { BS.judged = false; BS.results = []; BS.shown = null; buildSteps(); bRender(); paintRes(); simEvent(meta.id, "operate", { k: "wire", lay: BS.lay, n: Object.keys(BS.wires).length }); }
  bSvg.addEventListener("click", e => {
    const p = e.target.closest("[data-src],[data-sink],[data-tin]"); if (!p || p.tagName === "path") return;
    if (p.dataset.tin) { const k = p.dataset.tin; BS.inVals[k] ^= 1; BS.shown = null; bRender(); simEvent(meta.id, "operate", { k: "in", id: k }); return; }
    if (p.dataset.src) { BS.sel = BS.sel === p.dataset.src ? null : p.dataset.src; bRender(); return; }
    const k = p.dataset.sink;
    if (BS.sel) { if (k.split(".")[0] === BS.sel) { bo("msg").textContent = "ゲートの出力を同じゲートの入力にはつなげない。"; return; } BS.wires[k] = BS.sel; BS.sel = null; wiringChanged(); }
    else if (BS.wires[k]) { delete BS.wires[k]; wiringChanged(); }
  });
  bd.addEventListener("change", e => { const k = e.target.dataset.wsink; if (!k) return; if (e.target.value) BS.wires[k] = e.target.value; else delete BS.wires[k]; wiringChanged(); });
  const HINTS = {
    half: ["C（桁上がり）が 1 になるのは 1＋1 のときだけ＝A と B が両方 1。これはどの基本回路？", "S（和）は「どちらか一方だけが 1」のとき 1。OR だと 1＋1 でも 1 になってしまうので、「両方 1 ではない（NOT(A AND B)）」と AND で組み合わせる。XOR が使えるなら XOR 1つでもよい。"],
    full: ["まず A と B を半加算器と同じように足す（XOR で和、AND で桁上がり）。", "その和と Cin をもう一度 XOR すると S。桁上がりは「A と B が両方 1」または「(A XOR B) と Cin が両方 1」のどちらか → OR でまとめる。"],
  };
  bd.addEventListener("click", e => {
    const a = e.target.closest("[data-a]")?.dataset.a, lay = e.target.closest("[data-lay]")?.dataset.lay;
    if (lay && lay !== BS.lay) { setLay(lay); simEvent(meta.id, "operate", { k: "layout", v: lay }); }
    if (a === "clear") { BS.wires = {}; BS.sel = null; wiringChanged(); }
    if (a === "hint") { MT[BS.lay].hint++; const h = HINTS[BS.lay]; bo("msg").textContent = "ヒント：" + h[Math.min(BS.hint, h.length - 1)]; BS.hint++; simEvent(meta.id, "operate", { k: "hint", lay: BS.lay }); }
    if (a === "answer") { MT[BS.lay].ans = true; BS.wires = { ...L().answer }; BS.sel = null; BS.usedAnswer = true; wiringChanged(); simEvent(meta.id, "operate", { k: "answer", lay: BS.lay }); }
  });
  function setLay(lay) {
    BS.lay = lay; BS.wires = {}; BS.sel = null; BS.hint = 0; BS.usedAnswer = false; BS.inVals = Object.fromEntries(L().inputs.map(i => [i.id, 0]));
    bd.querySelectorAll("[data-lay]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lay === lay));
    bo("title").textContent = `配線して組み立てる：${L().title}`;
    bo("goal").innerHTML = lay === "half" ? `<b>目標</b>：1桁の2進数 A＋B の答えを、2桁の <b>C S</b>（C＝桁上がり、S＝和）で出す。<span class="mono">0＋0＝00, 0＋1＝01, 1＋0＝01, 1＋1＝10</span>。使わないゲートがあってもよい。`
      : `<b>目標</b>：A＋B＋Cin（下の桁からの繰り上がり）を、2桁の <b>Cout S</b> で出す。例 <span class="mono">1＋1＋1＝11</span>。これを桁の数だけつなげると何桁の足し算でもできる。`;
    wiringChanged();
  }
  // テスト（観察）：すべての入力の組み合わせを順に流す
  const bStage = createStage(bo("obs"), { reset() { BS.results = []; BS.shown = null; bF.innerHTML = ""; bRender(); paintRes(); }, steps: [] });
  destroyers.push(() => bStage.destroy());
  const combos = () => { const ids = L().inputs.map(i => i.id), n = ids.length; return Array.from({ length: 2 ** n }, (_, v) => Object.fromEntries(ids.map((id, j) => [id, (v >> (n - 1 - j)) & 1]))); };
  function testOne(v) { const E = evaluate(v), ex = L().expect(v); return { v, got: E.outs, ex, ok: !E.loop && Object.keys(ex).every(k => E.outs[k] === ex[k]) }; }
  async function bFlow(st) {
    const E = evaluate(BS.inVals), maxL = Math.max(0, ...Object.values(E.lvl));
    BS.shown = new Set(L().inputs.map(i => i.id)); bRender();
    for (let lv = 0; lv <= maxL; lv++) {
      const paths = [...bW.querySelectorAll("path")].filter(p => E.lvl[p.dataset.src] === lv && E.vals[p.dataset.src] !== undefined);
      if (!paths.length) continue;
      bF.innerHTML = paths.map(p => `<g>${dot(E.vals[p.dataset.src])}</g>`).join(""); const ds = [...bF.children];
      await tween(420, p => paths.forEach((pa, i) => { const len = pa.getTotalLength(), pt = pa.getPointAtLength(len * p); ds[i].setAttribute("transform", `translate(${pt.x} ${pt.y})`); }), st);
      bF.innerHTML = "";
      L().gates.forEach(g => { if (E.lvl[g.id] === lv + 1) BS.shown.add(g.id); });
      paths.forEach(p => { if (p.dataset.sink.startsWith("out.")) BS.shown.add(p.dataset.sink); });
      bRender();
    }
    BS.shown = null; bRender();
  }
  function buildSteps() {
    const steps = combos().map((v, i) => ({
      label: `テスト ${i + 1}：${Object.entries(v).map(([k, x]) => `${k}=${x}`).join(", ")} を入れて、出力が正しいか確かめる`,
      run: async st => { BS.inVals = { ...v }; await bFlow(st); BS.results[i] = testOne(v); paintRes(); },
      snap: () => { BS.inVals = { ...v }; BS.shown = null; BS.results = combos().slice(0, i + 1).map(testOne); bRender(); paintRes(); },
    }));
    bStage.setSteps(steps);
  }
  let onPass = null;
  function paintRes() {
    const all = combos(), R = BS.results, outs = L().outputs.map(o => o.id);
    const done = all.every((_, i) => R[i]), pass = done && R.every(r => r.ok);
    stat("テストした組み合わせ", `${all.filter((_, i) => R[i]).length}/${all.length}`); stat("正しい出力の行", all.filter((_, i) => R[i] && R[i].ok).length + " 行");
    bo("res").innerHTML = `<table class="lg-tt" style="margin-top:6px"><tr>${L().inputs.map(i => `<th>${i.id}</th>`).join("")}${outs.map((o, j) => `<th class="${j ? "" : "sep"}">正しい ${o}</th>`).join("")}${outs.map((o, j) => `<th class="${j ? "" : "sep"}">回路の ${o}</th>`).join("")}<th class="sep">判定</th></tr>
      ${all.map((v, i) => { const r = R[i]; return `<tr>${Object.values(v).map(x => `<td>${x}</td>`).join("")}${outs.map((o, j) => `<td class="${j ? "" : "sep "}${L().expect(v)[o] ? "v1" : ""}">${L().expect(v)[o]}</td>`).join("")}${outs.map((o, j) => `<td class="${j ? "" : "sep "}${r && r.got[o] ? "v1" : ""}">${r ? (r.got[o] === undefined ? "?" : r.got[o]) : "・"}</td>`).join("")}<td class="sep">${r ? (r.ok ? "✓" : "✗") : ""}</td></tr>`; }).join("")}</table>
      ${done ? `<div class="callout ${pass ? "ok" : "ng"}">${pass ? `全部の行で正しい！ ${L().title}の完成。${BS.usedAnswer ? "（答えの配線を見て完成。自分でも配線し直してみよう）" : ""}` : "✗ の行がある。どのゲートの出力が期待とちがうかを、配線の色（1＝オレンジ）でたどって直そう。"}</div>` : `<p class="muted" style="font-size:12.5px;margin:4px 0 0">▶ でテストを流すと、入力のすべての組み合わせを順に試して表が埋まる。</p>`}`;
    const mood = done ? (pass ? "happy" : "sad") : "normal";
    const nc = char("alu", { size: 46, mood, title: "ケイサン" }); bo("aluRow").replaceChild(nc, bo("aluRow").firstElementChild);
    if (done && !BS.judged && !msHost.hidden) { BS.judged = true; judgeMission(pass); }
    if (pass) { if (!BS.passed[BS.lay]) simEvent(meta.id, "operate", { k: "pass", lay: BS.lay }); BS.passed[BS.lay] = true; if (onPass) { const f = onPass; onPass = null; f(BS.lay); } }
  }
  // ---- ミッション（条件変更の段階で表示）：自力で・少ない部品で組む ----
  const msHost = document.createElement("div"); msHost.hidden = true; bd.after(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "half", title: "省部品の半加算器", goal: "テストで全行 ✓ になったら採点。<b>使ったゲートが少ないほど高得点</b>（2個で満点）。ヒント1回 −15点、✗ が出たテスト1回 −10点、答えを見たら 0点。", stars: [55, 80, 100] },
    { id: "noxor", title: "XORなしの半加算器", goal: "<b>XOR を使わずに</b>（AND・OR・NOT だけで）半加算器を完成させる。減点は上と同じ。", stars: [55, 80, 100] },
    { id: "full", title: "全加算器を自力で", goal: "「全加算器（挑戦）」を完成させる。減点は上と同じ。", stars: [55, 80, 100] },
  ]);
  const MT = { half: { hint: 0, fail: 0, ans: false }, full: { hint: 0, fail: 0, ans: false } };
  function usedGates() { // 出力から配線をさかのぼって、実際に使われているゲート
    const used = new Set(), st = L().outputs.map(o => BS.wires["out." + o.id]).filter(Boolean);
    while (st.length) { const id = st.pop(); const g = L().gates.find(x => x.id === id); if (!g || used.has(id)) continue; used.add(id); for (let k = 0; k < GATE[g.t].n; k++) { const s = BS.wires[`${id}.${k}`]; if (s) st.push(s); } }
    return [...used].map(id => L().gates.find(x => x.id === id).t);
  }
  function judgeMission(pass) {
    const m = MT[BS.lay];
    if (!pass) { m.fail++; return; }
    const pen = 15 * m.hint + 10 * m.fail, det = `ヒント${m.hint}回・✗${m.fail}回`;
    if (BS.lay === "full") return MS.report("full", m.ans ? 0 : 100 - pen, m.ans ? "答えを見た" : det);
    const ts = usedGates(), n = ts.length, base = n <= 2 ? 100 : n === 3 ? 85 : 70;
    MS.report("half", m.ans ? 0 : base - pen, m.ans ? "答えを見た" : `ゲート${n}個（${ts.join("・")}）・${det}`);
    if (!ts.includes("XOR")) MS.report("noxor", m.ans ? 0 : 100 - pen, m.ans ? "答えを見た" : `ゲート${n}個・${det}`);
  }

  note(left, "論理回路の図記号は ANSI（MIL）形式。実際の回路では 0/1 は電圧の低い・高いで、信号はほぼ一瞬で伝わります。玉が順に動くのは「入力が決まる→ゲートの出力が決まる→次のゲートへ」という因果の順番を見せるためです。キャラ（ケイサン）の表情はテスト結果を表すだけで、回路の一部ではありません。");

  // =========================================================
  // 学習サイクル
  // =========================================================
  const flow = document.createElement("div"); right.appendChild(flow);
  (async () => {
    guide(flow, "コンピュータの計算は、0/1 を入れると 0/1 を出す小さな回路（論理回路）の組み合わせでできている。まず予測しよう。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "A＝1, B＝1 を入れたとき、AND・OR・XOR の出力の組み合わせは？",
      choices: ["AND 1・OR 1・XOR 1", "AND 1・OR 1・XOR 0", "AND 1・OR 0・XOR 0", "AND 0・OR 1・XOR 1"], answer: 1, k: ["k-logic-and-or-not", "k-logic-xor"] };
    await ask(flow, P1);
    predicted = true; pgMsg.textContent = ""; setCyc(1);
    guide(flow, "操作：基本回路の実験台で A・B を押して、4つの回路のランプがどう変わるか試そう。そのあと ▶（またはコマ送り ▶|）で、4通りの入力を順に流して真理値表を完成させよう。");
    pgStage.setSteps(pgSteps());
    await waitPlay(pgStage, () => setCyc(2)); setCyc(3);
    revealPredict(flow, P1, "AND（論理積）は両方 1 のときだけ 1、OR（論理和）はどちらか一方でも 1 なら 1、XOR（排他的論理和）は<b>2つが異なるとき</b>だけ 1。だから 1・1 では AND＝1、OR＝1、XOR＝0。");
    await ask(flow, { simId: meta.id, type: "reason", q: "真理値表を見ると、XOR と OR の出力がちがうのはどの行？ それはなぜ？",
      choices: ["A＝0, B＝0 の行。XOR は 0 を反転するから", "A＝1, B＝1 の行。XOR は「2つが異なるとき 1」なので、両方 1 だと 0 になるから", "A＝0, B＝1 の行。XOR は B を無視するから", "ちがう行はない。XOR と OR は同じ回路だから"], answer: 1,
      why: "OR は「少なくとも一方が 1」、XOR は「ちょうど一方だけが 1」。両方 1 の行だけ結果が分かれる。これが「1＋1 の和の桁は 0」と同じ形になっている。", k: ["k-logic-xor", "k-logic-truth-table"] });
    setCyc(4);
    await ask(flow, { simId: meta.id, type: "explain", q: "1桁の2進数の足し算 A＋B（0＋0＝00, 0＋1＝01, 1＋0＝01, 1＋1＝10）で、桁上がり C を AND 回路で作れる根拠は？",
      choices: ["桁上がりが 1 になるのは 1＋1 のときだけで、それは「A と B が両方 1」＝AND の真理値表と一致するから", "AND は足し算の記号だから", "桁上がりは A と B のどちらかが 1 なら起きるから", "AND は出力が2つあるから"], answer: 0,
      why: "真理値表どうしを比べる。C の列は 0,0,0,1 で AND と同じ。和 S の列は 0,1,1,0 で XOR と同じ（AND・OR・NOT だけなら「(A OR B) AND NOT(A AND B)」でも作れる）。", k: ["k-logic-half-adder"] });
    setCyc(5); msHost.hidden = false;
    guide(flow, "条件を変えて再実験：「配線して組み立てる」で <b>半加算器</b> を自分で配線して組み立てよう。▶ でテストを流し、全部の行が ✓ になれば完成。わからないときは「ヒント」、それでも難しければ「答えの配線を見る」。");
    if (!BS.passed.half) await new Promise(res => { const h = lay => { if (lay === "half") res(); else onPass = h; }; onPass = h; });
    guide(flow, "半加算器が完成！ 余裕があれば「全加算器（挑戦）」に切り替えて、下の桁からの繰り上がり Cin も足せる回路を組もう。", "happy");
    await ask(flow, { simId: meta.id, type: "apply", q: "全加算器に A＝1, B＝0, 下の桁からの繰り上がり Cin＝1 を入れた。出力 S（和）と Cout（桁上がり）は？",
      choices: ["S＝0, Cout＝1", "S＝1, Cout＝0", "S＝1, Cout＝1", "S＝0, Cout＝0"], answer: 0,
      why: "1＋0＋1＝2＝10（2）。和の桁 S＝0、桁上がり Cout＝1。全加算器の S＝(A XOR B) XOR Cin＝1 XOR 1＝0、Cout＝(A AND B) OR ((A XOR B) AND Cin)＝0 OR 1＝1。", k: ["k-logic-full-adder"] });
    setCyc(6);
    await ask(flow, { simId: meta.id, type: "apply", q: "A と B を AND に入れ、その出力を NOT に通した回路（Z ＝ NOT(A AND B)）がある。Z＝0 になるのはどの入力のとき？",
      choices: ["A＝0, B＝0", "A＝0, B＝1", "A＝1, B＝0", "A＝1, B＝1"], answer: 3,
      why: "途中の値を順に求める。A AND B が 1 になるのは A＝1, B＝1 のときだけ。それを NOT で反転するので、Z＝0 になるのもそのときだけ（他の3通りは Z＝1）。このように途中の配線の値を書き込みながら真理値表を作る。", k: ["k-logic-combination", "k-logic-truth-table"] });
    setCyc(7);
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題・応用</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-logic-truth-table">真理値表の問題</a><a class="btn sm ghost" href="#/practice/k/k-logic-combination">回路の組み合わせの問題</a><a class="btn sm ghost" href="#/practice/k/k-logic-half-adder">半加算器・全加算器の問題</a></div>`;
    flow.appendChild(rel); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  pgRender(2); setLay("half");
  return { destroy() { destroyers.forEach(f => f()); } };
}
function waitPlay(stage, onStart) {
  return new Promise(res => { const t = setInterval(() => { if (!stage.el.isConnected) return clearInterval(t); if (stage.i > 0 && onStart) onStart(); if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(t); res(); } }, 250); });
}

/* knowledge ids（知識DB統合用）
 k-logic-and-or-not   : AND（論理積）・OR（論理和）・NOT（否定）の動作と図記号〔textbook: k-logic-circuit, k-and, k-or, k-not〕
 k-logic-xor          : XOR（排他的論理和）＝2つが異なるとき 1〔k-xor〕
 k-logic-truth-table  : 真理値表（すべての入力の組み合わせと出力）〔k-truth-table〕
 k-logic-combination  : 組み合わせ回路の出力を途中の値から順に求める〔k-circuit-combination〕
 k-logic-half-adder   : 半加算器（C＝A AND B、S＝A XOR B ＝ (A OR B) AND NOT(A AND B)）〔k-half-adder〕
 k-logic-full-adder   : 全加算器（下の桁からの繰り上がりも足す。半加算器2つ＋OR）〔テキスト「知っておこう」〕
*/
