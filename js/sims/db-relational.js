// リレーショナルデータベース：表・レコード・フィールド・主キー、選択・射影・結合、表を分ける理由、尺度水準。
import { createStage, tween } from "../core/stage.js";
import { char, legend } from "../core/chars.js";
import { simEvent, get } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "db-relational", title: "リレーショナルデータベース：選択・射影・結合と表を分ける理由", unit: { major: "データベース", middle: "リレーショナルデータベース" },
  knowledge: ["k-rdb", "k-db-primary-key", "k-relational-ops", "k-db-select", "k-db-project", "k-db-join", "k-db-redundancy-anomaly", "k-data-scale", "k-scale-and-statistics"], level: 1, threeD: false,
  summary: "図書委員会の「生徒表」と「貸出表」を使い、条件で行を取り出す（選択）、列を取り出す（射影）、主キーで表をつなぐ（結合）を1行ずつ観察する。表を分けると更新のミスが防げる理由と、データの尺度も確かめる。",
};

// ---- 架空のデータ（図書委員会）----
const SF = ["生徒番号", "氏名", "クラス", "部活"];
const STU = [
  { 生徒番号: "S01", 氏名: "青山", クラス: "2-1", 部活: "写真部" },
  { 生徒番号: "S02", 氏名: "井上", クラス: "2-2", 部活: "放送部" },
  { 生徒番号: "S03", 氏名: "上田", クラス: "2-1", 部活: "囲碁部" },
  { 生徒番号: "S04", 氏名: "遠藤", クラス: "1-3", 部活: "写真部" },
  { 生徒番号: "S05", 氏名: "井上", クラス: "2-1", 部活: "放送部" },
  { 生徒番号: "S06", 氏名: "小川", クラス: "1-3", 部活: "囲碁部" },
];
const LF = ["貸出番号", "書名", "生徒番号"];
const LOAN = [
  { 貸出番号: "L01", 書名: "星の地図", 生徒番号: "S01" },
  { 貸出番号: "L02", 書名: "数の迷宮", 生徒番号: "S03" },
  { 貸出番号: "L03", 生徒番号: "S05", 書名: "海辺の詩" },
  { 貸出番号: "L04", 生徒番号: "S01", 書名: "光の速さ" },
  { 貸出番号: "L05", 生徒番号: "S06", 書名: "森の暦" },
];
const JF = ["貸出番号", "書名", "生徒番号", "氏名", "クラス", "部活"];
const FW = { 生徒番号: 66, 貸出番号: 66, 氏名: 52, クラス: 50, 部活: 62, 書名: 80 };
const W = 510, RH = 26, NS = "http://www.w3.org/2000/svg";
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

// 表のレイアウト: {x, y, fields}
const tw = fs => fs.reduce((a, f) => a + FW[f], 0);
const colX = (t, j) => t.x + t.fields.slice(0, j).reduce((a, f) => a + FW[f], 0);
const rowY = (t, r) => t.y + RH * (r + 1); // r=-1 で見出し行

export function mount(el, ctx = {}) {
  const st = { op: "select", selF: "クラス", selV: "2-1", proj: ["氏名", "部活"] };
  el.innerHTML = `
    <div class="eyebrow">体験 · データベース</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>
    <style>
      .dbr-tbl{border-collapse:collapse;font-size:13px;margin:4px 0}
      .dbr-tbl th,.dbr-tbl td{border:1px solid var(--line);padding:3px 8px;text-align:center;white-space:nowrap}
      .dbr-tbl th{background:var(--surface2)} .dbr-tbl th.pk{text-decoration:underline;color:var(--accent)}
      .dbr-tbl td.dup{background:var(--warm-soft)} .dbr-tbl td.bad{background:var(--ng-soft);color:var(--ng);font-weight:700} .dbr-tbl td.chg{background:var(--hl)}
      .dbr-scroll{overflow-x:auto;max-width:100%} .dbr-an .row>div{min-width:0;max-width:100%}
      .dbr-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px}
      .dbr-card{border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:var(--surface)}
      .dbr-card .row button{min-height:44px;flex:1;min-width:58px}
      .dbr-card.ok{border-color:var(--ok)} .dbr-card.ng{border-color:var(--ng)}
      .dbr-seg button{min-height:44px}
      .dbr-chk{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 10px;border:1px solid var(--line);border-radius:8px;margin:2px;cursor:pointer}
    </style>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div");
  grid.append(left, right);

  // ---- canvas ----
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  cv.innerHTML = `<svg viewBox="0 0 ${W} 480" role="img" aria-label="表の操作（選択・射影・結合）の様子">
    <g class="base"></g><g class="res"></g><g class="fx"></g><g class="ghost"></g><g class="act"></g><g class="sum"></g></svg>`;
  const svg = cv.querySelector("svg"), gBase = svg.querySelector(".base"), gRes = svg.querySelector(".res"), gFx = svg.querySelector(".fx"),
    gGhost = svg.querySelector(".ghost"), gAct = svg.querySelector(".act"), gSum = svg.querySelector(".sum");
  const worker = char("sorter", { size: 32, title: "操作係" }); const wg = document.createElementNS(NS, "g"); wg.appendChild(worker); gAct.appendChild(wg);
  worker.setAttribute("x", 0); worker.setAttribute("y", -3);

  const cellS = (x, y, w, text, o = {}) => `<g ${o.attr || ""}><rect x="${x}" y="${y}" width="${w}" height="${RH}" fill="${o.head ? "var(--surface2)" : "var(--surface)"}" stroke="var(--line)"/>
    <text x="${x + w / 2}" y="${y + 17.5}" font-size="13" text-anchor="middle" fill="${o.pk ? "var(--accent)" : "var(--ink)"}" font-weight="${o.head ? 700 : 400}" ${o.pk ? 'text-decoration="underline"' : ""}>${esc(text)}</text></g>`;
  // 表を描く（行ごとに <g data-r>）
  function drawTable(g, t, rows, name, pkField, titlePos = "left") {
    let s = `<g data-tbl="${name}">`;
    if (titlePos === "left") s += `<text x="${t.x - 6}" y="${t.y + 17}" font-size="12.5" text-anchor="end" fill="var(--ink2)" font-weight="700">${name}</text>`;
    else s += `<text x="${t.x}" y="${t.y - 20}" font-size="12.5" fill="var(--ink2)" font-weight="700">${name}</text>`;
    s += `<g data-r="h">` + t.fields.map((f, j) => cellS(colX(t, j), t.y, FW[f], f, { head: 1, pk: f === pkField })).join("") + `</g>`;
    if (pkField && t.fields.includes(pkField)) { const j = t.fields.indexOf(pkField); s += `<text x="${colX(t, j) + FW[pkField] / 2}" y="${t.y - 4}" font-size="10.5" text-anchor="middle" fill="var(--accent)">主キー</text>`; }
    rows.forEach((r, i) => { s += `<g data-r="${i}">` + t.fields.map((f, j) => cellS(colX(t, j), rowY(t, i), FW[f], r[f])).join("") + `</g>`; });
    g.insertAdjacentHTML("beforeend", s + `</g>`);
  }
  const rowEl = (name, r) => gBase.querySelector(`[data-tbl="${name}"] [data-r="${r}"]`);
  const box = (x, y, w, h, color, cls) => gFx.insertAdjacentHTML("beforeend", `<rect class="${cls || ""}" x="${x - 1.5}" y="${y - 1.5}" width="${w + 3}" height="${h + 3}" rx="3" fill="${color}" fill-opacity=".16" stroke="${color}" stroke-width="2.2"/>`);
  const putSorter = (x, y) => wg.setAttribute("transform", `translate(${x} ${y})`);
  let wPos = { x: 0, y: 0 };
  async function moveSorter(x, y, anim) {
    wg.style.opacity = 1; const x0 = wPos.x, y0 = wPos.y; wPos = { x, y };
    if (!anim) return putSorter(x, y);
    await tween(220, p => putSorter(x0 + (x - x0) * p, y0 + (y - y0) * p), stage);
  }
  // セルを元の位置から結果の位置へ滑らせる
  async function slide(items, anim) {
    if (!anim) return;
    const els = items.map(it => { const g = document.createElementNS(NS, "g"); g.innerHTML = cellS(it.sx, it.sy, it.w, it.text); g.querySelector("rect").setAttribute("fill", "var(--accent-soft)"); gGhost.appendChild(g); return g; });
    await tween(520, p => els.forEach((g, k) => g.setAttribute("transform", `translate(${(items[k].tx - items[k].sx) * p} ${(items[k].ty - items[k].sy) * p})`)), stage);
    els.forEach(g => g.remove());
  }
  const resCell = (t, r, j, text, head) => { if (gRes.querySelector(`[data-c="${r}-${j}"]`)) return; gRes.insertAdjacentHTML("beforeend", cellS(colX(t, j), rowY(t, r), FW[t.fields[j]], text, { head, attr: `data-c="${r}-${j}"` })); };

  // ---- レイアウト（操作ごと）----
  let L = {};
  function layout() {
    if (st.op === "join") {
      const lt = { x: 36, y: 54, fields: LF }, stt = { x: 36 + tw(LF) + 16, y: 54, fields: SF };
      const rt = { x: (W - tw(JF)) / 2, y: 54 + RH * 7 + 52, fields: JF };
      L = { lt, stt, rt, H: rt.y + RH * 6 + 34 };
    } else {
      const s = { x: (W - tw(SF)) / 2 + 10, y: 44, fields: SF };
      const rf = st.op === "select" ? SF : SF.filter(f => st.proj.includes(f));
      const rt = { x: (W - tw(rf)) / 2 + 10, y: s.y + RH * 7 + 50, fields: rf };
      L = { s, rt, H: rt.y + RH * 7 + 30 };
    }
  }
  const matches = () => STU.map((r, i) => ({ r, i })).filter(o => o.r[st.selF] === st.selV);
  function reset() {
    layout(); gBase.innerHTML = ""; gRes.innerHTML = ""; gFx.innerHTML = ""; gGhost.innerHTML = ""; gSum.innerHTML = "";
    svg.setAttribute("viewBox", `0 0 ${W} ${L.H}`); wg.style.opacity = 0; wPos = { x: 0, y: 0 };
    const midY = (L.rt.y - 30);
    if (st.op === "join") {
      drawTable(gBase, L.lt, LOAN, "貸出表", "貸出番号", "top"); drawTable(gBase, L.stt, STU, "生徒表", "生徒番号", "top");
      gBase.insertAdjacentHTML("beforeend", `<text x="${W / 2}" y="${midY}" font-size="13" text-anchor="middle" fill="var(--accent)" font-weight="700">▼ 結合：貸出表の「生徒番号」＝生徒表の「生徒番号」</text>
        <text x="${L.rt.x}" y="${L.rt.y - 6}" font-size="12.5" fill="var(--ink2)" font-weight="700">結果の表</text>`);
      JF.forEach((f, j) => resCell(L.rt, -1, j, f, 1));
    } else {
      drawTable(gBase, L.s, STU, "生徒表", "生徒番号");
      const lab = st.op === "select" ? `▼ 選択：${st.selF}が「${st.selV}」のレコード（行）を取り出す` : `▼ 射影：${st.proj.join("・")} のフィールド（列）を取り出す`;
      gBase.insertAdjacentHTML("beforeend", `<text x="${W / 2}" y="${midY}" font-size="13" text-anchor="middle" fill="var(--accent)" font-weight="700">${esc(lab)}</text>
        <text x="${L.rt.x - 6}" y="${L.rt.y + 17}" font-size="12.5" text-anchor="end" fill="var(--ink2)" font-weight="700">結果</text>`);
      if (st.op === "select") SF.forEach((f, j) => resCell(L.rt, -1, j, f, 1));
    }
    updateNums(); hud(0);
  }
  // 情報パネル：ステップ番号 i から結果を計算（戻る・最初からでも表示と一致）
  function hud(i) {
    let rows, fields, cmp, done;
    if (st.op === "select") { const n = Math.min(i, STU.length); done = `${n} / ${STU.length} 行`; rows = STU.slice(0, n).filter(r => r[st.selF] === st.selV).length; fields = SF.length; cmp = n; }
    else if (st.op === "project") { const F = SF.filter(f => st.proj.includes(f)), n = Math.min(i, F.length); done = `${n} / ${F.length} 列`; rows = n ? STU.length : 0; fields = n; cmp = 0; }
    else { const n = Math.min(i, LOAN.length); done = `${n} / ${LOAN.length} 行`; rows = n; fields = JF.length; cmp = LOAN.slice(0, n).reduce((a, ln) => a + STU.findIndex(x => x.生徒番号 === ln.生徒番号) + 1, 0); }
    stat("演算", { select: "選択", project: "射影", join: "結合" }[st.op]); stat("処理した", done);
    stat("結果のレコード", rows + " 件"); stat("結果のフィールド", fields + " 個"); stat("結果のセル数", rows * fields + " 個");
    stat("キー・条件の比較", cmp + " 回");
  }

  // ---- ステップ ----
  function buildSteps() {
    layout();
    const steps = [];
    if (st.op === "select") {
      const M = matches(); let k = 0;
      STU.forEach((r, i) => {
        const ok = r[st.selF] === st.selV, slot = ok ? k++ : -1;
        const fin = () => {
          const t = L.s; box(t.x, rowY(t, i), tw(SF), RH, ok ? "var(--accent)" : "var(--ng)");
          if (ok) SF.forEach((f, j) => resCell(L.rt, slot, j, r[f])); else { const e = rowEl("生徒表", i); if (e) e.setAttribute("opacity", ".35"); }
        };
        steps.push({
          label: `レコード${i + 1}（${r.生徒番号}）：${st.selF}は「${r[st.selF]}」→ ${ok ? "条件を満たす。結果へ" : "満たさないので取り出さない"}`,
          run: async () => {
            await moveSorter(L.s.x - 36, rowY(L.s, i) - 3, true);
            if (ok) await slide(SF.map((f, j) => ({ sx: colX(L.s, j), sy: rowY(L.s, i), tx: colX(L.rt, j), ty: rowY(L.rt, slot), w: FW[f], text: r[f] })), true);
            else await tween(250, () => {}, stage);
            fin();
          },
          snap: () => { moveSorter(L.s.x - 36, rowY(L.s, i) - 3, false); fin(); },
        });
      });
      const sum = () => summary(`選択の結果：レコード 6件 → ${M.length}件（フィールドは4つのまま）`);
      steps.push({ label: "選択の結果：条件を満たすレコード（行）だけが残る", run: async () => sum(), snap: sum });
    } else if (st.op === "project") {
      const F = L.rt.fields;
      F.forEach((f, jj) => {
        const j = SF.indexOf(f);
        const fin = () => {
          box(colX(L.s, j), L.s.y, FW[f], RH * 7, "var(--accent)");
          resCell(L.rt, -1, jj, f, 1); STU.forEach((r, i) => resCell(L.rt, i, jj, r[f]));
        };
        steps.push({
          label: `フィールド「${f}」の列を取り出す（${jj + 1}/${F.length}）`,
          run: async () => {
            await moveSorter(colX(L.s, j) + FW[f] / 2 - 16, L.s.y - 40, true);
            await slide([{ sx: colX(L.s, j), sy: L.s.y, tx: colX(L.rt, jj), ty: L.rt.y, w: FW[f], text: f }, ...STU.map((r, i) => ({ sx: colX(L.s, j), sy: rowY(L.s, i), tx: colX(L.rt, jj), ty: rowY(L.rt, i), w: FW[f], text: r[f] }))], true);
            fin();
          },
          snap: () => { moveSorter(colX(L.s, j) + FW[f] / 2 - 16, L.s.y - 40, false); fin(); },
        });
      });
      const dimRest = () => SF.forEach((f, j) => { if (!F.includes(f)) gFx.insertAdjacentHTML("beforeend", `<rect x="${colX(L.s, j)}" y="${L.s.y}" width="${FW[f]}" height="${RH * 7}" fill="var(--surface)" opacity=".6"/>`); });
      const sum = () => { if (!gFx.querySelector(".dimdone")) { dimRest(); gFx.insertAdjacentHTML("beforeend", `<g class="dimdone"/>`); } summary(`射影の結果：フィールド 4つ → ${F.length}つ（レコードは6件のまま）`); };
      steps.push({ label: "射影の結果：選んだフィールド（列）だけが残る", run: async () => sum(), snap: sum });
    } else {
      LOAN.forEach((ln, i) => {
        const j = STU.findIndex(s => s.生徒番号 === ln.生徒番号), s = STU[j];
        const kx = colX(L.lt, 2) + FW.生徒番号, ky = rowY(L.lt, i) + RH / 2, sx = L.stt.x, sy = rowY(L.stt, j) + RH / 2;
        const fin = () => {
          box(colX(L.lt, 2), rowY(L.lt, i), FW.生徒番号, RH, "var(--info)"); box(L.stt.x, rowY(L.stt, j), tw(SF), RH, "var(--info)");
          gFx.insertAdjacentHTML("beforeend", `<path d="M${kx} ${ky} C ${kx + 10} ${ky}, ${sx - 10} ${sy}, ${sx} ${sy}" fill="none" stroke="var(--info)" stroke-width="2" opacity=".7"/>`);
          JF.forEach((f, c) => resCell(L.rt, i, c, c < 3 ? ln[f] : s[f]));
        };
        steps.push({
          label: `${ln.貸出番号}：生徒番号「${ln.生徒番号}」→ 生徒表で同じ生徒番号のレコード（${s.氏名}）を見つけてつなぐ`,
          run: async () => {
            await moveSorter(2, rowY(L.lt, i) - 3, true);
            box(colX(L.lt, 2), rowY(L.lt, i), FW.生徒番号, RH, "var(--info)"); await tween(300, () => {}, stage);
            box(L.stt.x, rowY(L.stt, j), tw(SF), RH, "var(--info)"); await tween(250, () => {}, stage);
            await slide([...LF.map((f, c) => ({ sx: colX(L.lt, c), sy: rowY(L.lt, i), tx: colX(L.rt, c), ty: rowY(L.rt, i), w: FW[f], text: ln[f] })),
              ...["氏名", "クラス", "部活"].map((f, c) => ({ sx: colX(L.stt, SF.indexOf(f)), sy: rowY(L.stt, j), tx: colX(L.rt, 3 + c), ty: rowY(L.rt, i), w: FW[f], text: s[f] }))], true);
            fin();
          },
          snap: () => { moveSorter(2, rowY(L.lt, i) - 3, false); fin(); },
        });
      });
      const sum = () => summary("結合の結果：各貸出に、生徒番号が一致する生徒の情報がついた（5件×6）");
      steps.push({ label: "結合の結果：2つの表が共通のフィールド（生徒番号）で1つの表になる", run: async () => sum(), snap: sum });
    }
    return steps;
  }
  function summary(text) { gSum.innerHTML = `<text x="${W / 2}" y="${L.H - 9}" font-size="12.5" text-anchor="middle" fill="var(--ink)" font-weight="700">${esc(text)}</text>`; wg.style.opacity = 0; }

  // ---- 操作パネル ----
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  const vals = f => [...new Set(STU.map(r => r[f]))];
  ctl.innerHTML = `
    <h3 style="margin-top:0">操作を選ぶ</h3>
    <div class="seg dbr-seg" role="group" aria-label="関係演算">${[["select", "選択"], ["project", "射影"], ["join", "結合"]].map(([k, t]) => `<button data-op="${k}" aria-pressed="${k === st.op}">${t}</button>`).join("")}</div>
    <div data-o="opt" style="margin-top:8px"></div>
    <div class="callout" data-o="calc"></div>`;
  const out = k => ctl.querySelector(`[data-o="${k}"]`);
  function drawOpt() {
    const o = out("opt");
    if (st.op === "select") o.innerHTML = `<div class="row"><label class="field">条件のフィールド<select data-k="selF">${["クラス", "部活"].map(f => `<option ${f === st.selF ? "selected" : ""}>${f}</option>`).join("")}</select></label>
      <label class="field">値<select data-k="selV">${vals(st.selF).map(v => `<option ${v === st.selV ? "selected" : ""}>${v}</option>`).join("")}</select></label></div>`;
    else if (st.op === "project") o.innerHTML = `<div style="font-size:14px">取り出すフィールド（1つ以上）</div>` + SF.map(f => `<label class="dbr-chk"><input type="checkbox" data-pf="${f}" ${st.proj.includes(f) ? "checked" : ""}>${f}</label>`).join("");
    else o.innerHTML = `<p style="font-size:14px;margin:4px 0">貸出表の「生徒番号」は、生徒表の主キー「生徒番号」を参照するフィールド（外部キー）。値が同じレコードどうしをつなぐ。</p>`;
  }
  function updateNums() {
    let s;
    if (st.op === "select") s = `<b>選択</b>＝条件を満たす<b>レコード（行）</b>を取り出す<br><span class="mono">生徒表 6件×4フィールド → ${matches().length}件×4フィールド</span>`;
    else if (st.op === "project") s = `<b>射影</b>＝一部の<b>フィールド（列）</b>を取り出す<br><span class="mono">生徒表 6件×4フィールド → 6件×${st.proj.length}フィールド</span>`;
    else s = `<b>結合</b>＝共通のフィールドで<b>複数の表を1つ</b>にする<br><span class="mono">貸出表 5件×3 ＋ 生徒表 6件×4 → 5件×6フィールド</span>`;
    out("calc").innerHTML = s;
  }
  function changed(k, v) { stage.setSteps(buildSteps()); simEvent(meta.id, "operate", { k, v }); }
  ctl.addEventListener("click", e => {
    const b = e.target.closest("[data-op]"); if (!b) return;
    st.op = b.dataset.op; ctl.querySelectorAll("[data-op]").forEach(x => x.setAttribute("aria-pressed", x === b)); drawOpt(); changed("op", st.op);
  });
  ctl.addEventListener("change", e => {
    const k = e.target.dataset.k, pf = e.target.dataset.pf;
    if (k === "selF") { st.selF = e.target.value; st.selV = vals(st.selF)[0]; drawOpt(); }
    else if (k === "selV") st.selV = e.target.value;
    else if (pf) {
      const on = SF.filter(f => ctl.querySelector(`[data-pf="${f}"]`).checked);
      if (!on.length) { e.target.checked = true; return; }
      st.proj = on;
    } else return;
    changed(k || "proj", k ? st[k] : st.proj.join(","));
  });

  // ---- stage ----
  const obs = document.createElement("div"); left.appendChild(obs);
  let cycIdx = 0;
  const stage = createStage(obs, { reset, steps: [], onStep: i => { hud(i); if (i > 0 && cycIdx === 1) { cyc.set(2); cycIdx = 2; } } });
  if (!(window.matchMedia && matchMedia("(min-width: 981px)").matches)) left.appendChild(ctl); // スマホでは操作パネルを観察の直下に
  const leg = legend(["sorter"]); leg.querySelector("span").innerHTML = "<b>操作係</b> … 関係演算の手順を表す。選択では各レコードの条件を調べ、射影では列を取り出し、結合ではキーの値が同じレコードを探す"; left.appendChild(leg);
  note(left, "実際のデータベース管理システム（RDBMS）では、SQL などのデータベース言語で命令すると、このような処理が一瞬で行われます。ここでは手順が見えるよう1レコード（1列）ずつ動かしています。操作係は手順を表す比喩で、実物の中に作業者はいません。なお、関係演算の理論では射影の結果に同じ行ができると1つにまとめますが、ここでは元の行との対応が見えるようにそのまま並べています。");

  // ---- 表を分ける理由（更新時の不整合）----
  const an = document.createElement("div"); an.className = "panel dbr-an"; an.style.marginTop = "var(--gap)"; const wide = window.matchMedia && matchMedia("(min-width: 981px)").matches; (wide ? left : el).appendChild(an);
  const AF = ["貸出番号", "生徒番号", "氏名", "部活", "書名"];
  const an0 = () => ({ flat: LOAN.map(l => { const s = STU.find(x => x.生徒番号 === l.生徒番号); return { 貸出番号: l.貸出番号, 生徒番号: l.生徒番号, 氏名: s.氏名, 部活: s.部活, 書名: l.書名 }; }),
    stu: STU.map(s => ({ 生徒番号: s.生徒番号, 氏名: s.氏名, 部活: s.部活 })), edits: 0, editsSplit: 0, msg: "", chg: new Set(), tried: new Set() });
  let A = an0();
  an.innerHTML = `<div class="eyebrow">なぜ表を分けるのか：重複と更新時の不整合</div>
    <p style="margin:.3em 0">出来事：<b>S01 青山さんが写真部から放送部へ移った。</b> 2つの設計で部活を書き換えてみよう。</p>
    <div class="row" style="align-items:flex-start;gap:18px">
      <div><h3 style="margin:.2em 0">設計A：1つの表（分けない）</h3><div class="dbr-scroll" data-o="flat"></div>
        <div class="row"><button class="btn sm ghost" data-an="one">見つけた1行だけ直す</button><button class="btn sm ghost" data-an="all">S01の行を全部探して直す</button></div></div>
      <div><h3 style="margin:.2em 0">設計B：貸出表＋生徒表（分ける）</h3><div class="row" style="align-items:flex-start"><div class="dbr-scroll" data-o="loan"></div><div class="dbr-scroll" data-o="stu"></div></div>
        <div class="row"><button class="btn sm ghost" data-an="split">生徒表の1か所を直す</button></div></div>
    </div>
    <div class="row" style="margin-top:6px"><button class="btn sm plain" data-an="reset">元に戻す</button><span class="tag warm">黄土色＝同じ情報の重複</span><span class="tag ng">赤＝不整合</span></div>
    <div data-o="anmsg" aria-live="polite"></div>`;
  const ao = k => an.querySelector(`[data-o="${k}"]`);
  const tbl = (fs, rows, pk, cls = () => "") => `<table class="dbr-tbl"><tr>${fs.map(f => `<th class="${f === pk ? "pk" : ""}">${f}</th>`).join("")}</tr>${rows.map((r, i) => `<tr>${fs.map(f => `<td class="${cls(r, f, i)}">${esc(r[f])}</td>`).join("")}</tr>`).join("")}</table>`;
  function drawAn() {
    const cnt = {}; A.flat.forEach(r => cnt[r.生徒番号] = (cnt[r.生徒番号] || 0) + 1);
    const clubs = {}; A.flat.forEach(r => (clubs[r.生徒番号] = clubs[r.生徒番号] || new Set()).add(r.部活));
    stat("重複セル（1表）", A.flat.reduce((n, r) => n + (cnt[r.生徒番号] > 1 ? 2 : 0), 0) + " 個"); stat("不整合の行", A.flat.filter(r => clubs[r.生徒番号].size > 1).length + " 行");
    stat("書き換えたセル", A.chg.size + " 個");
    ao("flat").innerHTML = tbl(AF, A.flat, "貸出番号", (r, f, i) => {
      if (f === "部活" && clubs[r.生徒番号].size > 1) return "bad";
      if (A.chg.has("f" + i) && f === "部活") return "chg";
      return cnt[r.生徒番号] > 1 && (f === "氏名" || f === "部活") ? "dup" : "";
    });
    ao("loan").innerHTML = tbl(LF, LOAN, "貸出番号");
    ao("stu").innerHTML = tbl(["生徒番号", "氏名", "部活"], A.stu, "生徒番号", (r, f) => A.chg.has("s" + r.生徒番号) && f === "部活" ? "chg" : "");
    ao("anmsg").innerHTML = A.msg;
  }
  an.addEventListener("click", e => {
    const a = e.target.closest("[data-an]")?.dataset.an; if (!a) return;
    if (a === "reset") { const t = A.tried; A = an0(); A.tried = t; drawAn(); return; }
    A.tried.add(a); simEvent(meta.id, "operate", { k: "anomaly", v: a });
    if (a === "one") {
      const i = A.flat.findIndex(r => r.生徒番号 === "S01" && r.部活 !== "放送部");
      if (i >= 0) { A.flat[i].部活 = "放送部"; A.edits++; A.chg.add("f" + i); }
      const bad = new Set(A.flat.filter(r => r.生徒番号 === "S01").map(r => r.部活)).size > 1;
      A.msg = bad ? `<div class="callout ng">設計A：書き換え ${A.edits}か所。<b>同じS01なのに部活が「写真部」と「放送部」の2通り</b>になった＝<b>不整合</b>。どちらが正しいか表からは分からない。</div>`
        : `<div class="callout">設計A：書き換え ${A.edits}か所。全部直せたので不整合はない。</div>`;
    } else if (a === "all") {
      A.flat.forEach((r, i) => { if (r.生徒番号 === "S01" && r.部活 !== "放送部") { r.部活 = "放送部"; A.edits++; A.chg.add("f" + i); } });
      A.msg = `<div class="callout warm">設計A：S01が現れる行を全部探して直した（合計 ${A.edits}か所）。<b>重複している数だけ書き換えが必要</b>で、1つでも見落とすと不整合になる。貸出が増えるほど手間と危険が増える。</div>`;
    } else if (a === "split") {
      const s = A.stu.find(r => r.生徒番号 === "S01"); if (s.部活 !== "放送部") { s.部活 = "放送部"; A.editsSplit++; A.chg.add("sS01"); }
      const view = LOAN.filter(l => l.生徒番号 === "S01").map(l => `${l.貸出番号}（${l.書名}）→ ${s.部活}`).join("、");
      A.msg = `<div class="callout ok">設計B：生徒表の<b>1か所</b>だけ書き換えた（${A.editsSplit}か所）。貸出表は生徒番号で生徒表を参照しているので、結合して見ると ${view} と、<b>すべて自動的に正しくそろう</b>。</div>`;
    }
    drawAn();
    if (A.tried.has("one") && A.tried.has("split") && anDone) { anDone(); anDone = null; }
  });
  let anDone = null; const anPromise = new Promise(r => anDone = r);
  drawAn();

  // ---- データの整理：尺度水準 ----
  const sc = document.createElement("div"); sc.className = "panel"; sc.style.marginTop = "var(--gap)"; (wide ? left : el).appendChild(sc);
  const SC = ["名義", "順序", "間隔", "比例"];
  const CARDS = [
    { n: "図書室の室温", ex: "18℃, 21℃, 24℃", a: 2, why: "差（3℃上がった）には意味がある。しかし0℃は「温度がない」ではないので、「20℃は10℃の2倍」とは言えない（比は無意味）。" },
    { n: "部活名", ex: "写真部・放送部・囲碁部", a: 0, why: "区別するだけのデータ。順番も計算も意味がない。代表値として使えるのは最頻値。" },
    { n: "1か月に借りた冊数", ex: "0冊, 2冊, 4冊", a: 3, why: "0冊は本当に「借りていない」。4冊は2冊の2倍と言える（比に意味がある）。" },
    { n: "本の満足度アンケート", ex: "1:不満 〜 5:満足", a: 1, why: "大小の順番には意味があるが、1と2の差と4と5の差が同じとは言えない。平均値より中央値・最頻値を使う。" },
    { n: "生徒番号（主キー）", ex: "S01, S02, S03 …", a: 0, why: "番号の形でも、生徒を区別するための記号。足したり平均したりしても意味がない。" },
    { n: "1日の読書時間", ex: "0分, 15分, 30分", a: 3, why: "0分は読書していない（絶対的な0）。30分は15分の2倍と言える。" },
    { n: "本の出版年（西暦）", ex: "1998年, 2010年, 2024年", a: 2, why: "差（12年後）には意味がある。西暦0年は「時間がない」ではないので、比は無意味。" },
    { n: "貸出ランキングの順位", ex: "1位, 2位, 3位 …", a: 1, why: "順番には意味があるが、1位と2位の差と2位と3位の差が同じとは限らない。" },
  ];
  sc.innerHTML = `<div class="eyebrow">データの整理：尺度水準（条件を変えて考える）</div>
    <p style="margin:.3em 0">図書委員会が集めたデータを4つの尺度に仕分けよう。迷ったら順に問う：<b>順番に意味がある？</b> → <b>差（間隔）に意味がある？</b> → <b>0が「何もない」を表し、「2倍」と言える？</b></p>
    <div class="dbr-cards"></div><div data-o="sctab"></div>`;
  const cards = sc.querySelector(".dbr-cards"); let scDone = 0, scOk = 0, scResolve; const scPromise = new Promise(r => scResolve = r);
  CARDS.forEach(c => {
    const d = document.createElement("div"); d.className = "dbr-card";
    d.innerHTML = `<b>${c.n}</b><div class="muted" style="font-size:13px">例：${c.ex}</div><div class="row" style="margin-top:6px;gap:6px">${SC.map((s, i) => `<button class="btn sm plain" data-s="${i}">${s}</button>`).join("")}</div><div class="fb" aria-live="polite"></div>`;
    d.addEventListener("click", e => {
      const b = e.target.closest("[data-s]"); if (!b || d.dataset.done) return; d.dataset.done = 1;
      const i = +b.dataset.s, ok = i === c.a; d.classList.add(ok ? "ok" : "ng");
      d.querySelectorAll("[data-s]").forEach(x => { x.disabled = true; if (+x.dataset.s === c.a) x.style.borderColor = "var(--ok)"; });
      d.querySelector(".fb").innerHTML = `<div style="font-size:13px;margin-top:6px"><span class="tag ${ok ? "ok" : "ng"}">${ok ? "正解" : "ちがう"}</span> ${SC[c.a]}尺度（${c.a < 2 ? "質的データ" : "量的データ"}）。${c.why}</div>`;
      simEvent(meta.id, "operate", { k: "scale", v: c.n, ok }); if (ok) scOk++;
      if (++scDone === CARDS.length) { showScaleTable(); scResolve(); scaleReport(); }
    });
    cards.appendChild(d);
  });
  function showScaleTable() {
    const T = [["名義", "○", "×", "×", "×"], ["順序", "○", "○", "×", "×"], ["間隔", "○", "○", "○", "×"], ["比例", "○", "○", "○", "○"]];
    sc.querySelector('[data-o="sctab"]').innerHTML = `<h3>まとめ：尺度と意味のある計算</h3><div class="dbr-scroll"><table class="dbr-tbl"><tr><th>尺度</th><th>最頻値</th><th>中央値・大小比較</th><th>差・平均値</th><th>比（何倍）</th></tr>
      ${T.map(r => `<tr><th>${r[0]}尺度</th>${r.slice(1).map(v => `<td>${v}</td>`).join("")}</tr>`).join("")}</table></div>
      <p class="muted" style="font-size:13px">名義・順序＝質的データ、間隔・比例＝量的データ。数字で書かれていても質的データのことがある（生徒番号、アンケートの1〜5）。</p>`;
  }


  // ---- ミッション（ゲーム要素）：条件変更の段階から ----
  const msHost = document.createElement("div"); msHost.hidden = true; msHost.style.marginTop = "var(--gap)";
  const MS = missionPanel(msHost, meta.id, [
    { id: "scale", title: "尺度の目利き", goal: "尺度水準のカード8枚を<b>1回ずつ</b>仕分ける（やり直し不可）。正しく仕分けた割合が得点（初回のみ採点）。", stars: [60, 85, 100] },
    { id: "design", title: "重複ゼロの設計", goal: "6つの項目を表1・表2に配置し、主キーを決めて「判定」。<b>主キーで行が決まる・結合で元に戻せる・同じ情報を重複させない・借りていない生徒も登録できる</b>ほど高得点。判定をやり直すたびに −10。", stars: [60, 80, 100] },
    { id: "query", title: "注文どおりの表", goal: "お題の表を、選択・射影・結合を組み合わせて作る（応用の問いの後に挑戦できる）。<b>最少の操作数</b>で1回で正解なら100点。不正解の提出 −20、余分な操作 −10。", stars: [60, 80, 100] },
  ]);
  let msOn = false;
  const scaleDoneBefore = !!get().game?.missions?.[meta.id]?.scale; // 初回の仕分けだけ採点（開き直して稼げない）
  function scaleReport() { if (msOn && scDone === CARDS.length && !scaleDoneBefore) MS.report("scale", Math.round(scOk / CARDS.length * 100), `${scOk}/${CARDS.length}枚正解`); }

  // 設計ミッション：関数従属（貸出番号→書名・生徒番号、生徒番号→氏名・クラス・部活）
  const DF = ["貸出番号", "書名", "生徒番号", "氏名", "クラス", "部活"], SA = ["氏名", "クラス", "部活"];
  const clo = S => { const c = new Set(S); if (c.has("貸出番号")) { c.add("書名"); c.add("生徒番号"); } if (c.has("生徒番号")) SA.forEach(f => c.add(f)); return c; };
  const dz = { place: Object.fromEntries(DF.map(f => [f, 1])), pk: ["貸出番号", ""], tries: 0 };
  const dsg = document.createElement("div"); dsg.className = "panel"; msHost.appendChild(dsg);
  dsg.innerHTML = `<h3 style="margin-top:0">設計ミッション：表の分け方</h3>
    <p class="muted" style="font-size:13px;margin:.2em 0">ヒント：同じ氏名の生徒がいる（井上さん2人）。本を1冊も借りていない生徒もいる。</p>
    <div data-o="dfs"></div><div class="row" data-o="dpk" style="margin-top:6px"></div>
    <div class="row" style="margin-top:6px"><button class="btn" data-a="dj">判定</button></div><div data-o="dres" aria-live="polite"></div>`;
  const dq = k => dsg.querySelector(`[data-o="${k}"]`);
  const tblOf = t => DF.filter(f => dz.place[f] === t || dz.place[f] === 3);
  function drawDz() {
    dq("dfs").innerHTML = DF.map(f => `<div class="row" style="justify-content:space-between;gap:6px;margin:3px 0"><span style="min-width:5em">${f}</span><div class="seg" role="group" aria-label="${f}の置き場所">${[[1, "表1"], [2, "表2"], [3, "両方"]].map(([v, t]) => `<button data-df="${f}" data-dv="${v}" aria-pressed="${dz.place[f] === v}" style="min-height:44px">${t}</button>`).join("")}</div></div>`).join("");
    dq("dpk").innerHTML = [1, 2].map(t => { const fs = tblOf(t); if (!fs.includes(dz.pk[t - 1])) dz.pk[t - 1] = fs[0] || "";
      return `<label class="field">表${t}の主キー<select data-dpk="${t}" ${fs.length ? "" : "disabled"}>${fs.length ? fs.map(f => `<option ${f === dz.pk[t - 1] ? "selected" : ""}>${f}</option>`).join("") : "<option>（空）</option>"}</select></label>`; }).join("");
  }
  dsg.addEventListener("click", e => {
    const b = e.target.closest("[data-df]"); if (b) { dz.place[b.dataset.df] = +b.dataset.dv; drawDz(); return; }
    if (e.target.closest('[data-a="dj"]')) designJudge();
  });
  dsg.addEventListener("change", e => { const t = e.target.dataset.dpk; if (t) dz.pk[t - 1] = e.target.value; });
  function designJudge() {
    const T = [tblOf(1), tblOf(2)].map((fs, i) => ({ fs, pk: dz.pk[i], n: i + 1 })).filter(t => t.fs.length);
    let score, msg = [];
    const badPk = T.find(t => { const c = clo([t.pk]); return !t.fs.every(f => c.has(f)); });
    if (badPk) { score = 10; msg.push(`表${badPk.n}の主キー「${badPk.pk}」では、行を1つに決められない（同じ値の行ができる）`); }
    else if (T.length === 2 && (() => { const sh = T[0].fs.filter(f => T[1].fs.includes(f)); const c = clo(sh); return !sh.length || !(T[0].fs.every(f => c.has(f)) || T[1].fs.every(f => c.has(f))); })()) {
      score = 20; msg.push("2つの表に共通する項目で、元の情報を正しくつなげ（結合でき）ない");
    } else {
      const R = new Set(); T.forEach(t => { if (t.pk === "貸出番号") t.fs.filter(f => SA.includes(f)).forEach(f => R.add(f)); });
      const noStu = !T.some(t => t.pk === "生徒番号");
      score = 100 - 20 * R.size - (noStu ? 20 : 0);
      if (R.size) msg.push(`貸出ごとに「${[...R].join("・")}」が重複（S01は2回借りている）`);
      if (noStu) msg.push("本を借りていない生徒（S02・S04）を登録できない");
    }
    const pen = Math.min(30, dz.tries * 10); if (score < 100) dz.tries++;
    const fin = Math.max(0, score - pen);
    dq("dres").innerHTML = `<div class="callout ${score === 100 ? "ok" : "warm"}" style="font-size:14px">${T.map(t => `表${t.n}（主キー <u>${t.pk}</u>）：${t.fs.join("・")}`).join("<br>")}<br>
      ${msg.length ? msg.join("<br>") : "主キーで行が決まり、生徒番号で結合でき、重複もない。"}<br><b>得点 ${fin}</b>${pen ? `（設計 ${score} − やり直し ${pen}）` : ""}</div>`;
    MS.report("design", fin, msg.length ? msg[0] : "重複なし・結合可"); simEvent(meta.id, "operate", { k: "design", v: score });
  }
  drawDz();

  // クエリミッション
  const TB = { 生徒表: { cols: SF, rows: STU }, 貸出表: { cols: LF, rows: LOAN } };
  function exec(start, ops) {
    let cols = [...TB[start].cols], rows = TB[start].rows.map(r => ({ ...r })), joined = false;
    for (const o of ops) {
      if (o.t === "join") { const oth = TB[start === "生徒表" ? "貸出表" : "生徒表"]; joined = true;
        rows = rows.flatMap(r => oth.rows.filter(x => x.生徒番号 === r.生徒番号).map(x => ({ ...x, ...r }))); cols = [...cols, ...oth.cols.filter(f => !cols.includes(f))]; }
      else if (o.t === "sel") rows = rows.filter(r => r[o.f] === o.v);
      else { cols = cols.filter(f => o.fs.includes(f)); rows = rows.map(r => Object.fromEntries(cols.map(f => [f, r[f]]))); }
    }
    return { cols, rows, joined };
  }
  const QT = [
    { q: "囲碁部の生徒が借りた本の<b>書名と氏名</b>", s: "貸出表", ops: [{ t: "join" }, { t: "sel", f: "部活", v: "囲碁部" }, { t: "proj", fs: ["書名", "氏名"] }] },
    { q: "クラス 1-3 の生徒<b>全員</b>の<b>氏名と部活</b>（本を借りていない人も）", s: "生徒表", ops: [{ t: "sel", f: "クラス", v: "1-3" }, { t: "proj", fs: ["氏名", "部活"] }] },
    { q: "写真部の生徒が借りた本の<b>貸出番号</b>", s: "生徒表", ops: [{ t: "join" }, { t: "sel", f: "部活", v: "写真部" }, { t: "proj", fs: ["貸出番号"] }] },
    { q: "氏名が井上の生徒<b>全員</b>の<b>生徒番号とクラス</b>", s: "生徒表", ops: [{ t: "sel", f: "氏名", v: "井上" }, { t: "proj", fs: ["生徒番号", "クラス"] }] },
  ];
  const key = R => { const c = [...R.cols].sort(); return c.join("|") + "#" + R.rows.map(r => c.map(f => r[f]).join("|")).sort().join("/"); };
  const qz = { task: QT[Math.floor(Math.random() * QT.length)], start: "生徒表", ops: [], fails: 0, t: "sel" };
  const qry = document.createElement("div"); qry.className = "panel"; qry.hidden = true; msHost.appendChild(qry);
  function drawQ() {
    const R = exec(qz.start, qz.ops), T = qz.task;
    stat("クエリの操作数", qz.ops.length + " 個"); stat("クエリ結果", `${R.rows.length} 件×${R.cols.length}`);
    const vals = f => [...new Set(R.rows.map(r => r[f]))];
    if (!R.cols.includes(qz.f)) qz.f = R.cols.find(f => f !== "生徒番号" && f !== "貸出番号") || R.cols[0];
    const opUI = qz.t === "join" ? (R.joined || !R.cols.includes("生徒番号") ? `<p class="muted" style="font-size:13px">結合できない（もう結合済み、または生徒番号の列がない）</p>` : `<p style="font-size:13px;margin:4px 0">生徒番号が等しい行どうしを、もう一方の表とつなぐ</p>`)
      : qz.t === "sel" ? `<div class="row"><label class="field">フィールド<select data-q="f">${R.cols.map(f => `<option ${f === qz.f ? "selected" : ""}>${f}</option>`).join("")}</select></label><label class="field">値<select data-q="v">${vals(qz.f).map(v => `<option>${esc(v)}</option>`).join("")}</select></label></div>`
      : `<div>${R.cols.map(f => `<label class="dbr-chk"><input type="checkbox" data-qp="${f}">${f}</label>`).join("")}</div>`;
    const opTxt = o => o.t === "join" ? "結合（生徒番号）" : o.t === "sel" ? `選択（${o.f}＝${o.v}）` : `射影（${o.fs.join("・")}）`;
    qry.innerHTML = `<h3 style="margin-top:0">クエリミッション</h3>
      <div class="callout">お題：${T.q}の一覧を作る</div>
      <div class="row"><label class="field">はじめの表<select data-q="start" ${qz.ops.length ? "disabled" : ""}>${Object.keys(TB).map(k => `<option ${k === qz.start ? "selected" : ""}>${k}</option>`).join("")}</select></label></div>
      <div class="mono" style="font-size:13px;margin:4px 0">${qz.start}${qz.ops.map(o => " → " + opTxt(o)).join("")}</div>
      <div class="seg dbr-seg" role="group" aria-label="追加する操作">${[["sel", "選択"], ["proj", "射影"], ["join", "結合"]].map(([k, t]) => `<button data-qt="${k}" aria-pressed="${k === qz.t}">${t}</button>`).join("")}</div>
      <div style="margin-top:6px">${opUI}</div>
      <div class="row" style="margin-top:6px"><button class="btn sm ghost" data-qa="add">操作を追加</button><button class="btn sm plain" data-qa="undo" ${qz.ops.length ? "" : "disabled"}>1つ戻す</button><button class="btn sm" data-qa="submit" ${qz.ops.length ? "" : "disabled"}>提出</button></div>
      <div class="dbr-scroll"><table class="dbr-tbl"><tr>${R.cols.map(f => `<th>${f}</th>`).join("")}</tr>${R.rows.map(r => `<tr>${R.cols.map(f => `<td>${esc(r[f])}</td>`).join("")}</tr>`).join("")}</table></div>
      <div class="muted" style="font-size:12.5px">いまの結果：${R.rows.length}件×${R.cols.length}フィールド／不正解の提出 ${qz.fails}回</div><div data-o="qres" aria-live="polite"></div>`;
  }
  qry.addEventListener("click", e => {
    const t = e.target.closest("[data-qt]"); if (t) { qz.t = t.dataset.qt; drawQ(); return; }
    const a = e.target.closest("[data-qa]")?.dataset.qa; if (!a) return;
    const R = exec(qz.start, qz.ops);
    if (a === "add") {
      if (qz.t === "join") { if (R.joined || !R.cols.includes("生徒番号")) return; qz.ops.push({ t: "join" }); }
      else if (qz.t === "sel") qz.ops.push({ t: "sel", f: qry.querySelector('[data-q="f"]').value, v: qry.querySelector('[data-q="v"]').value });
      else { const fs = [...qry.querySelectorAll("[data-qp]:checked")].map(x => x.dataset.qp); if (!fs.length) return; qz.ops.push({ t: "proj", fs }); }
      simEvent(meta.id, "operate", { k: "query", v: qz.ops.length }); drawQ();
    } else if (a === "undo") { qz.ops.pop(); drawQ(); }
    else if (a === "submit") {
      const ok = key(R) === key(exec(qz.task.s, qz.task.ops)), min = qz.task.ops.length;
      let sc = 0, det;
      if (ok) { sc = 100 - 20 * qz.fails - 10 * Math.max(0, qz.ops.length - min); det = `操作${qz.ops.length}回（最少${min}）・不正解${qz.fails}回`; }
      else { qz.fails++; det = "表がお題とちがう"; }
      qry.querySelector('[data-o="qres"]').innerHTML = `<div class="callout ${ok ? "ok" : "ng"}">${ok ? `正解！ ${det}` : `ちがう。${R.joined && qz.task.ops[0].t !== "join" ? "結合すると、本を借りていない生徒の行は消える（つなぐ相手がない）。" : "列・行の数とお題を見比べよう。"}`}</div>`;
      MS.report("query", Math.max(0, sc), det); simEvent(meta.id, "operate", { k: "querySubmit", ok });
    }
  });
  qry.addEventListener("change", e => { const q = e.target.dataset.q; if (q === "start") { qz.start = e.target.value; drawQ(); } else if (q === "f") { qz.f = e.target.value; drawQ(); } });
  drawQ();

  // ---- learning cycle ----
  const flow = document.createElement("div"); if (ctl.parentNode === right) right.insertBefore(flow, ctl); else right.appendChild(flow);
  right.appendChild(msHost);
  (async () => {
    guide(flow, "左は図書委員会の<b>生徒表</b>。1行＝<b>レコード</b>（1人分）、1列＝<b>フィールド</b>（項目）。まず予測しよう。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "生徒表に「選択（クラスが 2-1）」を行うと、結果の表はどうなる？",
      choices: ["レコード（行）が減り、フィールド（列）は4つのまま", "フィールド（列）が減り、レコード（行）は6件のまま", "レコードもフィールドも減る", "2つの表が1つになる"], answer: 0, k: ["k-relational-ops", "k-db-select"] };
    await ask(flow, P1);
    cyc.set(1); cycIdx = 1;
    guide(flow, "操作は「選択」のまま、左の ▶（またはコマ送り ▶|）で1レコードずつ観察しよう。条件の値を変えてもよい。");
    await waitDone(() => st.op === "select");
    cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "選択は条件を満たす<b>レコード（行）</b>を取り出す操作。フィールドの数は変わらない。列を取り出すのは<b>射影</b>。");
    guide(flow, "「射影」「結合」も ▶ で試そう。射影では行の数、結合では何を手がかりに行をつなぐかに注目。");
    await ask(flow, { simId: meta.id, type: "reason", q: "生徒表の<b>主キー</b>に「氏名」ではなく「生徒番号」を使うのはなぜ？（生徒表をよく見よう）",
      choices: ["生徒番号のほうが文字数が少ないから", "氏名には同じ値（井上さんが2人）があり得て、レコードを1つに特定できないから", "主キーは必ず数字でなければならないから", "氏名は個人情報なので表に入れてはいけないから"], answer: 1,
      why: "主キーは、表の中でレコードを<b>1つに特定できる（値が重複しない）</b>フィールド。S02 と S05 はどちらも「井上」なので、氏名では区別できない。結合でも、生徒番号で正しい1人を見つけている。", k: ["k-db-primary-key"] });
    cyc.set(4); cycIdx = 4;
    guide(flow, "<b>「なぜ表を分けるのか」</b>の欄で、設計Aの「見つけた1行だけ直す」と、設計Bの「生徒表の1か所を直す」を両方試そう。");
    await anPromise;
    await ask(flow, { simId: meta.id, type: "explain", q: "表を「貸出表」と「生徒表」に分けると更新時の不整合を防げる理由として、最も適切なのは？",
      choices: ["表が2つになるとデータ量が必ず2倍になり、安全になるから", "生徒の部活が生徒表の1か所だけに記録され、貸出表は生徒番号で参照するので、1回の書き換えですべての貸出に正しく反映されるから", "貸出表に部活を何度も書いておけば、どれかが正しく残るから", "表を分けると、選択や射影が使えなくなり、誤った操作ができなくなるから"], answer: 1,
      why: "同じ情報が何か所にも重複していると、更新のときに書き換え漏れが起き、値が食い違う（不整合）。表を分けて重複をなくし、主キーで関連づける（リレーションシップ）と、変更は1か所で済む。", k: ["k-rdb", "k-db-redundancy-anomaly"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false; msOn = true; scaleReport();
    guide(flow, "下の<b>ミッション</b>にも挑戦できる（表の分け方の設計）。条件を変えて考えよう：<b>尺度水準</b>の欄のカードを8枚すべて仕分けてみよう。データを集めて整理するときは、どんな計算に意味があるかが尺度で決まる。");
    await scPromise;
    await ask(flow, { simId: meta.id, type: "reason", q: "図書室の室温が 10℃ から 20℃ になった。「2倍暖かくなった」と言えないのはなぜ？",
      choices: ["温度は質的データだから", "室温は間隔尺度で、0℃が「温度がない」を表さない（0が相対的）ので、比に意味がないから", "10と20は順序がないから", "温度は小数を含むから"], answer: 1,
      why: "間隔尺度は差に意味があるが、0が絶対的ではないので比は無意味。比例尺度（冊数・時間・距離など）は0が「何もない」を表すので「2倍」と言える。", k: ["k-data-scale", "k-scale-and-statistics"] });
    cyc.set(6); cycIdx = 6;
    await ask(flow, { simId: meta.id, type: "apply", q: "貸出表と生徒表から「クラス 2-1 の生徒が借りた本の<b>書名</b>だけの一覧」を作りたい。操作の組み合わせとして正しいものは？（左で結合を試して確かめてよい）",
      choices: ["貸出表から書名を射影 → クラスが 2-1 のレコードを選択", "貸出表と生徒表を生徒番号で結合 → クラスが 2-1 のレコードを選択 → 書名を射影", "生徒表からクラスが 2-1 のレコードを選択 → 氏名を射影", "貸出表と生徒表を氏名で結合 → クラスが 2-1 のレコードを選択 → 書名を射影"], answer: 1,
      why: "書名は貸出表に、クラスは生徒表にあるので、まず主キー（生徒番号）で<b>結合</b>。次に条件で行を<b>選択</b>し、最後に必要な列を<b>射影</b>する。①は射影でクラスの列が消えて選択できない。④は氏名が重複する（井上さん2人）ので正しくつながらない。答え：星の地図・数の迷宮・海辺の詩・光の速さ。", k: ["k-relational-ops", "k-db-join", "k-db-primary-key"] });
    cyc.set(7); cycIdx = 7; qry.hidden = false;
    guide(flow, "ミッション「注文どおりの表」が解禁。下のクエリミッションで、選択・射影・結合を自分で組み立てよう。");
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題・応用</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-relational-ops">選択・射影・結合の問題</a><a class="btn sm ghost" href="#/practice/k/k-rdb">表を分ける・主キーの問題</a><a class="btn sm ghost" href="#/practice/k/k-data-scale">尺度水準の問題</a></div>`;
    flow.appendChild(rel); cyc.set(8); simEvent(meta.id, "done");
  })();
  function waitDone(cond) { return new Promise(res => { const t = setInterval(() => { if (!el.isConnected) return clearInterval(t); if (cond() && stage.steps.length && stage.i >= stage.steps.length) { clearInterval(t); res(); } }, 300); }); }

  simEvent(meta.id, "start");
  drawOpt(); stage.setSteps(buildSteps());
  return { destroy() { stage.destroy(); } };
}

// 使った knowledge id:
// k-rdb                    リレーショナルデータベース（表で管理・表を分けてリレーションシップで関連づけ）
// k-db-primary-key         主キー（レコードを1つに特定できる、値が重複しないフィールド）／外部キーで参照
// k-relational-ops         関係演算（選択・射影・結合）
// k-db-select              選択：条件を満たすレコード（行）を取り出す
// k-db-project             射影：一部のフィールド（列）を取り出す
// k-db-join                結合：共通のフィールド（キー）で複数の表を1つにする
// k-db-redundancy-anomaly  データの重複と更新時の不整合（表を分けて防ぐ）
// k-data-scale             尺度水準（名義・順序・間隔・比例）と質的／量的データ
// k-scale-and-statistics   尺度によって意味のある統計量・計算が異なる
