// 今日の学習を自動生成。出題頻度・配点・習熟度・前提としての重要性を考慮する。
import { get, today } from "./store.js";
import { stats } from "./mastery.js";
import { CAUSES } from "../ui/runner.js";

let KN = null;
export async function knowledge() {
  if (KN) return KN;
  try { KN = await import("../../data/knowledge.js"); } catch { KN = { NODES: [], UNITS: [], EDGES: [] }; }
  return KN;
}
const DAY = 864e5;

/** 優先度（0..）: 頻度・配点・前提としての重要性が高く、習熟度が低いほど上 */
export function priority(n, m) {
  const f = n.freq ? (n.freq.total ?? Object.values(n.freq).reduce((a, b) => a + (+b || 0), 0)) : 0;
  const pts = n.points_weight || 0, imp = n.importance_as_prereq || 0;
  const need = m.mastery == null ? 0.7 : 1 - m.mastery;
  return (1 + Math.log1p(f) + Math.log1p(pts) * 0.6 + Math.log1p(imp) * 0.5) * need;
}

export async function buildToday() {
  const { NODES = [] } = await knowledge();
  const S = get(), now = Date.now(), end = new Date(); end.setHours(23, 59, 59, 999);
  const leaves = NODES.filter(n => /^k-|^s-/.test(n.id));
  const rows = leaves.map(n => ({ n, m: stats(n.id) }));
  const measured = rows.filter(r => r.m.mastery != null);
  const out = {};
  out.review = measured.filter(r => r.m.due && r.m.due <= end.getTime()).sort((a, b) => a.m.due - b.m.due).slice(0, 8);
  out.weak = measured.filter(r => r.m.mastery < 0.6).sort((a, b) => priority(b.n, b.m) - priority(a.n, a.m)).slice(0, 5);
  // 未学習：前提が未学習でないもの（前提が無い／前提のどれかを学習済み）を優先
  const seen = new Set(measured.map(r => r.n.id));
  const ready = n => !(n.prereq || []).length || (n.prereq || []).some(p => seen.has(p));
  out.fresh = rows.filter(r => r.m.mastery == null).sort((a, b) => (ready(b.n) - ready(a.n)) || priority(b.n, b.m) - priority(a.n, a.m)).slice(0, 6);
  out.retain = measured.filter(r => r.m.mastery >= 0.8 && r.m.retention !== true && r.m.last && now - r.m.last >= 2 * DAY).slice(0, 4);
  out.apply = measured.filter(r => r.m.acc >= 0.7 && (r.m.apply == null || r.m.apply < 0.7)).sort((a, b) => priority(b.n, b.m) - priority(a.n, a.m)).slice(0, 4);
  // 苦手な思考法：直近30日の診断結果
  const c = {}; S.diag.filter(d => d.cause && now - d.t < 30 * DAY).forEach(d => { c[d.cause] = (c[d.cause] || 0) + 1; });
  out.causes = Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => ({ k, name: CAUSES[k], n: v }));
  // 推奨シミュ：弱点・未学習の知識に結びつく体験
  const want = new Set([...out.weak, ...out.fresh].map(r => r.n.id));
  // ノードの sims に加え、体験の meta.knowledge（別名 id は正式 id に解決済み）からも引く
  const by = await import("../ui/kn.js").then(m => m.simsIndex()).catch(() => new Map());
  out.sims = [...new Set([...out.weak, ...out.fresh].flatMap(r => [...(r.n.sims || []), ...(by.get(r.n.id) || []).map(s => s.id)]))].slice(0, 3);
  out.mock = S.mock.length === 0 || now - S.mock[S.mock.length - 1].t > 6 * DAY;
  out.date = today(); out.nodes = NODES.length;
  return out;
}
