// 知的財産権の判定ラボ：場面ごとに「何が保護される？→どの権利？→例外に当たる？→判定」を確かめる。
// 場面はすべて架空。クリエイティブ・コモンズの組み立てと保護期間の計算つき。
import { createStage, tween } from "../core/stage.js";
import { char, legend } from "../core/chars.js";
import { simEvent, get, save } from "../core/store.js";
import { missionPanel } from "../ui/mission.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "society-rights", title: "知的財産権の判定ラボ：どの権利？例外は？", unit: { major: "情報社会", middle: "知的財産権" },
  knowledge: ["k-intellectual-property", "k-copyright", "k-mushiki", "k-copyright-property", "k-moral-right", "k-neighboring-right", "k-copyright-exception",
    "k-quotation", "k-copyright-term", "k-creative-commons", "k-industrial-property", "k-patent", "k-trademark", "k-design-right", "k-utility-model"],
  level: 2, threeD: false,
  summary: "学校生活の架空の場面で、守られているものは何か・どの権利が関係するか・例外（私的使用・引用・授業での複製）に当たるかを順に確かめ、許諾が要るかを判定する。",
};

const RIGHTS = {
  prop:    { name: "著作権（財産権）", lines: ["著作権", "（財産権）"], area: "c" },
  moral:   { name: "著作者人格権", lines: ["著作者", "人格権"], area: "c" },
  neigh:   { name: "著作隣接権", lines: ["著作", "隣接権"], area: "c" },
  patent:  { name: "特許権", lines: ["特許権"], area: "i" },
  utility: { name: "実用新案権", lines: ["実用", "新案権"], area: "i" },
  design:  { name: "意匠権", lines: ["意匠権"], area: "i" },
  mark:    { name: "商標権", lines: ["商標権"], area: "i" },
};
const EXC = {
  none:    "例外に当たらない",
  private: "私的使用のための複製",
  quote:   "引用",
  edu:     "教育機関（授業）での複製",
};
// 場面（すべて架空）
const SC = [
  { id: "fix", short: "イラスト手直し", text: "文化祭の展示用に友達から預かったイラスト。配色が気になったので、本人に無断で色を塗り直して展示した。",
    work: "友達のイラスト（著作物）", right: "moral", verdict: "NG", exc: "none",
    why: "作者の意に反して作品を改変すると、著作者人格権のうち<b>同一性保持権</b>の侵害になる。展示を任されていても、作品を変えてよいわけではない。" },
  { id: "quote", short: "レポートで引用", text: "探究レポートで、公表されている本の一節（3行）を自分の考察の根拠として「　」で囲み、書名と著者名を書いて載せた。レポートの大部分は自分の文章。",
    work: "本の文章（著作物）", right: "prop", verdict: "OK", exc: "quote",
    why: "本来は複製権（著作権〔財産権〕）が関係する。しかし<b>公表された著作物</b>を、<b>必要な範囲</b>で、<b>自分の文章が主・引用が従</b>、<b>引用部分を区別</b>し、<b>出典を明示</b>するなどの条件を満たせば、許諾なしで引用できる。" },
  { id: "private", short: "CDを私用コピー", text: "自分で買った音楽CDの曲を、自分が通学中に聴くためだけにスマホへコピーした。",
    work: "曲・音源（著作物など）", right: "prop", verdict: "OK", exc: "private",
    why: "複製権が関係するが、自分や家庭内など限られた範囲で使うための<b>私的使用のための複製</b>は許諾なしでできる。ただし、コピーガードを外して複製する場合などは例外にならない。" },
  { id: "upload", short: "漫画をWeb公開", text: "自分で買った漫画のページをスキャンして自分のWebサイトに載せ、だれでも読めるようにした。",
    work: "漫画（著作物）", right: "prop", verdict: "NG", exc: "none",
    why: "自分で買った本でも、ネットでだれでも見られるようにするのは<b>公衆送信</b>。私的使用の範囲を超えるので、著作権（財産権）の公衆送信権の侵害になる。" },
  { id: "classic", short: "CD音源をBGM", text: "作曲者が150年以上前に亡くなったクラシック曲。最近発売された、プロの楽団が演奏した市販CDの音源を、無断で自分の動画のBGMにしてネットで公開した。",
    work: "演奏・録音（実演・レコード）", right: "neigh", verdict: "NG", exc: "none",
    why: "作曲者の著作権（財産権）は保護期間（原則、死後70年）が終わっている。しかし演奏した<b>実演家</b>や、CDの音を作った<b>レコード製作者</b>には<b>著作隣接権</b>があり、その音源を無断でネット公開できない。" },
  { id: "edu", short: "授業でコピー配布", text: "高校の先生が、授業で使うために新聞記事1本をコピーし、受講する生徒の人数分だけ配った。",
    work: "新聞記事（著作物）", right: "prop", verdict: "OK", exc: "edu",
    why: "複製権が関係するが、学校などの教育機関では、<b>授業の過程で必要な範囲</b>なら、著作権者の利益を不当に害さない限り許諾なしで複製できる。" },
  { id: "mark", short: "そっくりロゴ", text: "Tシャツ店が、スポーツブランド「ハヤテ」の登録商標とそっくりのマークを付けたTシャツを作って販売した。",
    work: "商品のマーク（登録商標）", right: "mark", verdict: "NG", exc: "none",
    why: "商品やサービスに付けるマークは、登録されると<b>商標権</b>で守られる。そっくりなマークを付けて売ると、本物と区別できなくなるので許されない。" },
  { id: "chair", short: "そっくり椅子", text: "家具会社が、他社が意匠登録した椅子とそっくりな形・デザインの椅子を製造販売した。",
    work: "椅子のデザイン（登録意匠）", right: "design", verdict: "NG", exc: "none",
    why: "物品の形や模様などの<b>デザイン</b>は、登録されると<b>意匠権</b>で守られる。" },
  { id: "case", short: "筆箱の構造", text: "文具会社が、他社が実用新案登録した「ふたが外れにくい筆箱の構造」をまねた筆箱を製造販売した。",
    work: "物品の構造の考案（登録実用新案）", right: "utility", verdict: "NG", exc: "none",
    why: "物品の<b>形状・構造の工夫（考案）</b>は、登録されると<b>実用新案権</b>で守られる。" },
  { id: "patent", short: "特許の装置", text: "高校生のCさんが発明して特許を取得した「自動でページをめくる装置」の仕組みを、ある会社が無断で使って製品を販売した。",
    work: "新しい発明（特許）", right: "patent", verdict: "NG", exc: "none",
    why: "新しい<b>発明</b>は<b>特許権</b>で守られる。高校生でも出願・審査・登録を経れば特許権者になれる（方式主義）。" },
];

const W = 600, H = 420;
const NS = "http://www.w3.org/2000/svg";
const START = { x: 72, y: 214 }, GATE = { x: 525, y: 120 }, VERD = { x: 525, y: 300 };
const BIN = {}; // 中心座標
["prop", "moral", "neigh"].forEach((k, i) => BIN[k] = { x: 160 + i * 93 + 42, y: 70, w: 84, h: 118 });
["patent", "utility", "design", "mark"].forEach((k, i) => BIN[k] = { x: 157 + i * 70 + 32, y: 272, w: 64, h: 118 });
Object.values(BIN).forEach(b => { b.cx = b.x; b.cy = b.y + b.h / 2 + 10; });

export function mount(el, ctx = {}) {
  el.innerHTML = `
    <div class="eyebrow">体験 · 情報社会</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div");
  left.style.minWidth = right.style.minWidth = "0"; grid.append(left, right);
  let cycIdx = 0;
  const setCyc = i => { if (i > cycIdx) { cycIdx = i; cyc.set(i); } };

  // ---- canvas: 権利マップ ----
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  const binSvg = (k) => { const b = BIN[k], r = RIGHTS[k];
    return `<g class="bin" data-bin="${k}"><rect x="${b.x - b.w / 2}" y="${b.y}" width="${b.w}" height="${b.h}" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>
      ${r.lines.map((t, j) => `<text x="${b.x}" y="${b.y + 20 + j * 16}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${t}</text>`).join("")}</g>`; };
  cv.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="権利マップ：場面がどの権利に当たるかを示す">
    <rect x="148" y="8" width="290" height="190" rx="10" fill="var(--info-soft)" stroke="var(--info)" stroke-dasharray="4 3"/>
    <text x="293" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="var(--info)">著作権法で守られる権利</text>
    <text x="293" y="46" text-anchor="middle" font-size="11.5" fill="var(--ink2)">無方式主義：創作（実演）した時点で自動的に発生</text>
    <rect x="148" y="210" width="290" height="190" rx="10" fill="var(--warm-soft)" stroke="var(--warm)" stroke-dasharray="4 3"/>
    <text x="293" y="230" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warm)">産業財産権</text>
    <text x="293" y="248" text-anchor="middle" font-size="11.5" fill="var(--ink2)">方式主義：出願・登録して初めて発生</text>
    ${Object.keys(BIN).map(binSvg).join("")}
    <rect x="455" y="8" width="140" height="190" rx="10" fill="var(--surface2)" stroke="var(--line)"/>
    <text x="525" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">例外のチェック</text>
    <text x="525" y="46" text-anchor="middle" font-size="11" fill="var(--ink2)">許諾なしで使える場合</text>
    <g class="gatetxt"></g>
    <rect x="455" y="210" width="140" height="190" rx="10" fill="var(--surface2)" stroke="var(--line)"/>
    <text x="525" y="230" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">判定</text>
    <g class="stamp"></g>
    <text x="72" y="170" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink2)">場面</text><text x="72" y="254" text-anchor="middle" font-size="11" fill="var(--ink2)">守られるもの</text>
    <g class="worktxt"></g>
    <g class="token" opacity="0"><rect x="-58" y="-26" width="116" height="52" rx="10" fill="var(--accent)" /><text class="tk" x="0" y="5" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-ink)"></text></g>
    <g class="actors"></g></svg>`;
  const svg = cv.querySelector("svg"), tok = svg.querySelector(".token"), tkText = svg.querySelector(".tk"), gGate = svg.querySelector(".gatetxt"),
    gStamp = svg.querySelector(".stamp"), gWork = svg.querySelector(".worktxt"), gAct = svg.querySelector(".actors");
  const gd = document.createElementNS(NS, "g"); const guard = char("guard", { size: 46, title: "権利チェック係" });
  guard.setAttribute("x", -23); guard.setAttribute("y", -46); gd.appendChild(guard); gAct.appendChild(gd); gd.style.opacity = 0;
  const pos = { x: START.x, y: START.y };
  const putTok = (x, y) => { pos.x = x; pos.y = y; tok.setAttribute("transform", `translate(${x} ${y})`); };
  const putGuard = (x, y) => gd.setAttribute("transform", `translate(${x} ${y})`);
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const wrap = (t, n) => { const out = []; for (let i = 0; i < t.length; i += n) out.push(t.slice(i, i + n)); return out; };
  function hl(k) { svg.querySelectorAll(".bin rect").forEach(r => { const on = r.parentNode.dataset.bin === k; r.setAttribute("stroke", on ? "var(--accent)" : "var(--line)"); r.setAttribute("stroke-width", on ? 4 : 2); }); }
  function gateText(s) {
    gGate.innerHTML = Object.entries(EXC).filter(([k]) => k !== "none").map(([k, v], i) => {
      const on = s && s.exc === k; const lines = wrap(v, 8);
      return `<g><rect x="463" y="${58 + i * 44}" width="124" height="38" rx="6" fill="${on ? "var(--ok-soft)" : "var(--surface)"}" stroke="${on ? "var(--ok)" : "var(--line)"}" stroke-width="${on ? 3 : 1}"/>
        ${lines.map((t, j) => `<text x="525" y="${74 + i * 44 + j * 14 - (lines.length - 1) * 6}" text-anchor="middle" font-size="11.5" fill="var(--ink)">${t}</text>`).join("")}</g>`;
    }).join("");
  }
  function stamp(s) {
    if (!s) { gStamp.innerHTML = ""; return; }
    const ok = s.verdict === "OK";
    gStamp.innerHTML = `<circle cx="${VERD.x}" cy="${VERD.y + 40}" r="38" fill="none" stroke="${ok ? "var(--ok)" : "var(--ng)"}" stroke-width="6"/>
      <text x="${VERD.x}" y="${VERD.y + 51}" text-anchor="middle" font-size="30" font-weight="800" fill="${ok ? "var(--ok)" : "var(--ng)"}">${ok ? "OK" : "NG"}</text>
      <text x="${VERD.x}" y="${VERD.y + 94}" text-anchor="middle" font-size="11.5" fill="var(--ink)">${ok ? "許諾なしで利用可" : "権利者の許諾が必要"}</text>`;
  }
  function workText(s) {
    gWork.innerHTML = s ? wrap(s.work, 8).map((t, j) => `<text x="72" y="${272 + j * 16}" text-anchor="middle" font-size="11.5" fill="var(--ink)">${esc(t)}</text>`).join("") : "";
  }
  // 状態 k（0..4）を一気に描く（snap 用・冪等）
  function drawState(s, k) {
    stat("チェック段階", `${k} / 4`); stat("場面", s ? s.short : "—"); stat("権利", s && k >= 2 ? RIGHTS[s.right].name : "—"); stat("判定", s && k >= 4 ? s.verdict : "—");
    tkText.textContent = s ? s.short : "";
    tok.setAttribute("opacity", s && k >= 1 ? 1 : 0); gd.style.opacity = s && k >= 1 ? 1 : 0;
    workText(k >= 1 ? s : null);
    hl(k >= 2 ? s.right : null); gateText(k >= 3 ? s : null); stamp(k >= 4 ? s : null);
    const p = k >= 4 ? VERD : k >= 3 ? (s.exc === "none" ? { x: GATE.x, y: 190 } : GATE) : k >= 2 ? { x: BIN[s.right].cx, y: BIN[s.right].cy } : START;
    putTok(p.x, k >= 4 ? p.y - 38 : p.y);
    if (k >= 1) putGuard(p.x - (k >= 3 ? 62 : 50), (k >= 4 ? p.y - 38 : p.y) + 10);
  }
  async function moveTo(x, y, stage) {
    const x0 = pos.x, y0 = pos.y;
    await tween(520, p => { putTok(x0 + (x - x0) * p, y0 + (y - y0) * p); putGuard(x0 + (x - x0) * p - 50, y0 + (y - y0) * p + 10); }, stage);
  }

  // ---- stage ----
  const obs = document.createElement("div"); left.appendChild(obs);
  let cur = SC[0];
  const stage = createStage(obs, { reset() { drawState(cur, 0); }, steps: [] });
  function buildSteps(s) {
    return [
      { label: `① 何が守られている？ → ${s.work}`,
        run: async () => { drawState(s, 1); tok.setAttribute("opacity", 0); await tween(300, p => tok.setAttribute("opacity", p), stage); },
        snap: () => drawState(s, 1) },
      { label: `② どの権利？ → ${RIGHTS[s.right].name}（${RIGHTS[s.right].area === "c" ? "無方式：自動で発生" : "方式：登録で発生"}）`,
        run: async () => { await moveTo(BIN[s.right].cx, BIN[s.right].cy, stage); drawState(s, 2); },
        snap: () => drawState(s, 2) },
      { label: `③ 例外に当たる？ → ${EXC[s.exc]}`,
        run: async () => { gateText(null); await moveTo(GATE.x, s.exc === "none" ? 190 : GATE.y, stage); drawState(s, 3); },
        snap: () => drawState(s, 3) },
      { label: `④ 判定 → ${s.verdict === "OK" ? "OK（許諾なしで利用できる）" : "NG（権利者の許諾が必要）"}`,
        run: async () => { await moveTo(VERD.x, VERD.y - 38, stage); drawState(s, 4); },
        snap: () => drawState(s, 4) },
    ];
  }
  const expl = document.createElement("div"); expl.className = "callout"; expl.setAttribute("aria-live", "polite"); expl.style.display = "none"; left.appendChild(expl);
  stage.onStep = (i) => { if (i >= 4) { expl.style.display = ""; expl.innerHTML = `<b>${esc(cur.short)}：</b>${cur.why}`; } else expl.style.display = "none"; };

  const leg = legend(["guard"]); leg.querySelector("span").innerHTML = "<b>権利チェック係</b> … 場面を「何が守られているか → どの権利か → 例外に当たるか → 判定」の順に確かめる役（判断の手順そのものを表す）。緑の札は場面を表す";
  left.appendChild(leg);
  // 権利の早見表
  const tbl = document.createElement("div"); tbl.className = "panel"; tbl.style.marginTop = "10px"; tbl.style.overflowX = "auto";
  tbl.innerHTML = `<h3 style="margin-top:0">権利の早見表</h3>
    <table style="border-collapse:collapse;font-size:13px;min-width:460px;width:100%">
    <thead><tr>${["権利", "守るもの", "発生", "期間・性質"].map(h => `<th style="text-align:left;border-bottom:2px solid var(--line);padding:4px">${h}</th>`).join("")}</tr></thead><tbody>
    ${[["著作権（財産権）", "作った人の財産（複製権・公衆送信権・上映権など）", "創作時に自動", "原則、著作者の死後70年。譲渡・相続できる"],
       ["著作者人格権", "作った人の気持ち（公表権・氏名表示権・同一性保持権）", "創作時に自動", "譲渡できない（一身専属）。著作者の死亡で消滅（死後も、生きていれば侵害になる行為はしてはならない）"],
       ["著作隣接権", "作品を伝える人（実演家・レコード製作者・放送事業者など）", "実演・録音・放送の時点で自動", "一定期間保護される"],
       ["特許権", "新しい発明", "出願・審査・登録", "原則、出願から20年"],
       ["実用新案権", "物品の形状・構造の考案", "出願・登録", "出願から10年"],
       ["意匠権", "物品などのデザイン", "出願・審査・登録", "出願から25年"],
       ["商標権", "商品・サービスのマーク（文字・図形・音なども）", "出願・審査・登録", "登録から10年（更新できる）"]]
      .map(r => `<tr>${r.map((c, j) => `<td style="border-bottom:1px solid var(--line);padding:4px;vertical-align:top${j === 0 ? ";font-weight:700;white-space:nowrap" : ""}">${c}</td>`).join("")}</tr>`).join("")}
    </tbody></table>
    <p class="muted" style="font-size:12.5px;margin-bottom:0">アイデアそのものは著作権では守られない（表現されたものが著作物）。産業財産権は特許庁への出願が必要。</p>`;
  left.appendChild(tbl);
  note(left, "場面はすべて架空です。実際に許されるかどうかは、利用の目的・方法・量、契約や利用規約などの細かな事情で変わります。ここでは情報Ⅰで学ぶ基本の考え方（どの権利が関係し、どの例外に当たるか）に沿って単純化しています。1つの場面に複数の権利が関係することもあり、ここでは最も中心となる権利を答えにしています。");

  // ---- controls: 判定ラボ ----
  const lab = document.createElement("div"); lab.className = "panel"; right.appendChild(lab);
  lab.innerHTML = `
    <h3 style="margin-top:0">判定ラボ</h3>
    <label class="field">場面を選ぶ<select data-k="sc" style="width:100%">${SC.map((s, i) => `<option value="${i}">${i + 1}. ${s.short}</option>`).join("")}</select></label>
    <div class="callout" data-o="text"></div>
    <div class="field">あなたの判定</div>
    <div class="seg" role="group" aria-label="判定" style="margin-bottom:8px"><button data-v="OK" aria-pressed="false" style="min-height:44px">OK（許諾なしで可）</button><button data-v="NG" aria-pressed="false" style="min-height:44px">NG（許諾が必要）</button></div>
    <label class="field">最も関係する権利<select data-k="right" style="width:100%"><option value="">選んでください</option>${Object.entries(RIGHTS).map(([k, r]) => `<option value="${k}">${r.name}</option>`).join("")}</select></label>
    <label class="field">例外（権利制限）<select data-k="exc" style="width:100%"><option value="">選んでください</option>${Object.entries(EXC).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>
    <div class="row" style="margin-top:8px"><button class="btn" data-a="judge" disabled>判定する</button><span class="muted" data-o="score" style="font-size:13px"></span></div>
    <div data-o="res" aria-live="polite"></div>
    <p class="muted" data-o="lock" style="font-size:12.5px">まず「予測しよう」に答えてください。</p>`;
  const $ = s => lab.querySelector(s);
  const ans = { v: null };
  const judged = {}; let okCount = 0, judgedHook = null;
  const hudJudge = () => { stat("判定した場面", `${Object.keys(judged).length} / ${SC.length}`); stat("全部正解", okCount + " 場面"); };
  hudJudge();
  function showScenario() {
    $('[data-o="text"]').textContent = cur.text;
    ans.v = null; lab.querySelectorAll("[data-v]").forEach(b => b.setAttribute("aria-pressed", "false"));
    $('[data-k="right"]').value = ""; $('[data-k="exc"]').value = ""; $('[data-o="res"]').innerHTML = "";
    expl.style.display = "none";
    stage.setSteps(judged[cur.id] ? buildSteps(cur) : []); // 判定する前は答えを見せない
  }
  function score() { const n = Object.keys(judged).length; $('[data-o="score"]').textContent = `判定した場面 ${n}/${SC.length}・全部正しかった ${okCount}`; hudJudge(); }
  lab.addEventListener("click", e => {
    const v = e.target.closest("[data-v]"); if (v) { ans.v = v.dataset.v; lab.querySelectorAll("[data-v]").forEach(b => b.setAttribute("aria-pressed", b === v ? "true" : "false")); return; }
    if (e.target.closest('[data-a="judge"]')) judge();
  });
  lab.addEventListener("change", e => {
    if (e.target.dataset.k === "sc") { cur = SC[+e.target.value]; showScenario(); simEvent(meta.id, "operate", { k: "scenario", v: cur.id }); }
  });
  function judge() {
    const r = $('[data-k="right"]').value, x = $('[data-k="exc"]').value;
    if (!ans.v || !r || !x) { $('[data-o="res"]').innerHTML = `<div class="callout warm">判定・権利・例外の3つを選んでから「判定する」を押してください。</div>`; return; }
    const m = [ans.v === cur.verdict, r === cur.right, x === cur.exc], all = m.every(Boolean);
    if (!judged[cur.id]) { judged[cur.id] = all; if (all) okCount++; }
    if (first[cur.id] === undefined) { first[cur.id] = all ? 1 : 0; save(); } judgeReport();
    const mark = b => b ? `<span class="tag ok">正しい</span>` : `<span class="tag ng">ちがう</span>`;
    $('[data-o="res"]').innerHTML = `<div class="callout ${all ? "ok" : "warm"}">
      判定 ${mark(m[0])} 正しくは <b>${cur.verdict === "OK" ? "OK" : "NG"}</b><br>
      権利 ${mark(m[1])} 正しくは <b>${RIGHTS[cur.right].name}</b><br>
      例外 ${mark(m[2])} 正しくは <b>${EXC[cur.exc]}</b><br>
      <span style="font-size:14px">${cur.why}</span><br><span class="muted" style="font-size:12.5px">権利マップの下の ▶ で、チェック係の確認の順番を見られます。</span></div>`;
    stage.setSteps(buildSteps(cur)); score();
    simEvent(meta.id, "operate", { k: "judge", v: cur.id, ok: all });
    if (judgedHook) judgedHook(Object.keys(judged).length);
  }

  // ---- 保護期間の計算 ----
  const term = document.createElement("div"); term.className = "panel"; right.appendChild(term);
  const thisYear = new Date().getFullYear();
  term.innerHTML = `<h3 style="margin-top:0">保護期間を計算する（著作権〔財産権〕）</h3>
    <label class="field">著作者が亡くなった年：<b data-o="dy"></b><input type="range" min="1900" max="${thisYear}" value="2000" data-k="dy" aria-label="著作者が亡くなった年"></label>
    <div class="callout" data-o="tcalc"></div>`;
  function termCalc() {
    // 2018年12月30日に50年→70年へ延長。その時点で既に消滅していた（1967年以前に死亡）著作物は復活しない。
    const dy = +term.querySelector('[data-k="dy"]').value, old = dy <= 1967, add = old ? 50 : 70, end = dy + add, alive = thisYear <= end;
    term.querySelector('[data-o="dy"]').textContent = dy + "年";
    stat("保護期間の終わり", `${end} 年`);
    term.querySelector('[data-o="tcalc"]').innerHTML = `保護期間は原則「死亡した年の翌年1月1日から70年」<br><span class="mono">${dy} ＋ ${add} ＝ ${end}</span> → <b>${end}年12月31日まで</b>保護<br>
      ${old ? `<span style="font-size:13px">※ 日本では2018年12月30日に50年から70年に延びた。延長の前（1967年以前に死亡）にすでに期間が終わっていた著作物は、延長されず50年で計算する。</span><br>` : ""}
      ${thisYear}年の今は <span class="tag ${alive ? "warm" : "ok"}">${alive ? "まだ保護期間中" : "保護期間が終わっている"}</span><br>
      <span style="font-size:13px">著作者人格権は譲渡できず、著作者の死亡で消滅する。著作隣接権（演奏・録音など）は著作権とは別に数える。外国の作品などの特例はここでは扱わない。</span>`;
  }
  term.addEventListener("input", e => { if (e.target.dataset.k === "dy") { termCalc(); setCyc(5); simEvent(meta.id, "operate", { k: "deathYear", v: +e.target.value }); } });
  termCalc();

  // ---- クリエイティブ・コモンズの組み立て ----
  const cc = document.createElement("div"); cc.className = "panel"; right.appendChild(cc);
  const ccOn = { BY: true, NC: false, ND: false, SA: false };
  const CCI = { BY: ["表示", "作者名などのクレジットを表示する"], NC: ["非営利", "営利目的で利用しない"], ND: ["改変禁止", "元の作品を改変しない"], SA: ["継承", "改変したら元と同じライセンスで公開する"] };
  cc.innerHTML = `<h3 style="margin-top:0">クリエイティブ・コモンズ・ライセンスを組み立てる</h3>
    <p style="font-size:14px;margin:.2em 0 .5em">作者が「この条件を守れば使ってよい」と前もって示す仕組み。条件をON/OFFすると、ライセンス名と利用例の判定が変わる。</p>
    <div class="row" data-o="ccbtn">${Object.entries(CCI).map(([k, [n, d]]) => `<button class="btn sm ${k === "BY" ? "" : "ghost"}" data-cc="${k}" aria-pressed="${k === "BY"}" style="min-height:44px" title="${d}">${k}（${n}）</button>`).join("")}</div>
    <div class="callout" data-o="ccname"></div>
    <div data-o="ccmsg" class="muted" style="font-size:12.5px"></div>
    <div class="list" data-o="cases" style="font-size:14px"></div>`;
  const CASES = [
    { t: "作者名を表示し、そのまま学校新聞（非営利）に載せる", f: o => [true, "表示の条件を守っている"] },
    { t: "作者名を書かずにWebページに転載する", f: o => [false, "BY（表示）は必須の条件"] },
    { t: "作者名を表示し、ネットショップで売るTシャツに印刷する", f: o => o.NC ? [false, "NC（非営利）があるので営利利用はできない"] : [true, "営利利用も認められている（表示は必要）"] },
    { t: "作者名を表示し、色を変えてポスターに使う（改変）", f: o => o.ND ? [false, "ND（改変禁止）があるので改変できない"] : [true, "改変が認められている（表示は必要）"] },
    { t: "改変した作品を、元とは別の条件のライセンスで公開する", f: o => o.ND ? [false, "そもそも改変できない（ND）"] : o.SA ? [false, "SA（継承）があるので元と同じライセンスで公開する必要がある"] : [true, "SAがないので可（ただし表示などの元の条件は守る）"] },
  ];
  function ccDraw() {
    const name = "CC " + ["BY", "NC", "ND", "SA"].filter(k => ccOn[k]).join("-") + " 4.0";
    stat("CCライセンス", name); stat("できる利用例", `${CASES.filter(c => c.f(ccOn)[0]).length} / ${CASES.length}`);
    cc.querySelectorAll("[data-cc]").forEach(b => { const k = b.dataset.cc; b.setAttribute("aria-pressed", ccOn[k]); b.classList.toggle("ghost", !ccOn[k]); });
    cc.querySelector('[data-o="ccname"]').innerHTML = `ライセンス：<b class="mono">${name}</b><br><span style="font-size:13px">条件：${["BY", "NC", "ND", "SA"].filter(k => ccOn[k]).map(k => CCI[k][1]).join("／")}</span>`;
    cc.querySelector('[data-o="cases"]').innerHTML = CASES.map(c => { const [ok, w] = c.f(ccOn); return `<div><span class="tag ${ok ? "ok" : "ng"}" style="min-width:3.2em;text-align:center">${ok ? "できる" : "できない"}</span><span>${c.t}<br><span class="muted" style="font-size:12.5px">${w}</span></span></div>`; }).join("");
  }
  cc.addEventListener("click", e => {
    const b = e.target.closest("[data-cc]"); if (!b) return; const k = b.dataset.cc, msg = cc.querySelector('[data-o="ccmsg"]');
    msg.textContent = "";
    if (k === "BY") { msg.textContent = "現在の主要な6種類のCCライセンスでは、BY（表示）はすべてに含まれるので外せない。"; return; }
    ccOn[k] = !ccOn[k];
    if (k === "ND" && ccOn.ND && ccOn.SA) { ccOn.SA = false; msg.textContent = "ND（改変禁止）とSA（継承）は同時に付けられない（改変できないのに「改変したら同じ条件で」は成り立たない）。SAを外した。"; }
    if (k === "SA" && ccOn.SA && ccOn.ND) { ccOn.ND = false; msg.textContent = "SA（継承）とND（改変禁止）は同時に付けられない。NDを外した。"; }
    ccDraw(); setCyc(5); simEvent(meta.id, "operate", { k: "cc", v: { ...ccOn } });
  });
  ccDraw();
  const ccNote = document.createElement("p"); ccNote.className = "muted"; ccNote.style.fontSize = "12.5px";
  ccNote.textContent = "CCライセンスを付けても著作権がなくなるわけではない（作者は権利を持ったまま、条件付きで利用を許している）。"; cc.appendChild(ccNote);


  // ---- ミッション（ゲーム要素）：条件変更の段階から ----
  const msHost = document.createElement("div"); msHost.hidden = true; right.insertBefore(msHost, term);
  const BRIEF = [
    { t: "「名前は出してね。お金もうけには使わないで。改変は大歓迎、ただし改変した作品も同じ条件で公開してほしい」", on: { NC: true, ND: false, SA: true } },
    { t: "「名前さえ出してくれれば、商用でも改変でも自由に使っていいよ」", on: { NC: false, ND: false, SA: false } },
    { t: "「名前を出して。商用でも使っていいけど、絵には手を加えず、そのままの形で使ってね」", on: { NC: false, ND: true, SA: false } },
    { t: "「名前を出して。営利目的はだめ。作品は改変しないで」", on: { NC: true, ND: true, SA: false } },
    { t: "「名前を出して。商用もOK。改変したら、その作品も同じライセンスで公開してね」", on: { NC: false, ND: false, SA: true } },
  ];
  const brief = BRIEF[Math.floor(Math.random() * BRIEF.length)];
  const g0 = get(); if (!g0.game) g0.game = { xp: 0, log: [], answered: {}, missions: {} };
  const first = (g0.game.first || (g0.game.first = {}))[meta.id] || (g0.game.first[meta.id] = {}); // 場面ごとの「最初の判定」だけ採点
  const MS = missionPanel(msHost, meta.id, [
    { id: "judge", title: "判定の名人", goal: `判定ラボの${SC.length}場面を、判定・権利・例外の3つとも<b>最初の1回で</b>正しく答えた割合が得点（2回目以降は採点しない）。`, stars: [50, 80, 100] },
    { id: "cc", title: "ライセンス設計", goal: `作者の希望：${brief.t}<br>下の組み立てで条件を選び、「このライセンスに決める」。条件1つのまちがい −35、まちがえた提出1回ごと −20。`, stars: [60, 80, 100] },
    { id: "term", title: "保護期間の境目", goal: `${thisYear}年の今、著作権（財産権）が<b>まだ保護されている</b>作品のうち、著作者の死亡年が<b>最も古い</b>のは何年？ まちがえるたび −25。`, stars: [50, 75, 100] },
  ]);
  let msOn = false, ccFails = 0, termFails = 0;
  function judgeReport() { if (!msOn) return; const n = SC.filter(x => first[x.id] === 1).length, d = SC.filter(x => first[x.id] !== undefined).length;
    if (d) MS.report("judge", Math.round(n / SC.length * 100), `最初の1回で正解 ${n}/${SC.length}（判定済み ${d}）`); }
  const tAns = Math.max(1968, thisYear - 70); // 1967年以前に死亡 → 延長前に50年で消滅
  const mx = document.createElement("div"); mx.className = "panel"; msHost.appendChild(mx);
  mx.innerHTML = `<div class="row"><button class="btn sm" data-m="cc" style="min-height:44px">このライセンスに決める（ライセンス設計）</button></div>
    <div class="row" style="margin-top:8px"><label class="field">保護期間の境目：死亡年 <input type="number" data-m="ty" min="1900" max="${thisYear}" value="2000" style="width:6.5em;min-height:44px"></label><button class="btn sm ghost" data-m="term" style="min-height:44px">答える</button></div>
    <div data-o="mres" aria-live="polite"></div>`;
  mx.addEventListener("click", e => {
    const a = e.target.closest("[data-m]")?.dataset.m, res = mx.querySelector('[data-o="mres"]');
    if (a === "cc") {
      const wrong = ["NC", "ND", "SA"].filter(k => ccOn[k] !== brief.on[k]);
      const sc = Math.max(0, 100 - 35 * wrong.length - 20 * ccFails); if (wrong.length) ccFails++;
      const name = "CC " + ["BY", "NC", "ND", "SA"].filter(k => ccOn[k]).join("-");
      res.innerHTML = `<div class="callout ${wrong.length ? "ng" : "ok"}">${name}：${wrong.length ? `希望と合わない条件が ${wrong.length}つある。作者の言葉を条件に1つずつ対応させよう。` : "作者の希望どおり！"}</div>`;
      MS.report("cc", sc, `${name}${wrong.length ? `（ずれ${wrong.length}）` : ""}`); simEvent(meta.id, "operate", { k: "msCC", ok: !wrong.length });
    } else if (a === "term") {
      const y = +mx.querySelector('[data-m="ty"]').value, ok = y === tAns;
      const sc = ok ? Math.max(0, 100 - 25 * termFails) : 0; if (!ok) termFails++;
      res.innerHTML = `<div class="callout ${ok ? "ok" : "ng"}">${ok ? `正解。${tAns}年死亡なら ${tAns}＋70＝${tAns + 70}年末まで保護。それより前は、1967年以前の死亡（延長前に50年で消滅）か、70年がすでに過ぎている。` : `ちがう。${y < tAns ? "その年は保護期間が終わっている。" : "それより古い年でも、まだ保護されている作品がある。"}2018年の延長（50年→70年）の前に切れていたものは復活しないことに注意。`}</div>`;
      MS.report("term", sc, ok ? `${tAns}年・まちがい${termFails}回` : `${y}年は不正解`); simEvent(meta.id, "operate", { k: "msTerm", ok });
    }
  });

  // ---- 学習サイクル（右列の先頭）----
  const flow = document.createElement("div"); right.insertBefore(flow, lab);
  (async () => {
    guide(flow, "まず予測。友達のイラストを<b>預かって展示する</b>だけなのに、色を直すと何が問題になる？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "文化祭の展示用に友達から預かったイラストを、本人に無断で塗り直して展示した。主に関係する権利は？",
      choices: ["著作権（財産権）の複製権", "著作者人格権（同一性保持権）", "意匠権", "直しただけなので問題ない"], answer: 1, k: ["k-moral-right"] };
    await ask(flow, P1);
    setCyc(1);
    lab.querySelector('[data-a="judge"]').disabled = false; $('[data-o="lock"]').remove();
    guide(flow, "「判定ラボ」（場面1）で判定してみよう。判定したら権利マップの下の ▶ で、チェック係が確かめる順番を最後まで見よう。");
    await waitJudged(1); setCyc(2);
    await waitPlay(stage, () => cur.id === "fix");
    setCyc(3);
    revealPredict(flow, P1, "作品を勝手に変えるのは、作った人の「気持ち」を守る著作者人格権（同一性保持権）の問題。複製しているわけではない。");
    guide(flow, "場面を切り替えて、ほかの場面もあと2つ以上判定しよう（例外がある場面・産業財産権の場面も試そう）。");
    await waitJudged(3);
    await ask(flow, { simId: meta.id, type: "reason", q: "文化祭用に描いたイラストをどこにも登録していない。このイラストに著作権はある？",
      choices: ["登録しないと発生しない", "描いた（創作した）時点で自動的に発生する", "プロの作品でないと発生しない", "インターネットで公開すると発生する"], answer: 1,
      why: "著作権は創作した時点で自動的に発生する（無方式主義）。アマチュアでも未成年でも著作者になる。一方、特許権などの産業財産権は出願・登録が必要（方式主義）。", k: ["k-mushiki", "k-copyright"] });
    setCyc(4);
    await ask(flow, { simId: meta.id, type: "explain", q: "レポートで本の文章を許諾なしで「引用」できる根拠として、最も適切な説明は？",
      choices: ["出典さえ書けば、どれだけ長く写してもよいから", "公表された著作物を、必要な範囲で、自分の文章が主・引用が従になるように、引用部分を区別して出典を明示すれば、例外として認められるから",
        "学校の課題なので、著作権は関係ないから", "インターネットで見つけた文章は、だれでも自由に使えるから"], answer: 1,
      why: "引用は著作権の例外規定の1つ。公表された著作物であること、必然性（必要な範囲）、主従関係、区別の明示、出典の明示などの条件をすべて満たす必要がある。", k: ["k-quotation", "k-copyright-exception"] });
    setCyc(5); msHost.hidden = false; msOn = true; judgeReport();
    guide(flow, "下の<b>ミッション</b>（判定の名人・ライセンス設計・保護期間の境目）にも挑戦しよう。条件を変えて再実験：下の「保護期間」のスライダーと「クリエイティブ・コモンズ」の条件を変えて、判定がどう変わるか確かめよう。");
    await ask(flow, { simId: meta.id, type: "apply", q: "「CC BY-NC-ND 4.0」が付いたイラストでできることは？（下の組み立てで確かめてよい）",
      choices: ["作者名を表示して、改変せずに、学校の非営利のお知らせに使う", "作者名を表示して、色を変えてポスターに使う", "作者名を書かずに、そのまま使う", "作者名を表示して、ネットショップで売るTシャツに印刷する"], answer: 0,
      why: "BY＝表示が必要、NC＝営利目的は不可、ND＝改変は不可。この3つをすべて守る使い方だけができる。", k: ["k-creative-commons"] });
    await ask(flow, { simId: meta.id, type: "apply", q: "2000年に亡くなった作家の小説。著作権（財産権）が守られるのはいつまで？（保護期間の計算で確かめてよい）",
      choices: ["2050年12月31日まで", "2070年12月31日まで", "作家が亡くなった時点で消滅", "永久に守られる"], answer: 1,
      why: "著作権（財産権）は原則、著作者の死後70年（死亡の翌年1月1日から数える）。2000＋70＝2070 → 2070年12月31日まで。", k: ["k-copyright-term"] });
    setCyc(6);
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題・応用</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-copyright-exception">例外規定・引用の問題</a><a class="btn sm ghost" href="#/practice/k/k-moral-right">著作者人格権の問題</a>
      <a class="btn sm ghost" href="#/practice/k/k-industrial-property">産業財産権の問題</a><a class="btn sm ghost" href="#/practice/k/k-creative-commons">CCライセンスの問題</a></div>`;
    flow.appendChild(rel); setCyc(7); simEvent(meta.id, "done");
  })();
  function waitJudged(n) { return new Promise(res => { if (Object.keys(judged).length >= n) return res(); judgedHook = c => { if (c >= n) { judgedHook = null; res(); } }; }); }

  simEvent(meta.id, "start");
  showScenario(); score(); drawState(null, 0);
  return { destroy() { stage.destroy(); clearInterval(timer); } };
}
let timer = null;
function waitPlay(stage, cond = () => true) { return new Promise(res => { timer = setInterval(() => { if (stage.i >= stage.steps.length && stage.steps.length && cond()) { clearInterval(timer); res(); } }, 300); }); }

/* knowledge ids
k-intellectual-property  知的財産（人間の知的活動による創作物）
k-copyright              著作権（著作物の利用をコントロールする権利）
k-mushiki                無方式主義（著作権）と方式主義（産業財産権）
k-copyright-property     著作権（財産権）：複製権・公衆送信権など。譲渡・相続できる
k-moral-right            著作者人格権：公表権・氏名表示権・同一性保持権。譲渡できない（一身専属）
k-neighboring-right      著作隣接権：実演家・レコード製作者・放送事業者など伝える人の権利
k-copyright-exception    例外規定：私的使用のための複製・教育機関での複製・引用
k-quotation              引用の条件（公表・必然性・主従・区別・出典）
k-copyright-term         保護期間（原則、著作者の死後70年）
k-creative-commons       クリエイティブ・コモンズ・ライセンス（BY/NC/ND/SA、NDとSAは併用不可）
k-industrial-property    産業財産権（特許・実用新案・意匠・商標、出願・登録が必要）
k-patent                 特許権：新しい発明
k-utility-model          実用新案権：物品の形状・構造の考案
k-design-right           意匠権：物品などのデザイン
k-trademark              商標権：商品・サービスのマーク
*/
