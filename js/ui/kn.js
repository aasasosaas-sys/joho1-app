// 画面共通：知識データ（data/knowledge.js）を欠け・未完成でも扱えるように正規化する小道具
import { knowledge } from "../core/planner.js";
import { canon } from "../core/kcanon.js";

export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const mark = i => "①②③④⑤⑥⑦⑧⑨⑩"[i] || String(i + 1);
export const DAY = 864e5;
export const LEVEL = { k: "個別知識", s: "個別技能", c: "複合技能", a: "応用能力" };
export const MAJOR_ORDER = ["情報社会", "デザイン", "コンピュータ", "ネットワーク"];

export const title = n => (n && (n.title || n.term || n.id)) || "";
export const kind = n => (String(n && n.id || "").match(/^([ksca])-/) || [])[1] || (n && n.level) || "k";
let UMAP = new Map();   // 単元 id → 単元ノード（UNITS）
const utitle = id => { const u = UMAP.get(id); return u ? (u.title || u.name || id) : null; };
export function unitOf(n) {
  const u = n && n.unit;
  if (!u) return { major: "未分類", middle: "未分類", minor: "" };
  if (typeof u === "object") return { major: u.major || "未分類", middle: u.middle || u.major || "未分類", minor: u.minor || "" };
  // 単元 id（例 u2-binary）を UNITS でたどる
  const mid = UMAP.get(u);
  if (mid) {
    const minorNode = n.parent && UMAP.get(n.parent);
    const major = mid.parent ? utitle(mid.parent) : null;
    return { major: major || utitle(u), middle: utitle(u), minor: minorNode && minorNode !== mid ? utitle(n.parent) : "" };
  }
  if (u === "横断") return { major: "横断（複数の単元にまたがる力）", middle: "横断的な能力", minor: "" };
  return { major: String(u), middle: String(u), minor: "" };
}
export const arr = v => Array.isArray(v) ? v : v == null || v === "" ? [] : [v];
export const fmtDate = t => t ? new Date(t).toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" }) : "—";

let cache = null;
/** { NODES, UNITS, EDGES, byId, edges:[{from,to}] (from が前提), tree: [{major, middles:[{middle, nodes}]}] } */
export async function KN() {
  if (cache) return cache;
  const raw = await knowledge();
  UMAP = new Map(arr(raw.UNITS).filter(u => u && u.id).map(u => [u.id, u]));
  const NODES = (Array.isArray(raw.NODES) ? raw.NODES : []).filter(n => n && n.id);
  const byId = new Map(NODES.map(n => [n.id, n]));
  const seen = new Set(), edges = [];
  const add = (from, to) => { if (!from || !to || from === to || !byId.has(from) || !byId.has(to)) return; const k = from + ">" + to; if (seen.has(k)) return; seen.add(k); edges.push({ from, to }); };
  NODES.forEach(n => { arr(n.prereq).forEach(p => add(p, n.id)); arr(n.enables).forEach(e => add(n.id, e)); });
  arr(raw.EDGES).forEach(e => {
    if (Array.isArray(e)) add(e[0], e[1]);
    else if (e && (!e.type || /prereq|require|前提/.test(e.type))) {
      const a = e.from || e.source, b = e.to || e.target;
      // 向きはノードの prereq と照合（このデータは from=発展, to=前提 の形）
      const nb = byId.get(b);
      if (nb && arr(nb.prereq).includes(a)) add(a, b); else add(b, a);
    }
  });
  // 単元の木（UNITS の順序があれば使い、なければ分類表の順）
  const tree = [];
  const unitOrder = [];
  arr(raw.UNITS).forEach(u => {
    if (!u) return;
    if (u.level === "大単元") unitOrder.push(u.title);
    else if (u.level === "中単元") unitOrder.push((utitle(u.parent) || "") + "/" + u.title);
    else if (!u.level) { const maj = u.major || u.name || u.title; if (!maj) return; unitOrder.push(maj); arr(u.middles || u.children).forEach(m => unitOrder.push(maj + "/" + (typeof m === "string" ? m : m.middle || m.name || m.title))); }
  });
  const idx = k => { const i = unitOrder.indexOf(k); return i < 0 ? 1e6 : i; };
  NODES.forEach(n => {
    const u = unitOf(n);
    let M = tree.find(t => t.major === u.major); if (!M) tree.push(M = { major: u.major, middles: [] });
    let m = M.middles.find(t => t.middle === u.middle); if (!m) M.middles.push(m = { middle: u.middle, nodes: [] });
    m.nodes.push(n);
  });
  const mo = k => { const i = MAJOR_ORDER.indexOf(k); return i < 0 ? 99 : i; };
  tree.sort((a, b) => (idx(a.major) - idx(b.major)) || (mo(a.major) - mo(b.major)));
  tree.forEach(M => M.middles.sort((a, b) => idx(M.major + "/" + a.middle) - idx(M.major + "/" + b.middle)));
  cache = { NODES, UNITS: arr(raw.UNITS), EDGES: arr(raw.EDGES), byId, edges, tree };
  return cache;
}

/** 習熟度の色クラス（未測定は none） */
export function mcls(m) {
  if (!m || m.mastery == null) return "none";
  if (m.mastered) return "done";
  return m.mastery >= 0.8 ? "hi" : m.mastery >= 0.5 ? "mid" : "lo";
}
export const MLEGEND = [["none", "未測定"], ["lo", "50%未満"], ["mid", "50–79%"], ["hi", "80%以上"], ["done", "習得"]];

/** 定義文から用語そのものを伏せる（意味→用語カード用） */
export function maskTerm(text, term) {
  let t = String(text || "");
  const words = [term, String(term || "").replace(/[（(].*?[）)]/g, "")].filter(w => w && w.length >= 2);
  words.forEach(w => { t = t.split(w).join("＿＿＿"); });
  return t;
}

// 体験（js/sims/*.js の meta.knowledge）と知識の対応。必要になったときに一度だけ読む。別名 id は正式 id で引く（kcanon.js）。
let simIdx = null;
export function simsIndex() {
  if (simIdx) return simIdx;
  // 37本のシミュ本体は読み込まず、事前生成した目録（data/sim_meta.js）を使う
  simIdx = Promise.all([import("../../data/sims.js"), import("../../data/sim_meta.js")]).then(([{ SIMS = [] }, { SIM_META = {} }]) => SIMS.map(s => SIM_META[s.id] ? { id: s.id, meta: SIM_META[s.id] } : null))
    .then(list => { const by = new Map(); list.filter(Boolean).forEach(({ id, meta }) => new Set(arr(meta.knowledge).map(canon)).forEach(k => { if (!by.has(k)) by.set(k, []); by.get(k).push({ id, title: meta.title || id }); })); return by; })
    .catch(() => new Map());
  return simIdx;
}
/** 知識 id に関係する体験 [{id,title}]（ノードの sims と meta.knowledge の両方） */
export async function simsFor(n) {
  const by = await simsIndex(), out = new Map();
  arr(n && n.sims).forEach(s => out.set(typeof s === "string" ? s : s.id, { id: typeof s === "string" ? s : s.id, title: typeof s === "string" ? s : s.title || s.id }));
  (by.get(canon(n && n.id)) || []).forEach(s => out.set(s.id, s));
  return [...out.values()];
}
