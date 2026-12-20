// 3Dシミュレーションエリア：meta.threeD が true の体験の一覧＋この端末で3D（WebGL）が使えるかの確認
import { SIMS } from "../../data/sims.js";
import { get } from "../core/store.js";
import { esc } from "../ui/kn.js";

function webgl() {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl") || c.getContext("experimental-webgl");
    if (!gl) return { ok: false };
    const v = gl.getExtension("WEBGL_debug_renderer_info");
    const r = { ok: true, ver: (typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext) ? "WebGL 2" : "WebGL 1",
      renderer: v ? gl.getParameter(v.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER), max: gl.getParameter(gl.MAX_TEXTURE_SIZE) };
    r.soft = /swiftshader|llvmpipe|software|basic render/i.test(r.renderer || "");
    const lose = gl.getExtension("WEBGL_lose_context"); if (lose) lose.loseContext();
    return r;
  } catch { return { ok: false }; }
}

export default {
  title: "3Dシミュレーション",
  async render(el) {
    const g = webgl(), S = get(), q = S.settings.quality || "auto";
    el.innerHTML = `<div class="eyebrow">3D LAB</div><h1>3Dシミュレーションエリア</h1>
      <p class="lead">コンピュータの中やネットワークを立体で見て、回したり拡大したりしながら仕組みを確かめます。すべて教育用のモデルで、実物とは形や大きさが違います。</p>
      <section class="panel"><h3 style="margin-top:0">この端末の3D表示</h3>
        ${g.ok ? `<p style="margin:.3em 0"><span class="tag ${g.soft ? "warm" : "ok"}">${g.soft ? "使えます（処理が重い可能性）" : "使えます"}</span> ${esc(g.ver)}</p>
          <p class="muted" style="font-size:13px;margin:.2em 0">描画: ${esc(g.renderer || "不明")}</p>
          ${g.soft ? `<p class="muted" style="font-size:13px">グラフィック処理をソフトウェアで行っているようです。動きが重いときは設定で描画品質を「低」にしてください。</p>` : ""}`
        : `<div class="callout warm">この端末・ブラウザでは3D（WebGL）が使えません。3Dの体験は平面の図で代わりに表示するか、別のブラウザ（Chrome・Edge・Safari の新しい版）で開いてください。</div>`}
        <p class="muted" style="font-size:13px;margin-bottom:0">描画品質：${{ auto: "自動", high: "高", medium: "中", low: "低" }[q] || esc(q)}　<a href="#/settings">設定で変える</a></p></section>
      <h2>3Dの体験</h2><div id="list"><p class="muted">読み込み中…</p></div>`;
    const { SIM_META = {} } = await import("../../data/sim_meta.js").catch(() => ({}));
    const metas = SIMS.map(s => ({ ...s, meta: SIM_META[s.id] || null }));
    const three = metas.filter(m => m.meta && m.meta.threeD);
    const planned = SIMS.filter(s => s.threeD || s.area === "コンピュータ（3D）").filter(s => !three.some(t => t.id === s.id));
    const list = el.querySelector("#list");
    if (!list) return;
    list.innerHTML = three.length ? `<div class="list">${three.map(m => { const r = S.sims[m.id]; return `<a href="#/sim/${esc(m.id)}"><span class="grow"><b>${esc(m.meta.title || m.id)}</b><br><span class="muted" style="font-size:13.5px">${esc(m.meta.summary || "")}</span></span>
        ${g.ok ? "" : '<span class="tag warm">3D不可</span>'}${r ? `<span class="tag ok">${r.runs}回</span>` : '<span class="tag">未体験</span>'}${m.status !== "ready" ? '<span class="tag warm">検証中</span>' : ""}</a>`; }).join("")}</div>`
      : `<div class="callout">3Dの体験はまだ公開されていません（作成中）。平面の体験は<a href="#/explore">体験型学習エリア</a>にあります。</div>`;
    if (planned.length) list.insertAdjacentHTML("beforeend", `<h3>準備中</h3><div class="list">${planned.map(s => `<div><span class="grow">${esc(s.title || s.id)}</span><span class="tag">準備中</span></div>`).join("")}</div>`);
  },
};
