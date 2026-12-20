// 共通テスト用プログラム表記（DNCL）のインタプリタ。シミュ本体ではない（#/sim/_dncl は開けない）。
// 根拠: 大学入試センター「試作問題『情報』の概要」5. 共通テスト用プログラム表記の例示（extracted/text/shisaku_gaiyo.txt p18-19）
//   変数名=英字で始まる英数字と_／配列名は先頭大文字・添字は0から（問題文で別指定あり得る）／文字列は " で囲み + で連結
//   代入 kosu = 3 , kingaku = 300（1行に複数可）／ Data = [10,20,30] ／ 「Tokutenのすべての値を0にする」／ x =【外部からの入力】
//   算術 + - * / ， 商 ÷ ， 余り % ， べき乗 ** ／ 比較 == != > < >= <= ／ 論理 and or not
//   関数 要素数(Data)，整数(乱数()*6)+1，表示する(…)（カンマ区切りで連結）／ 制御 もし〜ならば: そうでなくもし〜ならば: そうでなければ:
//   x を0から9まで1ずつ増やしながら繰り返す:（減らしながら も）／ n < 10 の間繰り返す: ／ ｜と⎿で制御範囲（⎿は終わり）／ # 以降はコメント
// 本試・追試（2025）の図も同じ書き方（= で代入，== で比較，配列は [..]）。
// 追加の許容: ｜⎿ の代わりに字下げ、× ・ − ・ ≦ ≧ ≠ ・ 全角記号、かつ/または/でない（旧表記）。
// 処理系の決め事（表記の例示に定めが無いもの）:
//   ・「〜から〜まで」の終わりの値と増分は繰り返しの最初に1回だけ計算する。
//   ・繰り返しの行は「変数を更新→続けるか判定」を1回の実行として記録する（最初は「初期値を入れて判定」）。
//   ・÷ と % は 小数点以下切り捨て の商とその余り（負の数は問題文の指示に従うこと。教材では正の数だけ扱う）。
//   ・and/or は左から評価し、結果が決まれば右側は評価しない。

export class DnclError extends Error { constructor(msg, line) { super(msg); this.line = line; } }

const KW_LINE = /^\s*[（(]\s*\d+\s*[)）]\s?/; // (01) 行番号
const BAR = /[｜|⎿└┗┃│]/;
const FW = { "＝": "=", "＜": "<", "＞": ">", "≦": "<=", "≧": ">=", "≤": "<=", "≥": ">=", "≠": "!=", "×": "*", "＊": "*", "−": "-", "－": "-", "–": "-", "＋": "+", "（": "(", "）": ")", "［": "[", "］": "]", "，": ",", "、": ",", "：": ":", "％": "%", "／": "/", "”": "\"", "“": "\"", "＂": "\"", "　": " " };
const toHalf = c => FW[c] ?? (c >= "０" && c <= "９" ? String.fromCharCode(c.charCodeAt(0) - 0xFEE0) : c);

/** 文字列リテラルの外側だけ全角→半角、コメント除去。{code, comment} */
function normalize(s) {
  let out = "", inStr = false, comment = "";
  for (let i = 0; i < s.length; i++) {
    let c = s[i];
    if (!inStr && (c === "”" || c === "“" || c === "＂")) c = "\"";
    if (c === "\"") { inStr = !inStr; out += c; continue; }
    if (inStr) { out += c; continue; }
    if (c === "#" || c === "＃") { comment = s.slice(i + 1).trim(); break; }
    out += toHalf(c);
  }
  return { code: out.replace(/\s+/g, " ").trim(), comment };
}

// ------------------------------------------------------------------ 字句・構文（式）
const JP = /[぀-ヿ㐀-鿿々ー]/;
function tokenize(src, line) {
  const T = []; let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === " ") { i++; continue; }
    if (c === "【") { const j = src.indexOf("】", i); if (j < 0) throw new DnclError("【 に対応する 】がありません", line); T.push({ t: "input", v: src.slice(i, j + 1), p: i }); i = j + 1; continue; }
    if (/\d/.test(c) || (c === "." && /\d/.test(src[i + 1]))) { const m = /^\d*\.?\d+(?:\.\d+)?/.exec(src.slice(i)); T.push({ t: "num", v: parseFloat(m[0]), p: i }); i += m[0].length; continue; }
    if (c === "\"") { const j = src.indexOf("\"", i + 1); if (j < 0) throw new DnclError("文字列の \" が閉じていません", line); T.push({ t: "str", v: src.slice(i + 1, j), p: i }); i = j + 1; continue; }
    if (/[A-Za-z_]/.test(c)) { const m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(src.slice(i)); const w = m[0]; T.push({ t: ["and", "or", "not"].includes(w) ? "op" : "id", v: w, p: i }); i += w.length; continue; }
    if (JP.test(c)) {
      let j = i; while (j < src.length && JP.test(src[j])) j++;
      let w = src.slice(i, j);
      // 「かつ」「または」「でない」は演算子。単語の途中に付いていても分ける（例: 偽でない は無いが x>3かつ…）
      const parts = w.split(/(かつ|または|でない)/).filter(Boolean);
      parts.forEach(pw => T.push(["かつ", "または", "でない"].includes(pw) ? { t: "op", v: { "かつ": "and", "または": "or", "でない": "post-not" }[pw], p: i } : { t: "id", v: pw, p: i }));
      i = j; continue;
    }
    const two = src.slice(i, i + 2);
    if (["**", "==", "!=", "<=", ">=", "=<", "=>"].includes(two)) { T.push({ t: "op", v: two === "=<" ? "<=" : two === "=>" ? ">=" : two, p: i }); i += 2; continue; }
    if ("+-*/÷%<>()[],=".includes(c)) { T.push({ t: "op", v: c, p: i }); i++; continue; }
    throw new DnclError(`使えない文字「${c}」があります`, line);
  }
  return T;
}

let NID = 0;
function parseExpr(src, line) {
  const T = tokenize(src, line); let k = 0;
  const peek = () => T[k], is = v => T[k] && T[k].t === "op" && T[k].v === v;
  const eat = v => { if (!is(v)) throw new DnclError(`「${v}」が必要です（${src}）`, line); k++; };
  const node = (o, from) => { o.id = ++NID; o.hasIdx = o.t === "idx" || [o.l, o.r, o.e, ...(o.args || []), ...(o.items || []), ...(o.idx || [])].some(x => x && x.hasIdx); return o; };
  function or() { let l = and(); while (is("or")) { k++; l = node({ t: "bin", op: "or", l, r: and() }); } return l; }
  function and() { let l = not(); while (is("and")) { k++; l = node({ t: "bin", op: "and", l, r: not() }); } return l; }
  function not() { if (is("not")) { k++; return node({ t: "not", e: not() }); } let e = cmp(); while (is("post-not")) { k++; e = node({ t: "not", e }); } return e; }
  function cmp() { let l = add(); const ops = ["==", "!=", "<", ">", "<=", ">="]; if (T[k] && T[k].t === "op" && ops.includes(T[k].v)) { const op = T[k++].v; l = node({ t: "bin", op, l, r: add() }); if (T[k] && T[k].t === "op" && ops.includes(T[k].v)) throw new DnclError("比較を続けて書けません（and でつなぐ）", line); } return l; }
  function add() { let l = mul(); while (is("+") || is("-")) { const op = T[k++].v; l = node({ t: "bin", op, l, r: mul() }); } return l; }
  function mul() { let l = unary(); while (is("*") || is("/") || is("÷") || is("%")) { const op = T[k++].v; l = node({ t: "bin", op, l, r: unary() }); } return l; }
  function unary() { if (is("-")) { k++; return node({ t: "neg", e: unary() }); } if (is("+")) { k++; return unary(); } return pow(); }
  function pow() { const b = postfix(); if (is("**")) { k++; return node({ t: "bin", op: "**", l: b, r: unary() }); } return b; }
  function postfix() {
    let e = primary();
    while (is("[")) {
      if (e.t !== "var" && e.t !== "idx") throw new DnclError("[ ] は配列名の後ろに書きます", line);
      k++; const idx = [or()]; while (is(",")) { k++; idx.push(or()); } eat("]");
      e = node({ t: "idx", target: e, idx, name: e.t === "var" ? e.name : e.name });
    }
    return e;
  }
  function primary() {
    const t = peek(); if (!t) throw new DnclError(`式が途中で終わっています（${src}）`, line);
    if (t.t === "num") { k++; return node({ t: "num", v: t.v }); }
    if (t.t === "str") { k++; return node({ t: "str", v: t.v }); }
    if (t.t === "input") { k++; return node({ t: "input", v: t.v }); }
    if (t.t === "id") {
      k++;
      if (is("(")) { k++; const args = []; if (!is(")")) { args.push(or()); while (is(",")) { k++; args.push(or()); } } eat(")"); return node({ t: "call", name: t.v, args }); }
      if (!/^[A-Za-z_]/.test(t.v)) throw new DnclError(`「${t.v}」は変数名に使えません（変数名は英字で始める）`, line);
      return node({ t: "var", name: t.v });
    }
    if (is("(")) { k++; const e = or(); eat(")"); return e; }
    if (is("[")) { k++; const items = []; if (!is("]")) { items.push(or()); while (is(",")) { k++; items.push(or()); } } eat("]"); return node({ t: "list", items }); }
    throw new DnclError(`「${t.v}」の位置がおかしいです（${src}）`, line);
  }
  const e = or();
  if (k < T.length) throw new DnclError(`「${T[k].v === "post-not" ? "でない" : T[k].v}」の位置がおかしいです（${src}）`, line);
  return e;
}

/** トップレベルの区切り文字で分割（括弧・文字列の中は無視） */
function splitTop(s, ch) {
  const out = []; let d = 0, inS = false, cur = "";
  for (const c of s) {
    if (c === "\"") inS = !inS;
    if (!inS) { if ("([".includes(c)) d++; if (")]".includes(c)) d--; }
    if (!inS && d === 0 && c === ch) { out.push(cur); cur = ""; } else cur += c;
  }
  out.push(cur); return out;
}
/** 代入の = の位置（== != <= >= を除く）。無ければ -1 */
function assignPos(s) {
  let d = 0, inS = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "\"") inS = !inS;
    if (inS) continue;
    if ("([".includes(c)) d++; if (")]".includes(c)) d--;
    if (d === 0 && c === "=" && s[i + 1] !== "=" && !"=!<>".includes(s[i - 1] || "")) return i;
  }
  return -1;
}

// ------------------------------------------------------------------ 文と字下げ
/**
 * parse(text) → { lines:[{depth, code, comment, raw, kind}], body:[stmt] }
 * 行番号はプログラム中の空でない行を上から (01)(02)… と数える（表示と同じ）。
 */
export function parse(text) {
  NID = 0;
  const rawLines = String(text).replace(/\r/g, "").split("\n");
  const L = [];
  const useBars = rawLines.some(r => BAR.test((r.replace(KW_LINE, "").match(/^[\s　｜|⎿└┗┃│]*/) || [""])[0]));
  const stack = [0];
  let prevOpens = false;
  rawLines.forEach((raw0, ri) => {
    const raw = raw0.replace(KW_LINE, "");
    const lead = (raw.match(/^[\s　｜|⎿└┗┃│]*/) || [""])[0];
    const rest = raw.slice(lead.length);
    const { code, comment } = normalize(rest);
    if (!code) { if (comment && L.length >= 0) L.push({ depth: L.length ? L[L.length - 1].depth : 0, code: "", comment, raw: raw0, onlyComment: true, src: ri }); return; }
    let depth;
    const n = L.filter(x => !x.onlyComment).length;
    if (useBars) depth = [...lead].filter(c => BAR.test(c)).length;
    else {
      const w = [...lead].reduce((a, c) => a + (c === "\t" ? 4 : c === "　" ? 2 : 1), 0);
      if (w > stack[stack.length - 1]) { if (!prevOpens) throw new DnclError("字下げが多すぎます（前の行が「:」で終わる制御文ではありません）", n); stack.push(w); }
      else { while (w < stack[stack.length - 1]) stack.pop(); if (w !== stack[stack.length - 1]) throw new DnclError("字下げの幅がそろっていません", n); }
      depth = stack.length - 1;
    }
    prevOpens = /:$/.test(code) || /(ならば|そうでなければ|繰り返す)$/.test(code);
    L.push({ depth, code, comment, raw: raw0, src: ri });
  });
  // コメントだけの行は直後の行に付ける（表示用）
  const lines = []; let pend = [];
  L.forEach(x => { if (x.onlyComment) pend.push(x.comment); else { x.pre = pend; pend = []; lines.push(x); } });
  if (!lines.length) throw new DnclError("プログラムが空です", 0);
  lines.forEach((x, i) => { x.n = i; x.st = parseStmt(x.code, i); x.kind = x.st.t; });
  let p = 0;
  function block(depth) {
    const out = [];
    while (p < lines.length) {
      const x = lines[p];
      if (x.depth < depth) break;
      if (x.depth > depth) throw new DnclError("字下げ（｜）が多すぎます。直前の行は制御文ではありません", x.n);
      const s = x.st; p++;
      if (s.t === "elif" || s.t === "else") {
        const prev = out[out.length - 1];
        if (!prev || prev.t !== "if" || prev.elseBody) throw new DnclError(`「${s.t === "elif" ? "そうでなくもし" : "そうでなければ"}」の前に対応する「もし」がありません`, x.n);
        const body = sub(x, depth);
        if (s.t === "elif") prev.elifs.push({ cond: s.cond, line: x.n, body }); else { prev.elseBody = body; prev.elseLine = x.n; }
        continue;
      }
      if (s.t === "if" || s.t === "for" || s.t === "while") { s.body = sub(x, depth); if (s.t === "if") s.elifs = []; }
      out.push(s);
    }
    return out;
  }
  function sub(x, depth) {
    if (p >= lines.length || lines[p].depth !== depth + 1) throw new DnclError("制御文の中身（｜で字下げした行）がありません", x.n);
    return block(depth + 1);
  }
  const body = block(0);
  if (p < lines.length) throw new DnclError("字下げがおかしい行があります", lines[p].n);
  return { lines, body };
}

function parseStmt(code, line) {
  let m;
  const c = code.replace(/\s*:$/, "");
  if ((m = /^そうでなくもし\s*(.+?)\s*ならば$/.exec(c))) return { t: "elif", cond: parseExpr(m[1], line), line };
  if ((m = /^もし\s*(.+?)\s*ならば$/.exec(c))) return { t: "if", cond: parseExpr(m[1], line), line };
  if (/^そうでなければ$/.test(c)) return { t: "else", line };
  if ((m = /^([A-Za-z_]\w*)\s*を\s*(.+?)\s*から\s*(.+?)\s*まで\s*(.+?)\s*ずつ\s*(増や|減ら)しながら\s*繰り返す$/.exec(c)))
    return { t: "for", v: m[1], a: parseExpr(m[2], line), b: parseExpr(m[3], line), c: parseExpr(m[4], line), down: m[5] === "減ら", line };
  if ((m = /^(.+?)\s*の間\s*繰り返す$/.exec(c))) return { t: "while", cond: parseExpr(m[1], line), line };
  if ((m = /^([A-Za-z_]\w*)\s*の\s*すべての\s*(?:値|要素)\s*を\s*(.+?)\s*にする$/.exec(c))) return { t: "fill", name: m[1], e: parseExpr(m[2], line), line };
  if (/繰り返す$|ならば$/.test(c)) throw new DnclError("制御文の書き方が違います（例: i を 0 から 9 まで 1 ずつ増やしながら繰り返す:）", line);
  const parts = splitTop(code, ",");
  if (parts.every(s => assignPos(s) > 0)) {
    return { t: "assign", items: parts.map(s => { const q = assignPos(s); const lhs = parseExpr(s.slice(0, q).trim(), line); if (lhs.t !== "var" && lhs.t !== "idx") throw new DnclError("= の左側には変数か配列の要素を書きます", line); return { lhs, rhs: parseExpr(s.slice(q + 1).trim(), line) }; }), line };
  }
  if (assignPos(code) > 0) throw new DnclError("代入の書き方が違います", line);
  const e = parseExpr(code, line);
  if (e.t !== "call") throw new DnclError("この行は命令になっていません（代入か関数の呼び出しを書く）", line);
  return { t: "call", e, line };
}

// ------------------------------------------------------------------ 値
export const clone = v => Array.isArray(v) ? v.map(clone) : v;
export function fmt(v, q = false) {
  if (v === undefined || v === null) return "";
  if (typeof v === "number") return Number.isInteger(v) ? String(v) : String(parseFloat(v.toPrecision(12)));
  if (typeof v === "boolean") return v ? "真" : "偽";
  if (Array.isArray(v)) return "[" + v.map(x => fmt(x, true)).join(", ") + "]";
  return q ? `"${v}"` : String(v);
}
const isNum = v => typeof v === "number";

// ------------------------------------------------------------------ 実行
/**
 * run(prog, {env, inputs, seed, maxEvents, funcs}) → { events, outputs, error, env }
 * events[k] = { line, kind, cond, text, msg, reads:[{name,path}], writes:[{name,path}], changed:[name], cmpArr, out, env(このイベント後の変数), loopVar }
 */
export function run(prog, opt = {}) {
  const env = {}; for (const k in opt.env || {}) env[k] = clone(opt.env[k]);
  const inputs = [...(opt.inputs || [])];
  let seed = (opt.seed ?? 12345) >>> 0;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const MAX = opt.maxEvents || 20000;
  const events = [], outputs = [];
  let rec = null;
  const funcs = Object.assign({
    "要素数": a => { if (!Array.isArray(a)) throw "要素数() には配列を渡します"; return a.length; },
    "整数": x => { if (!isNum(x)) throw "整数() には数を渡します"; return Math.floor(x); },
    "切り捨て": x => { if (!isNum(x)) throw "切り捨て() には数を渡します"; return Math.floor(x); },
    "乱数": () => rnd(),
  }, opt.funcs || {});

  function E(msg, line) { return new DnclError(msg, line); }
  function ev(n, line) {
    const r = rec;
    switch (n.t) {
      case "num": case "str": return n.v;
      case "list": return n.items.map(x => ev(x, line));
      case "input": {
        if (!inputs.length) throw E("【外部からの入力】の値が用意されていません（入力欄に値を入れる）", line);
        const s = String(inputs.shift()).trim(); const v = s !== "" && !isNaN(+s) ? +s : s; r && r.vals.set(n.id, v); return v;
      }
      case "var": {
        if (!(n.name in env)) throw E(`変数 ${n.name} にはまだ値が入っていません`, line);
        const v = env[n.name]; r && r.vals.set(n.id, v); return v;
      }
      case "idx": {
        const { arr, path, name } = locate(n, line);
        const v = arr[path[path.length - 1]];
        if (v === undefined || v === null) throw E(`${name}[${path.join(",")}] にはまだ値が入っていません`, line);
        r && r.reads.push({ name, path }); r && r.vals.set(n.id, v); return v;
      }
      case "call": {
        if (n.name === "表示する") throw E("表示する() は値を返しません", line);
        const f = funcs[n.name]; if (!f) throw E(`関数「${n.name}」はこの教材では使えません（問題文で説明される関数）`, line);
        const args = n.args.map(a => ev(a, line));
        let v; try { v = f(...args); } catch (e) { throw E(typeof e === "string" ? e : String(e.message || e), line); }
        r && r.vals.set(n.id, v); return v;
      }
      case "neg": { const v = ev(n.e, line); if (!isNum(v)) throw E("- は数につけます", line); return -v; }
      case "not": { const v = ev(n.e, line); const o = !truthy(v, line); r && r.vals.set(n.id, o); return o; }
      case "bin": {
        if (n.op === "and" || n.op === "or") {
          const a = truthy(ev(n.l, line), line);
          const o = n.op === "and" ? (a ? truthy(ev(n.r, line), line) : false) : (a ? true : truthy(ev(n.r, line), line));
          r && r.vals.set(n.id, o); return o;
        }
        const a = ev(n.l, line), b = ev(n.r, line); let o;
        switch (n.op) {
          case "+": if (isNum(a) && isNum(b)) o = a + b; else if (typeof a === "string" && typeof b === "string") o = a + b; else throw E("数と文字列は + でつなげません（表示する ではカンマで区切る）", line); break;
          case "-": case "*": case "/": case "÷": case "%": case "**":
            if (!isNum(a) || !isNum(b)) throw E(`「${n.op}」は数どうしで計算します`, line);
            if ((n.op === "/" || n.op === "÷" || n.op === "%") && b === 0) throw E("0 で割ることはできません", line);
            o = n.op === "-" ? a - b : n.op === "*" ? a * b : n.op === "/" ? a / b : n.op === "÷" ? Math.floor(a / b) : n.op === "%" ? a - b * Math.floor(a / b) : Math.pow(a, b);
            break;
          default: {
            if ((isNum(a) !== isNum(b)) && !["==", "!="].includes(n.op)) throw E("数と文字列は大小を比べられません", line);
            o = n.op === "==" ? a === b : n.op === "!=" ? a !== b : n.op === "<" ? a < b : n.op === ">" ? a > b : n.op === "<=" ? a <= b : a >= b;
            if (r) { r.cmps.push({ id: n.id, arr: n.hasIdx }); }
          }
        }
        r && r.vals.set(n.id, o); return o;
      }
    }
    throw E("式を計算できません", line);
  }
  function truthy(v, line) { if (typeof v === "boolean") return v; throw E("条件の部分が「真か偽」になる式ではありません", line); }
  /** 配列要素の場所 { arr, path, name }（書き込み時は create=true で配列を作る） */
  function locate(n, line, create = false) {
    const name = n.name;
    let base;
    if (n.target.t === "var") {
      if (!(name in env)) { if (!create) throw E(`配列 ${name} はまだ作られていません`, line); env[name] = []; }
      base = env[name];
    } else throw E("配列の書き方が違います", line);
    if (!Array.isArray(base)) throw E(`${name} は配列ではありません`, line);
    const path = n.idx.map(e => ev(e, line));
    path.forEach(i => { if (!isNum(i) || !Number.isInteger(i)) throw E(`添字は整数です（${name}[${path.map(x => fmt(x)).join(",")}]）`, line); });
    let arr = base;
    for (let d = 0; d < path.length - 1; d++) {
      if (!Array.isArray(arr[path[d]])) { if (create && path[d] >= 0) arr[path[d]] = []; else throw E(`${name}[${path.slice(0, d + 1).join(",")}] は配列ではありません`, line); }
      arr = arr[path[d]];
    }
    const last = path[path.length - 1];
    if (last < 0 || (!create && last >= arr.length)) throw E(`${name}[${path.join(",")}] は範囲の外です（要素数 ${arr.length}、添字は 0〜${arr.length - 1}）`, line);
    if (create && last > 1000) throw E("添字が大きすぎます", line);
    return { arr, path, name };
  }
  function setVar(lhs, v, line) {
    if (lhs.t === "var") {
      env[lhs.name] = clone(v); rec.changed.push(lhs.name); rec.writes.push({ name: lhs.name, path: null });
    } else {
      const { arr, path, name } = locate(lhs, line, true);
      while (arr.length < path[path.length - 1]) arr.push(null);
      arr[path[path.length - 1]] = clone(v); rec.changed.push(name); rec.writes.push({ name, path });
    }
  }
  function begin() { rec = { reads: [], writes: [], changed: [], cmps: [], vals: new Map() }; }
  function push(line, kind, o = {}, force = false) {
    if (events.length >= MAX && !force) throw E(`実行した行が ${MAX} を超えました（終わらない繰り返しになっていませんか）`, line);
    events.push(Object.assign({ line, kind, reads: rec.reads, writes: rec.writes, changed: [...new Set(rec.changed)], cmpArr: rec.cmps.filter(c => c.arr).length, cmpAll: rec.cmps.length, vals: rec.vals, env: snapshot(), nOut: outputs.length }, o));
  }
  const snapshot = () => { const o = {}; for (const k in env) o[k] = clone(env[k]); return o; };
  const condText = (e) => subst(e, rec.vals);

  function exec(list) {
    for (const s of list) {
      if (s.t === "assign") {
        begin(); const parts = [];
        for (const it of s.items) {
          const v = ev(it.rhs, s.line); setVar(it.lhs, v, s.line);
          parts.push(`${writeLabel(rec.writes[rec.writes.length - 1])} ← ${fmt(v, true)}`);
        }
        push(s.line, "assign", { msg: parts.join("、") });
      } else if (s.t === "fill") {
        begin(); const v = ev(s.e, s.line);
        if (!Array.isArray(env[s.name])) throw E(`配列 ${s.name} がまだ作られていません`, s.line);
        const fillR = a => a.map(x => Array.isArray(x) ? fillR(x) : clone(v)); env[s.name] = fillR(env[s.name]);
        rec.changed.push(s.name); push(s.line, "assign", { msg: `${s.name} の全要素 ← ${fmt(v, true)}` });
      } else if (s.t === "call") {
        begin();
        if (s.e.name === "表示する") {
          const vs = s.e.args.map(a => ev(a, s.line)); const txt = vs.map(v => fmt(v)).join("");
          outputs.push(txt); push(s.line, "call", { out: txt, msg: `画面に「${txt}」と表示` });
        } else { ev(s.e, s.line); push(s.line, "call", { msg: "関数を呼び出す" }); }
      } else if (s.t === "if") {
        const branches = [{ cond: s.cond, line: s.line, body: s.body, kw: "もし" }, ...s.elifs.map(b => ({ ...b, kw: "そうでなくもし" }))];
        let done = false;
        for (const b of branches) {
          begin(); const c = truthy(ev(b.cond, b.line), b.line);
          push(b.line, b.kw === "もし" ? "if" : "elif", { cond: c, text: condText(b.cond), msg: c ? "条件が真 → 中の行へ" : (b === branches[branches.length - 1] && !s.elseBody ? "条件が偽 → 中の行はとばす" : "条件が偽 → 次の条件へ") });
          if (c) { exec(b.body); done = true; break; }
        }
        if (!done && s.elseBody) { begin(); push(s.elseLine, "else", { msg: "どの条件も偽 → そうでなければ の中へ" }); exec(s.elseBody); }
      } else if (s.t === "for") {
        begin();
        const a = ev(s.a, s.line), b = ev(s.b, s.line), c = ev(s.c, s.line);
        if (![a, b, c].every(isNum)) throw E("繰り返しの始め・終わり・増分は数です", s.line);
        if (c <= 0) throw E("「〜ずつ」は正の数にします（減らすときは「減らしながら」）", s.line);
        env[s.v] = a; rec.changed.push(s.v); rec.writes.push({ name: s.v, path: null });
        const ok = () => s.down ? env[s.v] >= b : env[s.v] <= b;
        const sym = s.down ? "≧" : "≦";
        let cnd = ok();
        push(s.line, "for", { cond: cnd, loopVar: s.v, first: true, text: `${s.v}=${fmt(env[s.v])} ${sym} ${fmt(b)}`, msg: `${s.v} ← ${fmt(a)}（${fmt(a)} から ${fmt(b)} まで ${fmt(c)} ずつ${s.down ? "減らす" : "増やす"}）。` + (cnd ? "続ける" : "1回も繰り返さない") });
        while (cnd) {
          exec(s.body);
          begin();
          if (!isNum(env[s.v])) throw E(`${s.v} が数ではなくなりました`, s.line);
          env[s.v] = s.down ? env[s.v] - c : env[s.v] + c; rec.changed.push(s.v); rec.writes.push({ name: s.v, path: null });
          cnd = ok();
          push(s.line, "for", { cond: cnd, loopVar: s.v, text: `${s.v}=${fmt(env[s.v])} ${sym} ${fmt(b)}`, msg: `${s.v} を ${fmt(c)} ${s.down ? "減らす" : "増やす"} → ${fmt(env[s.v])}。` + (cnd ? "続ける" : `${fmt(b)} を${s.down ? "下回った" : "超えた"}ので繰り返し終了`) });
        }
      } else if (s.t === "while") {
        for (;;) {
          begin(); const c = truthy(ev(s.cond, s.line), s.line);
          push(s.line, "while", { cond: c, text: condText(s.cond), msg: c ? "条件が真 → 中の行を実行" : "条件が偽 → 繰り返し終了" });
          if (!c) break;
          exec(s.body);
        }
      }
    }
  }
  let error = null;
  try { exec(prog.body); begin(); push(-1, "end", { msg: "プログラム終了" }); }
  catch (e) { if (!(e instanceof DnclError)) { console.error(e); e = new DnclError(String(e.message || e), -1); } error = e; begin(); push(e.line ?? -1, "error", { msg: e.message }, true); }
  return { events, outputs, error, env };
}

/** 式の変数・配列要素・関数を値に置きかえた文字列（条件の真偽バッジ用） */
export function subst(n, vals) {
  const P = { or: 1, and: 2, "==": 4, "!=": 4, "<": 4, ">": 4, "<=": 4, ">=": 4, "+": 5, "-": 5, "*": 6, "/": 6, "÷": 6, "%": 6, "**": 7 };
  const SYM = { "<=": "≦", ">=": "≧", "!=": "≠", "==": "＝", "*": "×", and: " かつ ", or: " または " };
  const go = (n, p = 0) => {
    switch (n.t) {
      case "num": return fmt(n.v);
      case "str": return escH(`"${n.v}"`);
      case "var": case "idx": case "call": case "input": return vals.has(n.id) ? `<b>${escH(fmt(vals.get(n.id), true))}</b>` : escH(srcOf(n));
      case "neg": return "-" + go(n.e, 9);
      case "not": return "not " + go(n.e, 3);
      case "list": return "[…]";
      case "bin": { const q = P[n.op]; const s = `${go(n.l, q)} ${escH(SYM[n.op] || n.op)} ${go(n.r, q + 1)}`; return q < p ? `(${s})` : s; }
    }
    return "?";
  };
  return go(n);
}
const escH = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
/** 式をソース表記に戻す（表示用） */
export function srcOf(n) {
  switch (n.t) {
    case "num": return fmt(n.v);
    case "str": return `"${n.v}"`;
    case "var": return n.name;
    case "idx": return `${n.name}[${n.idx.map(srcOf).join(",")}]`;
    case "call": return `${n.name}(${n.args.map(srcOf).join(",")})`;
    case "input": return n.v;
    case "neg": return "-" + srcOf(n.e);
    case "not": return "not " + srcOf(n.e);
    case "list": return "[" + n.items.map(srcOf).join(",") + "]";
    case "bin": return `${srcOf(n.l)} ${n.op} ${srcOf(n.r)}`;
  }
  return "";
}
// 添字式の値（左辺）: 実行時に記録していないので、書き込み記録（writes.path）から作る
export function writeLabel(w) { return w.path ? `${w.name}[${w.path.join(",")}]` : w.name; }

/** 便利関数: テキストから実行まで。{prog, res} か {error} */
export function compileRun(text, opt) {
  let prog;
  try { prog = parse(text); } catch (e) { if (e instanceof DnclError) return { error: e, parseError: true }; throw e; }
  return { prog, res: run(prog, opt) };
}
