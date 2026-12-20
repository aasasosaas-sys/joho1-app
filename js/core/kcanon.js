// 体験・問題で使う知識 id の別名 → 知識DBの正式 id（data/kalias.js は python tools/build_kalias.py が生成）
import { KALIAS } from "../../data/kalias.js";

/** 正式 id を返す（別名でなければそのまま） */
export const canon = id => (id && KALIAS[id]) || id;
/** id の配列を正式 id にそろえる（重複は除く） */
export const canonList = ids => [...new Set((ids || []).map(canon))];
/** 配列 ids のどれかが（別名を解いて）id に当たるか */
export const hasK = (ids, id) => { const c = canon(id); return (ids || []).some(x => canon(x) === c); };
