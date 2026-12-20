// 設定：表示・動き・描画品質・補助・データの書き出し/読み込み/初期化
import { get, setting, exportJSON, importJSON, resetAll } from "../core/store.js";
import { FORMULA } from "../core/mastery.js";
import { applyHud } from "../core/hud.js";
import { sfx } from "../core/sfx.js";
export default {
  title: "設定",
  render(el) {
    const s = get().settings;
    const DEF = { gameMode: true, sfx: true, hud: false, hudPos: "tr", simLayout: "below" };
    const cur = k => k === "hudItems" ? (s.hudItems ? (s.hudItems.perf === false ? "sim" : s.hudItems.sim === false ? "perf" : "all") : "all") : (s[k] ?? DEF[k]);
    const seg = (k, opts) => `<div class="seg" data-k="${k}">${opts.map(([v, t]) => `<button data-v="${v}" aria-pressed="${String(cur(k)) === String(v)}">${t}</button>`).join("")}</div>`;
    el.innerHTML = `<div class="eyebrow">SETTINGS</div><h1>設定</h1>
      <section class="panel"><h3 style="margin-top:0">見た目</h3>
        <p>テーマ ${seg("theme", [["", "端末に合わせる"], ["light", "ライト"], ["dark", "ダーク"]])}</p>
        <p>文字の大きさ ${seg("fontScale", [[0.9, "小"], [1, "標準"], [1.15, "大"], [1.3, "特大"]])}</p></section>
      <section class="panel"><h3 style="margin-top:0">ゲーム</h3>
        <p>シミュレーションをゲーム画面で始める ${seg("gameMode", [["true", "オン"], ["false", "オフ"]])}</p>
        <p>シミュレーションの問いの位置 ${seg("simLayout", [["below", "下（体験を大きく表示）"], ["side", "横（広い画面のとき）"]])}</p>
        <p>効果音 ${seg("sfx", [["true", "オン"], ["false", "オフ"]])}</p>
        <p>情報パネル（FPS・フレーム時間・メモリ・パケット数などの計測値を常に表示） ${seg("hud", [["false", "オフ"], ["true", "オン"]])}</p>
        <p>情報パネルの内容 ${seg("hudItems", [["all", "すべて"], ["perf", "性能（FPSなど）だけ"], ["sim", "シミュの計測値だけ"]])}</p>
        <p>情報パネルの位置 ${seg("hudPos", [["tr", "右上"], ["tl", "左上"], ["br", "右下"], ["bl", "左下"]])}</p></section>
      <section class="panel"><h3 style="margin-top:0">アニメーション</h3>
        <p>動きの低減 ${seg("reduceMotion", [["null", "端末に合わせる"], ["false", "動かす"], ["true", "減らす"]])}</p>
        <p>3Dの描画品質 ${seg("quality", [["auto", "自動"], ["high", "高"], ["medium", "中"], ["low", "低"]])}</p>
        <p>プログラムの補助表示 ${seg("assist", [["auto", "上達に合わせて減らす"], ["full", "すべて表示"], ["none", "補助なし"]])}</p></section>
      <section class="panel"><h3 style="margin-top:0">習熟度の計算方法</h3><pre style="white-space:pre-wrap;font-family:var(--font);margin:0">${FORMULA}</pre></section>
      <section class="panel"><h3 style="margin-top:0">学習データ</h3>
        <p class="muted">この端末のブラウザ内に保存しています（自動で二重に保存）。機種変更や念のための保管には書き出しを使ってください。</p>
        <div class="row"><button class="btn ghost" id="ex">書き出す（ファイル保存）</button><label class="btn ghost">読み込む<input type="file" id="im" accept=".json" hidden></label><button class="btn plain" id="rs">すべて消す</button></div>
        <p id="msg" class="muted" aria-live="polite"></p></section>`;
    el.querySelectorAll(".seg").forEach(g => g.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return; const k = g.dataset.k; let v = b.dataset.v;
      v = v === "null" ? null : v === "true" ? true : v === "false" ? false : k === "fontScale" ? +v : v;
      if (k === "hudItems") v = { perf: v !== "sim", sim: v !== "perf" };
      setting(k, v); g.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      if (/^hud/.test(k)) applyHud();
      if (k === "sfx" && v) sfx("ok");
      if (k === "fontScale") document.documentElement.style.setProperty("--scale", v);
      if (k === "theme") { if (v) document.documentElement.dataset.theme = v; else delete document.documentElement.dataset.theme; }
    }));
    el.querySelector("#ex").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([exportJSON()], { type: "application/json" })); a.download = "joho1-backup-" + new Date().toISOString().slice(0, 10) + ".json"; a.click(); };
    el.querySelector("#im").onchange = async e => { try { importJSON(await e.target.files[0].text()); el.querySelector("#msg").textContent = "読み込みました。"; } catch (er) { el.querySelector("#msg").textContent = "読み込めませんでした：" + er.message; } };
    el.querySelector("#rs").onclick = () => { const b = el.querySelector("#rs"); if (b.dataset.sure) { resetAll(); el.querySelector("#msg").textContent = "すべて消しました。"; delete b.dataset.sure; b.textContent = "すべて消す"; } else { b.dataset.sure = 1; b.textContent = "本当に消す（もう一度押す）"; } };
  },
};
