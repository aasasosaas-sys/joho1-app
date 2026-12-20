// 問題バンク（すべて自作）。ファイルを増やしたら FILES に追加。
// 共通の資料（material）は大問セットの先頭の問題だけが持ち、他は matRef で参照（tools/optimize_data.py）。
export const FILES = ["seed", "comp_net", "data", "prog", "society_media"];
let cache = null;
export function allQuestions() {
  if (cache) return cache;
  cache = Promise.all(FILES.map(f => import(`./${f}.js`).then(m => m.default).catch(e => { console.warn("questions", f, e); return []; })))
    .then(mods => {
      const all = mods.flat(), mats = {};
      all.forEach(q => { if (q.group && q.material && !mats[q.group]) mats[q.group] = q.material; });
      all.forEach(q => { if (q.matRef && !q.material) q.material = mats[q.matRef] || ""; });
      return all;
    });
  return cache;
}
