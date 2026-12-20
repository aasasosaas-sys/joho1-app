// 体験型学習エリア：分野ごとの体験一覧
import { SIMS, AREAS } from "../../data/sims.js";
import { get } from "../core/store.js";
import { areaTile, AREA_STYLE, icon } from "../ui/icons.js";
export default {
  title: "体験型学習エリア",
  async render(el) {
    el.innerHTML = `<div class="eyebrow">EXPLORE</div><h1>体験型学習エリア</h1>
      <p class="lead">予測 → 操作 → 観察 → 理由 → 説明 → 条件を変えて再実験 → 問題 → 応用。読むだけ・見るだけで終わらせない。</p><div id="ex"></div>`;
    const { SIM_META = {} } = await import("../../data/sim_meta.js").catch(() => ({}));
    const metas = SIMS.map(s => ({ ...s, meta: SIM_META[s.id] || { title: s.id } }));
    const S = get();
    el.querySelector("#ex").innerHTML = AREAS.map(a => {
      const list = metas.filter(m => m.area === a);
      if (!list.length) return "";
      const done = list.filter(m => S.sims[m.id]).length;
      return `<section class="area-sec" style="--ac:${(AREA_STYLE[a] || ["#0f766e"])[0]}"><h2 class="area-h">${areaTile(a, 20)}<span class="grow">${a}</span><span class="area-n">${done}/${list.length}</span></h2>
        <div class="simgrid">${list.map(m => {
        const r = S.sims[m.id];
        return `<a class="simcard${r ? " done" : ""}" href="#/sim/${m.id}"><b>${m.meta.title}</b><span class="sum">${m.meta.summary || ""}</span>
          <span class="row tags">${m.meta.threeD ? '<span class="tag info">3D</span>' : ""}${r ? `<span class="tag ok">${icon("check", 13)} ${r.runs}回</span>` : '<span class="tag">未体験</span>'}${m.status !== "ready" ? '<span class="tag warm">検証中</span>' : ""}<span class="grow"></span><span class="go">${icon("play", 14)}</span></span></a>`;
      }).join("")}</div></section>`;
    }).join("");
  },
};
