// 文字コード：文字に番号を割り当てる（ASCII・Unicode）、UTF-8 は1〜4バイトの可変長、Shift_JIS との違いと文字化け。
import { createStage, tween } from "../core/stage.js";
import { stat } from "../core/hud.js";
import { char, legend } from "../core/chars.js";
import { simEvent, get, save } from "../core/store.js";
import { missionPanel } from "../ui/mission.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";

export const meta = {
  id: "media-text", title: "文字コード：UTF-8 のバイト数と文字化け", unit: { major: "デジタル化・メディア", middle: "文字のデジタル化" },
  knowledge: ["k-character-code", "k-ascii", "k-unicode", "k-utf8-bytes", "k-mojibake", "k-hexadecimal"], level: 1, threeD: false,
  summary: "コンピュータは文字を番号（文字コード）で扱う。UTF-8 では文字によって1〜4バイトになる。保存したときと違う文字コードで読むと、同じバイト列が別の文字になる（文字化け）。",
};

const TPL = [["0xxxxxxx"], ["110xxxxx", "10xxxxxx"], ["1110xxxx", "10xxxxxx", "10xxxxxx"], ["11110xxx", "10xxxxxx", "10xxxxxx", "10xxxxxx"]];
const CAP = [7, 11, 16, 21];
const RANGE = ["U+0000〜U+007F（ASCII と同じ英数字・記号）", "U+0080〜U+07FF（アクセント付きラテン文字・ギリシャ文字など）", "U+0800〜U+FFFF（ひらがな・カタカナ・漢字の大部分など）", "U+10000〜（絵文字の多くなど）"];
const hex2 = b => b.toString(16).toUpperCase().padStart(2, "0");
const U = cp => "U+" + cp.toString(16).toUpperCase().padStart(4, "0");
const nB = cp => cp < 0x80 ? 1 : cp < 0x800 ? 2 : cp < 0x10000 ? 3 : 4;
const esc = s => s.replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));

// Shift_JIS の符号表を、ブラウザ内蔵の復号器から作る（外部データ不要）
let SJIS = null;
function sjisMap() {
  if (SJIS) return SJIS;
  SJIS = new Map();
  try {
    const dec = new TextDecoder("shift_jis");
    for (let b = 0; b < 0x80; b++) SJIS.set(String.fromCharCode(b), [b]);
    for (let b = 0xA1; b <= 0xDF; b++) { const c = dec.decode(new Uint8Array([b])); if (!SJIS.has(c)) SJIS.set(c, [b]); }
    const leads = [...Array(0x1F).keys()].map(i => 0x81 + i).concat([...Array(0x1D).keys()].map(i => 0xE0 + i));
    for (const l of leads) for (let t = 0x40; t <= 0xFC; t++) { if (t === 0x7F) continue; const c = dec.decode(new Uint8Array([l, t])); if (c.length && c !== "�" && !SJIS.has(c)) SJIS.set(c, [l, t]); }
  } catch { /* 復号器が無い環境 */ }
  return SJIS;
}
const encUTF8 = s => [...new TextEncoder().encode(s)];
function encSJIS(s) { const m = sjisMap(), out = [], miss = []; for (const c of s) { const b = m.get(c); if (b) out.push(...b); else { out.push(0x3F); miss.push(c); } } return { bytes: out, miss }; }
function decode(bytes, enc) { try { return new TextDecoder(enc).decode(new Uint8Array(bytes)); } catch { return "（この環境では復号できません）"; } }

export function mount(el, ctx = {}) {
  const st = { text: "Aあ情😀", sel: 1, enc: "utf-8", dec: "shift_jis" };
  el.innerHTML = `
    <style>
      .mt-tbl{border-collapse:collapse;width:100%;font-size:14px}
      .mt-tbl th,.mt-tbl td{border:1px solid var(--line);padding:6px;text-align:center}
      .mt-tbl tr[data-i]{cursor:pointer}
      .mt-tbl tr.sel td{background:var(--accent-soft)}
      .mt-tbl td.ch{font-size:20px}
      .mt-wrap{overflow-x:auto}
      .mt-bits{font-family:var(--mono);font-size:16px;line-height:2;word-break:break-all}
      .mt-bits .p{color:var(--ink2)}
      .mt-bits .x{background:var(--hl);color:var(--ink);border-radius:3px;padding:0 1px;font-weight:700}
      .mt-bits .byte{display:inline-block;border:1px solid var(--line);border-radius:6px;padding:0 6px;margin:2px}
      .mt-bytes{display:flex;flex-wrap:wrap;gap:4px;font-family:var(--mono)}
      .mt-bytes span{border:1px solid var(--line);border-radius:6px;padding:4px 7px;background:var(--surface2)}
      .mt-out{font-size:22px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--surface);min-height:1.6em;word-break:break-all}
      .mt-seg button{min-height:44px}
      .mt-step{opacity:.25}.mt-step.on{opacity:1}
    </style>
    <div class="eyebrow">体験 · 文字のデジタル化</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ================= 1. 文字 → 番号 → バイト =================
  const P1 = document.createElement("div"); P1.className = "panel"; left.appendChild(P1);
  P1.innerHTML = `<label class="field">文字を入力（20文字まで）<input type="text" maxlength="20" value="${esc(st.text)}" data-k="text" style="width:100%;font-size:18px"></label>
    <div class="row" style="margin:4px 0">${["A", "あ", "情", "é", "😀"].map(c => `<button class="btn sm ghost" style="min-height:44px;min-width:44px" data-add="${c}">${c}</button>`).join("")}<button class="btn sm plain" style="min-height:44px" data-add="">消す</button></div>
    <div class="mt-wrap"><table class="mt-tbl" data-o="tbl"></table></div>
    <div class="callout" data-o="sum" style="margin-top:8px"></div>`;
  const out1 = k => P1.querySelector(`[data-o="${k}"]`);
  const chars = () => [...st.text];
  function paintTable() {
    const cs = chars(); const m = sjisMap();
    out1("tbl").innerHTML = `<tr><th>文字</th><th>Unicode の番号</th><th>UTF-8</th><th>Shift_JIS</th><th>ASCII</th></tr>` + cs.map((c, i) => {
      const cp = c.codePointAt(0), u = encUTF8(c), s = m.get(c);
      return `<tr data-i="${i}" class="${i === st.sel ? "sel" : ""}"><td class="ch">${esc(c === " " ? "␣" : c)}</td><td class="mono">${U(cp)}</td>
        <td class="mono"><b>${u.length}バイト</b><br>${u.map(hex2).join(" ")}</td>
        <td class="mono">${s ? `<b>${s.length}バイト</b><br>${s.map(hex2).join(" ")}` : '<span class="muted">表せない</span>'}</td>
        <td class="mono">${cp < 0x80 ? `${hex2(cp)}<br>${cp.toString(2).padStart(7, "0")}（7ビット）` : '<span class="muted">表せない</span>'}</td></tr>`;
    }).join("");
    const u = encUTF8(st.text).length, s = encSJIS(st.text);
    stat("文字数", cs.length + " 字"); stat("UTF-8", `${u} B（${u * 8} bit）`); stat("Shift_JIS", s.bytes.length + " B"); stat("Shift_JIS に無い文字", s.miss.length + " 字");
    out1("sum").innerHTML = `合計：UTF-8 で <b>${u}バイト</b>（${u * 8}ビット）／ Shift_JIS で <b>${s.bytes.length}バイト</b>${s.miss.length ? `（${s.miss.map(esc).join("")} は Shift_JIS に無い文字なので「?」1バイトに置き換えて数えた）` : ""}<br>
      <span class="muted" style="font-size:13px">表の行をタップすると、その文字が UTF-8 のバイト列になる手順を下で観察できます。</span>`;
  }
  P1.addEventListener("input", e => { if (e.target.dataset.k === "text") { st.text = e.target.value; st.sel = Math.min(st.sel, Math.max(0, chars().length - 1)); refresh(); simEvent(meta.id, "operate", { k: "text" }); } });
  P1.addEventListener("click", e => {
    const add = e.target.closest("[data-add]"); const tr = e.target.closest("tr[data-i]");
    if (add) { const inp = P1.querySelector('[data-k="text"]'); const v = add.dataset.add; st.text = v ? ([...st.text].length < 20 ? st.text + v : st.text) : ""; inp.value = st.text; st.sel = Math.max(0, chars().length - 1); refresh(); simEvent(meta.id, "operate", { k: "add" }); }
    if (tr) { st.sel = +tr.dataset.i; refresh(); simEvent(meta.id, "operate", { k: "sel" }); opA(); }
  });

  // ================= 2. UTF-8 に詰める手順（stage） =================
  const P2 = document.createElement("div"); P2.className = "panel"; left.appendChild(P2);
  P2.innerHTML = `<div class="eyebrow">UTF-8 にする手順（選んだ文字）</div>
    <div class="row" style="align-items:flex-start;flex-wrap:nowrap"><div data-o="who"></div><div style="flex:1;min-width:0" data-o="steps"></div></div>
    <div class="obs2"></div>`;
  const out2 = k => P2.querySelector(`[data-o="${k}"]`);
  const enc = char("runner", { size: 48, title: "符号化係" }); out2("who").appendChild(enc);
  let phase = 4;
  function paintSteps() {
    const c = chars()[st.sel];
    if (!c) { out2("steps").innerHTML = '<span class="muted">文字を入力してください。</span>'; return; }
    const cp = c.codePointAt(0), n = nB(cp), cap = CAP[n - 1], bits = cp.toString(2).padStart(cap, "0"), u = encUTF8(c);
    let k = 0; const filled = TPL[n - 1].map(t => [...t].map(ch => ch === "x" ? `<span class="x">${bits[k++]}</span>` : `<span class="p">${ch}</span>`).join(""));
    const raw = cp.toString(2);
    stat("選んだ文字", `${c}（${U(cp)}・${n} B）`); stat("符号化の手順", phase + "/5");
    out2("steps").innerHTML = `
      <div class="mt-step ${phase >= 1 ? "on" : ""}">① 文字「${esc(c)}」の番号を調べる：<b class="mono">${U(cp)}</b>（10進数で ${cp.toLocaleString()}）</div>
      <div class="mt-step ${phase >= 2 ? "on" : ""}">② 番号を2進数にする：<span class="mt-bits">${raw}</span>（${raw.length}桁）</div>
      <div class="mt-step ${phase >= 3 ? "on" : ""}">③ 番号の範囲で型を決める：${RANGE[n - 1]} → <b>${n}バイト</b>の型（中身を入れる x が ${cap}個）<br><span class="mt-bits">${TPL[n - 1].map(t => `<span class="byte">${t}</span>`).join("")}</span></div>
      <div class="mt-step ${phase >= 4 ? "on" : ""}">④ 2進数（先頭を0で埋めて${cap}桁：<span class="mono">${bits}</span>）を x に順に詰める<br><span class="mt-bits">${filled.map(f => `<span class="byte">${f}</span>`).join("")}</span></div>
      <div class="mt-step ${phase >= 5 ? "on" : ""}">⑤ 16進数で書くと：<b class="mono" style="font-size:18px">${u.map(hex2).join(" ")}</b>（${n}バイト ＝ ${n * 8}ビット）</div>`;
  }
  const stage2 = createStage(P2.querySelector(".obs2"), { reset() { phase = 0; paintSteps(); }, steps: [] });
  function steps2() {
    const L = ["文字の番号（Unicode）を調べる", "番号を2進数にする", "番号の大きさから、何バイトの型を使うか決める", "型の x に2進数を詰める", "できたバイト列を16進数で表す"];
    return L.map((label, i) => ({ label: `${i + 1}/5 ${label}`, run: async () => { phase = i + 1; paintSteps(); await tween(250, p => enc.style.transform = `translateY(${-Math.sin(p * Math.PI) * 6}px)`, stage2); }, snap: () => { phase = i + 1; paintSteps(); } }));
  }
  const leg = legend(["runner"]); leg.querySelector("span").innerHTML = "<b>符号化係</b> … 文字の番号を、UTF-8 の決まり（型）に従って0と1のバイト列にする処理を表す"; P2.appendChild(leg);
  note(P2, "Unicode は世界中の文字に番号を割り当てた規格で、UTF-8 はその番号をバイト列にする方式の一つです（ほかに UTF-16 などもあります）。Shift_JIS は日本で使われてきた別の文字コードで、同じ文字でもバイト列が違います。ここでの Shift_JIS の表は、ブラウザに内蔵された変換を使って作っています。");

  // ================= 3. 文字化け =================
  const P3 = document.createElement("div"); P3.className = "panel"; P3.style.display = "none"; left.appendChild(P3);
  P3.innerHTML = `<div class="eyebrow">文字化けの実験：保存した文字コードと、開く文字コード</div>
    <label class="field">送る文章<input type="text" maxlength="30" value="情報のテスト" data-k="msg" style="width:100%;font-size:18px"></label>
    <div class="row"><span>保存（符号化）：</span><div class="seg mt-seg" data-g="enc"><button data-v="utf-8" aria-pressed="true">UTF-8</button><button data-v="shift_jis" aria-pressed="false">Shift_JIS</button></div></div>
    <div class="mt-bytes" data-o="bytes" style="margin:8px 0"></div>
    <div class="row"><span>開く（復号）：</span><div class="seg mt-seg" data-g="dec"><button data-v="utf-8" aria-pressed="false">UTF-8</button><button data-v="shift_jis" aria-pressed="true">Shift_JIS</button><button data-v="euc-jp" aria-pressed="false">EUC-JP</button></div></div>
    <div class="mt-out" data-o="res" style="margin-top:8px" aria-live="polite"></div>
    <p data-o="why" style="font-size:14px"></p>`;
  const out3 = k => P3.querySelector(`[data-o="${k}"]`);
  let msg = "情報のテスト";
  function paintMoji() {
    const bytes = st.enc === "utf-8" ? encUTF8(msg) : encSJIS(msg).bytes;
    out3("bytes").innerHTML = bytes.map(b => `<span>${hex2(b)}</span>`).join("") + `<span style="background:none;border:0">← ${bytes.length}バイト</span>`;
    const r = decode(bytes, st.dec), ok = r === msg;
    out3("res").textContent = r;
    stat("文字化け実験", `${bytes.length} B → ${ok ? "正しく表示" : "文字化け"}`);
    out3("res").style.borderColor = ok ? "var(--ok)" : "var(--ng)";
    out3("why").innerHTML = ok ? `<b style="color:var(--ok)">正しく表示された。</b>${st.enc !== st.dec ? "（違う文字コードでも、ASCII の範囲の英数字はどちらも同じ番号なので化けない）" : "保存と同じ文字コードで読んだので、元の文字に戻る。"}`
      : `<b style="color:var(--ng)">文字化け！</b> 同じバイト列を、${st.enc === "utf-8" ? "UTF-8" : "Shift_JIS"} とは違う決まり（${{ "utf-8": "UTF-8", shift_jis: "Shift_JIS", "euc-jp": "EUC-JP" }[st.dec]}）で区切って番号を読んだため、別の文字が対応した（� は「その決まりでは文字にならない並び」）。`;
  }
  P3.addEventListener("input", e => { if (e.target.dataset.k === "msg") { msg = e.target.value; paintMoji(); simEvent(meta.id, "operate", { k: "msg" }); } });
  P3.addEventListener("click", e => {
    const b = e.target.closest("[data-v]"); if (!b) return; const g = b.parentElement.dataset.g;
    st[g] = b.dataset.v; b.parentElement.querySelectorAll("[data-v]").forEach(x => x.setAttribute("aria-pressed", x === b)); paintMoji(); simEvent(meta.id, "operate", { k: g, v: st[g] });
  });
  note(P3, "文字化けは、文字の形（フォント）ではなく、バイト列を文字の番号として読むときの決まり（文字コード）が違うことで起こります。Shift_JIS に無い文字（絵文字など）は「?」に置き換えて保存しています。");

  // ================= ミッション（条件変更の段階で出す） =================
  const msHost = document.createElement("div"); msHost.hidden = true; left.appendChild(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "fit", title: "ぴったり13バイト", goal: "上の入力欄の文字を<b>ちょうど5文字</b>・UTF-8で<b>ちょうど13バイト</b>にする。ただし<b>バイト数の違う文字を3種類以上</b>（例 1・3・4バイト）まぜること（ずれ1バイトごとに−20点、2回目から1回ごとに−10点）。", stars: [60, 80, 100] },
    { id: "read", title: "バイト列を読み解け", goal: "UTF-8のバイト列だけを見て、それぞれ<b>何文字か</b>答える。先頭バイトの形（0…／110…／1110…／11110…、続きは10…）で区切ろう。答えるたびに新しい問題（4問の正解数で採点）。", stars: [50, 75, 100] },
  ]);
  const mc = document.createElement("div"); mc.className = "panel"; msHost.appendChild(mc);
  const POOL = ["A", "z", "7", "!", "é", "ß", "α", "Ж", "あ", "情", "報", "カ", "😀", "🎉", "🍣"];
  let quiz = [];
  const newQuiz = () => { quiz = Array.from({ length: 4 }, () => { const n = 3 + Math.floor(Math.random() * 6); return Array.from({ length: n }, () => POOL[Math.floor(Math.random() * POOL.length)]).join(""); }); };
  const tryN = mid => { const g = get().game; g.tries = g.tries || {}; const k = meta.id + "|" + mid; g.tries[k] = (g.tries[k] || 0) + 1; save(); return g.tries[k]; };
  function paintMc(graded) {
    mc.innerHTML = `<div class="callout" data-m="live" style="font-size:13.5px"></div>
      <div class="row"><button class="btn sm" data-m="fit" style="min-height:44px">今の文字で「13バイト」に提出</button></div><hr>
      <div style="font-size:14px"><b>バイト列を読み解け</b>（16進数）</div>
      ${quiz.map((q, i) => { const b = encUTF8(q), ok = graded && +graded[i] === [...q].length;
        return `<div style="margin:6px 0"><div class="mt-bytes">${b.map(x => `<span>${hex2(x)}</span>`).join("")}</div>
          <label class="row" style="gap:6px;margin-top:4px">→ <input type="number" min="1" max="40" data-q="${i}" style="width:5em;min-height:40px" ${graded ? `value="${graded[i]}" disabled` : ""}> 文字
          ${graded ? `<span class="tag ${ok ? "ok" : "ng"}">${ok ? "正解" : "正解は" + [...q].length + "文字"}</span> <span>${esc(q)}</span>` : ""}</label></div>`; }).join("")}
      <div class="row"><button class="btn sm ghost" data-m="${graded ? "next" : "read"}" style="min-height:44px">${graded ? "新しい問題" : "答え合わせ"}</button></div>`;
    msLive();
  }
  function msLive() {
    const L = mc.querySelector('[data-m="live"]'); if (!L) return;
    const cs = chars(), kinds = new Set(cs.map(c => nB(c.codePointAt(0)))).size;
    L.innerHTML = `いまの文字：<b class="mono">${cs.length}</b>文字・UTF-8 <b class="mono">${encUTF8(st.text).length}</b>バイト・バイト数の種類 <b class="mono">${kinds}</b>`;
  }
  mc.addEventListener("click", e => {
    const m = e.target.closest("[data-m]")?.dataset.m;
    if (m === "fit") {
      const n = tryN(m), cs = chars(), by = encUTF8(st.text).length, kinds = new Set(cs.map(c => nB(c.codePointAt(0)))).size, ok = cs.length === 5 && kinds >= 3;
      MS.report("fit", ok ? 100 - 20 * Math.abs(by - 13) - 10 * (n - 1) : 0, ok ? `「${esc(st.text)}」＝${cs.map(c => nB(c.codePointAt(0))).join("＋")}＝${by}バイト（${n}回目）` : cs.length !== 5 ? `${cs.length}文字（5文字にする）` : `バイト数の種類が${kinds}（3種類以上にする）`);
    }
    if (m === "read") {
      const ans = quiz.map((_, i) => mc.querySelector(`[data-q="${i}"]`).value);
      if (ans.some(a => a === "")) { mc.querySelector('[data-m="read"]').textContent = "全部に答えてから答え合わせ"; return; }
      const c = quiz.filter((q, i) => +ans[i] === [...q].length).length;
      paintMc(ans); MS.report("read", c * 25, `${c}/4問正解`);
    }
    if (m === "next") { newQuiz(); paintMc(); }
    if (m) simEvent(meta.id, "operate", { k: "mission", v: m });
  });
  newQuiz(); paintMc();

  function refresh() { paintTable(); stage2.setSteps(steps2()); phase = 5; paintSteps(); msLive(); }

  // ================= 学習サイクル =================
  const flow = document.createElement("div"); right.appendChild(flow);
  let cycIdx = 0;
  function opA() { if (cycIdx === 1) { cyc.set(2); cycIdx = 2; } }
  (async () => {
    guide(flow, "まず予測。UTF-8 では、どの文字も同じバイト数になる？", "think");
    const PR = { simId: meta.id, type: "predict", q: "UTF-8 で、半角の「A」とひらがなの「あ」はそれぞれ何バイト？",
      choices: ["どちらも1バイト", "どちらも2バイト", "A は1バイト、あ は3バイト", "A は2バイト、あ は1バイト"], answer: 2, k: ["k-utf8-bytes"] };
    await ask(flow, PR);
    cyc.set(1); cycIdx = 1;
    guide(flow, "左の表で「A」「あ」の行をタップし、▶ で UTF-8 にする手順を1つずつ見よう。好きな文字を入力してもよい。");
    await waitPlay(stage2); cyc.set(3); cycIdx = 3;
    revealPredict(flow, PR, "UTF-8 は可変長。A（U+0041）は ASCII と同じ1バイト、あ（U+3042）は番号が大きいので3バイトの型を使う。");
    await ask(flow, { simId: meta.id, type: "reason", q: "「あ」（U+3042、2進数で 11000001000010 の14桁）が2バイトではなく3バイトになるのはなぜ？",
      choices: ["ひらがなは必ず全角2バイトと決まっているから", "2バイトの型には番号を入れる場所（x）が11個しかなく、14桁の番号が入りきらないから", "UTF-8 は全部の文字を3バイトにするから", "フォントが大きいから"], answer: 1,
      why: "UTF-8 の2バイトの型 110xxxxx 10xxxxxx は x が11個（U+07FF まで）。14桁の番号は入らないので、x が16個ある3バイトの型 1110xxxx 10xxxxxx 10xxxxxx を使う。先頭の 1110 や 10 は「何バイトの文字か・続きのバイトか」を示す目印。", k: ["k-utf8-bytes"] });
    cyc.set(4); cycIdx = 4;
    P3.style.display = ""; paintMoji();
    guide(flow, "左下の「文字化けの実験」で、保存と開く文字コードを変えてみよう。");
    await ask(flow, { simId: meta.id, type: "explain", q: "UTF-8 で保存した文章を Shift_JIS として開くと文字化けする理由として最も適切なのは？",
      choices: ["フォントが Shift_JIS に対応していないから", "保存したときとは違う決まりでバイト列を区切って番号を読むので、別の文字が対応してしまうから", "データの一部が通信中に消えたから", "UTF-8 は非可逆圧縮だから"], answer: 1,
      why: "バイト列そのものは同じでも、文字コード体系ごとに「どのバイト列がどの文字か」の対応が違う。保存時と違う体系で読むと別の文字になる（文字化け）。", k: ["k-mojibake"] });
    cyc.set(5); cycIdx = 5;
    msHost.hidden = false;
    guide(flow, "条件変更：送る文章を英数字だけ（例 Hello 123）にして、同じ実験をしてみよう。");
    await ask(flow, { simId: meta.id, type: "reason", q: "英数字だけの「Hello 123」を UTF-8 で保存し、Shift_JIS で開くとどうなる？",
      choices: ["正しく表示される", "すべて文字化けする", "半分だけ文字化けする", "何も表示されない"], answer: 0,
      why: "ASCII の範囲の英数字・記号は、UTF-8 でも Shift_JIS でも同じ1バイトの番号になっている。だから英数字だけなら文字化けしない（化けるのは日本語などの部分）。", k: ["k-ascii", "k-mojibake"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-character-code">文字コードの問題</a><a class="btn sm ghost" href="#/practice/k/k-mojibake">文字化けの問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    await ask(flow, { simId: meta.id, type: "apply", q: "「ABCあいう」を UTF-8 で保存すると何バイト？（左の表に入力して確かめてよい）",
      choices: ["6バイト", "9バイト", "12バイト", "18バイト"], answer: 2,
      why: "A・B・C は1バイトずつで3バイト、あ・い・う は3バイトずつで9バイト。合計12バイト。②は日本語を2バイト（Shift_JIS の場合）と考えた値。", k: ["k-utf8-bytes"] });
    await ask(flow, { simId: meta.id, type: "apply", q: "ASCII は1文字を7ビットで表す。表せる文字（制御文字を含む）は最大何種類？",
      choices: ["7種類", "128種類", "256種類", "65,536種類"], answer: 1,
      why: "7ビットで表せるのは 2⁷＝128通り。日本語の文字は入らないので、日本語には別の文字コード（Shift_JIS や Unicode）が必要になる。", k: ["k-ascii"] });
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  refresh();
  return { destroy() { stage2.destroy(); } };
}
function waitPlay(stage) { return new Promise(res => { const t = setInterval(() => { if (!document.body.contains(stage.el)) { clearInterval(t); return; } if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(t); res(); } }, 300); }); }

/* knowledge ids:
 k-character-code 文字コード：文字に割り当てた番号
 k-ascii          ASCII：英数字・記号を7ビット（128種類）で表す ※新規id
 k-unicode        Unicode：世界の文字に番号を付けた規格。UTF-8 はその符号化方式
 k-utf8-bytes     UTF-8 は1〜4バイトの可変長（英数字1、日本語の多く3、絵文字の多く4） ※新規id
 k-mojibake       文字化け：保存時と違う文字コードで読むと別の文字になる
 k-hexadecimal    16進数でバイト列を表す
*/
