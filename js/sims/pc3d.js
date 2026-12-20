// 3Dで見るコンピュータの中。CPU・メモリ（主記憶）・SSD/HDD（補助記憶）・GPU・バスの役割分担と、データの流れを観察する。
// 実験: 部品と組み立て / 読み込み・保存・電源 / 複数アプリとメモリ / 記憶装置の速さ / CPUの中（命令の実行）
import { createStage, tween } from "../core/stage.js";
import { legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { PCScene, PCFlat, webglOK, QUALITY, autoQuality, qualityPref } from "./_pc3d.js";
import { overlay, AI_KINDS } from "../core/chars3d.js";
import { missionPanel } from "../ui/mission.js";
import { stat, clearStats } from "../core/hud.js";

export const meta = {
  id: "pc3d", title: "3Dで見るコンピュータの中：CPU・メモリ・ストレージ", unit: { major: "コンピュータとプログラミング", middle: "コンピュータの構成と動作" },
  knowledge: ["k-five-units", "k-memory", "k-storage", "k-hw-volatile", "k-hw-load-save", "k-hw-ssd-hdd", "k-hw-virtual-memory", "k-hw-memory-hierarchy", "k-hw-bus", "k-hw-clock", "k-hw-instruction-cycle", "k-stored-program"],
  level: 2, threeD: true,
  summary: "パソコンを分解して、CPU・メモリ・SSD/HDD・GPU・バスの役割を確かめる。電源を切ると何が消えるか、データはどこを通るか、メモリが足りないと何が起きるかを、動かして観察する。",
};

const SPEED = { ssd: 2, hdd: 0.15 }; // 読み出し速度の目安 GB/s（教育用モデル）
const IT = {
  os: { id: "os", label: "OS", color: "#5b6b7f", gb: 2 },
  memo: { id: "memo", label: "メモ帳アプリ", color: "#e4572e", gb: 1 },
  f1: { id: "f1", label: "レポート（編集前）", color: "#f3a712", gb: 1 },
  f2: { id: "f2", label: "レポート（編集後）", color: "#16a085", gb: 1 },
};
const APPS = {
  browser: { label: "ブラウザ", gb: 2, color: "#2e86ab" }, sheet: { label: "表計算", gb: 1, color: "#27ae60" },
  video: { label: "動画編集", gb: 4, color: "#8e44ad" }, game: { label: "ゲーム", gb: 3, color: "#d35400" }, image: { label: "画像編集", gb: 2, color: "#e84393" },
};
const INFO = {
  cpu: { name: "CPU（中央処理装置）", five: "制御装置＋演算装置", role: "メモリから命令を1つずつ取り出し、解読して実行する。計算（演算）と、ほかの装置への指示（制御）を行う。", spec: s => `${s.ghz.toFixed(1)}GHz・${s.cores}コア` },
  ram: { name: "メモリ（RAM・主記憶装置）", five: "記憶装置（主記憶）", role: "実行中のプログラムと作業中のデータを置く場所。CPUが直接読み書きする。電源を切ると内容が消える（揮発性）。", spec: s => `${s.ramGB}GB` },
  ssd: { name: "SSD（補助記憶装置）", five: "記憶装置（補助記憶）", role: "半導体（フラッシュメモリ）に記録する。電源を切っても消えない（不揮発性）。動く部品がなく、HDDより速い。", spec: s => s.boot === "ssd" ? "起動ドライブ（OSが入っている）" : "予備" },
  hdd: { name: "HDD（補助記憶装置）", five: "記憶装置（補助記憶）", role: "回転する磁気ディスクにヘッドで読み書きする。不揮発性。容量あたりが安いが、機械的に動くので遅い。", spec: s => s.boot === "hdd" ? "起動ドライブ（OSが入っている）" : "予備" },
  gpu: { name: "GPU（画像処理装置）", five: "演算を行う装置（画像処理用）", role: "画面に表示する画像を計算し、ディスプレイへ送る。単純な計算を多数のコアで同時に行うのが得意。", spec: () => "画面出力に使用" },
  psu: { name: "電源ユニット", five: "—（五大装置には入らない）", role: "コンセントの交流を、部品が使う直流に変えて各部品に供給する。", spec: () => "" },
  mon: { name: "ディスプレイ", five: "出力装置", role: "GPUが作った画像を表示する（周辺装置）。", spec: () => "" },
};
const MODES = [["parts", "部品と組み立て"], ["io", "読み込み・保存・電源"], ["multi", "複数アプリとメモリ"], ["speed", "記憶装置の速さ"], ["inside", "CPUの中"]];

export function mount(el, ctx = {}) {
  const S = { mode: "io", ghz: 3.0, cores: 4, ramGB: 8, boot: "ssd", saveFirst: false, queue: ["browser", "sheet", "video", "game"], present: { cpu: 1, ram: 1, ssd: 1, hdd: 1, gpu: 1 }, exploded: false, power: false, sel: "cpu" };
  const done = {};
  el.innerHTML = `
    <style>.pc3d-tools{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}.pc3d-tools button,.pc3d-tools select{min-height:44px}
    .pc3d-modes{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0 8px}.pc3d-modes button{min-height:44px;padding:6px 12px;border:1px solid var(--line);background:var(--surface);border-radius:10px;cursor:pointer;font-size:14px}
    .pc3d-modes button[aria-pressed=true]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent);font-weight:700}
    .pc3d-msg{min-height:3.2em}.membar{display:flex;height:30px;border:1px solid var(--line);border-radius:8px;overflow:hidden;background:var(--surface2)}
    .membar i{display:flex;align-items:center;justify-content:center;color:#fff;font-style:normal;font-size:12px;white-space:nowrap;overflow:hidden;border-right:1px solid rgba(255,255,255,.6)}
    .pc3d-tbl{width:100%;border-collapse:collapse;font-size:13.5px}.pc3d-tbl td,.pc3d-tbl th{border-bottom:1px solid var(--line);padding:4px 6px;text-align:left}
    .pc3d-tbl tr.cur{background:var(--hl)}.pc3d-parts{display:flex;flex-wrap:wrap;gap:6px}.pc3d-parts button{min-height:44px}
    .pc3d-glview{position:relative}.pc3d-toast{position:absolute;left:8px;right:8px;bottom:52px;pointer-events:none;z-index:3}</style>
    <div class="eyebrow">体験 · コンピュータ（3D）</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ---- 実験の切り替え・ツールバー ----
  const modesEl = document.createElement("div"); modesEl.className = "pc3d-modes"; modesEl.setAttribute("role", "group"); modesEl.setAttribute("aria-label", "実験の種類");
  modesEl.innerHTML = MODES.map(([k, t]) => `<button data-m="${k}" aria-pressed="${k === S.mode}">${t}</button>`).join(""); left.appendChild(modesEl);
  const tools = document.createElement("div"); tools.className = "pc3d-tools"; left.appendChild(tools);
  tools.innerHTML = `<button class="btn sm" data-t="power">電源を入れる</button><button class="btn sm ghost" data-t="explode">分解する</button>
    <button class="btn sm plain" data-t="labels" aria-pressed="true">名前：表示</button>
    <label style="font-size:13px">視点 <select data-t="view" aria-label="視点"><option value="all">全体</option><option value="top">真上</option><option value="cpu">CPUとメモリ</option><option value="store">記憶装置</option><option value="gpu">GPUと画面</option><option value="inside">CPUの中</option></select></label>
    <label style="font-size:13px">描画品質 <select data-t="quality" aria-label="描画品質"></select></label>`;
  const glHost = document.createElement("div"); glHost.className = "pc3d-glview"; left.appendChild(glHost);
  const toastEl = document.createElement("div"); toastEl.className = "pc3d-toast"; glHost.appendChild(toastEl);
  const use3D = webglOK();
  let view;
  try { view = use3D ? new PCScene(glHost, { onPick: k => selectPart(k, true), onQuality: () => paintQuality() }) : new PCFlat(glHost); }
  catch (e) { console.warn("WebGL 初期化に失敗。2D表示にします", e); view = new PCFlat(glHost); }
  const is3D = view instanceof PCScene;
  if (!is3D) { tools.querySelector('[data-t="explode"]').disabled = true; tools.querySelector('[data-t="labels"]').hidden = true; tools.querySelector('[data-t="view"]').parentElement.hidden = true; tools.querySelector('[data-t="quality"]').parentElement.hidden = true; }
  glHost.appendChild(toastEl);
  const ov = overlay(glHost), hudS = { moved: 0, extra: [], ramUsed: 0 };
  function paintHUD() {
    const n = Object.values(S.present).filter(Boolean).length;
    ov.hud(S.mode === "parts" ? [["電源", S.power ? "オン" : "オフ"], ["取り付け済み", n + " / 5 部品"], ["状態", S.exploded ? "分解中" : "組み立て済み"]]
      : S.mode === "inside" ? [...hudS.extra, ["データを運んだ回数", hudS.moved + "回"]]
      : [["電源", S.power ? "オン" : "オフ"], ["メモリ使用", `${hudS.ramUsed} / ${S.ramGB} GB`], ["データを運んだ回数", hudS.moved + "回"], ...hudS.extra]);
    // 常時表示の情報パネルにも同じ値（＋実験名・CPUの性能）を出す
    clearStats(); stat("実験", (MODES.find(m => m[0] === S.mode) || [, ""])[1]); stat("CPU", `${S.ghz.toFixed(1)}GHz × ${S.cores}コア`);
    stat("取り付け済み", n + " / 5 部品"); stat("電源", S.power ? "オン" : "オフ");
    if (S.mode !== "parts") { stat("データを運んだ回数", hudS.moved + " 回"); if (S.mode !== "inside") stat("メモリ使用", `${hudS.ramUsed} / ${S.ramGB} GB`); }
    hudS.extra.forEach(([k, v]) => stat(k, v));
  }
  function paintQuality() {
    const sel = tools.querySelector('[data-t="quality"]'), pref = qualityPref(), cur = is3D ? view.q : autoQuality();
    sel.innerHTML = `<option value="auto">自動（いま：${QUALITY[cur].label}）</option>` + Object.entries(QUALITY).map(([k, v]) => `<option value="${k}">${v.label}${k === "high" ? "（影・なめらか）" : k === "low" ? "（軽い）" : ""}</option>`).join("");
    sel.value = pref;
  }
  paintQuality();
  let toastT = 0;
  function toast(html, kind = "warm") { toastEl.innerHTML = `<div class="callout ${kind}" style="margin:0;box-shadow:0 2px 8px rgba(0,0,0,.15)">${html}</div>`; clearTimeout(toastT); toastT = setTimeout(() => { toastEl.innerHTML = ""; }, 4200); }

  // ---- 観察（ステージ）と説明欄 ----
  const msg = document.createElement("div"); msg.className = "callout pc3d-msg"; msg.setAttribute("aria-live", "polite"); left.appendChild(msg);
  const obs = document.createElement("div"); left.appendChild(obs);
  const panel = document.createElement("div"); panel.className = "panel"; left.appendChild(panel);
  const leg = legend(["cpu", "ram", "ssd", "bus", "gpu", "ctrl", "alu"]); left.appendChild(leg);
  leg.querySelectorAll(".lg span")[3].innerHTML = "<b>ハコビ</b> … バスを通って運ばれるデータの流れを表す（色つきの箱＝運ばれるデータ。色は右の表示と同じ）";
  leg.querySelectorAll(".lg span")[2].innerHTML = "<b>ソウコ</b> … 補助記憶（SSD/HDDのうち起動ドライブ）。電源を切っても消えない。上の板が保存されているもの";
  { const r = document.createElement("div"); r.className = "lg"; r.innerHTML = `<span style="display:inline-block;width:28px;height:22px;border-radius:7px;background:#f4c542;flex:none"></span><span><b>${AI_KINDS.chat.name}</b>（${AI_KINDS.chat.type}のキャラ）… 案内役。字幕で話す。<b>コンピュータの部品ではない</b>。歩いて荷物を運ぶ人形＝<b>ハコビ</b>、GPUの上の四角い子＝<b>ナラブ</b>（GPUの小さな計算器）</span>`; leg.appendChild(r); }
  note(left, "部品の形・大きさ・配置、データの速さは見やすくした模型です。実際のバスは多数の配線の束で、SSD→メモリの転送はCPU内のメモリコントローラやチップセットを経由し、CPUの計算を使わない方式（DMA）で行われます。メモリの「1マス＝1GB」も説明用の単位です。");
  const stage = createStage(obs, { reset: () => RESET(), onStep: (i, st) => { ov.caption(st ? st.label : "", st ? AI_KINDS.chat.name : ""); view.guideMood?.(st ? "think" : "normal"); if (st && i === stage.steps.length) setTimeout(() => view.guideMood?.("happy"), 500); paintHUD(); } });

  // ---- 右列: 学習の流れ・条件 ----
  const flow = document.createElement("div"); right.appendChild(flow);
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  const spec = document.createElement("div"); spec.className = "panel"; right.appendChild(spec);
  spec.innerHTML = `<h3 style="margin-top:0">部品の交換・性能の変更</h3>
    <label class="field">CPUのクロック周波数：<b data-o="ghz"></b><input type="range" min="1" max="5" step="0.5" value="${S.ghz}" data-k="ghz" aria-label="クロック周波数"></label>
    <label class="field">CPUのコア数<select data-k="cores">${[2, 4, 8].map(v => `<option ${v === S.cores ? "selected" : ""}>${v}</option>`).join("")}</select></label>
    <label class="field">メモリ容量<select data-k="ramGB">${[8, 16, 32].map(v => `<option value="${v}" ${v === S.ramGB ? "selected" : ""}>${v}GB</option>`).join("")}</select></label>
    <label class="field">起動ドライブ（OS・アプリを入れる補助記憶）<select data-k="boot" style="width:100%;max-width:100%"><option value="ssd">SSD（読み出し 約${SPEED.ssd}GB/秒）</option><option value="hdd">HDD（読み出し 約${SPEED.hdd}GB/秒）</option></select></label>
    <p class="muted" style="font-size:12.5px;margin:6px 0 0">変えると部品を外して付け替えるアニメのあと、観察を最初からやり直します。速度は目安（製品で大きく違う）。</p>`;
  const out = (k, root = spec) => root.querySelector(`[data-o="${k}"]`);
  out("ghz").textContent = S.ghz.toFixed(1) + "GHz";
  spec.addEventListener("input", e => { if (e.target.dataset.k === "ghz") out("ghz").textContent = (+e.target.value).toFixed(1) + "GHz"; });
  spec.addEventListener("change", async e => {
    const k = e.target.dataset.k; if (!k) return;
    const v = k === "boot" ? e.target.value : +e.target.value; S[k] = v;
    simEvent(meta.id, "operate", { k, v }); markCond();
    const part = k === "ramGB" ? "ram" : k === "boot" ? v : "cpu";
    if (S.present[part]) await view.swapAnim(part, null, () => { view.setCPU(S.ghz, S.cores); if (k === "boot") view.setBoot(S.boot); });
    else { view.setCPU(S.ghz, S.cores); if (k === "boot") view.setBoot(S.boot); }
    toast(`${INFO[part].name} を ${INFO[part].spec(S)} に変更しました。▶ でもう一度観察しよう。`, "");
    rebuild();
  });

  // ---- 状態の反映 ----
  function applyState(x) {
    view.setPower(!!x.power); S.power = !!x.power;
    view.setRAM(x.ram || [], S.ramGB, x.ramHl ?? -1); view.setDisk(x.disk || []); view.monitor(x.mon || null); view.highlight(x.hl || []);
    msg.innerHTML = x.msg || ""; paintPower(); x.panel && x.panel();
    hudS.ramUsed = (x.ram || []).reduce((a, it) => a + Math.max(1, Math.round(it.gb)), 0); paintHUD();
  }
  function paintPower() { const b = tools.querySelector('[data-t="power"]'); b.textContent = S.power ? "電源を切る" : "電源を入れる"; b.className = "btn sm" + (S.power ? " ghost" : ""); }
  function ensureAssembled() {
    const missing = Object.keys(S.present).filter(k => !S.present[k]);
    if (S.exploded || missing.length) { S.exploded = false; missing.forEach(k => S.present[k] = 1); view.placeAll(false, S.present); paintExplode(); toast("観察のため、すべての部品を取り付けて組み立てた状態に戻しました。", ""); }
  }
  const pk = (route, color, label, ms) => (hudS.moved++, paintHUD(), view.packet(route, { color, label, ms: ms || (S.boot === "hdd" && route.includes("hdd") ? 1700 : 850) }, stage));
  const pkPts = (a, b, color, label, ms = 750) => { hudS.moved++; paintHUD(); const pts = view.diePts(a, b); return pts ? view.packet(null, { pts, color, label, ms }, stage) : Promise.resolve(); };
  const fmt = s => s < 0.01 ? "0.01秒未満" : s < 10 ? s.toFixed(2) + "秒" : s.toFixed(1) + "秒";

  /* ================= 実験1: 部品と組み立て ================= */
  const TOUR = [
    { label: "分解する：部品をマザーボードから外して並べる", ex: true, hl: [], v: "all", msg: "<b>分解</b>：パソコンは役割の違う部品の組み合わせ。マザーボード（基板）が部品どうしをつないでいる。" },
    { label: "CPU：命令を取り出し・解読・実行する", ex: true, hl: ["cpu"], v: "cpu", k: "cpu" },
    { label: "メモリ（主記憶）：作業中のデータを置く", ex: true, hl: ["ram"], v: "cpu", k: "ram" },
    { label: "SSD（補助記憶）：電源を切っても残る", ex: true, hl: ["ssd"], v: "store", k: "ssd" },
    { label: "HDD（補助記憶）：回転する円盤に記録", ex: true, hl: ["hdd"], v: "store", k: "hdd" },
    { label: "GPU：画面の画像を作る", ex: true, hl: ["gpu", "mon"], v: "gpu", k: "gpu" },
    { label: "組み立てる：バスでつながって初めて動く", ex: false, hl: ["bus"], v: "all", msg: "<b>組み立て</b>：部品はバス（データの通り道）でつながる。<b>五大装置</b>で言うと、CPU＝制御装置＋演算装置、メモリ・SSD・HDD＝記憶装置、ディスプレイ＝出力装置。入力装置（キーボード・マウス）はこの模型では省略。" },
  ];
  const tourMsg = t => t.msg || `<b>${INFO[t.k].name}</b>（五大装置：${INFO[t.k].five}）<br>${INFO[t.k].role}`;
  function buildParts() {
    return TOUR.map(t => ({
      label: t.label,
      run: async () => { if (S.exploded !== t.ex) { S.exploded = t.ex; paintExplode(); await view.explode(t.ex, stage); } view.highlight(t.hl); msg.innerHTML = tourMsg(t); if (t.k) selectPart(t.k); await (t.k && view.focusPart ? view.focusPart(t.k) : view.view(t.v)); },
      snap: () => { S.exploded = t.ex; paintExplode(); view.placeAll(t.ex, S.present); view.highlight(t.hl); msg.innerHTML = tourMsg(t); if (t.k) selectPart(t.k); t.k && view.focusPart ? view.focusPart(t.k, true) : view.view(t.v, true); },
    }));
  }
  function resetParts() { view.showDie(false); view.highlight([]); msg.innerHTML = "▶ で部品を1つずつ紹介します。3Dの部品をクリック（タップ）すると説明が出ます。ドラッグで回転、ホイール・ピンチで拡大。"; panelParts(); }
  function panelParts() {
    const k = S.sel, I = INFO[k];
    panel.innerHTML = `<div class="eyebrow">部品を選ぶ・外す・付ける</div><div class="pc3d-parts">${["cpu", "ram", "ssd", "hdd", "gpu", "psu", "mon"].map(p => `<button class="btn sm ${p === k ? "" : "plain"}" data-sel="${p}">${INFO[p].name.replace(/（.*/, "")}</button>`).join("")}</div>
      <h3 style="margin:10px 0 2px">${I.name}</h3><div class="muted" style="font-size:13px">五大装置：${I.five}${I.spec(S) ? "　｜　いまの性能：" + I.spec(S) : ""}</div><p style="margin:.4em 0">${I.role}</p>
      ${S.present[k] !== undefined ? `<button class="btn sm ${S.present[k] ? "ghost" : ""}" data-rm="${k}">${S.present[k] ? "この部品を取り外す" : "この部品を取り付ける"}</button>` : ""}
      <p class="muted" style="font-size:12.5px">取り外したまま電源を入れると、どうなるか試そう。</p>`;
  }
  function selectPart(k, fromPick) { S.sel = k; if (S.mode === "parts") panelParts(); if (fromPick) { view.highlight([k]); msg.innerHTML = `<b>${INFO[k].name}</b>（五大装置：${INFO[k].five}）<br>${INFO[k].role}`; simEvent(meta.id, "operate", { pick: k }); } }
  panel.addEventListener("click", async e => {
    const s = e.target.closest("[data-sel]"); if (s) { selectPart(s.dataset.sel, true); return; }
    const r = e.target.closest("[data-rm]"); if (!r) return;
    const k = r.dataset.rm, on = !S.present[k];
    if (!on && S.power) { await powerOff(); toast("電源を切ってから部品を外しました（電源を入れたまま外すのは故障の原因）。", ""); }
    S.present[k] = on ? 1 : 0; simEvent(meta.id, "operate", { part: k, present: on }); panelParts(); await view.setPresent(k, on);
  });

  /* ================= 自由操作: 電源・分解 ================= */
  const BASE_DISK = () => [IT.os, IT.memo, IT.f1];
  async function powerOn() {
    if (S.exploded) return toast("分解したままでは電源を入れられません。先に「組み立てる」を押そう。");
    if (!S.present.cpu) return toast("<b>起動しない</b>：CPUがないので、命令を取り出して実行するものがいない。");
    if (!S.present.ram) return toast("<b>起動しない</b>：メモリ（主記憶）がないと、OSのプログラムを置いて実行する場所がない。（実機ではビープ音などでエラーを知らせる）");
    if (!S.present[S.boot]) return toast(`<b>OSが読み込めない</b>：OSが入っている起動ドライブ（${S.boot.toUpperCase()}）がない。電源は入るが「起動できるドライブがない」という表示で止まる。`);
    applyState({ power: true, ram: [], disk: BASE_DISK(), msg: "電源オン。OSを補助記憶からメモリへ読み込んでいる…" });
    view.working("store", true); await pk([S.boot, "cpu", "ram"], IT.os.color, "OS"); view.working("store", false);
    applyState({ power: true, ram: [IT.os], disk: BASE_DISK(), mon: S.present.gpu ? { status: "起動完了" } : null,
      msg: S.present.gpu ? `起動完了：OS（${IT.os.gb}GB）がメモリに読み込まれた。読み込み時間（モデル）＝ ${IT.os.gb}GB ÷ ${SPEED[S.boot]}GB/秒 ＝ ${fmt(IT.os.gb / SPEED[S.boot])}` : "<b>起動はしたが画面が映らない</b>：GPUがないので画面の画像を作ってディスプレイに送る装置がない（このモデルのCPUは画面出力機能を持たないと仮定。CPU内蔵グラフィックスがある機種なら映る）。" });
    simEvent(meta.id, "operate", { power: true });
  }
  async function powerOff() {
    view.working("cpu", false);
    await tween(500, p => {}, null);
    applyState({ power: false, ram: [], disk: BASE_DISK(), msg: "電源オフ：メモリ（RAM）の中身は消えた。補助記憶（SSD/HDD）に保存されたものは残っている。" });
    simEvent(meta.id, "operate", { power: false });
  }
  function paintExplode() { const b = tools.querySelector('[data-t="explode"]'); b.textContent = S.exploded ? "組み立てる" : "分解する"; }
  tools.addEventListener("click", async e => {
    const t = e.target.closest("[data-t]")?.dataset.t; if (!t) return;
    if (t === "power") { stage.stop(); S.power ? await powerOff() : await powerOn(); }
    if (t === "explode") {
      if (!S.exploded && S.power) await powerOff();
      S.exploded = !S.exploded; paintExplode(); simEvent(meta.id, "operate", { explode: S.exploded }); await view.explode(S.exploded);
      msg.innerHTML = S.exploded ? "分解した。部品はバス（基板の配線）でつながらないと動かない。部品をクリックすると説明が出る。" : "組み立てた。電源を入れられる。";
    }
    if (t === "labels") { const b = e.target.closest("button"), on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); b.textContent = "名前：" + (on ? "表示" : "非表示"); view.showLabels(on); }
  });
  tools.addEventListener("change", e => {
    const t = e.target.dataset.t;
    if (t === "view") { view.view(e.target.value); view.showDie(e.target.value === "inside" || S.mode === "inside"); simEvent(meta.id, "operate", { view: e.target.value }); }
    if (t === "quality") { view.setQuality(e.target.value); paintQuality(); }
  });

  /* ================= 実験2: 読み込み・保存・電源 ================= */
  function buildIO() {
    const sp = SPEED[S.boot], drv = S.boot.toUpperCase(), D = BASE_DISK();
    const t = gb => `${gb}GB ÷ ${sp}GB/秒 ＝ ${fmt(gb / sp)}（モデル）`;
    const memoMon = (f, star) => ({ title: "レポート.txt" + (star ? " ＊未保存" : ""), lines: f === "f2" ? ["情報Ⅰのレポート", "CPU・メモリ・SSDの役割を", "まとめた。（編集後）"] : ["情報Ⅰのレポート", "（書きかけ）"], status: "メモ帳" });
    const steps = [];
    const st = (label, x, run) => steps.push({ label, run: async () => { await run(); applyState(x); }, snap: () => applyState(x) });
    st("電源オン：OSを補助記憶→メモリへ読み込む", { power: true, ram: [IT.os], disk: D, mon: { status: "起動完了" }, hl: [S.boot, "ram"], msg: `<b>起動</b>：OSは${drv}に保存されている。CPUが実行できるように、まず<b>メモリへ読み込む</b>。読み込み時間 ＝ ${t(2)}` },
      async () => { view.setPower(true); S.power = true; paintPower(); view.highlight([S.boot, "ram"]); view.working("store", true); await pk([S.boot, "cpu", "ram"], IT.os.color, "OS"); view.working("store", false); });
    st("アプリを開く：メモ帳のプログラムをメモリへ", { power: true, ram: [IT.os, IT.memo], disk: D, mon: { title: "メモ帳", lines: [], status: "メモ帳" }, hl: [S.boot, "ram"], msg: `<b>アプリを開く</b>＝アプリのプログラムを${drv}からメモリへ読み込む。（プログラムもデータと同じようにメモリに置かれる＝<b>プログラム内蔵方式</b>）　${t(1)}` },
      async () => { view.highlight([S.boot, "ram"]); await pk([S.boot, "cpu", "ram"], IT.memo.color, "メモ帳"); });
    st("ファイルを開く：レポート（編集前）をメモリへ", { power: true, ram: [IT.os, IT.memo, IT.f1], disk: D, mon: memoMon("f1"), hl: [S.boot, "ram", "gpu", "mon"], msg: `<b>ファイルを開く</b>＝${drv}のファイルの<b>コピー</b>をメモリへ読み込む。${drv}の元のファイルはそのまま残っている。` },
      async () => { await pk([S.boot, "cpu", "ram"], IT.f1.color, "レポート"); await pk(["ram", "cpu", "gpu", "mon"], IT.f1.color, "画面へ", 900); });
    st("編集する：CPUがメモリのデータを読み、計算して書き戻す", { power: true, ram: [IT.os, IT.memo, IT.f2], disk: D, mon: memoMon("f2", true), hl: ["cpu", "ram"], msg: "<b>編集</b>：CPUはメモリ上のデータを読み出して処理し、結果を<b>メモリに</b>書き戻す。この時点で変わったのはメモリの中だけで、" + drv + "のファイルは<b>編集前のまま</b>。" },
      async () => { view.highlight(["cpu", "ram"]); await pk(["ram", "cpu"], IT.f1.color, "読み出し", 650); view.working("cpu", true); await tween(500, () => {}, stage); view.working("cpu", false); await pk(["cpu", "ram"], IT.f2.color, "書き戻し", 650); await pk(["ram", "cpu", "gpu", "mon"], IT.f2.color, "画面へ", 900); });
    const D2 = S.saveFirst ? [IT.os, IT.memo, IT.f2] : D;
    if (S.saveFirst) st("保存する：メモリの内容を補助記憶へ書き込む", { power: true, ram: [IT.os, IT.memo, IT.f2], disk: D2, mon: { ...memoMon("f2"), status: "保存しました" }, hl: ["ram", S.boot], msg: `<b>保存</b>＝メモリ上の編集結果を${drv}へ<b>書き込む</b>。これで電源を切っても残る。` },
      async () => { view.highlight(["ram", S.boot]); view.working("store", true); await pk(["ram", "cpu", S.boot], IT.f2.color, "保存"); view.working("store", false); });
    st(S.saveFirst ? "電源を切る" : "保存しないまま電源を切る", { power: false, ram: [], disk: D2, hl: ["ram", S.boot], msg: `<b>電源オフ</b>：メモリ（RAM）は電気で内容を保っているので、<b>電源が切れると中身が消える</b>（揮発性）。${drv}は電源がなくても内容を保つ（不揮発性）。` },
      async () => { view.highlight(["ram", S.boot]); await tween(700, p => { if (view.ramPlate) view.ramPlate.scale.y = 1 - p * 0.95; view.dirty = true; }, stage); if (view.ramPlate) view.ramPlate.scale.y = 1; });
    const fin = S.saveFirst ? IT.f2 : IT.f1;
    st("もう一度電源を入れて、レポートを開く", { power: true, ram: [IT.os, IT.memo, fin], disk: D2, mon: memoMon(fin.id), hl: [S.boot, "ram"], msg: `<b>再起動して開き直す</b>：メモリは空から始まり、OS・アプリ・ファイルを${drv}から読み込み直す。開いたのは「<b>${fin.label}</b>」。${S.saveFirst ? "保存したので編集後の内容が残っていた。" : "保存していなかったので、編集はメモリと一緒に消えた。"}` },
      async () => { view.setPower(true); view.setRAM([], S.ramGB); await pk([S.boot, "cpu", "ram"], IT.os.color, "OS", 650); await pk([S.boot, "cpu", "ram"], IT.memo.color, "メモ帳", 650); await pk([S.boot, "cpu", "ram"], fin.color, "レポート", 650); });
    return steps;
  }
  function resetIO() { ensureAssembled(); view.showDie(false); applyState({ power: false, ram: [], disk: BASE_DISK(), msg: `電源オフの状態。${S.boot.toUpperCase()}（ソウコの上の板）にOS・メモ帳アプリ・レポート（編集前）が保存されている。▶ で起動→編集→電源オフ→開き直す を観察しよう。` }); panelIO(); }
  function panelIO() {
    panel.innerHTML = `<div class="eyebrow">条件</div><label class="row" style="min-height:44px"><input type="checkbox" data-io="save" ${S.saveFirst ? "checked" : ""} style="width:22px;height:22px"> 電源を切る前に<b>保存する</b></label>
      <table class="pc3d-tbl"><tr><th>色</th><th>データ</th><th>大きさ（模型）</th></tr>${[IT.os, IT.memo, IT.f1, IT.f2].map(x => `<tr><td><span style="display:inline-block;width:14px;height:14px;background:${x.color};border-radius:3px"></span></td><td>${x.label}</td><td>${x.gb}マス</td></tr>`).join("")}</table>
      <p class="muted" style="font-size:12.5px">実際のテキストファイルは数KB程度。見やすくするため、どのデータも最低1マスで表示しています。</p>`;
  }
  panel.addEventListener("change", e => { if (e.target.dataset.io === "save") { S.saveFirst = e.target.checked; simEvent(meta.id, "operate", { saveFirst: S.saveFirst }); markCond(); rebuild(); } });

  /* ================= 実験3: 複数アプリとメモリ（スワップ） ================= */
  function simulateMulti(cap = S.ramGB, queue = S.queue) {
    const sp = SPEED[S.boot], ram = { os: 2 }, swap = {}, lru = [], res = []; let total = 0;
    const used = () => Object.values(ram).reduce((a, b) => a + b, 0);
    const seq = [...queue, queue[0]];
    seq.forEach((id, idx) => {
      const A = APPS[id], back = idx === seq.length - 1 || (ram[id] || 0) + (swap[id] || 0) > 0;
      const need = back ? (swap[id] || 0) : A.gb, outs = [];
      const li = lru.indexOf(id); if (li >= 0) lru.splice(li, 1); // 今使うアプリは追い出さない
      while (cap - used() < need) { const v = lru.find(x => (ram[x] || 0) > 0); if (!v) break; ram[v]--; swap[v] = (swap[v] || 0) + 1; outs.push(v); }
      const fit = Math.min(need, cap - used()); ram[id] = (ram[id] || 0) + fit; if (back) swap[id] = (swap[id] || 0) - fit;
      lru.push(id);
      const swapGB = outs.length + (back ? fit : 0), wait = swapGB / sp, load = back ? 0 : A.gb / sp; total += wait;
      res.push({ id, back, outs, inGB: back ? fit : 0, loadGB: back ? 0 : A.gb, wait, load, total, ram: { ...ram }, swap: { ...swap }, order: [...lru] });
    });
    return res;
  }
  const ramItems = r => [IT.os, ...Object.keys(APPS).filter(k => r[k] > 0).map(k => ({ ...APPS[k], id: k, gb: r[k] }))];
  const diskItems = sw => [IT.os, ...S.queue.filter((v, i, a) => a.indexOf(v) === i).map(k => ({ ...APPS[k], gb: 1 })), ...Object.keys(sw).filter(k => sw[k] > 0).map(k => ({ ...APPS[k], gb: sw[k], swap: true }))];
  function buildMulti() {
    const R = simulateMulti(), drv = S.boot.toUpperCase();
    return R.map((r, i) => {
      const A = APPS[r.id], outsTxt = r.outs.length ? `メモリが足りないので、しばらく使っていない ${[...new Set(r.outs)].map(k => APPS[k].label).join("・")} の一部（計${r.outs.length}GB）を${drv}の<b>スワップ領域</b>へ追い出した。` : "";
      const x = {
        power: true, ram: ramItems(r.ram), disk: diskItems(r.swap), mon: { title: A.label, lines: [r.back ? "（切り替え）" : "（起動）"], status: "使用中 " + Object.values(r.ram).reduce((a, b) => a + b, 0) + "/" + S.ramGB + "GB" },
        hl: r.outs.length || r.inGB ? ["ram", S.boot] : ["ram"],
        msg: (r.back ? `<b>${A.label}に戻る</b>：` + (r.inGB ? `${A.label}の一部（${r.inGB}GB）が${drv}に追い出されていたので、<b>読み戻す（スワップイン）</b>まで待たされる。` : "全部メモリに残っていたので、すぐ切り替わる。") : `<b>${A.label}を起動</b>（${A.gb}GB）：${drv}からメモリへ読み込む（起動の読み込み ${fmt(r.load)}）。`)
          + outsTxt + `<br>スワップによる待ち時間（モデル）＝ 出し入れした量 ${r.outs.length + r.inGB}GB ÷ ${SPEED[S.boot]}GB/秒 ＝ <b>${fmt(r.wait)}</b>`,
        panel: () => panelMulti(R, i),
      };
      return {
        label: (r.back ? `${A.label}に戻る` : `${A.label}を起動`) + (r.wait > 0 ? "（スワップ発生）" : ""),
        run: async () => {
          for (const k of [...new Set(r.outs)]) await pk(["ram", "cpu", S.boot], APPS[k].color, "スワップアウト " + r.outs.filter(v => v === k).length + "GB");
          if (!r.back) await pk([S.boot, "cpu", "ram"], A.color, A.label + " 起動");
          else if (r.inGB) await pk([S.boot, "cpu", "ram"], A.color, "スワップイン " + r.inGB + "GB");
          applyState(x);
        },
        snap: () => applyState(x),
      };
    });
  }
  function resetMulti() { ensureAssembled(); view.showDie(false); applyState({ power: true, ram: [IT.os], disk: diskItems({}), mon: { status: "起動完了" }, msg: `電源オン・OS（2GB）だけがメモリにある。右の順にアプリを開き、最後に最初のアプリへ戻る。メモリ ${S.ramGB}GB で何が起きるか ▶ で観察しよう。`, panel: () => panelMulti(null, -1) }); }
  function panelMulti(R, cur) {
    hudS.extra = R && cur >= 0 ? [["スワップの待ち（合計）", fmt(R[cur].total)]] : []; paintHUD();
    const r = R && cur >= 0 ? R[cur] : { ram: { os: 2 }, swap: {} }, cap = S.ramGB, used = Object.values(r.ram).reduce((a, b) => a + b, 0);
    const segs = [["os", 2, IT.os.color, "OS"], ...Object.keys(APPS).filter(k => r.ram[k] > 0).map(k => [k, r.ram[k], APPS[k].color, APPS[k].label])];
    const sw = Object.keys(r.swap).filter(k => r.swap[k] > 0);
    panel.innerHTML = `<div class="eyebrow">メモリ使用量</div>
      <div class="row" style="justify-content:space-between;font-size:14px"><span>使用中 <b>${used}</b> / ${cap} GB</span><span>${used >= cap ? '<span class="tag warm">満杯</span>' : '<span class="tag ok">空きあり</span>'}</span></div>
      <div class="membar" role="img" aria-label="メモリ使用量 ${used}/${cap}GB">${segs.map(s => `<i style="width:${s[1] / cap * 100}%;background:${s[2]}" title="${s[3]} ${s[1]}GB">${s[3]} ${s[1]}</i>`).join("")}</div>
      <div style="font-size:13.5px;margin-top:6px">スワップ領域（${S.boot.toUpperCase()}上）：${sw.length ? sw.map(k => `<span class="tag" style="background:${APPS[k].color};color:#fff">${APPS[k].label} ${r.swap[k]}GB</span>`).join(" ") : "なし"}</div>
      ${R ? `<table class="pc3d-tbl" style="margin-top:8px"><tr><th>操作</th><th>スワップの待ち（モデル）</th></tr>${R.map((x, i) => `<tr class="${i === cur ? "cur" : ""}"><td>${x.back ? APPS[x.id].label + "に戻る" : APPS[x.id].label + "を起動"}</td><td>${i <= cur ? fmt(x.wait) : "？"}</td></tr>`).join("")}<tr><th>合計</th><th>${cur === R.length - 1 ? fmt(R[cur].total) : "？"}</th></tr></table>` : ""}`;
  }

  /* ================= 実験4: 記憶装置の速さ（対数目盛り） ================= */
  const DEV = [
    { k: "cache", name: "キャッシュ", t: 1e-9, part: "cpu", cap: "数MB〜数十MB", cost: "とても高い", human: "1秒" },
    { k: "ram", name: "メモリ（RAM）", t: 1e-7, part: "ram", cap: "8〜32GB程度", cost: "高い", human: "約1分40秒" },
    { k: "ssd", name: "SSD", t: 1e-4, part: "ssd", cap: "0.5〜2TB程度", cost: "中くらい", human: "約1日（28時間）" },
    { k: "hdd", name: "HDD", t: 1e-2, part: "hdd", cap: "1〜20TB程度", cost: "安い", human: "約4か月（116日）" },
  ];
  const RW = 600, RH = 320, RP = 104, E0 = -10, E1 = -1;
  const xOf = e => RP + (e - E0) / (E1 - E0) * (RW - RP - 20);
  const num = v => String(Number(v.toPrecision(2)));
  const tTxt = e => { const s = 10 ** e; return s < 1e-6 ? num(s * 1e9) + "ナノ秒" : s < 1e-3 ? num(s * 1e6) + "マイクロ秒" : num(s * 1e3) + "ミリ秒"; };
  function raceSVG(e, summary) {
    const ticks = []; for (let k = E0; k <= E1; k++) ticks.push(`<line x1="${xOf(k)}" x2="${xOf(k)}" y1="34" y2="${RH - 40}" stroke="var(--line)"/><text x="${xOf(k)}" y="${RH - 24}" font-size="12" text-anchor="middle" fill="var(--ink2)">${["0.1ns", "1ns", "10ns", "100ns", "1μs", "10μs", "100μs", "1ms", "10ms", "100ms"][k - E0]}</text>`);
    const rows = DEV.map((d, i) => { const de = Math.log10(d.t), arr = e >= de - 1e-9, w = xOf(Math.min(e, de)) - xOf(E0), y = 44 + i * 56, xe = xOf(de), inside = xe > RW - 150;
      return `<text x="6" y="${y + 18}" font-size="16" fill="var(--ink)">${d.name}</text><rect x="${xOf(E0)}" y="${y}" width="${Math.max(0, w)}" height="24" rx="4" fill="${arr ? "var(--ok)" : "var(--info)"}" opacity="${arr ? 0.9 : 0.55}"/>
        ${arr ? `<text x="${inside ? xe - 6 : xe + 6}" y="${y + 17}" font-size="15" text-anchor="${inside ? "end" : "start"}" fill="${inside ? "#fff" : "var(--ink)"}" font-weight="700">到着 約${tTxt(de)}</text>${summary ? `<text x="${xOf(E0)}" y="${y + 41}" font-size="14" fill="var(--ink2)">人間の時間なら ${d.human}</text>` : ""}` : ""}`; }).join("");
    return `<svg viewBox="0 0 ${RW} ${RH}" role="img" aria-label="記憶装置ごとのデータが届くまでの時間（対数目盛り）">${ticks.join("")}
      <text x="6" y="22" font-size="15" fill="var(--ink2)">経過 ${e <= E0 ? "0" : "約" + tTxt(e)}（対数目盛り：1目盛りで10倍）</text>
      <line x1="${xOf(Math.min(e, E1))}" x2="${xOf(Math.min(e, E1))}" y1="30" y2="${RH - 40}" stroke="var(--warm)" stroke-width="2.5"/>${rows}</svg>`;
  }
  function panelSpeed(e, summary) {
    hudS.extra = [["経過時間", e <= E0 ? "0" : "約" + tTxt(e)]]; paintHUD();
    panel.innerHTML = `<div class="eyebrow">データが届くまでの時間（アクセス時間の目安）</div><div class="canvas">${raceSVG(e, summary)}</div>
      ${summary ? `<table class="pc3d-tbl" style="margin-top:8px"><tr><th>記憶装置</th><th>速さ</th><th>容量</th><th>容量あたりの価格</th><th>電源オフ</th></tr>${DEV.map(d => `<tr><td>${d.name}</td><td>約${tTxt(Math.log10(d.t))}</td><td>${d.cap}</td><td>${d.cost}</td><td>${d.k === "cache" || d.k === "ram" ? "消える" : "残る"}</td></tr>`).join("")}</table>
      <p class="muted" style="font-size:13px;margin:.4em 0 0">「人間の時間なら」＝キャッシュの1ナノ秒を1秒に拡大したときの長さ。キャッシュはCPUの中にある。</p><p style="font-size:14px;margin:.5em 0 0">速い記憶装置ほど容量が小さく高価。だから<b>速くて小さいもの（CPUの近く）〜遅くて大きいもの</b>を組み合わせて使う（<b>記憶階層</b>）。</p>` : ""}`;
  }
  function buildSpeed() {
    const steps = [{ label: "CPUが4か所に同時に「データをください」と頼む", run: async () => { view.highlight(["cpu", "ram", "ssd", "hdd"]); panelSpeed(E0); msg.innerHTML = "スタート：同じ大きさの小さなデータを、キャッシュ・メモリ・SSD・HDDから1回ずつ読み出す。どれが最初に届く？"; }, snap: () => { view.highlight(["cpu", "ram", "ssd", "hdd"]); panelSpeed(E0); msg.innerHTML = "スタート：同じ大きさの小さなデータを、キャッシュ・メモリ・SSD・HDDから1回ずつ読み出す。"; } }];
    let prev = E0;
    DEV.forEach(d => {
      const e0 = prev, e1 = Math.log10(d.t); prev = e1;
      const m = `<b>${d.name}</b>から届いた：約${tTxt(e1)}。${d.k === "cache" ? "キャッシュはCPUの中にある小さく速い記憶。よく使うデータの写しを置いておく。" : d.k === "ram" ? "キャッシュの約100倍。それでもCPUが直接読み書きできる主記憶。" : d.k === "ssd" ? "メモリの約1000倍。電気的に読み出すが、メモリよりずっと遅い。" : "SSDの約100倍。円盤の回転とヘッドの移動を待つ時間がかかる（機械的な動き）。"}`;
      steps.push({ label: d.name + " から届く（約" + tTxt(e1) + "）",
        run: async () => { view.highlight([d.part]); await tween(1300, p => panelSpeed(e0 + (e1 - e0) * p), stage); if (d.k !== "cache") await pk([d.part === "ram" ? "ram" : d.part, "cpu"], "#16a085", d.name, 600); panelSpeed(e1); msg.innerHTML = m; },
        snap: () => { view.highlight([d.part]); panelSpeed(e1); msg.innerHTML = m; } });
    });
    const sm = "<b>まとめ</b>：1回の読み出しにかかる時間は、キャッシュ→メモリ→SSD→HDD の順に、それぞれ約100〜1000倍ずつ長くなる。キャッシュの1ナノ秒を「1秒」に拡大すると、HDDは約4か月。";
    steps.push({ label: "まとめ：記憶階層（速さ・容量・価格）", run: async () => { view.highlight(["cpu", "ram", "ssd", "hdd"]); panelSpeed(E1, true); msg.innerHTML = sm; }, snap: () => { view.highlight(["cpu", "ram", "ssd", "hdd"]); panelSpeed(E1, true); msg.innerHTML = sm; } });
    return steps;
  }
  function resetSpeed() { ensureAssembled(); view.showDie(false); applyState({ power: true, ram: [IT.os], disk: BASE_DISK(), mon: { status: "記憶装置の速さくらべ" }, msg: "▶ で、4つの記憶装置からデータが届くまでの時間をくらべよう。", panel: () => panelSpeed(E0) }); view.view("all"); }

  /* ================= 実験5: CPUの中（取り出し→解読→実行） ================= */
  const MEM0 = ["LOAD A,(5)", "ADD A,(6)", "STORE A,(7)", "HALT", "", "7", "5", "0"];
  const MEMC = ["#c0392b", "#c0392b", "#c0392b", "#c0392b", null, "#2e86ab", "#2e86ab", "#2e86ab"];
  const DESC = { 0: "5番地の値をレジスタAに読み込む", 1: "6番地の値をAに足す（演算装置で計算）", 2: "Aの値を7番地に書き込む", 3: "停止する" };
  function cpuTrace() { // 各ステップ後の状態を先に計算しておく（戻る・コマ送り用）
    const T = []; let pc = 0, ir = "", a = 0, mem = [...MEM0], clk = 0;
    for (let n = 0; n < 4; n++) {
      const addr = pc; ir = mem[addr]; pc++; clk++; T.push({ ph: "取り出し", addr, pc, ir, a, mem: [...mem], clk, hlAddr: addr, n });
      clk++; T.push({ ph: "解読", addr, pc, ir, a, mem: [...mem], clk, hlAddr: -1, n });
      if (n === 0) a = +mem[5]; if (n === 1) a = a + +mem[6]; if (n === 2) mem[7] = String(a);
      clk++; T.push({ ph: "実行", addr, pc, ir, a, mem: [...mem], clk, hlAddr: n === 0 ? 5 : n === 1 ? 6 : n === 2 ? 7 : -1, n });
    }
    return T;
  }
  function insideState(x) {
    hudS.extra = [["クロック数", x.clk], ["かかった時間", (x.clk / S.ghz).toFixed(2) + "ナノ秒"], ["PC", x.pc]]; paintHUD();
    view.setRAM(x.mem.map((v, i) => v === "" ? { color: "#59606b", gb: 1 } : { color: MEMC[i], gb: 1 }), 8, x.hlAddr);
    const hl = x.ph === "取り出し" ? ["die-pc", "die-ir"] : x.ph === "解読" ? ["die-ctrl", "die-ir"] : x.n === 1 ? ["die-alu", "die-a"] : x.n === 3 ? ["die-ctrl"] : ["die-a"];
    view.highlight(hl);
    const ns = x.clk / S.ghz;
    panel.innerHTML = `<div class="eyebrow">メモリ（主記憶）とレジスタ</div><div class="row" style="align-items:flex-start;gap:16px">
      <table class="pc3d-tbl" style="width:auto;min-width:170px"><tr><th>番地</th><th>中身</th></tr>${x.mem.map((v, i) => `<tr class="${i === x.hlAddr || (x.ph !== "実行" && i === x.addr && x.ph === "取り出し") ? "cur" : ""}"><td>${i}</td><td class="mono" style="font-family:var(--mono)">${v || "（空）"}</td></tr>`).join("")}</table>
      <div class="grow" style="min-width:230px"><div class="vars"><span class="var ${x.ph === "取り出し" ? "chg" : ""}">PC（次の命令の番地）= ${x.pc}</span><span class="var ${x.ph === "取り出し" ? "chg" : ""}">IR（取り出した命令）= ${x.ir || "—"}</span><span class="var ${x.ph === "実行" && x.n < 2 ? "chg" : ""}">A = ${x.a}</span></div>
      <p style="font-size:14px;margin:.6em 0">クロック数：<b>${x.clk}</b>　→　かかった時間 ＝ クロック数 ÷ クロック周波数 ＝ ${x.clk} ÷ ${S.ghz.toFixed(1)}GHz ＝ <b>${ns.toFixed(2)}ナノ秒</b>（モデル）</p>
      <p class="muted" style="font-size:12.5px;margin:0">この命令の流れは1つのコアが順番に実行する。コアを${S.cores}個に増やしても、この1本の流れは速くならない（別のプログラムを同時に動かすのに役立つ）。</p></div></div>`;
  }
  function buildInside() {
    return cpuTrace().map(x => {
      const ins = MEM0[x.addr];
      const m = x.ph === "取り出し" ? `<b>取り出し（フェッチ）</b>：PCが示す <b>${x.addr}番地</b> の命令「${ins}」をメモリから読み出してIRへ入れ、PCを1増やして ${x.pc} にする。`
        : x.ph === "解読" ? `<b>解読（デコード）</b>：制御装置がIRの「${ins}」を解読。意味：${DESC[x.n]}。`
        : `<b>実行</b>：${x.n === 0 ? "5番地の値 7 をAへ読み込んだ（A=7）。" : x.n === 1 ? "6番地の値 5 を読み出し、<b>演算装置</b>が A＋5 を計算してAへ（A=12）。" : x.n === 2 ? "Aの値 12 を7番地へ書き込んだ。計算結果はメモリに残る。" : "HALT：プログラムの終わり。"}`;
      return {
        label: `命令${x.n + 1}「${ins}」の${x.ph}`,
        run: async () => {
          view.working("ctrl", x.ph === "解読"); view.working("alu", x.ph === "実行" && x.n === 1);
          if (x.ph === "取り出し") await pkPts("ram", "ir", "#c0392b", ins);
          if (x.ph === "解読") await pkPts("ir", "ctrl", "#c0392b", "解読");
          if (x.ph === "実行") { if (x.n === 0) await pkPts("ram", "a", "#2e86ab", "7"); if (x.n === 1) { await pkPts("ram", "alu", "#2e86ab", "5"); await pkPts("alu", "a", "#16a085", "12"); } if (x.n === 2) await pkPts("a", "ram", "#16a085", "12"); }
          insideState(x); msg.innerHTML = m;
        },
        snap: () => { insideState(x); msg.innerHTML = m; },
      };
    });
  }
  function resetInside() {
    ensureAssembled(); view.showDie(true); view.view("inside"); tools.querySelector('[data-t="view"]').value = "inside";
    applyState({ power: true, ram: [], disk: BASE_DISK(), mon: { status: "プログラム実行中" }, msg: "CPUを拡大した模型（上に浮いているもの）。メモリの0〜3番地に<b>命令</b>（赤）、5〜7番地に<b>データ</b>（青）が入っている。▶ で、命令を1つずつ <b>取り出し→解読→実行</b> する様子を見よう。" });
    insideState({ ph: "", addr: -1, pc: 0, ir: "", a: 0, mem: [...MEM0], clk: 0, hlAddr: -1, n: -1 }); view.highlight([]);
  }

  /* ================= モード切り替え ================= */
  const BUILD = { parts: buildParts, io: buildIO, multi: buildMulti, speed: buildSpeed, inside: buildInside };
  const RESETS = { parts: resetParts, io: resetIO, multi: resetMulti, speed: resetSpeed, inside: resetInside };
  const INTRO = { parts: "部品を1つずつ見ていこう。▶ で紹介、部品をタップで説明。", io: "電源を入れて、ファイルを開いて、編集して…データの通り道を見よう。", multi: "アプリをどんどん開くと、メモリはどうなる？", speed: "4つの記憶装置、どこからのデータが先に届く？", inside: "CPUの中で、命令が1つずつ実行される様子を見よう。" };
  function RESET() { hudS.moved = 0; hudS.extra = []; if (S.mode !== "inside") view.showDie(false); RESETS[S.mode](); ov.caption(INTRO[S.mode], AI_KINDS.chat.name); view.guideMood?.("normal"); paintHUD(); }
  function withDone(steps) {
    const L = steps.length; if (!L) return steps;
    // 運んだ回数はアニメ中に数えるので、各ステップ終了時の値を覚えておき、戻る（snap）でも同じ値を出す
    const movedAt = [];
    steps = steps.map((x, i) => ({ ...x, run: async st => { await x.run(st); movedAt[i] = hudS.moved; paintHUD(); }, snap: () => { x.snap(); if (movedAt[i] != null) hudS.moved = movedAt[i]; paintHUD(); } }));
    const last = steps[L - 1], mode = S.mode;
    steps[L - 1] = { ...last, run: async st => { await last.run(st); done[mode] = true; }, snap: () => { last.snap(); done[mode] = true; } };
    return steps;
  }
  function rebuild() { done[S.mode] = false; stage.setSteps(withDone(BUILD[S.mode]())); }
  function setMode(m) {
    stage.stop(); S.mode = m; modesEl.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === m));
    paintCtl(); if (m !== "inside") { view.view(m === "parts" ? "all" : m === "speed" ? "all" : "all"); tools.querySelector('[data-t="view"]').value = "all"; }
    rebuild(); simEvent(meta.id, "operate", { mode: m });
  }
  modesEl.addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (b) setMode(b.dataset.m); });

  // モードごとの右側の操作
  function paintCtl() {
    const m = S.mode;
    if (m === "multi") {
      ctl.innerHTML = `<h3 style="margin-top:0">開くアプリの順番</h3><div class="row" data-q>${S.queue.map((k, i) => `<span class="tag" style="background:${APPS[k].color};color:#fff;font-size:13px">${i + 1}. ${APPS[k].label} ${APPS[k].gb}GB</span>`).join("")}<span class="tag">→ 最後に ${APPS[S.queue[0]].label} に戻る</span></div>
        <div class="row" style="margin-top:8px">${Object.keys(APPS).map(k => `<button class="btn sm plain" data-add="${k}">＋${APPS[k].label}</button>`).join("")}<button class="btn sm ghost" data-clear>やり直す</button></div>
        <p class="muted" style="font-size:12.5px">最大6個。メモリ容量・起動ドライブは下の「部品の交換・性能の変更」で変えられる。アプリの大きさは説明用の値。</p>`;
    } else if (m === "inside") {
      ctl.innerHTML = `<h3 style="margin-top:0">CPUの中の部品</h3><ul style="margin:0;padding-left:1.2em;font-size:14px"><li><b>制御装置</b>：命令を解読し、各部に指示する</li><li><b>演算装置</b>：足し算・比較などの計算をする</li><li><b>レジスタ</b>：CPU内の小さく速い記憶。PC（次の命令の番地）、IR（取り出した命令）、A（計算に使う値）</li></ul>
        <p class="muted" style="font-size:12.5px">命令の書き方（LOAD・ADD など）は説明用の簡略な命令。実際の機械語は0と1の並び。1つの段階＝1クロックとしているが、実際のCPUは段階を重ねて同時に進める（パイプライン）などの工夫をしている。</p>`;
    } else if (m === "speed") {
      ctl.innerHTML = `<h3 style="margin-top:0">くらべ方</h3><p style="font-size:14px;margin:0">小さなデータを1回読み出すまでの<b>待ち時間</b>（アクセス時間）をくらべる。差が大きすぎるので、横軸は<b>対数目盛り</b>（1目盛りで10倍）。</p>
        <p class="muted" style="font-size:12.5px">数値は代表的な目安で、製品や読み方で大きく違う。大きなファイルを連続して読む「転送速度」は別の指標。</p>`;
    } else if (m === "io") {
      ctl.innerHTML = `<h3 style="margin-top:0">このページの観察</h3><p style="font-size:14px;margin:0">電源オン → アプリを開く → ファイルを開く → 編集 → ${S.saveFirst ? "保存 → " : ""}電源オフ → 開き直す。<br>左下の「電源を切る前に保存する」を切り替えると結果が変わる。</p>`;
    } else {
      ctl.innerHTML = `<h3 style="margin-top:0">自由に操作</h3><p style="font-size:14px;margin:0">「分解する」で部品が飛び出す。部品を選んで<b>取り外し</b>、組み立てて<b>電源を入れる</b>と？（CPU・メモリ・起動ドライブ・GPUで結果が違う）</p>`;
    }
  }
  ctl.addEventListener("click", e => {
    const a = e.target.closest("[data-add]"), c = e.target.closest("[data-clear]");
    if (a && S.queue.length < 6) { S.queue.push(a.dataset.add); }
    if (c) S.queue = [];
    if (a || c) { if (!S.queue.length) S.queue = ["browser"]; simEvent(meta.id, "operate", { queue: S.queue.join(",") }); markCond(); paintCtl(); rebuild(); }
  });

  /* ================= ミッション（理解を使って最適な選択をする） ================= */
  const msHost = document.createElement("div"); right.appendChild(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "clock", title: "最少クロックで計算せよ", goal: "x を3回使う計算 A＝x＋x＋x。3回の x をどこから読む？（読む時間：メモリ 300・キャッシュ 4・レジスタ 1 クロック）", stars: [40, 90, 100] },
    { id: "gpu", title: "GPUへ最速で届けろ", goal: "ゲームの画像データ 2GB を、3つの場面で GPU に送る。保存場所と2回目以降の読み方を選ぶ。", stars: [30, 60, 100] },
    { id: "ram", title: "ちょうどいいメモリを選べ", goal: "ブラウザ・表計算・動画編集・ゲームを切り替えて使う。スワップが起きない中で、いちばん安い（小さい）メモリは？", stars: [50, 80, 100] },
  ]);
  const msF = document.createElement("div"); msF.className = "panel"; msHost.appendChild(msF);
  const SRC = { mem: ["メモリ", 300, "ram"], cache: ["キャッシュ", 4, "cache"], reg: ["レジスタB", 1, "b"] };
  const selSrc = i => `<label class="field">${i + 1}回目の x<select data-cs="${i}" style="width:100%">${Object.entries(SRC).map(([k, v]) => `<option value="${k}">${v[0]}（${v[1]}クロック）</option>`).join("")}</select></label>`;
  msF.innerHTML = `<div class="eyebrow">ミッションに挑戦</div>
    <details><summary style="min-height:44px;display:flex;align-items:center"><b>① 最少クロックで計算せよ</b></summary>
      <p style="font-size:13.5px;margin:.3em 0">最初、x はメモリにだけある。メモリから読むと、その写しがキャッシュにも入り、レジスタBにも残す（このモデルのルール）。</p>
      ${[0, 1, 2].map(selSrc).join("")}<button class="btn sm" data-ms="clock">実行する</button><div data-mr="clock" style="font-size:13.5px"></div></details>
    <details><summary style="min-height:44px;display:flex;align-items:center"><b>② GPUへ最速で届けろ</b></summary>
      <label class="field">データの保存場所<select data-g="store" style="width:100%"><option value="hdd">HDD（約${SPEED.hdd}GB/秒）</option><option value="ssd">SSD（約${SPEED.ssd}GB/秒）</option></select></label>
      <label class="field">2回目・3回目の場面<select data-g="keep" style="width:100%"><option value="0">毎回、補助記憶から読み直す</option><option value="1">1回目に読んだものをメモリに置いたまま使う</option></select></label>
      <button class="btn sm" data-ms="gpu">実行する</button><div data-mr="gpu" style="font-size:13.5px"></div></details>
    <details><summary style="min-height:44px;display:flex;align-items:center"><b>③ ちょうどいいメモリを選べ</b></summary>
      <p style="font-size:13.5px;margin:.3em 0">OS 2GB・ブラウザ 2GB・表計算 1GB・動画編集 4GB・ゲーム 3GB。</p>
      <label class="field">買うメモリ<select data-r="cap" style="width:100%"><option value="8">8GB（安い）</option><option value="16">16GB</option><option value="32">32GB（高い）</option></select></label>
      <button class="btn sm" data-ms="ram">決定する</button><div data-mr="ram" style="font-size:13.5px"></div></details>
    <p class="muted" style="font-size:12.5px;margin:.4em 0 0">ポイントは、選び方の根拠が正しく使えたときだけ増えます（ボタンを押した回数では増えません）。数値は教育用モデル。</p>`;
  let msBusy = false;
  msF.addEventListener("click", async e => {
    const b = e.target.closest("[data-ms]"); if (!b || msBusy) return; msBusy = true; b.disabled = true;
    const id = b.dataset.ms, res = msF.querySelector(`[data-mr="${id}"]`);
    try {
      if (id === "clock") {
        const ch = [0, 1, 2].map(i => msF.querySelector(`[data-cs="${i}"]`).value);
        if (S.mode !== "inside") setMode("inside"); stage.stop(); view.highlight(["die-alu"]);
        if (ch[0] !== "mem") { res.innerHTML = `<div class="callout ng">1回目は、x がまだ<b>メモリにしかない</b>（キャッシュもレジスタも空）。だから最初は必ずメモリから読む。</div>`; MS.report("clock", 0, "1回目をメモリ以外から読もうとした"); view.guideMood?.("confused"); return; }
        let clk = 2; // 足し算2回
        for (let i = 0; i < 3; i++) {
          const [nm, c, node] = SRC[ch[i]]; clk += c; hudS.extra = [["クロック数", clk], ["かかった時間", (clk / S.ghz).toFixed(1) + "ナノ秒"]]; paintHUD();
          ov.caption(`${i + 1}回目の x を${nm}から読む（${c}クロック）`, AI_KINDS.chat.name);
          await pkPts(node, "alu", "#2e86ab", "x", ch[i] === "mem" ? 1500 : ch[i] === "cache" ? 600 : 300);
          if (i === 0) { await pkPts("ram", "cache", "#2e86ab", "写し", 400); await pkPts("alu", "b", "#2e86ab", "x", 300); }
        }
        const opt = 300 + 1 + 1 + 2, sc = Math.round(100 * opt / clk);
        res.innerHTML = `<div class="callout ${sc >= 100 ? "ok" : "warm"}">合計 <b>${clk}クロック</b>（最少は ${opt}）。${sc >= 100 ? "2回目からはCPUの中のいちばん速い記憶（レジスタ）を使えた。" : ch.slice(1).includes("mem") ? "2回目以降もメモリから読むと、毎回300クロック待つ。一度読んだ値は、CPUの近くの速い記憶に残っている。" : "キャッシュは速いが、レジスタはさらに速い（CPUの中で計算に直接使う記憶）。"}<br><span class="muted" style="font-size:12.5px">実際のCPUでは、キャッシュに入れるかはCPUが自動で決め、レジスタの使い方はプログラム（コンパイラ）が決める。</span></div>`;
        MS.report("clock", sc, `${clk}クロック`); view.guideMood?.(sc >= 100 ? "happy" : "think");
      }
      if (id === "gpu") {
        const st = msF.querySelector('[data-g="store"]').value, keep = msF.querySelector('[data-g="keep"]').value === "1";
        if (S.mode !== "io") setMode("io"); stage.stop(); ensureAssembled();
        applyState({ power: true, ram: [IT.os], disk: BASE_DISK(), mon: { status: "ゲーム起動中" }, hl: [st, "ram", "gpu"], msg: "ミッション：画像データを3つの場面でGPUへ送る。" });
        const load = 2 / SPEED[st], toG = 2 / 16; let tot = 0;
        for (let i = 0; i < 3; i++) {
          if (i === 0 || !keep) { ov.caption(`場面${i + 1}：${st.toUpperCase()}からメモリへ読み込む（${fmt(load)}）`, AI_KINDS.chat.name); await pk([st, "cpu", "ram"], "#e76f9a", "画像 2GB", st === "hdd" ? 1800 : 700); tot += load; }
          ov.caption(`場面${i + 1}：メモリからGPUへ送る（${fmt(toG)}）`, AI_KINDS.chat.name); await pk(["ram", "cpu", "gpu"], "#e76f9a", "画像 → GPU", 600); tot += toG;
          hudS.extra = [["かかった時間（モデル）", fmt(tot)]]; paintHUD();
        }
        const opt = load * 0 + 2 / SPEED.ssd + 3 * toG, sc = Math.round(100 * opt / tot);
        res.innerHTML = `<div class="callout ${sc >= 100 ? "ok" : "warm"}">合計 <b>${fmt(tot)}</b>（最速は ${fmt(opt)}）。${st === "hdd" ? "HDDは読み出しが遅い。" : ""}${keep ? "" : "毎回補助記憶から読み直すと、遅い読み込みを3回くり返す。"}${sc >= 100 ? "速い補助記憶から1回だけ読み、あとはメモリ（速い）から送った。" : ""}<br><span class="muted" style="font-size:12.5px">このモデルでは、補助記憶のデータは必ずメモリを経由してGPUへ送る（メモリ→GPUは約16GB/秒と仮定）。実際のGPUは専用のメモリ（VRAM）にデータを置いておける。</span></div>`;
        MS.report("gpu", sc, `${st.toUpperCase()}・${keep ? "メモリに置いたまま" : "毎回読み直し"}・${fmt(tot)}`); view.guideMood?.(sc >= 100 ? "happy" : "think");
      }
      if (id === "ram") {
        const cap = +msF.querySelector('[data-r="cap"]').value, q = ["browser", "sheet", "video", "game"], R = simulateMulti(cap, q), w = R[R.length - 1].total;
        const sc = w > 0 ? 20 : cap === 16 ? 100 : 60;
        res.innerHTML = `<div class="callout ${sc === 100 ? "ok" : "warm"}">${w > 0 ? `${cap}GBではスワップが起き、待ち時間が合計 ${fmt(w)}。必要なのは OS2＋2＋1＋4＋3＝<b>12GB</b>。` : cap === 16 ? "16GBなら全部（12GB）入り、スワップなし。しかもいちばん安い。" : "32GBでもスワップは起きないが、12GBしか使わないので高すぎる。"} いま「複数アプリとメモリ」に切り替えたので、▶ で確かめよう。</div>`;
        MS.report("ram", sc, `${cap}GB`); S.ramGB = cap; spec.querySelector('[data-k="ramGB"]').value = cap; S.queue = q; setMode("multi"); view.guideMood?.(sc === 100 ? "happy" : "think");
      }
    } finally { msBusy = false; b.disabled = false; }
  });

  /* ================= 学習サイクル ================= */
  let cycIdx = 0, condTouched = false;
  function markCond() { condTouched = true; }
  const wait = f => new Promise(res => { const t = setInterval(() => { if (dead) { clearInterval(t); return; } if (f()) { clearInterval(t); res(); } }, 300); });
  let dead = false;
  const askG = async (host, o) => { const ok = await ask(host, o); if (o.type !== "predict") view.guideMood?.(ok ? "happy" : "confused"); return ok; };
  (async () => {
    guide(flow, "まず予測しよう。作業の途中で<b>保存せずに</b>電源を切ったら、編集した内容はどうなる？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "メモ帳でレポートを編集し、<b>保存しないまま</b>電源を切った。もう一度電源を入れてレポートを開くと？",
      choices: ["編集後の内容が開く（メモリに残っている）", "編集前の内容が開く（SSDに保存されていた内容）", "レポートのファイルそのものが消えている", "SSDに自動的に保存されているので編集後の内容が開く"], answer: 1, k: ["k-hw-volatile", "k-hw-load-save"] };
    await ask(flow, P1); if (dead) return;
    cyc.set(1); cycIdx = 1;
    guide(flow, "3D（図）の下にある ▶ で観察（▶| で1コマずつ）。ハコビが運ぶ色つきの箱がデータ。メモリ（RAM）の板と、SSDの板の中身を見くらべよう。");
    if (S.mode !== "io") setMode("io");
    await wait(() => stage.i > 0); cyc.set(2); cycIdx = 2;
    await wait(() => done.io); if (dead) return;
    cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "編集した内容はメモリ（RAM）の上にしかなく、電源オフで消えた。SSDのファイルは編集前のまま残っていた。");
    await askG(flow, { simId: meta.id, type: "reason", q: "電源を切るとメモリ（RAM）の内容が消えるのはなぜ？",
      choices: ["メモリは電気が流れている間だけ内容を保つ（揮発性）から", "メモリの容量が小さいから", "電源を切る直前にCPUが消去命令を出すから", "内容がSSDへ自動的に移動するから"], answer: 0,
      why: "メモリ（DRAM）は電気で内容を保つ揮発性の記憶装置。SSD・HDDは電源がなくても内容を保つ不揮発性。だから「保存」＝補助記憶への書き込みが必要。", k: ["k-hw-volatile", "k-memory"] });
    cyc.set(4); cycIdx = 4;
    await askG(flow, { simId: meta.id, type: "explain", q: "アプリやファイルを使うとき、いったんSSDからメモリに読み込んでからCPUが処理する。その理由の説明として最も適切なものは？",
      choices: ["CPUが直接読み書きするのは主記憶（メモリ）で、メモリはSSDよりずっと速いから", "メモリは電源を切っても内容が消えないから", "SSDは読み出し専用で書き込めないから", "メモリのほうがSSDより容量が大きいから"], answer: 0,
      why: "CPUが命令やデータを直接やり取りするのは主記憶。メモリはSSDより何桁も速いので、作業中のものをメモリに置く。ただし容量は小さく、電源を切ると消える（だから保存が要る）。", k: ["k-memory", "k-storage", "k-hw-load-save"] });
    cyc.set(5); cycIdx = 5;
    guide(flow, "条件を変えて再実験。「<b>複数アプリとメモリ</b>」に切り替えるよ。メモリ8GBでアプリを4つ開いたあと、最初のブラウザに戻ると？");
    const P2 = { simId: meta.id, type: "predict", q: "メモリ8GB（OSが2GB使用）で、ブラウザ2GB→表計算1GB→動画編集4GB→ゲーム3GB の順に開き、最後にブラウザに戻る。戻るときは？",
      choices: ["メモリに全部残っているので、すぐ戻る", "ブラウザの一部が補助記憶に追い出されていて、読み戻すまで待たされる", "ブラウザが強制終了されて、最初から起動し直しになる", "CPUのクロック周波数が自動的に下がる"], answer: 1, k: ["k-hw-virtual-memory"] };
    await ask(flow, P2); if (dead) return;
    S.queue = ["browser", "sheet", "video", "game"]; setMode("multi");
    done.multi = false; await wait(() => done.multi); if (dead) return;
    revealPredict(flow, P2, "メモリが足りなくなると、OSはしばらく使っていないデータを補助記憶（スワップ領域）へ追い出し、必要になったら読み戻す。補助記憶はメモリより遅いので待たされる。");
    guide(flow, "さらに条件を変えよう：右の「メモリ容量」を <b>16GB</b> にしたり、「起動ドライブ」を <b>HDD</b> にしたりして ▶。待ち時間の合計はどう変わる？");
    condTouched = false; await wait(() => condTouched && done.multi); if (dead) return;
    await askG(flow, { simId: meta.id, type: "reason", q: "メモリを16GBにすると、スワップの待ち時間が0になった。HDDにすると待ち時間が大きく増えた。正しい説明は？",
      choices: ["メモリに全部入れば追い出しが起きず、追い出しが起きるときは補助記憶が遅いほど待たされる", "メモリを増やすとCPUのクロック周波数が上がる", "HDDはメモリより速いので、待ち時間が増えたのは計測の誤差", "スワップは補助記憶の容量が足りないときに起きる"], answer: 0,
      why: "スワップは「メモリ（主記憶）が足りない」ときに起きる。待ち時間＝出し入れする量÷補助記憶の速さ なので、HDDだとSSDより何倍も待つ。", k: ["k-hw-virtual-memory", "k-hw-ssd-hdd"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p style="margin:.2em 0 .6em">観察したことを問題で使えるようにしよう。「記憶装置の速さ」「CPUの中」の実験も試してから解くと分かりやすい。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-memory">主記憶・補助記憶の問題</a><a class="btn sm ghost" href="#/practice/k/k-five-units">五大装置の問題</a><a class="btn sm ghost" href="#/practice/k/k-hw-instruction-cycle">命令の実行の問題</a><a class="btn sm ghost" href="#/practice/k/k-hw-clock">クロック周波数の問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    guide(flow, "応用。「<b>CPUの中</b>」で命令の実行を、「<b>記憶装置の速さ</b>」で待ち時間の差を見てから答えてもよい。");
    await askG(flow, { simId: meta.id, type: "apply", q: "CPUが次に実行する命令を取り出すとき、その命令が置かれている場所と、場所を指し示すものの組合せとして正しいものは？",
      choices: ["主記憶装置（メモリ）／プログラムカウンタ（PC）", "補助記憶装置（SSD）／プログラムカウンタ（PC）", "主記憶装置（メモリ）／演算装置", "GPU／命令レジスタ（IR）"], answer: 0,
      why: "プログラム内蔵方式では、命令もデータと同じく主記憶に置かれる。PCが次の命令の番地を指し、取り出した命令はIRに入る。SSDのプログラムは、実行前にメモリへ読み込まれる。", k: ["k-hw-instruction-cycle", "k-stored-program"] });
    await askG(flow, { simId: meta.id, type: "apply", q: "クロック周波数 3.0GHz のCPUで、1命令の実行に3クロックかかるとする（このページのモデル）。1命令にかかる時間は？",
      choices: ["1ナノ秒", "3ナノ秒", "9ナノ秒", "1マイクロ秒"], answer: 0,
      why: "3.0GHz＝1秒に30億回（3×10⁹回）のクロック。1クロック＝1/(3×10⁹)秒≒0.33ナノ秒。3クロックで約1ナノ秒。「CPUの中」の時間の計算と同じ式（クロック数÷クロック周波数）。", k: ["k-hw-clock"] });
    await askG(flow, { simId: meta.id, type: "apply", q: "動画編集中にパソコンが頻繁に固まる。調べるとメモリ使用率がほぼ100%で、SSDへの読み書きがずっと続いていた。最も効果が期待できる対策は？",
      choices: ["メモリを増設する（または同時に開くアプリを減らす）", "SSDの空き容量を増やすために大容量のHDDを追加する", "ディスプレイを高解像度のものにする", "CPUのコア数だけを増やす"], answer: 0,
      why: "メモリ不足でスワップが続いている状態。メモリに全部入れば補助記憶との出し入れがなくなる。補助記憶の容量やコア数を増やしても、出し入れの待ちは減らない。", k: ["k-hw-virtual-memory", "k-memory"] });
    const fin = document.createElement("div"); fin.className = "callout ok"; fin.innerHTML = "おつかれさま。<b>CPU＝処理、メモリ＝作業中（速い・消える）、補助記憶＝保存（遅い・残る）、バス＝通り道</b>。この役割分担で、読み込み・保存・スワップ・記憶階層がすべて説明できる。";
    flow.appendChild(fin); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  paintCtl(); rebuild();
  return { destroy() { dead = true; stage.destroy(); clearTimeout(toastT); try { view.destroy(); } catch {} } };
}

/* 使った knowledge id
 k-five-units          五大装置（入力・出力・記憶・演算・制御）と部品の対応（既存）
 k-memory              メモリ（主記憶装置）：CPUが直接やり取りする（既存）
 k-storage             ストレージ（補助記憶装置）：大容量・長期保存（既存）
 k-stored-program      プログラム内蔵方式：プログラムもメモリに置いて実行（既存）
 k-hw-volatile         揮発性（RAM：電源オフで消える）と不揮発性（SSD/HDD：残る）
 k-hw-load-save        読み込み（補助記憶→主記憶）と保存（主記憶→補助記憶）の向き
 k-hw-ssd-hdd          SSDとHDDの違い（記録方式・速さ・容量単価・衝撃）
 k-hw-virtual-memory   メモリ不足時のスワップ（仮想記憶）と待ち時間
 k-hw-memory-hierarchy 記憶階層（キャッシュ・メモリ・SSD・HDD：速さ・容量・価格のトレードオフ）
 k-hw-bus              バス：部品間でデータを運ぶ通り道
 k-hw-clock            クロック周波数と処理時間（時間＝クロック数÷周波数）、コア数との違い
 k-hw-instruction-cycle 命令の取り出し→解読→実行、PC・IR・レジスタ・制御装置・演算装置の役割
*/
