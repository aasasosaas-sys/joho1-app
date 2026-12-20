// ミッションと研究ポイント（ゲーム要素）。
// 方針：ポイントは「理解した証拠」にだけ与える（押した回数では増えない）。
//  - 予測が当たった（初回のみ）/ 理由・説明・応用に初回で正解 → ポイント
//  - ミッション：目標の指標をどれだけ満たしたか（0〜100）で ★1〜3。最高記録だけを保存し、★が増えた分だけポイント
import { get, save } from "../core/store.js";
import { sfx } from "../core/sfx.js";

const PT = { predict: 10, reason: 15, explain: 20, apply: 20, check: 10, star: 30 };
export const RANKS = [[0, "見習い研究員"], [100, "研究員"], [300, "主任研究員"], [600, "上級研究員"], [1000, "研究リーダー"], [1600, "所長"], [2500, "名誉所長"]];

function G() {
  const S = get();
  if (!S.game) S.game = { xp: 0, log: [], answered: {}, missions: {} };
  return S.game;
}
export function xp() { return G().xp; }
export function rank(x = xp()) {
  let i = 0; while (i + 1 < RANKS.length && x >= RANKS[i + 1][0]) i++;
  const [lo, name] = RANKS[i], hi = RANKS[i + 1] ? RANKS[i + 1][0] : null;
  return { name, lo, hi, next: RANKS[i + 1] ? RANKS[i + 1][1] : null, frac: hi ? (x - lo) / (hi - lo) : 1 };
}
function add(n, why, simId) {
  if (!n) return; const g = G(); const before = rank(g.xp).name;
  g.xp += n; g.log.push({ t: Date.now(), n, why, sim: simId }); if (g.log.length > 300) g.log.splice(0, g.log.length - 300);
  save(); popup(`+${n} pt　${why}`); sfx(/★/.test(why) ? "star" : "point");
  const after = rank(g.xp).name; if (after !== before) setTimeout(() => { popup(`ランクアップ：${after}`, true); sfx("rank"); }, 900);
}

/** cycle.ask から呼ぶ。同じ問いは最初の1回だけ採点（やり直しで稼げない） */
export function awardAnswer(simId, type, key, ok) {
  if (!simId) return; const g = G(); const id = simId + "|" + type + "|" + key;
  if (g.answered[id] !== undefined) return; g.answered[id] = ok ? 1 : 0; save();
  if (ok) add(PT[type] || 10, type === "predict" ? "予測的中" : type === "explain" ? "説明できた" : type === "apply" ? "応用できた" : "根拠を答えられた", simId);
}

/**
 * ミッション枠を表示。missions: [{id, title, goal(HTML), stars:[s1,s2,s3]（スコアのしきい値）, unit?}]
 * 返り値 report(id, score 0..100, detailHTML) — 記録更新時だけ保存・加点
 */
export function missionPanel(host, simId, missions) {
  const g = G(); const rec = g.missions[simId] || (g.missions[simId] = {});
  const box = document.createElement("section"); box.className = "panel mission";
  host.appendChild(box);
  const starsOf = (m, s) => s == null ? 0 : m.stars.filter(t => s >= t).length;
  const draw = (flash) => {
    box.innerHTML = `<div class="row" style="justify-content:space-between"><div class="eyebrow">ミッション</div><span class="tag">${rank().name}・${xp()} pt</span></div>
      ${missions.map(m => { const r = rec[m.id], st = r ? r.stars : 0;
        return `<div class="ms ${flash === m.id ? "flash" : ""}"><div class="row" style="justify-content:space-between;gap:8px"><b>${m.title}</b><span class="stars" aria-label="星${st}個">${"★".repeat(st)}<span class="off">${"★".repeat(3 - st)}</span></span></div>
          <div style="font-size:13.5px;margin:3px 0">${m.goal}</div>
          <div class="muted" style="font-size:12.5px">${r ? `最高 ${Math.round(r.best)}点（★の基準 ${m.stars.join(" / ")}点）${r.detail ? "：" + r.detail : ""}` : `未挑戦（★の基準 ${m.stars.join(" / ")}点）`}</div></div>`; }).join("")}`;
  };
  draw();
  return {
    report(id, score, detail = "") {
      const m = missions.find(x => x.id === id); if (!m) return;
      score = Math.max(0, Math.min(100, score));
      const r = rec[id], st = starsOf(m, score), prev = r ? r.stars : 0;
      if (!r || score > r.best) { rec[id] = { best: score, stars: Math.max(st, prev), detail, t: Date.now() }; save(); }
      if (st > prev) add((st - prev) * PT.star, `ミッション「${m.title}」★${st}`, simId);
      else popup(`${m.title}：${Math.round(score)}点${r && score <= r.best ? `（最高 ${Math.round(r.best)}点）` : ""}`);
      draw(id);
    },
    el: box,
  };
}

let tm = null;
function popup(text, big) {
  let d = document.getElementById("pt-pop");
  if (!d) { d = document.createElement("div"); d.id = "pt-pop"; d.setAttribute("role", "status"); document.body.appendChild(d); }
  d.textContent = text; d.className = big ? "big show" : "show";
  clearTimeout(tm); tm = setTimeout(() => d.className = "", 2200);
}

/** ホームやサイドバー用の小さな表示 */
export function rankBadge() {
  const r = rank();
  return `<div class="rankbadge"><div class="row" style="justify-content:space-between"><b>${r.name}</b><span class="mono">${xp()} pt</span></div><div class="meter"><i style="width:${r.frac * 100}%"></i></div>${r.next ? `<div class="muted" style="font-size:12px">次：${r.next}（${r.hi} pt）</div>` : ""}</div>`;
}
