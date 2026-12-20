// 体験型学習エリア：分野ごとの体験一覧
import { SIMS, AREAS } from "../../data/sims.js";
import { get } from "../core/store.js";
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
      return `<h2>${a}</h2><div class="list">${list.map(m => {
        const r = S.sims[m.id];
        return `<a href="#/sim/${m.id}"><span class="grow"><b>${m.meta.title}</b><br><span class="muted" style="font-size:13.5px">${m.meta.summary || ""}</span></span>
          ${m.meta.threeD ? '<span class="tag info">3D</span>' : ""}${r ? `<span class="tag ok">${r.runs}回</span>` : '<span class="tag">未体験</span>'}${m.status !== "ready" ? '<span class="tag warm">検証中</span>' : ""}</a>`;
      }).join("")}</div>`;
    }).join("");
  },
};
