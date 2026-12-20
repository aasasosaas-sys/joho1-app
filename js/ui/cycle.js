// 体験の学習サイクル（予測→操作→観察→理由→説明→条件変更→関連問題→応用）を各シミュで共通に扱う部品。
import { simEvent } from "../core/store.js";
import { speak } from "../core/chars.js";
import { awardAnswer } from "./mission.js";
import { sfx } from "../core/sfx.js";

export const STEPS = ["予測", "操作", "観察", "理由", "説明", "条件変更", "関連問題", "応用"];

export function cycleBar(host) {
  const d = document.createElement("div"); d.className = "cycle"; d.setAttribute("aria-label", "学習サイクル");
  d.innerHTML = STEPS.map(s => `<span>${s}</span>`).join(""); host.appendChild(d);
  const set = (i) => [...d.children].forEach((c, j) => { c.className = j < i ? "done" : j === i ? "on" : ""; });
  set(0); return { el: d, set };
}

/**
 * 選択式の問い（予測・理由・説明・応用で使う）
 * ask(host, {simId, type:'predict'|'reason'|'explain'|'apply', q, choices:[...], answer: index, why, k:[...]}) → Promise<boolean>
 */
export function ask(host, o) {
  return new Promise(res => {
    const box = document.createElement("div"); box.className = "panel fade-in";
    const label = { predict: "予測しよう", reason: "なぜ？", explain: "説明しよう", apply: "応用", check: "確認" }[o.type] || "問い";
    box.innerHTML = `<div class="eyebrow">${label}</div><p style="margin:.2em 0 .6em">${o.q}</p><div class="choices" role="group"></div><div class="fb" aria-live="polite"></div>`;
    const cs = box.querySelector(".choices"), fb = box.querySelector(".fb");
    o.choices.forEach((c, i) => {
      const b = document.createElement("button"); b.className = "choice"; b.innerHTML = `<span class="no">${"①②③④⑤⑥⑦⑧"[i]}</span><span>${c}</span>`;
      b.onclick = () => {
        if (box.dataset.done) return; box.dataset.done = 1;
        const ok = i === o.answer;
        [...cs.children].forEach((x, j) => { x.disabled = true; if (o.type === "predict") { if (j === i) x.classList.add("sel"); } else if (j === o.answer) x.classList.add("ok"); else if (j === i) x.classList.add("ng"); });
        // 予測は外れても OK（観察で確かめるのが目的）
        const msg = o.type === "predict"
          ? "予測を記録しました。このあと実際に動かして確かめよう。"
          : (ok ? "正解。" : "ちがいます。");
        fb.innerHTML = `<div class="callout ${o.type === "predict" ? "" : ok ? "ok" : "ng"}">${msg}${o.type !== "predict" && o.why ? "<br>" + o.why : ""}</div>`;
        if (o.simId) simEvent(o.simId, o.type === "predict" ? "predict" : o.type === "explain" ? "explain" : "answer", { ok, k: o.k || [] });
        o.predicted = i;
        if (o.type !== "predict") sfx(ok ? "ok" : "ng"); else sfx("click");
        if (o.simId && o.type !== "predict") awardAnswer(o.simId, o.type, o.q.replace(/<[^>]+>/g, "").slice(0, 40), ok);
        res(ok);
      };
      cs.appendChild(b);
    });
    host.appendChild(box);
  });
}

// 教育用モデルの注記。必ず表示するが、狭い画面では見出しだけにして（タップで開く）本文を読みやすくする。
export const wide = () => !window.matchMedia || matchMedia("(min-width: 861px)").matches;
export function note(host, html) {
  const box = document.createElement("details"); box.className = "model-note"; box.open = wide();
  box.innerHTML = `<summary>教育用モデル（実物との違い）</summary>`;
  const d = document.createElement("div"); d.innerHTML = html; box.appendChild(d); host.appendChild(box); return d;
}
export function guide(host, html, mood) { return speak(host, "guide", html, mood); }

/** 予測の答え合わせ（観察のあとに呼ぶ） */
export function revealPredict(host, o, html) {
  const ok = o.predicted === o.answer;
  if (o.simId) awardAnswer(o.simId, "predict", o.q.replace(/<[^>]+>/g, "").slice(0, 40), ok);
  const d = document.createElement("div"); d.className = "callout " + (ok ? "ok" : "warm");
  d.innerHTML = `<b>予測の答え合わせ：</b>${ok ? "予測どおり！" : "予測とちがった。"} 正しくは「${o.choices[o.answer]}」。${html || ""}`;
  host.appendChild(d); return ok;
}
