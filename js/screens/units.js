// 単元別学習：#/units（大→中→小単元と知識の一覧） #/units/<知識id>（知識のページ）
import { stats, pct, FORMULA } from "../core/mastery.js";
import { allQuestions } from "../../data/questions/index.js";
import { PATTERNS, CAUSES } from "../ui/runner.js";
import { KN, esc, title, kind, unitOf, arr, LEVEL, mcls, fmtDate, simsFor } from "../ui/kn.js";
import { canon, hasK } from "../core/kcanon.js";

const tagM = m => `<span class="tag m-${mcls(m)}">${m.mastered ? "習得" : pct(m.mastery)}</span>`;

export default {
  title: "単元別学習",
  async render(el, arg) {
    const K = await KN();
    if (arg) return node(el, arg, K);
    if (!K.NODES.length) {
      el.innerHTML = `<div class="eyebrow">UNITS</div><h1>単元別学習</h1><div class="callout warm">知識データを準備中です。準備ができると、単元ごとの知識の一覧がここに出ます。</div>`;
      return;
    }
    const q = (sessionStorage.getItem("units-q") || "");
    el.innerHTML = `<div class="eyebrow">UNITS</div><h1>単元別学習</h1>
      <p class="lead">大単元 → 中単元 → 小単元 → 個別の知識。知識を開くと、意味・前提・つながり・よくある誤解・体験・問題がまとめて見られます。</p>
      <div class="row"><input type="text" id="find" placeholder="知識を検索（例：標本化）" value="${esc(q)}" style="flex:1;min-width:12em" aria-label="知識を検索"><span class="muted" style="font-size:13px">全${K.NODES.length}件</span></div>
      <div id="hits"></div><div id="tree" style="margin-top:12px"></div>`;
    const tree = el.querySelector("#tree");
    tree.innerHTML = K.tree.map((M, mi) => {
      const ms = M.middles.flatMap(m => m.nodes).map(n => stats(n.id));
      const meas = ms.filter(m => m.mastery != null);
      return `<section class="unit-major"><h2>${esc(M.major)} <span class="muted" style="font-size:13px;font-weight:400">${meas.length}/${ms.length} 測定・習得 ${ms.filter(m => m.mastered).length}</span></h2>
        ${M.middles.map((m, i) => `<details class="unit-mid" data-u="${mi}:${i}"><summary><span class="grow">${esc(m.middle)}</span><span class="tag">${m.nodes.length}</span></summary><div class="body"></div></details>`).join("")}</section>`;
    }).join("");
    // 開いたときに中身を作る（600件でも軽く）
    tree.querySelectorAll("details.unit-mid").forEach(d => d.addEventListener("toggle", () => {
      if (!d.open || d.dataset.done) return; d.dataset.done = 1;
      const [a, b] = d.dataset.u.split(":").map(Number), m = K.tree[a].middles[b];
      const byMinor = new Map(); m.nodes.forEach(n => { const k = unitOf(n).minor || ""; if (!byMinor.has(k)) byMinor.set(k, []); byMinor.get(k).push(n); });
      d.querySelector(".body").innerHTML = `<div class="row" style="margin:6px 0"><a class="btn sm ghost" href="#/kmap/${encodeURIComponent(m.middle)}">つながりを図で見る</a><a class="btn sm ghost" href="#/cards/u/${encodeURIComponent(m.middle)}">この単元のカード</a></div>` +
        [...byMinor].map(([mn, ns]) => `${mn ? `<h3>${esc(mn)}</h3>` : ""}<div class="list">${ns.map(n => row(n)).join("")}</div>`).join("");
    }));
    const find = el.querySelector("#find"), hits = el.querySelector("#hits");
    const search = () => {
      const s = find.value.trim(); sessionStorage.setItem("units-q", s);
      if (!s) { hits.innerHTML = ""; return; }
      const r = K.NODES.filter(n => (title(n) + " " + (n.def || "")).includes(s)).slice(0, 30);
      hits.innerHTML = `<h3>検索結果（${r.length}${r.length === 30 ? "+" : ""}件）</h3>${r.length ? `<div class="list">${r.map(row).join("")}</div>` : '<p class="muted">見つかりません。</p>'}`;
    };
    find.oninput = search; search();
  },
};

function row(n) {
  const m = stats(n.id);
  return `<a href="#/units/${encodeURIComponent(n.id)}"><span class="grow"><b>${esc(title(n))}</b> <span class="tag">${LEVEL[kind(n)] || ""}</span><br><span class="muted" style="font-size:13px">${esc((n.def || "").slice(0, 70))}${(n.def || "").length > 70 ? "…" : ""}</span></span>${tagM(m)}</a>`;
}

async function node(el, id, K) {
  if (!K.byId.has(id)) id = canon(id);   // 体験の別名 id で来たら正式 id へ
  const n = K.byId.get(id);
  if (!n) { el.innerHTML = `<a class="muted" href="#/units">← 単元別学習</a><h1>見つかりません</h1><div class="callout warm">知識「${esc(id)}」は知識データにありません（データを準備中か、名前が変わった可能性があります）。</div>`; return; }
  const u = unitOf(n), m = stats(id), all = await allQuestions();
  const qs = all.filter(q => hasK(q.k, id) || hasK(q.skill, id));
  const pre = K.edges.filter(e => e.to === id).map(e => K.byId.get(e.from));
  const nxt = K.edges.filter(e => e.from === id).map(e => K.byId.get(e.to));
  const sims = await simsFor(n);
  const lessons = await import("../core/course.js").then(m => m.lessonsForK(id)).catch(() => []);
  const link = x => `<a href="#/units/${encodeURIComponent(x.id)}">${esc(title(x))}</a> <span class="tag m-${mcls(stats(x.id))}">${pct(stats(x.id).mastery)}</span>`;
  const freq = n.freq ? (typeof n.freq === "object" ? Object.entries(n.freq).filter(([, v]) => v).map(([k, v]) => `${esc(k)}: ${esc(v)}`).join("、") : esc(n.freq)) : "";
  const pats = arr(n.q_patterns).map(p => PATTERNS[p] || p).filter(Boolean);
  const byPat = {}; qs.forEach(q => { byPat[q.pattern] = (byPat[q.pattern] || 0) + 1; });
  const causes = {}; m.wrong.forEach(w => { if (w.cause) causes[w.cause] = (causes[w.cause] || 0) + 1; });
  el.innerHTML = `<a class="muted" href="#/units">← 単元別学習</a>
    <div class="eyebrow" style="margin-top:6px">${esc(u.major)} › ${esc(u.middle)}${u.minor ? " › " + esc(u.minor) : ""}</div>
    <h1>${esc(title(n))} <span class="tag">${LEVEL[kind(n)] || ""}</span></h1>
    <div class="split"><div>
      <section class="panel"><div class="eyebrow">意味</div><p style="margin:.3em 0">${esc(n.def || "（説明は準備中）")}</p>
        ${arr(n.facts).length ? `<ul style="margin:.3em 0;padding-left:1.2em">${arr(n.facts).map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}</section>
      ${arr(n.misconceptions).length ? `<div class="callout warm"><b>よくある誤解</b><ul style="margin:.3em 0 0;padding-left:1.2em">${arr(n.misconceptions).map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
      <section class="panel"><div class="eyebrow">つながり</div>
        <h3>前提になる知識（先に分かっておきたい）</h3>${pre.length ? `<ul class="links">${pre.map(x => `<li>${link(x)}</li>`).join("")}</ul>` : '<p class="muted">登録なし</p>'}
        <h3>これを土台にする知識</h3>${nxt.length ? `<ul class="links">${nxt.map(x => `<li>${link(x)}</li>`).join("")}</ul>` : '<p class="muted">登録なし</p>'}
        <a class="btn sm ghost" href="#/kmap/${encodeURIComponent(u.middle)}/${encodeURIComponent(id)}">ネットワーク図で見る</a></section>
    </div><div>
      <section class="panel"><div class="eyebrow">学ぶ・解く</div>
        <div class="list">
          ${lessons.slice(0, 3).map(L => `<a href="#/lesson/${encodeURIComponent(L.id)}"><span class="grow"><b>解説スライドを見る</b>：${esc(L.title)}</span><span class="tag info">▶ 約${L.minutes}分</span></a>`).join("")}
          ${sims.map(s => `<a href="#/sim/${esc(s.id)}"><span class="grow">体験：${esc(s.title)}</span><span class="tag info">体験</span></a>`).join("")}
          <a href="#/practice/k/${encodeURIComponent(id)}"><span class="grow">この知識の問題を解く</span><span class="tag">${qs.length}問</span></a>
          ${kind(n) === "k" && n.def ? `<a href="#/cards/k/${encodeURIComponent(id)}"><span class="grow">暗記カード</span><span class="tag">2枚</span></a>` : ""}
          <a href="#/weak/${encodeURIComponent(id)}"><span class="grow">苦手克服の12段階で取り組む</span><span class="tag">克服</span></a>
        </div>
        ${qs.length ? `<p class="muted" style="font-size:12.5px;margin-bottom:0">問題の方向：${Object.entries(byPat).map(([p, c]) => `${PATTERNS[p] || "その他"} ${c}`).join("、")}</p>` : ""}
        ${pats.length ? `<p class="muted" style="font-size:12.5px;margin:4px 0 0">作れる出題の方向：${pats.map(esc).join("、")}</p>` : ""}</section>
      <section class="panel"><div class="eyebrow">あなたの習熟度</div>
        <table class="tbl" style="margin-top:6px"><tbody>
          <tr><td>習熟度</td><td>${pct(m.mastery)}${m.mastered ? " ✔ 習得" : ""}</td></tr><tr><td>正答率（直近重視）</td><td>${pct(m.acc)}</td></tr>
          <tr><td>根拠説明</td><td>${pct(m.explain)}</td></tr><tr><td>応用</td><td>${pct(m.apply)}</td></tr><tr><td>初見</td><td>${pct(m.fresh)}</td></tr>
          <tr><td>自信の確かさ</td><td>${pct(m.calib)}</td></tr><tr><td>時間内</td><td>${pct(m.speed)}</td></tr>
          <tr><td>回答数・ヒント</td><td>${m.n}回・${m.hints}回</td></tr>
          <tr><td>誤答の原因</td><td style="white-space:normal">${Object.keys(causes).length ? Object.entries(causes).map(([c, v]) => `${CAUSES[c]} ${v}`).join("、") : m.wrong.length ? `${m.wrong.length}回（原因未特定）` : "—"}</td></tr>
          <tr><td>最終学習・次の復習</td><td>${fmtDate(m.last)}・${fmtDate(m.due)}</td></tr><tr><td>定着</td><td>${m.retention == null ? "未確認" : m.retention ? "定着" : "要再確認"}</td></tr>
        </tbody></table>
        <details style="margin-top:8px"><summary style="font-weight:400;font-size:13px">計算方法</summary><pre style="white-space:pre-wrap;font-family:var(--font);font-size:12.5px">${FORMULA}</pre></details></section>
      ${freq || n.points_weight || n.importance_as_prereq ? `<section class="panel"><div class="eyebrow">出題データ（過去の集計）</div>
        ${freq ? `<p style="margin:.3em 0;font-size:14px">出題回数：${freq}</p>` : ""}${n.points_weight ? `<p style="margin:.3em 0;font-size:14px">配点の重み：${esc(n.points_weight)}</p>` : ""}${n.importance_as_prereq ? `<p style="margin:.3em 0;font-size:14px">前提としての重要度：${esc(n.importance_as_prereq)}</p>` : ""}</section>` : ""}
    </div></div>`;
}
