// 教材分析結果：data/analysis_summary.js（tools/build_analysis_summary.py が作る統計のみのサマリー）を表示。
// 「過去の出題頻度」と「予測（参考）」は分けて表示する。
import { esc } from "../ui/kn.js";

const n1 = v => v == null ? "—" : (Math.round(v * 10) / 10).toString();
const bar = (v, max, cls = "") => `<span class="hbar ${cls}"><i style="width:${max ? Math.max(1, v / max * 100) : 0}%"></i></span>`;
const top = (obj, k = 3) => Object.entries(obj || {}).slice(0, k).map(([a, b]) => `${esc(a)}${b > 1 ? `×${b}` : ""}`).join("、") || "—";
const shortKey = k => String(k).replace(/^[^/]+ \/ /, "");

export default {
  title: "教材分析結果",
  async render(el) {
    let SUM = null;
    try { SUM = (await import("../../data/analysis_summary.js")).SUMMARY; } catch { SUM = null; }
    if (!SUM) {
      el.innerHTML = `<div class="eyebrow">ANALYSIS</div><h1>教材分析結果</h1><div class="callout warm">分析のまとめがまだ作られていません。<code>python tools/build_analysis_summary.py</code> を実行すると表示されます。</div>`;
      return;
    }
    const F = SUM.freq || {}, srcs = SUM.sources || [];
    const off = srcs.filter(s => s.official), mock = srcs.filter(s => !s.official);
    const mo = F.major_official || [], mid = F.middle_official || [];
    const maxMo = Math.max(1, ...mo.map(r => r.points)), maxMid = Math.max(1, ...mid.map(r => r.points));
    const totalPts = mo.reduce((s, r) => s + r.points, 0);
    const R = SUM.recurrence || { rows: [], of: 0 };
    const tb = SUM.textbook || { rows: [] };
    const gapsUnused = tb.rows.filter(r => r.textbook_items >= 5 && r.exam_boxes === 0);
    const gapsThin = tb.rows.filter(r => r.exam_points >= 8 && r.textbook_items <= Math.max(6, r.exam_boxes / 3));
    const dist = (obj, label) => { const e = Object.entries(obj || {}).sort((a, b) => +a[0] - +b[0]); const mx = Math.max(1, ...e.map(x => x[1])); return `<div class="vbars" role="img" aria-label="${label}">${e.map(([k, v]) => `<div><i style="height:${v / mx * 100}%"></i><b>${v}</b><span>${esc(k)}</span></div>`).join("")}</div>`; };
    el.innerHTML = `<div class="eyebrow">ANALYSIS</div><h1>教材分析結果</h1>
      <p class="lead">過去問・試作問題などを解答欄ごとに分析した結果の集計です。数字は<b>過去の出題</b>のまとめです。</p>
      <div class="kpi"><div><b>${SUM.total.sources}</b><span>分析した教材（回）</span></div><div><b>${SUM.total.records}</b><span>解答欄</span></div><div><b>${off.length}</b><span>共テ（本試・追試・試作など）</span></div><div><b>${mock.length}</b><span>模試・予想問題</span></div></div>
      <p class="muted" style="font-size:12.5px">作成日 ${esc(SUM.generated)}。${esc(SUM.note || "")}</p>

      <h2>過去の出題頻度（共テ公式の回）</h2>
      <p class="muted" style="font-size:13.5px;margin-top:-.4em">配点の合計で並べています（${off.map(s => esc(s.title)).join("、")}）。配点のない回（サンプル等）は解答欄数だけに入ります。</p>
      <section class="panel"><h3 style="margin-top:0">大単元</h3><div style="overflow:auto">
        <table class="tbl atbl"><thead><tr><th>大単元</th><th>配点</th><th></th><th>解答欄</th><th>平均難しさ</th><th>平均段階数</th></tr></thead><tbody>
        ${mo.map(r => `<tr><td>${esc(r.key)}</td><td>${n1(r.points)}（${totalPts ? Math.round(r.points / totalPts * 100) : 0}%）</td><td class="bc">${bar(r.points, maxMo)}</td><td>${r.boxes}</td><td>${n1(r.difficulty)}</td><td>${n1(r.steps)}</td></tr>`).join("")}</tbody></table></div></section>
      <section class="panel"><h3 style="margin-top:0">中単元</h3><div style="overflow:auto">
        <table class="tbl atbl"><thead><tr><th>中単元</th><th>配点</th><th></th><th>解答欄</th><th>出た回</th><th>難しさ</th><th>段階数</th></tr></thead><tbody>
        ${mid.map(r => `<tr><td>${esc(shortKey(r.key))}<br><span class="muted" style="font-size:11.5px">${esc(r.key.split(" / ")[0])}</span></td><td>${n1(r.points)}</td><td class="bc">${bar(r.points, maxMid)}</td><td>${r.boxes}</td><td>${r.sources.length}/${off.length}</td><td>${n1(r.difficulty)}</td><td>${n1(r.steps)}</td></tr>`).join("")}</tbody></table></div>
        <p class="muted" style="font-size:12px">難しさ・抽象度は1〜5、段階数＝正解までの思考段階の数（分析時の評価）。</p></section>
      ${(F.minor_official || []).length ? `<details class="panel"><summary>小単元（配点の多い順・上位${Math.min(30, F.minor_official.length)}）</summary><div class="list" style="margin-top:8px">${F.minor_official.slice(0, 30).map(r => `<div><span class="grow" style="font-size:14px">${esc(r.key)}</span><span class="tag">${n1(r.points)}点</span><span class="tag">${r.sources.length}回</span></div>`).join("")}</div></details>` : ""}

      <h2>共テと模試・予想問題の比較</h2>
      ${(F.middle_mock || []).length ? `<div style="overflow:auto"><table class="tbl atbl"><thead><tr><th>中単元</th><th>共テの配点割合</th><th>模試の配点割合</th></tr></thead><tbody>
        ${(() => { const mt = F.middle_mock.reduce((s, r) => s + r.points, 0) || 1, ot = mid.reduce((s, r) => s + r.points, 0) || 1; const keys = [...new Set(mid.map(r => r.key).concat(F.middle_mock.map(r => r.key)))];
          return keys.map(k => { const a = (mid.find(r => r.key === k) || { points: 0 }).points / ot, b = (F.middle_mock.find(r => r.key === k) || { points: 0 }).points / mt; return `<tr><td>${esc(shortKey(k))}</td><td>${bar(a, 1)} ${Math.round(a * 100)}%</td><td>${bar(b, 1, "alt")} ${Math.round(b * 100)}%</td></tr>`; }).join(""); })()}
        </tbody></table></div>` : `<p class="muted">模試・予想問題（黒本など）の分析はまだありません。分析が追加されると、ここで共テとの傾向の違いを比べられます。</p>`}

      <h2>出題の形式と資料</h2>
      <div class="split"><section class="panel"><h3 style="margin-top:0">解答の形式</h3>${(F.format || []).slice(0, 12).map(r => `<div class="arow"><span>${esc(r.key)}</span>${bar(r.boxes, F.format[0].boxes)}<b>${r.boxes}</b></div>`).join("")}</section>
        <section class="panel"><h3 style="margin-top:0">使われる資料</h3>${(F.material || []).slice(0, 12).map(r => `<div class="arow"><span>${esc(r.key)}</span>${bar(r.boxes, F.material[0].boxes)}<b>${r.boxes}</b></div>`).join("")}</section></div>
      <div class="split" style="margin-top:var(--gap)"><section class="panel"><h3 style="margin-top:0">難しさの分布（共テ・1〜5）</h3>${dist(SUM.difficulty_dist, "難しさの分布")}</section>
        <section class="panel"><h3 style="margin-top:0">思考段階の数の分布（共テ）</h3>${dist(SUM.steps_dist, "思考段階数の分布")}</section></div>

      <h2>教材ごとの構成</h2>
      ${srcs.map(s => `<details class="panel"><summary>${esc(s.title)} <span class="muted" style="font-weight:400;font-size:13px">${esc(s.kind)}・解答欄${s.boxes}・${s.points ? n1(s.points) + "点" : "配点未確認"}・平均難しさ${n1(s.difficulty)}${s.unverified ? `・未確認あり${s.unverified}` : ""}</span></summary>
        <div style="overflow:auto;margin-top:8px"><table class="tbl atbl"><thead><tr><th>大問</th><th>主な単元</th><th>配点</th><th>欄</th><th>難しさ</th><th>段階数</th><th>読解/計算/論理</th><th>形式</th><th>資料</th></tr></thead><tbody>
        ${s.daimon.map(d => `<tr><td>第${esc(d.no)}問</td><td style="white-space:normal;min-width:14em">${top(d.units, 3)}</td><td>${d.points == null ? "—" : n1(d.points)}</td><td>${d.boxes}</td><td>${n1(d.difficulty)}</td><td>${n1(d.steps)}</td><td>${n1(d.need.reading)}/${n1(d.need.calc)}/${n1(d.need.logic)}</td><td style="white-space:normal">${top(d.formats, 2)}</td><td style="white-space:normal">${top(d.materials, 3)}</td></tr>`).join("")}
        </tbody></table></div></details>`).join("")}
      <p class="muted" style="font-size:12px">読解/計算/論理は必要度（0〜3）の平均。</p>

      <h2>テキスト（スタディサプリ）との対応</h2>
      ${tb.available ? `<div class="split"><section class="panel"><h3 style="margin-top:0">テキストにあるが、共テでまだ出ていない</h3>${gapsUnused.length ? `<div class="list">${gapsUnused.map(r => `<div><span class="grow">${esc(shortKey(r.key))}</span><span class="tag">テキスト${r.textbook_items}項目</span></div>`).join("")}</div>` : '<p class="muted">なし</p>'}
          <p class="muted" style="font-size:12px">出ていない＝重要でない、ではありません（新課程の共テは回数が少ないため）。</p></section>
        <section class="panel"><h3 style="margin-top:0">共テでよく出るが、テキストの扱いが薄い</h3>${gapsThin.length ? `<div class="list">${gapsThin.map(r => `<div><span class="grow">${esc(shortKey(r.key))}</span><span class="tag warm">共テ${n1(r.exam_points)}点</span><span class="tag">テキスト${r.textbook_items}項目</span></div>`).join("")}</div>` : '<p class="muted">なし</p>'}
          <p class="muted" style="font-size:12px">このアプリの体験・問題で重点的に補います。</p></section></div>
        ${Object.keys(tb.no_sapuri_ref || {}).length ? `<p class="muted" style="font-size:13px">テキストに対応箇所が見つからなかった解答欄：${Object.entries(tb.no_sapuri_ref).slice(0, 8).map(([k, v]) => `${esc(shortKey(k))} ${v}`).join("、")}</p>` : ""}`
      : '<p class="muted">テキストの知識マップがまだありません。</p>'}

      <h2>予測（参考）</h2>
      <div class="callout warm predict"><b>ここから下は予測です。確実ではありません。</b><br>${esc(R.method || "")}</div>
      ${R.rows.length ? `<section class="panel"><h3 style="margin-top:0">毎回のように出ている単元（今後も出る可能性が高いと考えられる）</h3>
        <div class="list">${R.rows.filter(r => r.of && r.in / r.of >= 0.6).map(r => `<div><span class="grow">${esc(shortKey(r.key))}</span>${bar(r.in, r.of)}<span class="tag">${r.in}/${r.of}回</span></div>`).join("") || '<p class="muted">該当なし</p>'}</div>
        <h3>出たり出なかったりする単元（油断しやすい）</h3>
        <div class="list">${R.rows.filter(r => r.of && r.in / r.of < 0.6).map(r => `<div><span class="grow">${esc(shortKey(r.key))}</span>${bar(r.in, r.of, "alt")}<span class="tag">${r.in}/${r.of}回</span></div>`).join("") || '<p class="muted">該当なし</p>'}</div></section>` : ""}`;
  },
};
