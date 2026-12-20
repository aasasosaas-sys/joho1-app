// 問題バンク（すべて自作）。ファイルを増やしたら FILES に追加。
export const FILES = ["seed", "comp_net", "data", "prog", "society_media"];
let cache = null;
export async function allQuestions() {
  if (cache) return cache;
  const mods = await Promise.all(FILES.map(f => import(`./${f}.js`).then(m => m.default).catch(e => { console.warn("questions", f, e); return []; })));
  cache = mods.flat();
  return cache;
}
