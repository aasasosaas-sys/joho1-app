// ネットワーク系シミュ（net-*）のミッション用の小さな部品（シミュとしては開かない補助モジュール）。
// 予測チャレンジ：ランダムな条件を出し、シミュで確かめる前に答えさせる。1問1回だけ採点（やり直し不可）。
// 平均点を missionPanel の report に渡す。何回も挑戦できるが、毎回新しい条件が出て、最高記録だけが残る。

/**
 * quiz(host, MS, id, { rounds, make(i) → Q, onOpen?, onClose? })
 * Q = { html, kind: "choice"|"order"|"multi"|"num", choices:[html], answer, why?, unit?, apply?() }
 *  - choice: answer=index。正解100
 *  - order : choices をタップして順に並べる。answer=index の配列。完全一致100、それ以外は位置の一致数×60/n
 *            subset:true なら一部だけ選んで答えられる（「付いているものだけを外側から」など）。orderHint で案内文を変える
 *  - multi : 当てはまるものを全部選ぶ。answer=index の配列。完全一致100、それ以外0
 *  - num   : 数値を入力。answer=数。相対誤差 3%以内100・10%以内70・25%以内30
 * apply は答えたあとに呼ぶ（その条件をシミュにセットして ▶ で確かめられるように）
 */
export function quiz(host, MS, id, o) {
  const box = document.createElement("div"); box.className = "panel nm-quiz"; box.style.padding = "10px 14px"; host.appendChild(box);
  let qs = [], i = 0, scores = [], open = false;
  const btn = (t, a) => `<button class="btn sm" data-q="${a}">${t}</button>`;
  function idle(msg = "") {
    open = false; o.onClose && o.onClose();
    box.innerHTML = `<b style="font-size:14px">${o.label || ""}</b>${msg}<div class="row" style="margin-top:6px">${btn(scores.length ? "もう一度挑戦（新しい条件）" : `挑戦する（${o.rounds}問）`, "start")}</div>`;
  }
  function show() {
    const Q = qs[i]; open = true; o.onOpen && o.onOpen();
    const head = `<div class="muted" style="font-size:12.5px">${o.label || ""} 第${i + 1}問 / ${o.rounds}　答えは1回だけ</div><div style="margin:4px 0 6px">${Q.html}</div>`;
    if (Q.kind === "num") box.innerHTML = head + `<div class="row"><input type="number" step="any" inputmode="decimal" data-q-in style="width:9em;min-height:44px" aria-label="答え"> ${Q.unit || ""} ${btn("答える", "ans")}</div>`;
    else box.innerHTML = head + `<div class="row nm-opts" style="gap:6px">${Q.choices.map((c, k) => `<button class="btn sm plain" data-opt="${k}" aria-pressed="false">${c}</button>`).join("")}</div>`
      + (Q.kind === "choice" ? "" : `<div class="muted" data-q-pick style="font-size:13px;margin:4px 0">${Q.kind === "order" ? (Q.orderHint || "届く順にタップ：") : "選んだもの："}</div><div class="row">${btn("答える", "ans")}${btn("選び直す", "clr").replace("btn sm", "btn sm ghost")}</div>`);
    Q.pick = [];
  }
  function grade() {
    const Q = qs[i]; let s = 0, mine = "";
    if (Q.kind === "num") {
      const v = parseFloat(box.querySelector("[data-q-in]").value); if (!isFinite(v)) return;
      const e = Math.abs(v - Q.answer) / Math.abs(Q.answer); s = e <= .03 ? 100 : e <= .1 ? 70 : e <= .25 ? 30 : 0; mine = `${v} ${Q.unit || ""}`;
    } else if (Q.kind === "order") {
      if (!Q.subset && Q.pick.length !== Q.choices.length) return;
      if (!Q.pick.length) return;
      const hit = Q.pick.filter((v, k) => v === Q.answer[k]).length, exact = hit === Q.answer.length && Q.pick.length === Q.answer.length;
      s = exact ? 100 : Math.round(hit * 60 / Math.max(Q.answer.length, Q.pick.length));
    } else if (Q.kind === "multi") {
      const a = [...Q.answer].sort().join(), p = [...Q.pick].sort().join(); s = a === p ? 100 : 0;
    } else s = Q.pick[0] === Q.answer ? 100 : 0;
    scores.push(s);
    const ans = Q.kind === "num" ? `${+Q.answer.toPrecision(4)} ${Q.unit || ""}` : Q.kind === "choice" ? Q.choices[Q.answer] : Q.answer.map(k => Q.choices[k]).join(Q.kind === "order" ? "→" : "・");
    box.innerHTML = `<div class="callout ${s === 100 ? "" : "warm"}" style="font-size:13.5px"><b>${s === 100 ? "正解" : s ? "おしい" : "ちがう"}（${s}点）</b>　正解：${ans}${mine ? `／あなた：${mine}` : ""}${Q.why ? `<br>${Q.why}` : ""}</div>`
      + `<div class="row">${btn(i + 1 < qs.length ? "次の問題" : "結果を見る", "next")}</div>`;
    Q.apply && Q.apply();
  }
  box.addEventListener("click", e => {
    const a = e.target.closest("[data-q]")?.dataset.q, opt = e.target.closest("[data-opt]");
    if (a === "start") { qs = Array.from({ length: o.rounds }, (_, k) => o.make(k)); i = 0; scores = []; show(); }
    else if (a === "ans") grade();
    else if (a === "clr") { qs[i].pick = []; box.querySelectorAll("[data-opt]").forEach(b => { b.disabled = false; b.setAttribute("aria-pressed", "false"); }); upd(); }
    else if (a === "next") {
      if (++i < qs.length) show();
      else { const sc = Math.round(scores.reduce((x, y) => x + y, 0) / scores.length); MS.report(id, sc, scores.map(v => v === 100 ? "○" : v ? "△" : "×").join("")); idle(`<div style="font-size:13.5px">結果：${scores.map(v => v === 100 ? "○" : v ? "△" : "×").join(" ")}（${sc}点）</div>`); }
    } else if (opt && open) {
      const Q = qs[i], k = +opt.dataset.opt;
      if (Q.kind === "choice") { Q.pick = [k]; grade(); return; }
      if (Q.kind === "order") { if (!Q.pick.includes(k)) { Q.pick.push(k); opt.disabled = true; opt.setAttribute("aria-pressed", "true"); } }
      else { Q.pick = Q.pick.includes(k) ? Q.pick.filter(x => x !== k) : [...Q.pick, k]; opt.setAttribute("aria-pressed", String(Q.pick.includes(k))); opt.style.borderColor = Q.pick.includes(k) ? "var(--info)" : ""; }
      upd();
    }
  });
  box.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("[data-q-in]")) grade(); });
  function upd() { const Q = qs[i], p = box.querySelector("[data-q-pick]"); if (p) p.textContent = (Q.kind === "order" ? (Q.orderHint || "届く順にタップ：") : "選んだもの：") + Q.pick.map(k => Q.choices[k].replace(/<[^>]+>/g, "")).join(Q.kind === "order" ? " → " : "・"); }
  idle();
  return { get open() { return open; } };
}

/** 判定ボタン：押すたびに採点。条件を満たさない判定は「失敗」として記録し、以後の点から1回10点引く（総当たり対策）。
 *  perTry=true なら成功・失敗にかかわらず2回目以降の判定は1回につき10点引く（試して確かめるより、計算してから判定させる） */
export function judgeButton(host, MS, id, text, fn, perTry = false) {
  const row = document.createElement("div"); row.className = "row panel"; row.style.cssText = "margin:4px 0 8px;padding:8px 14px";
  row.innerHTML = `<button class="btn sm">${text}</button><span class="muted" style="font-size:12.5px" data-j></span>`;
  host.appendChild(row);
  let fails = 0;
  row.querySelector("button").addEventListener("click", () => {
    const r = fn(); if (!r) return;
    if (r.msg) { row.querySelector("[data-j]").textContent = r.msg; return; }
    const sc = r.ok ? Math.max(0, r.score - fails * 10) : 0;
    const note = r.ok && fails ? (perTry ? `・${fails + 1}回目の判定` : `・失敗${fails}回`) : "";
    if (!r.ok || perTry) fails++;
    row.querySelector("[data-j]").textContent = fails ? (perTry ? `判定 ${fails}回目（次からは −${fails * 10}点）` : `失敗した判定 ${fails}回（1回につき −10点）`) : "";
    MS.report(id, sc, r.detail + note);
  });
  return row;
}
