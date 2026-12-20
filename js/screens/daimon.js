// 大問別対策：#/daimon（4大問の一覧） #/daimon/<1-4>（傾向・解き方の型・時間配分・セット演習・基礎ドリル）
// 傾向の数字は過去問分析（公式：本試・追試 2025/2026・試作）の集計。問題はすべて自作。
import { allQuestions } from "../../data/questions/index.js";
import { runSet } from "../ui/runner.js";
import { get, save } from "../core/store.js";
import { esc } from "../ui/kn.js";
import { order } from "./practice.js";

const D = {
  1: {
    name: "第1問", sub: "小問集合", pts: 20, min: 12,
    trend: "知識の小問が4〜5題。2進数・論理回路・ネットワーク・情報デザイン・圧縮・著作権などから幅広く出ます。",
    seen: [["2025本試", "2進数／情報デザイン"], ["2026本試", "2進数／ネットワーク"], ["2025追試", "画像・動画／データベース"], ["2026追試", "情報デザイン／圧縮"], ["試作", "論理回路／情報デザイン"]],
    steps: ["1題3分以内が目安。迷ったら印をつけて先へ進む", "計算問題（2進数・データ量）は単位（bit／B）を最初にそろえる", "「適切でないもの」を選ぶ問題は、各選択肢に○×を書き込む", "用語の問題は、似た用語との違い（例：可逆と非可逆）で判断する"],
    traps: ["ビットとバイトの取り違え（8倍のずれ）", "「すべて選べ」で1つだけ選んで終わる", "著作権の例外（引用・私的使用）の条件の見落とし"],
    sims: ["num-binary", "logic-gates", "net-protocol", "design-uilab", "media-compress", "society-rights"],
    sets: g => /^sm-G0[12]$/.test(g),
    drill: q => !q.group && /^(cn|sm)-/.test(q.id) && !D[2].drill(q),   // 第2問の題材は第2問側で数える
  },
  2: {
    name: "第2問", sub: "A・B（会話・資料の読み取り）", pts: 30, min: 18,
    trend: "A・Bの2つの場面。シミュレーション（待ち行列・確率）、データベース、情報システム、画像・動画、セキュリティ、知的財産など。会話文と図表から規則を読み取ります。",
    seen: [["2025本試", "モデル化・シミュレーション／データベース"], ["2026本試", "情報システム／画像・動画"], ["2025追試", "シミュレーション／セキュリティ"], ["2026追試", "画像・動画／知的財産"], ["試作", "シミュレーション／文字のデジタル化"]],
    steps: ["最初に設問を読み、何を求めるかを決めてから会話文を読む", "会話文の「条件」「ルール」に線を引き、図表と照らし合わせる", "シミュレーションは表を自分で1〜2行埋めて、規則を確かめる", "前の小問の答えが次の小問の前提になっていないか確認する"],
    traps: ["会話の後半で条件が変わるのを見落とす", "図の単位・軸の読み違い", "「必ず」「常に」など言い切りの選択肢を選ぶ"],
    sims: ["model-queue", "model-montecarlo", "db-relational", "media-pixel", "media-video", "sec-keys", "net-route"],
    sets: g => /^(sm|cn)-G/.test(g) && !/^sm-G0[12]$/.test(g),
    drill: q => !q.group && /^(model|society|media|design|db|sec|net|sound)/.test(q.sim || ""),
  },
  3: {
    name: "第3問", sub: "プログラミング（DNCL）", pts: 25, min: 15,
    trend: "配列と繰り返し・条件分岐で、現実の規則を処理するプログラムの穴埋め。2025本試は割当て、2026本試は待ち行列、追試は集計・採用の処理でした。",
    seen: [["2025本試", "割当て（貪欲法）"], ["2026本試", "待ち行列のシミュレーション"], ["2025追試", "ごみの集計"], ["2026追試", "問題の採用"], ["試作", "硬貨の最小枚数"]],
    steps: ["配列が何を表すか（添字＝何番目の何か）を最初に書き出す", "空欄の前後だけでなく、その変数が後でどう使われるかを見る", "小さな例で2〜3回分トレース表を作ってから選ぶ", "繰り返しの範囲（1から？0から？最後を含む？）を確認する"],
    traps: ["添字が1つずれる（範囲の最後を含むかどうか）", "変数の更新順（先に足すか、先に比べるか）", "条件の ≦ と ＜ の取り違え"],
    sims: ["prog-trace", "prog-loops", "prog-search", "prog-sort", "model-queue"],
    sets: g => /^prog-G/.test(g),
    drill: q => !q.group && /^prog-/.test(q.id),
  },
  4: {
    name: "第4問", sub: "データ分析", pts: 25, min: 15,
    trend: "公式の5回すべてでデータ分析。箱ひげ図・散布図・相関係数・回帰直線・移動平均から3つ以上を組み合わせて読み取ります。",
    seen: [["2025本試", "データ分析"], ["2026本試", "データ分析／データの収集と整理"], ["2025追試", "データ分析"], ["2026追試", "移動平均と相関（時系列）"], ["試作", "データ分析（参考問題を含む）"]],
    steps: ["グラフの軸・単位・データの件数を最初に確認する", "箱ひげ図は四分位数の位置から「何人以上」を数える", "相関は「関係がある」だけで、原因と結果とは言えない", "回帰直線の式に値を入れて予測値と残差を計算する"],
    traps: ["相関関係を因果関係と読む", "箱ひげ図の箱の長さを人数と思う", "外れ値の影響（平均と中央値の違い）を見落とす"],
    sims: ["stats-basic", "stats-box", "stats-corr"],
    sets: g => /^data-G/.test(g),
    drill: q => !q.group && /^data-/.test(q.id),
  },
};

const CSS = `.dm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin:14px 0}
.dm-card{display:block;padding:14px 16px;border:1px solid var(--line);border-radius:var(--r);background:var(--surface);color:inherit;text-decoration:none}
.dm-card:hover{border-color:var(--accent)} .dm-h{display:flex;justify-content:space-between;align-items:center;gap:8px}
.dm-h b{font-size:1.25rem} .dm-sub{color:var(--ink2);margin:2px 0 10px;font-size:14px}
.dm-meta{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12.5px;color:var(--ink2);margin-top:8px}
.dm-steps li,.dm-traps li{margin:6px 0;line-height:1.6}`;
function style() { if (!document.getElementById("dm-css")) { const s = document.createElement("style"); s.id = "dm-css"; s.textContent = CSS; document.head.appendChild(s); } }
const pct = (a, b) => b ? Math.round(a / b * 100) : null;
const fmt = ms => `${Math.floor(ms / 60000)}分${String(Math.round(ms / 1000) % 60).padStart(2, "0")}秒`;
const plain = h => String(h || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

function stat(qs) {
  const ids = new Set(qs.map(q => q.id)), last = {};
  get().attempts.forEach(a => { if (ids.has(a.q)) last[a.q] = a; });
  const done = Object.values(last);
  return { done: done.length, total: qs.length, ok: done.filter(a => a.ok).length };
}

export default {
  title: "大問別対策",
  async render(el, arg) {
    style();
    const all = await allQuestions(), S = get(); S.daimon = S.daimon || [];
    const groups = new Map(); all.filter(q => q.group).forEach(q => { if (!groups.has(q.group)) groups.set(q.group, []); groups.get(q.group).push(q); });
    const n = +arg;
    if (!D[n]) {
      el.innerHTML = `<div class="eyebrow">BY SECTION</div><h1>大問別対策</h1>
        <p class="lead">本番は4つの大問（60分・100点）。大問ごとに傾向・解き方の型・時間配分を確認して、セットで練習します。</p>
        <div class="dm-grid">${[1, 2, 3, 4].map(i => {
          const d = D[i], sets = [...groups.keys()].filter(d.sets), qs = all.filter(q => d.sets(q.group || "") || d.drill(q)), s = stat(qs), p = pct(s.ok, s.done);
          const tries = S.daimon.filter(h => h.n === i).length;
          return `<a class="dm-card" href="#/daimon/${i}"><div class="dm-h"><b>${d.name}</b><span class="tag">${d.pts}点・目安${d.min}分</span></div>
            <div class="dm-sub">${d.sub}</div>
            <div class="meter"><i style="width:${s.total ? s.done / s.total * 100 : 0}%"></i></div>
            <div class="dm-meta"><span>解いた ${s.done}/${s.total}問</span><span>${p == null ? "正答率 未測定" : "正答率 " + p + "%"}</span><span>セット ${sets.length}種・挑戦${tries}回</span></div></a>`;
        }).join("")}</div>
        <p class="muted" style="font-size:13px">時間配分の目安：第1問12分 → 第2問18分 → 第3問15分 → 第4問15分（見直しを含めて60分）。通しで解くときは<a href="#/mock">模試モード</a>。</p>`;
      return;
    }
    const d = D[n], setIds = [...groups.keys()].filter(d.sets), drillQs = all.filter(d.drill);
    const used = g => S.daimon.filter(h => h.g === g).length;
    const { SIM_META = {} } = await import("../../data/sim_meta.js").catch(() => ({}));
    const hist = S.daimon.filter(h => h.n === n).slice(-6).reverse();
    const setTitle = g => plain(groups.get(g)[0].material || groups.get(g)[0].stem).slice(0, 30) + "…";
    const page = () => {
      el.innerHTML = `<a href="#/daimon" class="muted">← 大問別対策</a>
        <h1>${d.name}　<span style="font-weight:500">${d.sub}</span></h1>
        <div class="row" style="gap:6px;margin-bottom:10px"><span class="tag info">${d.pts}点</span><span class="tag">目安 ${d.min}分</span></div>
        <p>${d.trend}</p>
        <section class="panel"><h2 style="margin-top:0">練習する</h2>
          <div class="row" style="gap:8px"><button class="btn" id="set">大問セットに挑戦</button><button class="btn ghost" id="drill">基礎ドリル 10問</button></div>
          <p class="muted" style="font-size:13px;margin:8px 0 0">セットは本番形式（資料＋小問）で時間を計ります。まだ解いていないセットから出ます。全${setIds.length}セット。</p>
        </section>
        <h2>解き方の型</h2><ol class="dm-steps">${d.steps.map(s => `<li>${s}</li>`).join("")}</ol>
        <h2>よくある失点</h2><ul class="dm-traps">${d.traps.map(s => `<li>${s}</li>`).join("")}</ul>
        <details><summary>過去の出題（公式5回の主な単元）</summary><div class="list">${d.seen.map(([y, t]) => `<div><span class="tag">${y}</span><span class="grow">${t}</span></div>`).join("")}</div></details>
        <h2>体験で土台を作る</h2><div class="row" style="gap:6px;flex-wrap:wrap">${d.sims.filter(id => SIM_META[id]).map(id => `<a class="btn sm ghost" href="#/sim/${id}">${esc(SIM_META[id].title)}</a>`).join("")}</div>
        <h2>セットの記録</h2>${hist.length ? `<div class="list">${hist.map(h => `<div><span class="grow">${new Date(h.t).toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" })}　${esc(h.title || h.g)}</span><span class="muted">${fmt(h.ms)}</span><span class="tag ${h.ok / h.total >= .9 ? "ok" : h.ok / h.total >= .7 ? "warm" : "ng"}">${h.ok}/${h.total}</span></div>`).join("")}</div>` : `<p class="muted">まだありません。</p>`}
        <details><summary>全セット一覧（${setIds.length}）</summary><div class="list">${setIds.map(g => `<div><span class="grow">${esc(setTitle(g))}</span><span class="muted">${groups.get(g).length}問</span>${used(g) ? `<span class="tag ok">済</span>` : ""}<button class="btn sm ghost" data-g="${g}">解く</button></div>`).join("")}</div></details>`;
      el.querySelector("#set").onclick = () => { const c = setIds.slice().sort((a, b) => used(a) - used(b) || Math.random() - .5); if (c[0]) play(c[0]); };
      el.querySelector("#drill").onclick = () => drill();
      el.querySelectorAll("[data-g]").forEach(b => b.onclick = () => play(b.dataset.g));
    };
    const play = async g => {
      const qs = groups.get(g), t0 = Date.now(), target = Math.round(qs.reduce((s, q) => s + (q.time || 120), 0) / 60);
      el.innerHTML = `<div class="row" style="justify-content:space-between"><b>${d.name} セット</b><span class="tag" id="dmclock">0:00 / 目安${target}分</span></div><div id="dmhost"></div>`;
      const ck = el.querySelector("#dmclock"), tick = setInterval(() => { const s = (Date.now() - t0) / 1000; ck.textContent = `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")} / 目安${target}分`; if (s > target * 60) ck.classList.add("warm"); }, 1000);
      const res = (await runSet(el.querySelector("#dmhost"), qs, { title: d.name })).filter(r => !r.quit);
      clearInterval(tick);
      const ms = Date.now() - t0, ok = res.filter(r => r.ok).length;
      if (res.length) { get().daimon = get().daimon || []; get().daimon.push({ n, g, t: Date.now(), ms, ok, total: qs.length, title: setTitle(g) }); save(); }
      el.innerHTML = `<h1>${d.name} セットの結果</h1>
        <div class="kpi"><div><b>${ok} / ${qs.length}</b><span>正解</span></div><div><b>${fmt(ms)}</b><span>かかった時間（目安${target}分）</span></div></div>
        ${res.length < qs.length ? `<p class="muted">途中で終了しました（${res.length}問まで）。</p>` : ""}
        <p>${ms > target * 60000 ? "目安より時間がかかりました。「解き方の型」の順で、資料を読む前に設問を確認してみましょう。" : "時間内に解けました。"}${ok < qs.length ? " 間違えた問題は<a href=\"#/weak\">苦手克服</a>や<a href=\"#/diag\">思考診断</a>で原因を確認できます。" : ""}</p>
        <div class="row" style="gap:8px"><button class="btn" id="again">次のセット</button><a class="btn ghost" href="#/daimon/${n}">${d.name}に戻る</a></div>`;
      el.querySelector("#again").onclick = () => { const c = setIds.slice().sort((a, b) => used(a) - used(b) || Math.random() - .5); play(c[0]); };
    };
    const drill = async () => {
      el.innerHTML = `<div id="dmhost"></div>`;
      const res = (await runSet(el.querySelector("#dmhost"), order(drillQs).slice(0, 10), { title: d.name + " 基礎ドリル" })).filter(r => !r.quit);
      el.innerHTML = `<h1>${d.name} 基礎ドリルの結果</h1><div class="kpi"><div><b>${res.filter(r => r.ok).length} / ${res.length}</b><span>正解</span></div></div>
        <div class="row" style="gap:8px;margin-top:12px"><button class="btn" id="again">もう10問</button><a class="btn ghost" href="#/daimon/${n}">${d.name}に戻る</a></div>`;
      el.querySelector("#again").onclick = drill;
    };
    page();
  },
};
