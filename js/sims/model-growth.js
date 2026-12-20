// 数式モデルと時間変化：「次の値 ＝ 今の値 ＋ 増加分」を表計算のように1行ずつ計算する（複利・人口・感染の広がり）。
// あわせて、モデルの分類（静的／動的・確定的／動的・確率的、連続型／離散型）とモデル化の手順を確かめる。
import { createStage, tween } from "../core/stage.js";
import { stat } from "../core/hud.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";

export const meta = {
  id: "model-growth", title: "数式モデルで時間変化を計算する：複利・人口・感染の広がり", unit: { major: "モデル化とシミュレーション", middle: "数理モデルと表計算によるシミュレーション" },
  knowledge: ["k-model-mathematical", "k-recurrence-model", "k-compound-interest", "k-spreadsheet-simulation", "k-absolute-reference", "k-relative-reference", "k-model-static", "k-model-dynamic", "k-model-deterministic", "k-model-stochastic", "k-sim-continuous", "k-sim-discrete", "k-modeling-steps"], level: 1, threeD: false,
  summary: "「次の値 ＝ 今の値 ＋ 増加分」という式を、表計算のように1行ずつ計算して時間変化を追う。増え方が加速する理由、止まる理由を式から説明し、モデルの分類とモデル化の手順も確かめる。",
};

const NS = "http://www.w3.org/2000/svg";
const r1 = v => Math.round(v * 10) / 10;
const PRESETS = {
  bank: {
    name: "預金（複利）", t: "年", n: 10, unit: "万円", valName: "残高", incName: "利息",
    params: [{ k: "p0", label: "元金", min: 10, max: 200, step: 10, v: 100, f: v => v + "万円", cell: "A3" }, { k: "rate", label: "年利", min: 0, max: 10, step: 0.5, v: 5, f: v => v + "%", cell: "B3" }],
    inc: (p, cur) => cur * p.rate / 100, init: p => p.p0,
    fC: "=B6*B$3", fB: "=B6+C7", calc: (p, cur) => `${r1(cur)} × ${p.rate / 100}`,
    simple: p => k => p.p0 + p.p0 * p.rate / 100 * k,
  },
  pop: {
    name: "町の人口", t: "年", n: 20, unit: "人", valName: "人口", incName: "増減",
    params: [{ k: "p0", label: "最初の人口", min: 1000, max: 20000, step: 1000, v: 10000, f: v => v.toLocaleString() + "人", cell: "A3" }, { k: "rate", label: "増減率（1年あたり）", min: -5, max: 5, step: 0.5, v: -2, f: v => (v > 0 ? "+" : "") + v + "%", cell: "B3" }],
    inc: (p, cur) => cur * p.rate / 100, init: p => p.p0,
    fC: "=B6*B$3", fB: "=B6+C7", calc: (p, cur) => `${r1(cur)} × (${p.rate / 100})`,
  },
  inf: {
    name: "感染の広がり", t: "日", n: 20, unit: "人", valName: "感染者", incName: "新たな感染者",
    params: [{ k: "N", label: "全体の人数", min: 200, max: 2000, step: 100, v: 1000, f: v => v + "人", cell: "A3" }, { k: "rate", label: "感染率（1日あたり）", min: 0.1, max: 1, step: 0.1, v: 0.5, f: v => v.toFixed(1), cell: "B3" }, { k: "i0", label: "最初の感染者", min: 1, max: 50, step: 1, v: 5, f: v => v + "人", cell: "C3" }],
    inc: (p, cur) => p.rate * cur * (p.N - cur) / p.N, init: p => p.i0,
    fC: "=B$3*B6*($A$3-B6)/$A$3", fB: "=B6+C7", calc: (p, cur) => `${p.rate} × ${r1(cur)} × (${p.N} − ${r1(cur)}) ÷ ${p.N}`,
  },
};
export function series(key, p) { const P = PRESETS[key]; const v = [P.init(p)], inc = [null]; for (let k = 1; k <= P.n; k++) { const d = P.inc(p, v[k - 1]); inc.push(d); v.push(v[k - 1] + d); } return { v, inc }; }

export function mount(el, ctx = {}) {
  const st = { key: "bank", p: {}, cmp: false };
  const setP = () => { st.p = {}; PRESETS[st.key].params.forEach(q => st.p[q.k] = q.v); };
  setP();
  let cycIdx = 0, S = series(st.key, st.p), shown = 0;
  el.innerHTML = `<div class="eyebrow">体験 · モデル化とシミュレーション</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el); const setCyc = i => { if (i > cycIdx) { cycIdx = i; cyc.set(i); } };
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); left.style.minWidth = right.style.minWidth = "0"; grid.append(left, right);

  // ---- グラフ ----
  const W = 640, H = 300, GX = 64, GY = 24, GW = W - GX - 20, GH = H - GY - 40;
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  cv.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="時間とともに変わる値のグラフ"><g class="ax"></g><g class="bars"></g><g class="act"></g></svg>`;
  const svg = cv.querySelector("svg"), gAx = svg.querySelector(".ax"), gB = svg.querySelector(".bars"), gAct = svg.querySelector(".act");
  const calcer = char("alu", { size: 54, title: "計算係" }); const cg = document.createElementNS(NS, "g"); cg.appendChild(calcer); calcer.setAttribute("x", -27); calcer.setAttribute("y", -58); gAct.appendChild(cg); cg.style.opacity = 0;
  const ymax = () => { let m = Math.max(...S.v); if (st.cmp && PRESETS[st.key].simple) m = Math.max(m, PRESETS[st.key].simple(st.p)(PRESETS[st.key].n)); return niceMax(m * 1.08); };
  const XB = k => GX + (k + 0.5) * GW / (PRESETS[st.key].n + 1), BW = () => GW / (PRESETS[st.key].n + 1) * 0.66, YV = v => GY + GH - Math.max(0, v) / ymax() * GH;
  function axes() {
    const P = PRESETS[st.key], m = ymax(); let s = "";
    for (let i = 0; i <= 4; i++) { const v = m * i / 4, y = YV(v); s += `<line x1="${GX}" x2="${W - 20}" y1="${y}" y2="${y}" stroke="var(--line)" ${i ? 'stroke-dasharray="2 4"' : ""}/><text x="${GX - 6}" y="${y + 4}" font-size="12" text-anchor="end" fill="var(--ink2)">${fmtN(v)}</text>`; }
    for (let k = 0; k <= P.n; k++) if (P.n <= 10 || k % 2 === 0) s += `<text x="${XB(k)}" y="${GY + GH + 16}" font-size="12" text-anchor="middle" fill="var(--ink2)">${k}</text>`;
    s += `<text x="${W - 20}" y="${H - 4}" font-size="12" text-anchor="end" fill="var(--ink2)">経過（${P.t}）</text><text x="6" y="14" font-size="12" fill="var(--ink2)">${P.valName}（${P.unit}）</text>`;
    gAx.innerHTML = s;
  }
  function bars(k, grow = 1) {
    const P = PRESETS[st.key]; let s = "";
    for (let i = 0; i <= k; i++) {
      const v = i === k ? S.v[i - 1 >= 0 ? i - 1 : 0] + (S.v[i] - S.v[Math.max(0, i - 1)]) * grow : S.v[i];
      const base = i ? S.v[i - 1] : S.v[0];
      s += `<rect x="${XB(i) - BW() / 2}" y="${YV(Math.max(v, 0))}" width="${BW()}" height="${GY + GH - YV(Math.max(v, 0))}" fill="var(--accent)" opacity="${i === k ? 1 : .75}"/>`;
      if (i > 0 && S.inc[i] > 0 && (i < k || grow >= 1)) s += `<rect x="${XB(i) - BW() / 2}" y="${YV(S.v[i])}" width="${BW()}" height="${Math.max(0, YV(base) - YV(S.v[i]))}" fill="var(--warm)"/>`;
      if (i > 0 && S.inc[i] < 0 && (i < k || grow >= 1)) s += `<rect x="${XB(i) - BW() / 2}" y="${YV(base)}" width="${BW()}" height="${Math.max(0, YV(S.v[i]) - YV(base))}" fill="none" stroke="var(--warm)" stroke-width="2" stroke-dasharray="4 3"/>`;
    }
    if (st.cmp && P.simple && k > 0) { const f = P.simple(st.p); s += `<polyline fill="none" stroke="var(--info)" stroke-width="2.5" stroke-dasharray="6 4" points="${Array.from({ length: k + 1 }, (_, i) => `${XB(i)},${YV(f(i))}`).join(" ")}"/><text x="${XB(k) + 6}" y="${YV(f(k)) + 14}" font-size="12" fill="var(--info)">単利</text>`; }
    if (k > 0) s += `<text x="${XB(k)}" y="${YV(Math.max(S.v[k], 0)) - 8}" font-size="13" text-anchor="middle" font-weight="700" fill="var(--ink)">${fmtN(S.v[k])}</text>`;
    gB.innerHTML = s;
  }

  // ---- 表計算風の表 ----
  const sheet = document.createElement("div"); sheet.className = "panel"; sheet.style.marginTop = "var(--gap)"; left.appendChild(sheet);
  const style = document.createElement("style");
  style.textContent = `.gs{border-collapse:collapse;font-size:13.5px;width:100%;font-family:var(--mono)}.gs th,.gs td{border:1px solid var(--line);padding:3px 6px;text-align:right}.gs th{background:var(--surface2);color:var(--ink2);font-weight:400;text-align:center}.gs td.l{text-align:left;font-family:var(--font)}.gs tr.cur td{background:var(--hl)}.gs .ph{color:var(--ink2)}`;
  sheet.appendChild(style);
  const sheetHead = document.createElement("div"); sheet.appendChild(sheetHead);
  const scroller = document.createElement("div"); scroller.style.cssText = "max-height:440px;overflow:auto;margin-top:6px"; sheet.appendChild(scroller);
  function drawSheet(k) {
    const P = PRESETS[st.key];
    sheetHead.innerHTML = `<div class="eyebrow">表計算で同じ計算をすると</div>
      <div class="row" style="font-size:13.5px;gap:14px">${P.params.map(q => `<span><span class="tag">${q.cell}</span> ${q.label} = <b class="mono">${q.k === "rate" && st.key !== "inf" ? st.p.rate / 100 : st.p[q.k]}</b></span>`).join("")}</div>
      <p style="margin:.4em 0 0;font-size:13.5px">C7（${P.incName}）：<code class="mono">${P.fC}</code>　B7（${P.valName}）：<code class="mono">${P.fB}</code>　→ 7行目を下の行へコピー（オートフィル）</p>`;
    let s = `<table class="gs"><thead><tr><th></th><th>A</th><th>B</th><th>C</th></tr><tr><th>5</th><td class="l">${P.t}</td><td class="l">${P.valName}</td><td class="l">${P.incName}</td></tr></thead><tbody>`;
    for (let i = 0; i <= P.n; i++) {
      const row = 6 + i;
      s += `<tr class="${i === k && k > 0 ? "cur" : ""}"><th>${row}</th><td>${i}</td>${i <= k ? `<td>${fmtN(S.v[i])}</td><td>${i ? fmtN(S.inc[i]) : ""}</td>` : `<td class="ph">${i === 0 ? "" : ""}</td><td class="ph"></td>`}</tr>`;
    }
    scroller.innerHTML = s + "</tbody></table>";
    const cur = scroller.querySelector("tr.cur"); if (cur) scroller.scrollTop = Math.max(0, cur.offsetTop - 120);
  }

  const num = document.createElement("div"); num.className = "callout"; num.setAttribute("aria-live", "polite"); left.insertBefore(num, sheet);
  function info(k) {
    const P = PRESETS[st.key];
    if (k === 0) { num.innerHTML = `${P.t}0：${P.valName} <b>${fmtN(S.v[0])}${P.unit}</b>（はじめの値）。▶ で1${P.t}ずつ計算を進めよう。`; return; }
    num.innerHTML = `<b>${k}${P.t}目</b>：${P.incName} ＝ <span class="mono">${P.calc(st.p, S.v[k - 1])} ＝ ${fmtN(S.inc[k])}</span><br>
      ${P.valName} ＝ 前の${P.valName} ＋ ${P.incName} ＝ <span class="mono">${fmtN(S.v[k - 1])} ＋ ${fmtN(S.inc[k])} ＝ <b>${fmtN(S.v[k])}</b></span>${st.cmp && P.simple ? `<br><span style="color:var(--info)">単利なら ${fmtN(P.simple(st.p)(k))}（毎年 元金×年利 ＝ ${fmtN(st.p.p0 * st.p.rate / 100)} ずつ）</span>` : ""}`;
  }
  function hudG(k) {
    const P = PRESETS[st.key];
    stat("経過", k + " / " + P.n + " " + P.t); stat("計算した行", k + " 行");
    stat("現在の値", fmtN(S.v[k]) + " " + P.unit); stat("今回の増加分", k ? fmtN(S.inc[k]) + " " + P.unit : "—");
    stat("はじめからの変化", (S.v[k] - S.v[0] >= 0 ? "+" : "") + fmtN(S.v[k] - S.v[0]) + " " + P.unit);
    stat("倍率（はじめ比）", S.v[0] ? "×" + (S.v[k] / S.v[0]).toFixed(3) : "—");
  }
  function draw(k) { shown = k; axes(); bars(k); drawSheet(k); info(k); hudG(k); }

  // ---- stage ----
  const obs = document.createElement("div"); left.insertBefore(obs, num);
  const stage = createStage(obs, { reset() { cg.style.opacity = 0; draw(0); }, steps: [], onStep(i) { if (i > 0) setCyc(2); } });
  function buildSteps() {
    const P = PRESETS[st.key];
    return Array.from({ length: P.n }, (_, j) => {
      const k = j + 1;
      return {
        label: `${k}${P.t}目：前の値から次の値を計算`,
        run: async () => {
          draw(k - 1); cg.style.opacity = 1;
          const x0 = XB(k - 1), y0 = YV(Math.max(S.v[k - 1], 0)) - 4, x1 = XB(k);
          await tween(380, p => cg.setAttribute("transform", `translate(${x0} ${y0 - 10 * Math.sin(p * Math.PI)})`), stage);
          info(k); drawSheet(k); bars(k - 1);
          await tween(420, p => cg.setAttribute("transform", `translate(${x0 + (x1 - x0) * p} ${y0 - 26 * Math.sin(p * Math.PI)})`), stage);
          await tween(520, p => { bars(k, p); }, stage);
          draw(k); cg.setAttribute("transform", `translate(${x1} ${YV(Math.max(S.v[k], 0)) - 22})`);
        },
        snap: () => { draw(k); cg.style.opacity = 1; cg.setAttribute("transform", `translate(${XB(k)} ${YV(Math.max(S.v[k], 0)) - 22})`); },
      };
    });
  }

  const leg = legend(["alu"]); leg.querySelector(".lg span").innerHTML = "<b>計算係</b> … 前の値（左の棒）を読み、式で増加分（橙の部分）を計算して、次の値（右の棒）を書く。表計算の1行分の計算を表す";
  left.appendChild(leg);
  note(left, "ここでは1年（1日）ごとに、とびとびに計算しています。感染のモデルは「新たな感染者 ＝ 感染率 × 感染者 × 未感染者の割合」とした簡単なもので、回復や対策は入れていません。人数も小数のまま計算しています。乱数を使わないので、同じ条件なら何度計算しても同じ結果（確定的モデル）になります。");

  // ---- controls ----
  const ctl = document.createElement("div"); ctl.className = "panel"; ctl.style.marginTop = "var(--gap)"; left.insertBefore(ctl, leg);
  function drawCtl() {
    const P = PRESETS[st.key];
    ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
      <div class="seg" role="group" aria-label="題材" style="flex-wrap:wrap">${Object.entries(PRESETS).map(([k, q]) => `<button data-key="${k}" aria-pressed="${k === st.key}">${q.name}</button>`).join("")}</div>
      ${P.params.map(q => `<label class="field">${q.label}（<span class="mono">${q.cell}</span>）：<b data-o="${q.k}">${q.f(st.p[q.k])}</b><input type="range" min="${q.min}" max="${q.max}" step="${q.step}" value="${st.p[q.k]}" data-k="${q.k}" aria-label="${q.label}"></label>`).join("")}
      ${P.simple ? `<label class="row" style="min-height:44px"><input type="checkbox" data-a="cmp" ${st.cmp ? "checked" : ""} style="width:22px;height:22px"> 単利（毎年 元金×年利 だけ増える）と比べる</label>` : ""}
      <p class="muted" style="font-size:12.5px;margin:.3em 0 0">条件を変えると、グラフと表は最後まで計算した状態になる。▶ で最初から1つずつ見直せる。</p>`;
  }
  ctl.addEventListener("input", e => {
    const k = e.target.dataset.k; if (!k) return; st.p[k] = +e.target.value;
    ctl.querySelector(`[data-o="${k}"]`).textContent = PRESETS[st.key].params.find(q => q.k === k).f(st.p[k]);
    recompute(true); simEvent(meta.id, "operate", { k, v: st.p[k] });
  });
  ctl.addEventListener("change", e => { if (e.target.dataset.a === "cmp") { st.cmp = e.target.checked; recompute(true); simEvent(meta.id, "operate", { k: "cmp" }); } });
  ctl.addEventListener("click", e => {
    const b = e.target.closest("[data-key]"); if (!b || b.dataset.key === st.key) return;
    st.key = b.dataset.key; setP(); st.cmp = false; drawCtl(); recompute(cycIdx >= 3); simEvent(meta.id, "operate", { k: "preset", v: st.key }); if (cycIdx >= 5) setCyc(5);
  });
  function recompute(full) {
    S = series(st.key, st.p); stage.setSteps(buildSteps());
    if (full && cycIdx >= 3) { draw(PRESETS[st.key].n); cg.style.opacity = 0; } else draw(0);
  }

  // ---- ミッション（条件変更の段階で出す）：答えを入れてから計算で確かめる。出題中は条件パネルを止める ----
  const msHost = document.createElement("div"); msHost.hidden = true; msHost.style.marginTop = "var(--gap)"; ctl.after(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "cmp", title: "複利を見積もれ", goal: "出された条件の<b>n年後の残高</b>を、計算せずに見積もって入力 → 計算で確かめる。誤差1%ごとに−5点。単利のつもりだと大きくずれる。", stars: [60, 85, 95] },
    { id: "half", title: "人口が半分になる年", goal: "毎年同じ率で減る町。人口が<b>はじめの半分を下回るのは何年目</b>？ 1年ずれるごとに−25点。", stars: [50, 75, 100] },
  ]);
  const msUi = document.createElement("div"); msUi.style.marginTop = "6px";
  msUi.innerHTML = `<div class="row" style="gap:6px"><button class="btn sm" data-m="cmp" style="min-height:44px">「複利を見積もれ」の問題を出す</button><button class="btn sm" data-m="half" style="min-height:44px">「半分になる年」の問題を出す</button></div><div data-mi="q" aria-live="polite"></div>`;
  msHost.appendChild(msUi);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  let msQ = null;
  msUi.addEventListener("click", e => {
    const m = e.target.closest("[data-m]")?.dataset.m, qb = msUi.querySelector('[data-mi="q"]');
    if (m) {
      if (m === "cmp") { const p0 = pick([50, 100, 150, 200]), rate = pick([3, 4, 5, 6, 8, 10]), n = pick([6, 7, 8, 9, 10]); msQ = { m, key: "bank", p: { p0, rate }, n, ans: series("bank", { p0, rate }).v[n] };
        qb.innerHTML = `<p style="margin:.5em 0">元金 <b>${p0}万円</b>・年利 <b>${rate}%</b>（複利）。<b>${n}年後</b>の残高は？</p>`; }
      else { const rate = pick([-3.5, -4, -4.5, -5]), p0 = 10000, v = series("pop", { p0, rate }).v; msQ = { m, key: "pop", p: { p0, rate }, n: v.findIndex(x => x < p0 / 2), ans: v.findIndex(x => x < p0 / 2) };
        qb.innerHTML = `<p style="margin:.5em 0">人口10000人の町が毎年 <b>${-rate}%</b> ずつ減る。人口が5000人を下回るのは<b>何年目</b>？</p>`; }
      qb.insertAdjacentHTML("beforeend", `<div class="row" style="gap:6px"><input type="number" data-mi="v" style="width:8em;min-height:44px" aria-label="答え"> ${m === "cmp" ? "万円" : "年目"} <button class="btn sm" data-mi="go" style="min-height:44px">計算して確かめる</button><button class="btn sm ghost" data-mi="cancel" style="min-height:44px">やめる</button></div><p class="muted" style="font-size:12.5px">出題中は条件パネルが止まります。</p>`);
      ctl.inert = true; ctl.style.opacity = .5; return;
    }
    if (e.target.closest('[data-mi="cancel"]')) { msQ = null; ctl.inert = false; ctl.style.opacity = ""; qb.innerHTML = ""; return; }
    if (!e.target.closest('[data-mi="go"]') || !msQ) return;
    const v = +msUi.querySelector('[data-mi="v"]').value; if (!isFinite(v) || msUi.querySelector('[data-mi="v"]').value === "") return;
    const q = msQ; msQ = null; ctl.inert = false; ctl.style.opacity = "";
    st.key = q.key; setP(); Object.assign(st.p, q.p); st.cmp = false; drawCtl(); recompute(true);
    let sc, det;
    if (q.m === "cmp") { const err = Math.abs(v - q.ans) / q.ans; sc = Math.round(100 - 500 * err); det = `答え ${fmtN(q.ans)}万円・予想 ${fmtN(v)}（誤差 ${(err * 100).toFixed(1)}%）`; }
    else { sc = 100 - 25 * Math.abs(Math.round(v) - q.ans); det = `${-q.p.rate}%減：答え ${q.ans}年目・予想 ${Math.round(v)}年目`; }
    qb.innerHTML = `<div class="callout">${det}。グラフと表で確かめよう。</div>`;
    MS.report(q.m, Math.max(0, sc), det); simEvent(meta.id, "operate", { k: "mission", m: q.m });
  });

  // ---- 分類ラボ・手順（応用で使う）----
  const CLS = [
    { t: "教室の机の配置図", a: 0 }, { t: "毎月同じ額ずつ貯金したときの残高の変化", a: 1 }, { t: "文化祭のくじ引きで当たりが出る回数", a: 2 },
    { t: "一定の速さで走る電車の、時間と位置", a: 1 }, { t: "駅の券売機に並ぶ人数の変化（客は不規則に来る）", a: 2 }, { t: "この体験の複利の計算", a: 1 },
  ];
  const CLN = ["静的", "動的・確定的", "動的・確率的"];
  function classLab(host) {
    return new Promise(res => {
      const box = document.createElement("div"); box.className = "panel fade-in";
      box.innerHTML = `<div class="eyebrow">分類ラボ</div><p style="margin:.2em 0 .5em">それぞれのモデルを分類しよう。<br><span class="muted" style="font-size:13px">静的＝時間の経過が影響しない ／ 確定的＝変動する要素がなく結果が1つ ／ 確率的＝変動する要素があり結果が1つに定まらない</span></p>
        ${CLS.map((c, i) => `<div style="border-top:1px solid var(--line);padding:8px 0" data-i="${i}"><div style="margin-bottom:4px">${c.t}</div><div class="seg" style="flex-wrap:wrap">${CLN.map((n, j) => `<button data-j="${j}" aria-pressed="false">${n}</button>`).join("")}</div><div class="fb" style="font-size:13px"></div></div>`).join("")}`;
      let done = 0;
      box.addEventListener("click", e => {
        const b = e.target.closest("button[data-j]"); if (!b) return; const row = b.closest("[data-i]"); if (row.dataset.ok) return;
        const c = CLS[+row.dataset.i], j = +b.dataset.j; row.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
        const fb = row.querySelector(".fb");
        if (j === c.a) { row.dataset.ok = 1; fb.innerHTML = `<span style="color:var(--ok)">○ ${CLN[c.a]}</span>`; done++; simEvent(meta.id, "operate", { k: "classify", ok: true }); if (done === CLS.length) res(); }
        else fb.innerHTML = `<span style="color:var(--ng)">× もう一度：${j === 0 ? "時間とともに変わる量があるか？" : j === 1 ? "不規則（偶然）に変わる要素はないか？" : "偶然で変わる要素は本当にあるか？"}</span>`;
      });
      host.appendChild(box);
    });
  }
  const STEPS_ORDER = [
    { s: "目的を明確にする", ex: "10年後の残高を知りたい" },
    { s: "構成要素を決める", ex: "残高・年利・年数を取り上げる（手数料などは省く）" },
    { s: "要素の関係を考える", ex: "次の残高 ＝ 今の残高 ＋ 今の残高 × 年利" },
    { s: "モデルを表現する", ex: "表計算の式（=B6+B6*B$3）にする" },
    { s: "シミュレーションして検証・修正する", ex: "結果を実際の明細と比べ、ずれがあればモデルを直す" },
  ];
  function orderLab(host) {
    return new Promise(res => {
      const box = document.createElement("div"); box.className = "panel fade-in";
      const shuf = [3, 0, 4, 2, 1];
      box.innerHTML = `<div class="eyebrow">モデル化の手順</div><p style="margin:.2em 0 .5em">複利の例で、モデル化の手順を<b>はじめから順に</b>タップしよう。</p><div class="choices"></div><div class="fb" aria-live="polite"></div>`;
      const cs = box.querySelector(".choices"), fb = box.querySelector(".fb"); let next = 0;
      shuf.forEach(i => { const b = document.createElement("button"); b.className = "choice"; b.innerHTML = `<span class="no"></span><span><b>${STEPS_ORDER[i].s}</b><br><span class="muted" style="font-size:13px">例：${STEPS_ORDER[i].ex}</span></span>`;
        b.onclick = () => {
          if (b.disabled) return;
          if (i === next) { b.disabled = true; b.classList.add("ok"); b.querySelector(".no").textContent = next + 1; next++; fb.innerHTML = ""; if (next === 5) { fb.innerHTML = `<div class="callout ok">正解。目的 → 要素 → 関係 → 表現 → 検証。目的が決まらないと、どの要素を残しどれを省く（抽象化する）かが決められない。検証で合わなければ、要素や関係に戻って修正する。</div>`; simEvent(meta.id, "operate", { k: "order", ok: true }); res(); } }
          else { b.classList.add("ng"); setTimeout(() => b.classList.remove("ng"), 600); fb.innerHTML = `<div class="callout warm">まだ。${next === 0 ? "最初に決めるべきなのは、何のためにモデルを作るか。" : "直前の段階が終わっていないと決められないものはどれ？"}</div>`; }
        };
        cs.appendChild(b); });
      host.appendChild(box);
    });
  }

  // ---- learning cycle ----
  const flow = document.createElement("div"); right.appendChild(flow);
  let waitT = null;
  (async () => {
    guide(flow, "100万円を年利5%で預ける（複利）。1年目の利息は 100 × 0.05 ＝ 5万円。では10年後は…？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "年利5%の複利で100万円を10年預ける。10年間で増える額は、1年目の利息5万円の10倍（50万円）と比べてどうなる？",
      choices: ["ちょうど50万円", "50万円より多い", "50万円より少ない", "年によって増えたり減ったりする"], answer: 1, k: ["k-compound-interest", "k-recurrence-model"] };
    await ask(flow, P1); setCyc(1);
    guide(flow, "▶ で1年ずつ計算を進めよう。計算係が「前の残高 × 年利」で利息（橙）を出し、前の残高に足して次の残高を書く。グラフの下の表も1行ずつ埋まる。");
    await new Promise(res => { waitT = setInterval(() => { if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(waitT); res(); } }, 300); });
    setCyc(3);
    const g = st.key === "bank" ? `今回の条件では10年で ${fmtN(S.v[PRESETS.bank.n] - S.v[0])}万円増えた。` : "";
    revealPredict(flow, P1, `${g}年利5%・100万円なら 100 × 1.05¹⁰ ≒ 162.9万円で、増加は約62.9万円。利息（橙）が年々少しずつ大きくなっている。`);
    await ask(flow, { simId: meta.id, type: "reason", q: "複利で、毎年の利息（増加分）が少しずつ大きくなるのはなぜ？",
      choices: ["年利が毎年上がるから", "利息が元金に組み込まれ、次の年は増えた残高に年利がかかるから", "銀行が年数に応じてボーナスを足すから", "表計算ソフトの丸めの誤差がたまるから"], answer: 1,
      why: "増加分 ＝ 今の残高 × 年利。今の残高が増えると増加分も増える。「増えた結果が次の増え方を決める」ので、増え方が加速する。「単利と比べる」をオンにすると、毎年同じ額しか増えない単利（青の点線）との差が見える。", k: ["k-compound-interest", "k-recurrence-model"] });
    setCyc(4);
    await ask(flow, { simId: meta.id, type: "explain", q: "表計算で B7 に <code>=B6+B6*B$3</code> と入力し、下の行へコピーした。<code>B$3</code> のように行番号の前に $ を付けた理由として最も適切なのは？",
      choices: ["コピーしても、年利のセル（3行目）を参照し続けるようにするため（絶対参照）", "計算結果を小数第3位まで表示するため", "B列の値を合計するため", "コピー先に合わせて年利のセルも下にずれるようにするため（相対参照）"], answer: 0,
      why: "相対参照の B6 は、1行下にコピーすると B7 になる（前の行の残高を参照し続ける）。年利はどの行でも同じセルを使いたいので、行を固定する $ を付けて B$3 とする。", k: ["k-absolute-reference", "k-relative-reference", "k-spreadsheet-simulation"] });
    setCyc(5); msHost.hidden = false;
    guide(flow, "条件パネルの下に<b>ミッション</b>が出た。式の意味から見積もってみよう。");
    guide(flow, "条件変更：題材を「町の人口」にして増減率をマイナスにしたり、「感染の広がり」にして感染率を変えたりしよう。グラフの形はどう変わる？");
    await ask(flow, { simId: meta.id, type: "check", q: "「感染の広がり」で、感染率は一定なのに、新たな感染者（橙）は途中から減っていく。その理由は？（式 C7 を見よう）",
      choices: ["感染率が自動で下がるから", "感染者が増えるほど未感染者（全体 − 感染者）が減り、うつる相手が少なくなるから", "乱数でたまたま少なくなるから", "表計算のコピーを途中でやめたから"], answer: 1,
      why: "新たな感染者 ＝ 感染率 × 感染者 × (全体 − 感染者) ÷ 全体。はじめは感染者が少ないので少しずつ、途中で一気に増え、終わりは (全体 − 感染者) が小さくなって増え方が止まる（S字の曲線）。式の形がグラフの形を決めている。", k: ["k-recurrence-model", "k-model-mathematical"] });
    setCyc(6);
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-spreadsheet-simulation">表計算のシミュレーション</a><a class="btn sm ghost" href="#/practice/k/k-model-dynamic">モデルの分類</a><a class="btn sm ghost" href="#/practice/k/k-modeling-steps">モデル化の手順</a></div>`;
    flow.appendChild(rel);
    setCyc(7);
    await ask(flow, { simId: meta.id, type: "apply", q: "人口が毎年2%ずつ減る町がある。今年の人口が10000人のとき、2年後の人口は？（このモデルの式で計算）",
      choices: ["9600人", "9604人", "9800人", "9608人"], answer: 1,
      why: "1年後 10000 + 10000 × (−0.02) ＝ 9800人。2年後 9800 + 9800 × (−0.02) ＝ 9604人。毎年「前の年の人口」に率がかかるので、単純に 10000 × 0.04 を引いた 9600人にはならない。", k: ["k-recurrence-model"] });
    guide(flow, "モデルの分類も確かめよう。時間が影響するか（静的／動的）、偶然で変わる要素があるか（確定的／確率的）。");
    await classLab(flow);
    await ask(flow, { simId: meta.id, type: "apply", q: "コンピュータシミュレーションの分類として正しい組み合わせは？ A：お風呂に水を入れたときの水位の変化　B：銀行の窓口に並ぶ人の数",
      choices: ["A 連続型 ／ B 離散型", "A 離散型 ／ B 連続型", "A・B ともに連続型", "A・B ともにエージェント"], answer: 0,
      why: "水位のように時間とともに連続的に変わる量を式で計算するのは連続型。窓口の客の到着のように確率的に起こる出来事を扱うのは離散型（待ち行列型モデル）。", k: ["k-sim-continuous", "k-sim-discrete"] });
    await orderLab(flow);
    cyc.set(8); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  drawCtl(); recompute(false);
  return { destroy() { stage.destroy(); clearInterval(waitT); } };
}
function niceMax(v) { if (v <= 0) return 1; const e = 10 ** Math.floor(Math.log10(v)), m = v / e; return ([1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(x => m <= x)) * e; }
function fmtN(v) { return (Math.round(v * 10) / 10).toLocaleString(undefined, { maximumFractionDigits: 1 }); }

/* knowledge ids
k-model-mathematical     数理モデル（数式で対象の変化を表す）
k-recurrence-model       「次の値 ＝ 今の値 ＋ 増加分」で時間変化を順に計算する（漸化式的なモデル）
k-compound-interest      複利法（利息が元金に組み込まれ、増え方が加速する）
k-spreadsheet-simulation 表計算ソフトによるシミュレーション（式を下の行へコピー）
k-absolute-reference     絶対参照（B$3 のように $ で行・列を固定）
k-relative-reference     相対参照（コピーすると参照先がずれる）
k-model-static           静的モデル（時間の経過が影響しない）
k-model-dynamic          動的モデル（時間の経過が影響する）
k-model-deterministic    確定的モデル（変動する要素がなく結果が1つに定まる）
k-model-stochastic       確率的モデル（変動する要素があり結果が1つに定まらない）
k-sim-continuous         連続型シミュレーション（時間とともに連続的に変わる量を式で計算）
k-sim-discrete           離散型シミュレーション（確率的に起こる出来事、待ち行列など）
k-modeling-steps         モデル化の手順（目的→構成要素→関係→表現→検証・修正）
*/
