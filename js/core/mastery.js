// 習熟度の計算（docs/ARCHITECTURE.md の式どおり）。未測定は null。
import { get } from "./store.js";
import { canon, hasK } from "./kcanon.js";
const DAY = 864e5, HALF = 14 * DAY;
const credit = a => !a.ok ? 0 : a.conf === "guess" ? 0.3 : a.conf === "maybe" ? 0.7 : 1;
const w = t => Math.pow(0.5, (Date.now() - t) / HALF);
const rate = (arr, f) => { if (!arr.length) return null; let s = 0, n = 0; arr.forEach(a => { const ww = w(a.t); s += ww * f(a); n += ww; }); return n ? s / n : null; };
export const INTERVALS = [1, 3, 7, 14, 30];

/** id（k-… または s-…）に関係する回答（体験・問題の別名 id は正式 id として数える。kcanon.js） */
// 知識idごとの索引（記録が増えたときだけ作り直す）。ダッシュボードで数百ノードを一度に計算しても速い
let IX = null, IXkey = "";
function index() {
  const S = get(), sims = Object.values(S.sims);
  const key = S.attempts.length + ":" + sims.reduce((n, s) => n + (s.explains || []).length, 0) + ":" + (S.attempts.length ? S.attempts[S.attempts.length - 1].t : 0);
  if (IX && key === IXkey) return IX;
  const A = new Map(), E = new Map(), add = (m, id, v) => { const c = canon(id); if (!m.has(c)) m.set(c, new Set()); m.get(c).add(v); };
  S.attempts.forEach(a => { [...(a.k || []), ...(a.s || [])].forEach(id => add(A, id, a)); });
  sims.forEach(s => (s.explains || []).forEach(e => (e.k || []).forEach(id => add(E, id, e))));
  IX = { A, E }; IXkey = key; return IX;
}
export function attemptsFor(id) {
  const set = index().A.get(canon(id)); if (!set) return [];
  return get().attempts.filter(a => set.has(a)); // 元の順序を保つ
}

/** 指標をまとめて返す。各値は 0..1 または null（未測定） */
export function stats(id) {
  const A = attemptsFor(id), S = get();
  const simEx = [...(index().E.get(canon(id)) || [])];
  const conf = A.filter(a => a.conf === "sure");
  const timed = A.filter(a => a.ms && a.limit);
  const expl = A.filter(a => a.explainOk != null).map(a => ({ t: a.t, ok: a.explainOk })).concat(simEx);
  const first = A.filter(a => a.first);
  const app = A.filter(a => a.pattern >= 13);
  const m = {
    n: A.length,
    acc: rate(A, credit),
    calib: conf.length >= 3 ? conf.filter(a => a.ok).length / conf.length : null,
    speed: timed.length ? timed.filter(a => a.ms <= a.limit * 1000).length / timed.length : null,
    explain: expl.length ? rate(expl, e => e.ok ? 1 : 0) : null,
    fresh: first.length ? first.filter(a => a.ok).length / first.length : null,
    apply: app.length ? rate(app, a => a.ok ? 1 : 0) : null,
    hints: A.reduce((s, a) => s + (a.hints || 0), 0),
    wrong: A.filter(a => !a.ok).map(a => ({ t: a.t, q: a.q, cause: a.cause || null })),
    last: A.length ? Math.max(...A.map(a => a.t)) : null,
  };
  m.mastery = combine(m);
  m.retention = retention(A);
  m.box = box(A); m.due = m.last ? m.last + INTERVALS[m.box] * DAY * (lastConf(A) === "guess" ? 0.5 : 1) : null;
  m.mastered = m.mastery != null && m.mastery >= 0.8 && m.explain != null && m.explain >= 0.7 && m.apply != null && m.apply >= 0.7 && m.retention === true;
  return m;
}
function combine(m) {
  if (m.acc == null) return null;
  const parts = [[m.acc, .45], [m.explain, .15], [m.apply, .15], [m.fresh, .10], [m.calib, .10], [m.speed, .05]].filter(p => p[0] != null);
  const W = parts.reduce((s, p) => s + p[1], 0);
  return parts.reduce((s, p) => s + p[0] * p[1], 0) / W;
}
// 2日以上あけた再確認で正解したか（未実施なら null）
function retention(A) {
  const s = [...A].sort((a, b) => a.t - b.t);
  for (let i = 1; i < s.length; i++) if (s[i].t - s[i - 1].t >= 2 * DAY) return s.slice(i).some(a => a.ok && a.t - s[i - 1].t >= 2 * DAY) ? true : false;
  return null;
}
function box(A) {
  let b = 0; [...A].sort((a, c) => a.t - c.t).forEach(a => { b = a.ok && a.conf !== "guess" ? Math.min(INTERVALS.length - 1, b + 1) : Math.max(0, b - 1); });
  return b;
}
const lastConf = A => A.length ? [...A].sort((a, b) => b.t - a.t)[0].conf : null;

export const pct = v => v == null ? "未測定" : Math.round(v * 100) + "%";
export const FORMULA = `習熟度 = 0.45×正答率 + 0.15×根拠説明 + 0.15×応用 + 0.10×初見 + 0.10×自信の確かさ + 0.05×時間内
（未測定の項目は除いて重みを配り直す。正答率は14日で重みが半分になる直近重視。勘で正解=0.3点、たぶん正解=0.7点）
習得 = 習熟度80%以上 かつ 根拠説明・応用が測定済みで70%以上 かつ 2日以上あけた再確認で正解`;
