// 解説スライド（レッスン）。形式は docs/LESSON_SCHEMA.md。ファイルを増やしたら FILES に追加。
// どのファイルが無くても・壊れていても止まらない（そのファイルだけ飛ばす）。
// 見本 _sample.js は FILES に入れない：URL に ?sample があるか、レッスンが1つも無いときだけ読む。
export const FILES = ["soc", "dig", "net", "prog", "data"];
export const AREAS = ["情報社会・デザイン", "デジタル化", "コンピュータ", "ネットワーク", "セキュリティ", "データベース・システム", "プログラミング", "データ分析", "モデル化"];
export const TIERS = {
  1: { name: "基礎", score: 60, why: "どの大問でも前提になる用語・仕組み。ここが抜けると問題文が読めない" },
  2: { name: "差がつく", score: 80, why: "共テで毎年のように問われ、計算・読み取りで差がつく所" },
  3: { name: "応用", score: 90, why: "初見の資料・設定に知識を当てはめる力。9割にはここが要る" },
  4: { name: "満点", score: 100, why: "出題は少ないが落とすと満点を逃す細部・ひっかけ" },
};

const ok = L => L && typeof L.id === "string" && /^L-[a-z0-9-]+$/.test(L.id) && L.title && [1, 2, 3, 4].includes(+L.tier) && Array.isArray(L.slides) && L.slides.length && L.slides.every(s => s && typeof s.html === "string");
const norm = (L, file) => Object.assign({}, L, {
  tier: +L.tier, area: L.area || "", minutes: +L.minutes || Math.max(3, Math.round(L.slides.length * 0.8)),
  k: Array.isArray(L.k) ? L.k : [], prereq: Array.isArray(L.prereq) ? L.prereq : [], sims: Array.isArray(L.sims) ? L.sims : [],
  check: Array.isArray(L.check) ? L.check : [], goal: L.goal || "", _file: file,
});

async function loadFile(f) {
  try { const m = await import(`./${f}.js`); return Array.isArray(m.default) ? m.default : []; }
  catch (e) { if (!/Failed to fetch|Importing a module script failed|404/.test(String(e && e.message))) console.warn("lessons", f, e); return []; }
}

let cache = null;
export function allLessons() {
  if (cache) return cache;
  const wantSample = typeof location !== "undefined" && /[?&]sample\b/.test(location.search);
  cache = Promise.all(FILES.map(f => loadFile(f).then(a => a.map(L => [L, f])))).then(async mods => {
    let pairs = mods.flat();
    if (wantSample || !pairs.length) pairs = pairs.concat((await loadFile("_sample")).map(L => [L, "_sample"]));
    const seen = new Set(), out = [];
    for (const [L, f] of pairs) {
      if (!ok(L)) { console.warn("lesson skipped (必須項目が不足):", f, L && L.id); continue; }
      if (seen.has(L.id)) { console.warn("lesson duplicate id:", L.id, f); continue; }
      seen.add(L.id); out.push(norm(L, f));
    }
    return out;
  });
  return cache;
}
export async function byId() { const all = await allLessons(); return new Map(all.map(L => [L.id, L])); }
