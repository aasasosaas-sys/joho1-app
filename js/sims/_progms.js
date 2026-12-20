// プログラミング系シミュ（prog-*）のミッション用の小さな部品。シミュ本体ではない。
// roundsGame：毎回ちがうお題を N 問出し、1問につき答えは1回だけ（やり直しで稼げない）。終わったら onDone(結果の配列)。
import { esc } from "./_progui.js";

/**
 * host に「挑戦する」ボタンとお題の枠を置く。
 * o = { label, rounds, make(r) → {html, fields:[{key,label}], check(vals)→{pts, max, html}}, onDone(results) }
 *  check は 0..max の部分点を返す（例：比較回数と交換回数の両方）
 */
export function roundsGame(host, o) {
  const box = document.createElement("div"); box.className = "pm-game"; host.appendChild(box);
  let r = 0, cur = null, results = [];
  const idle = () => { box.innerHTML = `<button class="btn sm" data-g="start">${esc(o.label)}（${o.rounds}問）</button>`; };
  const show = () => {
    cur = o.make(r);
    box.innerHTML = `<div class="pm-q"><div class="muted" style="font-size:12.5px">${r + 1} / ${o.rounds} 問目（答えは1回だけ）</div>${cur.html}
      <div class="row" style="align-items:flex-end;margin-top:6px">${cur.fields.map(f => `<label class="field" style="margin:0">${f.label}<input type="number" inputmode="numeric" data-f="${f.key}" style="width:6.5em;min-height:40px"></label>`).join("")}
      <button class="btn sm" data-g="ans">答える</button></div><div data-o="fb" aria-live="polite"></div></div>`;
    box.querySelector("input")?.focus({ preventScroll: true });
  };
  box.addEventListener("click", e => {
    const g = e.target.dataset.g; if (!g) return;
    if (g === "start") { r = 0; results = []; show(); }
    if (g === "ans") {
      const vals = {}; let empty = false;
      box.querySelectorAll("[data-f]").forEach(i => { if (i.value === "") empty = true; vals[i.dataset.f] = +i.value; });
      if (empty) return;
      const res = cur.check(vals); results.push(res);
      box.querySelectorAll("[data-f],[data-g=ans]").forEach(x => x.disabled = true);
      const last = r + 1 >= o.rounds;
      box.querySelector('[data-o="fb"]').innerHTML = `<div class="callout ${res.pts === res.max ? "ok" : "warm"}">${res.html}</div><button class="btn sm" data-g="${last ? "end" : "next"}">${last ? "採点する" : "次の問題"}</button>`;
    }
    if (g === "next") { r++; show(); }
    if (g === "end") { idle(); o.onDone(results); }
  });
  idle();
  return box;
}

let styled = false;
export function msStyle() {
  if (styled) return; styled = true;
  const s = document.createElement("style");
  s.textContent = `.pm-game{margin:6px 0 2px}.pm-q{border:1px dashed var(--line);border-radius:8px;padding:8px 10px;background:var(--surface)}
.pm-q pre{margin:6px 0;font-size:12.5px;white-space:pre;overflow-x:auto;background:var(--surface2);padding:6px 8px;border-radius:6px}
.pm-cells{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}
.pm-cells button{min-width:44px;min-height:44px;border:1.5px solid var(--line);border-radius:6px;background:var(--surface);color:var(--ink);font-family:var(--mono);font-size:14px;line-height:1.05;padding:2px 3px;cursor:pointer}
.pm-cells button small{display:block;font-size:10px;color:var(--ink2)}
.pm-cells button.l{background:var(--surface2);border-color:var(--ink2)}.pm-cells button.hit{background:var(--ok-soft);border-color:var(--ok)}
.pm-cells button:disabled{cursor:default}`;
  document.head.appendChild(s);
}
