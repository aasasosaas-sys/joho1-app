// 整列（選択ソート・バブルソート・挿入ソート）。ナラベが比較・交換する様子をプログラムと連動して見せ、比較回数・交換回数を比べる。
import { createStage, tween } from "../core/stage.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { parse, run, fmt } from "./_dncl.js";
import { codeView, badgeOf, esc, seg, waitEnd, injectStyle, pad2, hudProg } from "./_progui.js";
import { stat as hstat } from "../core/hud.js";
import { missionPanel } from "../ui/mission.js";
import { roundsGame, msStyle } from "./_progms.js";

export const meta = {
  id: "prog-sort", title: "整列アルゴリズム：選択・バブル・挿入ソートの比較と交換", unit: { major: "プログラミング", middle: "整列のアルゴリズム" },
  knowledge: ["k-prog-selection-sort", "k-prog-bubble-sort", "k-prog-insertion-sort", "k-prog-swap-temp", "k-prog-sort-count"], level: 3, threeD: false,
  summary: "3つの整列のプログラムを同じデータで動かす。ナラベが2つの値を比べ、必要なら一時置き場（tmp）を使って入れかえる。比較回数・交換回数を数え、データの並び方によって回数がどう変わるかを比べる。",
};

const ALGS = [
  { name: "選択ソート", short: "選択", moveName: "交換", code: `n = 要素数(Data)
i を 0 から n - 2 まで 1 ずつ増やしながら繰り返す:
  saisho = i
  j を i + 1 から n - 1 まで 1 ずつ増やしながら繰り返す:
    もし Data[j] < Data[saisho] ならば:
      saisho = j
  tmp = Data[i]
  Data[i] = Data[saisho]
  Data[saisho] = tmp`, moveLine: 6, tmpVar: "tmp",
    region: (env, n, end) => end ? { fix: n } : "i" in env ? { fixL: env.i } : null,
    how: "未整列の部分から最小値を探し（比較）、その回の先頭と1回交換する。" },
  { name: "バブルソート", short: "バブル", moveName: "交換", code: `n = 要素数(Data)
i を 0 から n - 2 まで 1 ずつ増やしながら繰り返す:
  j を 0 から n - 2 - i まで 1 ずつ増やしながら繰り返す:
    もし Data[j] > Data[j + 1] ならば:
      tmp = Data[j]
      Data[j] = Data[j + 1]
      Data[j + 1] = tmp`, moveLine: 4, tmpVar: "tmp",
    region: (env, n, end) => end ? { fix: n } : "i" in env ? { fixR: n - env.i } : null,
    how: "となりどうしを比べ、順番が逆なら交換する。1回目の繰り返しで最大値が右端に移る。" },
  { name: "挿入ソート", short: "挿入", moveName: "ずらし", code: `n = 要素数(Data)
i を 1 から n - 1 まで 1 ずつ増やしながら繰り返す:
  x = Data[i]
  j = i - 1
  owari = 0
  j >= 0 and owari == 0 の間繰り返す:
    もし Data[j] > x ならば:
      Data[j + 1] = Data[j]
      j = j - 1
    そうでなければ:
      owari = 1
  Data[j + 1] = x`, moveLine: 7, tmpVar: "x",
    region: (env, n, end) => end ? { fix: n } : "i" in env ? { part: env.i } : null,
    how: "左側の並んだ部分に、次の値 x を入る場所まで（大きい値を右へずらしながら）差しこむ。" },
];
const plain = h => h.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const W = 640, H = 330, PAD = 14, TMPW = 96, BASE = 238, MAXH = 150;

export function mount(el, ctx = {}) {
  injectStyle();
  const st = { alg: 0, data: [5, 3, 8, 1, 9, 2], prog: null, res: null, keys: [], pred: null };
  el.innerHTML = `<div class="eyebrow">体験 · プログラミング</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); left.className = right.className = "pv-col"; grid.append(left, right);

  const aseg = seg(ALGS.map(a => a.name), st.alg, i => { st.alg = i; load(); simEvent(meta.id, "operate", { alg: i }); if (cycIdx >= 5) cyc.set(Math.max(cycIdx, 5)); }, "整列の方法");
  aseg.style.flexWrap = "wrap"; left.appendChild(aseg);
  const how = document.createElement("p"); how.className = "muted"; how.style.cssText = "font-size:13.5px;margin:.4em 0"; left.appendChild(how);
  const kp = document.createElement("div"); kp.className = "pv-stat"; left.appendChild(kp);
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  cv.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="配列 Data の棒グラフと比較・交換のようす"><g class="reg"></g><g class="bars"></g><g class="tmp"></g><text class="msg" x="${PAD}" y="24" font-size="16" fill="var(--ink)"></text><g class="who"></g><g class="tok"></g></svg>`;
  const svg = cv.querySelector("svg"), gReg = svg.querySelector(".reg"), gBars = svg.querySelector(".bars"), gTmp = svg.querySelector(".tmp"), tMsg = svg.querySelector(".msg"), gWho = svg.querySelector(".who"), gTok = svg.querySelector(".tok");
  const nar = char("sorter", { size: 50, title: "ナラベ" }); nar.setAttribute("x", -25); nar.setAttribute("y", 0); gWho.appendChild(nar);
  let whoX = PAD + 30;
  const stageHost = document.createElement("div"); left.appendChild(stageHost);
  const codeHost = document.createElement("div"); left.appendChild(codeHost);
  const lg = legend(["sorter"]); lg.querySelector("span").innerHTML = "<b>ナラベ</b> … 整列の作業者。できるのは「2つの値を比べる」「値を1つ別の場所に書き写す」だけ。足元の2本が今比べている値（青）、オレンジは今書きかえたマス。右の箱は一時置き場の変数（tmp / x）。"; left.appendChild(lg);
  note(left, "コンピュータは2つの値を同時に持ち上げて入れかえることはできないので、交換は「tmp に1つ写す → 上書き → tmp から戻す」の3回の代入で行います（棒が一瞬2本同じ値になるのはそのため）。比較回数は Data の値どうし・Data と x を比べた回数、交換（ずらし）回数は 青い線の行を実行した回数です。選択ソートは同じ位置どうしの交換も1回と数えています。");

  const flow = document.createElement("div"); right.appendChild(flow);
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `<h3 style="margin-top:0">データを変える</h3>
    <label class="field">Data（カンマ区切り・2〜10個・0〜99）<input data-k="data" style="width:100%;min-height:40px;font-family:var(--mono)" aria-label="並べかえるデータ"></label>
    <div class="row"><button class="btn sm" data-a="apply">反映</button><button class="btn sm ghost" data-a="rand">ランダム</button><button class="btn sm ghost" data-a="sorted">整列済みにする</button><button class="btn sm ghost" data-a="rev">逆順にする</button></div>
    <label class="field">ランダムの個数：<b data-o="rn">6</b><input type="range" min="3" max="10" value="6" data-k="rn" style="width:100%" aria-label="ランダムの個数"></label>
    <div data-o="err"></div>
    <hr><h3>比較回数を予測してから実行</h3>
    <div class="row"><label class="field" style="margin:0">比較は何回？<input type="number" min="0" data-k="pred" style="width:7em;min-height:40px"></label><button class="btn sm" data-a="pred">予測を記録</button></div><div data-o="predfb"></div>
    <hr><h3>3つの方法を比べる</h3><div class="pv-wrap" data-o="tbl"></div>`;
  const dataInp = ctl.querySelector('[data-k="data"]');

  const stage = createStage(stageHost, { reset() { render(-1, false); }, steps: [] });
  let code = null;

  const runAlg = (a, data) => run(parse(ALGS[a].code), { env: { Data: data }, maxEvents: 8000 });
  const cmpUpTo = (k) => { let c = 0; for (let i = 0; i <= k; i++) c += st.res.events[i].cmpArr; return c; };
  const movUpTo = (k) => { let c = 0; for (let i = 0; i <= k; i++) if (st.res.events[i].line === ALGS[st.alg].moveLine) c++; return c; };
  const totals = r => ({ c: r.events.reduce((x, e) => x + e.cmpArr, 0), m: (a => r.events.filter(e => e.line === ALGS[a].moveLine).length) });

  function load() {
    const A = ALGS[st.alg];
    how.textContent = A.how;
    dataInp.value = st.data.join(", ");
    st.prog = parse(A.code); st.res = runAlg(st.alg, st.data);
    codeHost.innerHTML = ""; code = codeView(codeHost, st.prog); code.setTarget([A.moveLine]);
    // 鍵となる出来事（比較・Data への書きこみ・一時置き場への退避）ごとに1ステップ
    const ev = st.res.events, steps = []; let from = 0;
    ev.forEach((e, k) => {
      const kind = keyKind(e); if (!kind) return;
      const f = from; from = k + 1;
      steps.push({ label: labelOf(e, kind), run: () => render(k, true, f), snap: () => render(k, false) });
    });
    stage.setSteps(steps);
    st.pred = null; ctl.querySelector('[data-o="predfb"]').innerHTML = ""; ctl.querySelector('[data-k="pred"]').value = "";
    drawTable();
  }
  function keyKind(e) {
    if (e.kind === "end" || e.kind === "error") return "end";
    if (e.cmpArr > 0) return "cmp";
    if (e.writes.some(w => w.name === "Data" && w.path)) return "write";
    if (e.writes.some(w => w.name === ALGS[st.alg].tmpVar) && e.reads.some(r => r.name === "Data")) return "save";
    return null;
  }
  function labelOf(e, kind) {
    if (kind === "end") return "整列完了";
    if (kind === "cmp") return `比較：${plain(e.text)} → ${e.cond ? "真" : "偽"}`;
    return e.msg;
  }

  // 描画
  const n = () => st.data.length, cw = () => (W - 2 * PAD - TMPW) / n(), X = i => PAD + i * cw() + cw() / 2;
  const maxV = () => Math.max(10, ...st.data);
  const TX = W - PAD - TMPW / 2, TY = 150;
  function drawBars(Data, hi = {}) {
    gBars.innerHTML = Data.map((v, i) => {
      const h = v == null ? 0 : 12 + (v / maxV()) * MAXH, x = PAD + i * cw() + 4, w = cw() - 8;
      const col = hi.cmp && hi.cmp.includes(i) ? "var(--info)" : hi.wr === i ? "var(--warm)" : "var(--accent)";
      return `<rect x="${x}" y="${BASE - h}" width="${w}" height="${h}" rx="4" fill="${col}" opacity="${hi.cmp && hi.cmp.includes(i) || hi.wr === i ? 1 : .75}"/>
        <text x="${X(i)}" y="${BASE - h - 6}" font-size="15" text-anchor="middle" font-family="var(--mono)" fill="var(--ink)" font-weight="700">${fmt(v)}</text>
        <text x="${X(i)}" y="${BASE + 16}" font-size="12" text-anchor="middle" font-family="var(--mono)" fill="var(--ink2)">${i}</text>`;
    }).join("") + `<line x1="${PAD}" x2="${W - PAD - TMPW}" y1="${BASE}" y2="${BASE}" stroke="var(--line)"/>`;
  }
  function drawRegion(env, end) {
    const r = ALGS[st.alg].region(env, n(), end); gReg.innerHTML = "";
    if (!r) return;
    const band = (a, b, col, t) => { if (b <= a) return; const x0 = PAD + a * cw(), x1 = PAD + b * cw(); gReg.insertAdjacentHTML("beforeend", `<rect x="${x0}" y="40" width="${x1 - x0}" height="${BASE - 40}" fill="${col}" opacity=".5"/><text x="${(x0 + x1) / 2}" y="54" font-size="11.5" text-anchor="middle" fill="var(--ink2)">${t}</text>`); };
    if (r.fix) band(0, r.fix, "var(--ok-soft)", "整列完了");
    if (r.fixL) band(0, r.fixL, "var(--ok-soft)", "確定");
    if (r.fixR != null) band(r.fixR, n(), "var(--ok-soft)", "確定");
    if (r.part) band(0, r.part, "var(--surface2)", "この中は整列済み");
  }
  function drawTmp(env) {
    const name = ALGS[st.alg].tmpVar, v = env[name];
    gTmp.innerHTML = `<rect x="${TX - 38}" y="${TY - 22}" width="76" height="44" rx="8" fill="var(--surface2)" stroke="var(--line)" stroke-dasharray="4 3"/><text x="${TX}" y="${TY + 7}" font-size="17" text-anchor="middle" font-family="var(--mono)" fill="var(--ink)" font-weight="700">${v === undefined ? "" : fmt(v)}</text><text x="${TX}" y="${TY - 30}" font-size="12" text-anchor="middle" fill="var(--ink2)">一時置き場 ${name}</text>`;
  }
  function placeWho(x) { whoX = x; gWho.setAttribute("transform", `translate(${x} ${BASE + 24})`); }
  async function render(k, anim, from) {
    if (!st.res) return;
    const ev = st.res.events;
    if (k < 0) {
      drawBars(st.data); drawRegion({}, false); drawTmp({}); tMsg.textContent = "▶ で整列を始める"; placeWho(PAD + cw() / 2); gTok.innerHTML = "";
      code.setCur(-1); code.runnerTo(-1); stat(-1); return;
    }
    const e = ev[k], kind = keyKind(e), A = ALGS[st.alg];
    const dRead = e.reads.filter(r => r.name === "Data").map(r => r.path[0]);
    const dWrite = (e.writes.find(w => w.name === "Data" && w.path) || {}).path;
    // 1) コードの行を順にたどる（ジッコウ）
    if (anim && from != null) for (let j = from; j < k; j++) { code.setCur(ev[j].line, badgeOf(ev[j])); await code.runnerTo(ev[j].line, stage, true); }
    code.setCur(e.line, badgeOf(e));
    const pRun = code.runnerTo(e.line, stage, anim);
    // 2) ナラベが行って、比べる / 書き写す
    const tx = kind === "cmp" ? (dRead.length > 1 ? (X(dRead[0]) + X(dRead[1])) / 2 : X(dRead[0])) : dWrite ? X(dWrite[0]) : kind === "save" ? X(dRead[0]) : whoX;
    if (anim) { const x0 = whoX; await tween(Math.min(450, 120 + Math.abs(tx - x0)), p => placeWho(x0 + (tx - x0) * p), stage); } else placeWho(tx);
    if (anim && (kind === "write" || kind === "save")) {
      const prevEnv = k > 0 ? ev[k - 1].env : { Data: st.data };
      const src = dRead.length ? { x: X(dRead[0]), y: BASE - 40 } : { x: TX, y: TY };
      const dst = kind === "save" ? { x: TX, y: TY } : { x: X(dWrite[0]), y: BASE - 40 };
      const val = kind === "save" ? e.env[A.tmpVar] : e.env.Data[dWrite[0]];
      drawBars(prevEnv.Data, { wr: dWrite ? dWrite[0] : null });
      gTok.innerHTML = `<g><rect x="-20" y="-15" width="40" height="30" rx="6" fill="var(--warm)"/><text y="6" font-size="16" text-anchor="middle" fill="#fff" font-family="var(--mono)" font-weight="700">${fmt(val)}</text></g>`;
      const tok = gTok.firstChild;
      await tween(420, p => tok.setAttribute("transform", `translate(${src.x + (dst.x - src.x) * p} ${src.y + (dst.y - src.y) * p - Math.sin(p * Math.PI) * 50})`), stage);
    }
    gTok.innerHTML = "";
    drawBars(e.env.Data || st.data, { cmp: kind === "cmp" ? dRead : null, wr: dWrite ? dWrite[0] : null });
    drawRegion(e.env, kind === "end"); drawTmp(e.env);
    if (kind === "cmp") tMsg.innerHTML = `比較：${e.text.replace(/<b>/g, '<tspan font-weight="700" fill="var(--info)">').replace(/<\/b>/g, "</tspan>")} → <tspan fill="${e.cond ? "var(--ok)" : "var(--ng)"}" font-weight="700">${e.cond ? "真" : "偽"}</tspan>`;
    else if (kind === "end") tMsg.textContent = "整列完了：" + fmt(e.env.Data);
    else tMsg.textContent = e.msg;
    stat(k);
    await pRun;
    if (kind === "end") judge();
  }
  function stat(k) {
    const A = ALGS[st.alg];
    hudProg(st.res.events, k); hstat("移動回数", `${k < 0 ? 0 : movUpTo(k)} 回（${A.moveName}）`); hstat("要素数", n() + " 個");
    kp.innerHTML = `<span class="kp">比較 <b>${k < 0 ? 0 : cmpUpTo(k)}</b> 回</span><span class="kp">${A.moveName} <b>${k < 0 ? 0 : movUpTo(k)}</b> 回</span><span class="kp">要素数 <b>${n()}</b></span>`;
  }
  function drawTable() {
    const sorted = [...st.data].sort((a, b) => a - b), rev = [...sorted].reverse();
    const sets = [["今のデータ", st.data], ["整列済み", sorted], ["逆順", rev]];
    const cell = (a, d) => { const r = runAlg(a, d); return `比較 ${r.events.reduce((x, e) => x + e.cmpArr, 0)}<br>${ALGS[a].moveName} ${r.events.filter(e => e.line === ALGS[a].moveLine).length}`; };
    ctl.querySelector('[data-o="tbl"]').innerHTML = `<table class="pv-tt"><thead><tr><th></th>${sets.map(s => `<th>${s[0]}</th>`).join("")}</tr></thead><tbody>
      ${ALGS.map((A, a) => `<tr ${a === st.alg ? 'style="background:var(--accent-soft)"' : ""}><th>${A.short}</th>${sets.map(s => `<td style="font-size:12.5px">${cell(a, s[1])}</td>`).join("")}</tr>`).join("")}</tbody></table>
      <p class="muted" style="font-size:12px">同じ値を並べかえたときの回数（要素数 ${n()}、n(n−1)÷2 = ${n() * (n() - 1) / 2}）。交換＝tmp を使った入れかえ1組、ずらし＝右へ1つ書き写した回数。</p>`;
  }

  // 操作
  function setData(arr, why) {
    st.data = arr; ctl.querySelector('[data-o="err"]').innerHTML = ""; load(); simEvent(meta.id, "operate", { data: why });
    if (cycIdx >= 5) cyc.set(Math.max(cycIdx, 5));
  }
  let rs = 99;
  const rnd = () => { rs = (rs * 1103515245 + 12345) % 2147483648; return rs / 2147483648; };
  ctl.addEventListener("input", e => { if (e.target.dataset.k === "rn") ctl.querySelector('[data-o="rn"]').textContent = e.target.value; });
  ctl.addEventListener("click", e => {
    const a = e.target.dataset.a; if (!a) return;
    if (a === "apply") {
      const v = dataInp.value.split(/[,，、\s]+/).filter(s => s !== "").map(Number);
      if (v.length < 2 || v.length > 10 || v.some(x => !Number.isInteger(x) || x < 0 || x > 99)) { ctl.querySelector('[data-o="err"]').innerHTML = `<div class="callout ng">0〜99 の整数を 2〜10 個、カンマで区切って入れてください。</div>`; return; }
      setData(v, "edit");
    }
    if (a === "rand") { const m = +ctl.querySelector('[data-k="rn"]').value; setData(Array.from({ length: m }, () => 1 + Math.floor(rnd() * 30)), "rand"); }
    if (a === "sorted") setData([...st.data].sort((x, y) => x - y), "sorted");
    if (a === "rev") setData([...st.data].sort((x, y) => y - x), "rev");
    if (a === "pred") {
      const v = ctl.querySelector('[data-k="pred"]').value; if (v === "") return;
      st.pred = +v; stage.restart(); ctl.querySelector('[data-o="predfb"]').innerHTML = `<div class="callout">予測「比較 ${st.pred} 回」を記録。▶ で確かめよう。</div>`;
    }
  });
  function judge() {
    if (st.pred == null) return;
    const c = st.res.events.reduce((x, e) => x + e.cmpArr, 0), ok = c === st.pred;
    ctl.querySelector('[data-o="predfb"]').innerHTML = `<div class="callout ${ok ? "ok" : "warm"}">${ok ? "予測どおり！" : `予測 ${st.pred} 回 → 実際は ${c} 回。`}</div>`;
    simEvent(meta.id, "predict", { ok }); st.pred = null;
  }

  // ---- ミッション（条件変更の段階で出す） ----
  msStyle();
  const msHost = document.createElement("div"); msHost.hidden = true; right.insertBefore(msHost, ctl.nextSibling);
  const MS = missionPanel(msHost, meta.id, [
    { id: "inv", title: "交換ちょうど k 回", goal: "ちがう6個の数を並べて、<b>バブルソートの交換がちょうど k 回</b>になるデータを作る（k は毎回ランダム）。1回で成功100点、提出1回多いごとに−25。", stars: [50, 75, 100] },
    { id: "read", title: "回数を読む", goal: "方法とデータを見て、<b>比較回数と交換（ずらし）回数</b>を実行せずに答える。3問×2つ。", stars: [50, 83, 100] },
  ]);
  const gHost = document.createElement("div"); gHost.className = "panel"; msHost.appendChild(gHost);
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const countsOf = (a, d) => { const r = runAlg(a, d); return { c: r.events.reduce((x, e) => x + e.cmpArr, 0), m: r.events.filter(e => e.line === ALGS[a].moveLine).length }; };
  const shuffled = (n) => { const v = []; while (v.length < n) { const x = ri(1, 30); if (!v.includes(x)) v.push(x); } return v; };
  const inv = document.createElement("div"); inv.className = "pm-game"; gHost.appendChild(inv);
  let K = null;
  function invIdle() { inv.innerHTML = `<button class="btn sm" data-i="start">交換ちょうど k 回 に挑戦</button>`; }
  inv.addEventListener("click", e => {
    const a = e.target.dataset.i; if (!a) return;
    if (a === "start") {
      K = { k: ri(3, 12), tries: 0 };
      inv.innerHTML = `<div class="pm-q"><p style="margin:.2em 0">ちがう6個の数（0〜99）で、バブルソートの交換が <b style="font-size:1.2em">${K.k} 回</b> になる並びは？</p>
        <div class="row"><input data-i-in style="flex:1;min-width:150px;min-height:40px;font-family:var(--mono)" placeholder="例 1, 2, 3, 4, 5, 6" aria-label="6個の数"><button class="btn sm" data-i="go">提出</button></div><div data-o="ifb" aria-live="polite"></div></div>`;
      return;
    }
    if (a === "go" && K && !K.done) {
      const fb = inv.querySelector('[data-o="ifb"]');
      const v = inv.querySelector("[data-i-in]").value.split(/[,，、\s]+/).filter(x => x !== "").map(Number);
      if (v.length !== 6 || v.some(x => !Number.isInteger(x) || x < 0 || x > 99) || new Set(v).size !== 6) { fb.innerHTML = `<div class="callout ng">0〜99 のちがう整数を6個入れてください（回数には数えません）。</div>`; return; }
      K.tries++; const m = countsOf(1, v).m;
      if (m === K.k) {
        K.done = true; const sc = 100 - 25 * (K.tries - 1);
        fb.innerHTML = `<div class="callout ok">交換 ${m} 回、成功！（提出 ${K.tries} 回）バブルソートの交換回数＝「前の方が大きい2つの組（逆順の組）」の数。</div><button class="btn sm" data-i="start">別の k で挑戦</button>`;
        MS.report("inv", sc, `k=${K.k}・提出${K.tries}回`); simEvent(meta.id, "operate", { mission: "inv", tries: K.tries });
      } else fb.innerHTML = `<div class="callout warm">交換は ${m} 回（目標 ${K.k} 回）。${m < K.k ? "逆順の組を増やそう" : "逆順の組を減らそう"}。</div>`;
    }
  });
  invIdle();
  let ORD = [0, 1, 2];
  roundsGame(gHost, { label: "回数を読む に挑戦", rounds: 3,
    make: r => { if (r === 0) ORD = [0, 1, 2].sort(() => Math.random() - .5); const a = ORD[r], d = shuffled(ri(5, 6)), A = ALGS[a];
      if (r === 2 && Math.random() < .5) d.sort((x, y) => x - y);
      const cc = countsOf(a, d);
      return { html: `<p style="margin:.2em 0"><b>${A.name}</b>（このページのプログラム）で Data = <span class="mono">[${d.join(", ")}]</span> を並べる。</p>`,
        fields: [{ key: "c", label: "比較" }, { key: "m", label: A.moveName }],
        check: v => ({ pts: (v.c === cc.c) + (v.m === cc.m), max: 2, html: `比較 <b>${cc.c}</b> 回${v.c === cc.c ? " ✓" : `（あなた ${v.c}）`}、${A.moveName} <b>${cc.m}</b> 回${v.m === cc.m ? " ✓" : `（あなた ${v.m}）`}<br><span style="font-size:13px">${A.how}${a === 0 ? "比較はいつも n(n−1)÷2、交換は各回1回（n−1回）。" : a === 1 ? "比較はいつも n(n−1)÷2、交換＝逆順の組の数。" : "ずらし＝逆順の組の数、比較は「止まった比較」も数える。"}</span>` }) };
    },
    onDone: rs => { const p = rs.reduce((x, y) => x + y.pts, 0); MS.report("read", Math.round(p / 6 * 100), `6つ中${p}つ正解`); simEvent(meta.id, "operate", { mission: "read", p }); } });

  // 学習サイクル
  let cycIdx = 0;
  (async () => {
    guide(flow, "選択ソートは「残りの中の最小値を探して先頭と交換」をくり返す。6個のデータで、値どうしを比べる回数は？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "Data = [5, 3, 8, 1, 9, 2]（6個）を選択ソートで並べる。比較は何回？", choices: ["6回", "15回", "30回", "36回"], answer: 1, k: ["k-prog-selection-sort", "k-prog-sort-count"] };
    await ask(flow, P1);
    cyc.set(1); cycIdx = 1;
    guide(flow, "▶ で再生、▶| で1手ずつ。青い2本＝比べている値、オレンジ＝書きかえたマス。交換のとき tmp（一時置き場）を通ることに注目。");
    await waitEnd(stage); cyc.set(2); cycIdx = 2;
    revealPredict(flow, P1, "1回目は残り5個と、2回目は4個と…比べるので 5+4+3+2+1 = 15 回（n(n−1)÷2）。");
    cyc.set(3); cycIdx = 3;
    await ask(flow, { simId: meta.id, type: "reason", q: "同じ6個を「整列済みにする」で並べた状態から選択ソートをすると、比較回数は？（右のボタンで確かめてよい）", choices: ["0回", "5回", "15回のまま", "30回"], answer: 2,
      why: "選択ソートの繰り返しの範囲（i と j）はデータの値に関係なく決まるので、比較回数はいつも n(n−1)÷2。最小値がすでに先頭にあっても、残り全部を見ないと最小だと分からない。", k: ["k-prog-selection-sort", "k-prog-sort-count"] });
    cyc.set(4); cycIdx = 4;
    guide(flow, "上で「挿入ソート」に切りかえ、整列済みのデータと逆順のデータで比較回数を比べてみよう（右下の表にも出る）。");
    await ask(flow, { simId: meta.id, type: "explain", q: "整列済みのデータでは、挿入ソートの比較回数が n−1 回で済む。その根拠として正しいのは？",
      choices: ["挿入ソートは比較をしないから", "各回で x を左どなりと1回比べると「x の方が大きい」と分かり、それ以上左を見ずに止まる（owari = 1）から", "整列済みなら交換を n−1 回するから", "挿入ソートは二分探索を使うから"], answer: 1,
      why: "挿入ソートは「入る場所が見つかったら止まる」。整列済みなら毎回1回目の比較で止まるので、i = 1〜n−1 の n−1 回。逆順だと毎回いちばん左まで比べて n(n−1)÷2 回になる。", k: ["k-prog-insertion-sort", "k-prog-sort-count"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：バブルソートにして「逆順にする」→ 交換回数は？ ランダムなデータでも、比較回数を予測してから ▶。");
    await ask(flow, { simId: meta.id, type: "check", q: "5個の逆順のデータ [9, 7, 5, 3, 1] をバブルソートで並べると、交換は何回？", choices: ["4回", "5回", "10回", "25回"], answer: 2,
      why: "逆順では、となりどうしの比較が毎回「逆」になり全部交換する。比較 4+3+2+1 = 10 回すべてで交換するので 10 回。バブルソートの交換回数は「順番が逆になっている2つの組」の数と等しい。", k: ["k-prog-bubble-sort", "k-prog-swap-temp"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>整列のプログラム・比較回数の問題で確かめよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-prog-bubble-sort">バブルソートの問題</a><a class="btn sm ghost" href="#/practice/k/k-prog-selection-sort">選択ソートの問題</a><a class="btn sm ghost" href="#/practice/k/k-prog-swap-temp">値の交換の問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    await ask(flow, { simId: meta.id, type: "apply", q: "要素数 100 の配列を、このページの選択ソートで並べる。比較は何回？", choices: ["100回", "4950回", "9900回", "10000回"], answer: 1,
      why: "99 + 98 + … + 1 = 100 × 99 ÷ 2 = 4950 回。要素数が10倍になると比較回数は約100倍（n² に比例）。", k: ["k-prog-sort-count"] });
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  load();
  return { destroy() { stage.destroy(); } };
}

/* knowledge ids
 k-prog-selection-sort … 選択ソート：未整列部分の最小値を探して先頭と交換。比較は常に n(n−1)/2
 k-prog-bubble-sort    … バブルソート：となりを比べ逆なら交換。交換回数＝逆順の組の数
 k-prog-insertion-sort … 挿入ソート：整列済みの部分に差しこむ。整列済みデータでは比較 n−1 回
 k-prog-swap-temp      … 一時変数（tmp）を使った2つの値の交換（3回の代入）
 k-prog-sort-count     … 整列の比較回数・交換回数とデータ数・データの並びの関係
*/
