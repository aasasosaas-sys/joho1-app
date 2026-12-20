// オリジナルキャラクター「ビッツ」一族（SVG）。丸いカプセル型の体＋役割ごとの色・帽子・道具。
// 使い方: el.appendChild(char("cpu", {size: 64, mood: "think", label: true}))
// 何を表すかを ROLES[kind].means に明記（画面で凡例として出す）。
export const ROLES = {
  cpu:     { name: "コア",       color: "#e4572e", hat: "helmet", prop: "wrench",  means: "CPUのコア。命令を1つずつ取り出して解読・実行する" },
  alu:     { name: "ケイサン",   color: "#f3a712", hat: "none",   prop: "abacus",  means: "演算装置（ALU）。足し算や比較などの計算だけをする" },
  ctrl:    { name: "シレイ",     color: "#c0392b", hat: "cap",    prop: "flag",    means: "制御装置。次にどの命令を実行するかを決め、各部に指示する" },
  ram:     { name: "メモリ",     color: "#2e86ab", hat: "none",   prop: "tray",    means: "主記憶（RAM）。作業中のデータを一時的に置く机。電源を切ると消える" },
  ssd:     { name: "ソウコ",     color: "#5b8c5a", hat: "cap",    prop: "box",     means: "補助記憶（SSD/HDD）。電源を切っても残る倉庫。RAMより遅い" },
  gpu:     { name: "ナラブ",     color: "#8e44ad", hat: "band",   prop: "brush",   means: "GPUの小さな計算器。単純な計算を大勢で同時にこなす" },
  bus:     { name: "ハコビ",     color: "#7f8c8d", hat: "cap",    prop: "cart",    means: "バス。部品の間でデータを運ぶ通り道（キャラは運ばれるデータの流れを表す）" },
  packet:  { name: "パケ",       color: "#16a085", hat: "cap",    prop: "parcel",  means: "パケット。データを小分けにした荷物。宛先（IPアドレス）を持つ" },
  router:  { name: "ルート",     color: "#d35400", hat: "helmet", prop: "sign",    means: "ルーター。宛先を見て次にどの道へ送るかを決める" },
  dns:     { name: "デンワチョウ", color: "#6c7ae0", hat: "glasses", prop: "book", means: "DNSサーバ。ドメイン名をIPアドレスに変換する名簿係" },
  server:  { name: "サーバ",     color: "#5d8fb8", hat: "none",   prop: "tray",    means: "サーバ。要求（リクエスト）を受けて応答（レスポンス）を返す" },
  clerk:   { name: "ウケツケ",   color: "#e67e22", hat: "none",   prop: "badge",   means: "認証の受付。本人であることを確認する" },
  guard:   { name: "ケイビ",     color: "#1f3a93", hat: "helmet", prop: "key",     means: "アクセス制御。認証済みの人に、許可された操作だけを許す" },
  thief:   { name: "アヤシイ",   color: "#555555", hat: "hood",   prop: "none",    means: "攻撃者（架空の教育用）。弱点を突こうとする" },
  sorter:  { name: "ナラベ",     color: "#27ae60", hat: "band",   prop: "none",    means: "整列・探索の作業者。比較と交換だけを行う" },
  runner:  { name: "ジッコウ",   color: "#e84393", hat: "cap",    prop: "none",    means: "プログラムの命令に従って動く。今実行中の行を表す" },
  data:    { name: "データ",     color: "#0984e3", hat: "none",   prop: "none",    means: "1つのデータ（値）" },
  guide:   { name: "ナビ",       color: "#00a8a8", hat: "glasses", prop: "none",   means: "案内役。説明と問いかけをする" },
};
const NS = "http://www.w3.org/2000/svg";
const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; r = Math.round(r * k); g = Math.round(g * k); b = Math.round(b * k); return `rgb(${Math.min(255, r)},${Math.min(255, g)},${Math.min(255, b)})`; };

function eyes(mood) {
  switch (mood) {
    case "happy": return `<path d="M33 44 q5 -6 10 0" stroke="#1b1b1b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M57 44 q5 -6 10 0" stroke="#1b1b1b" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    case "think": return `<circle cx="38" cy="44" r="4.5" fill="#1b1b1b"/><circle cx="62" cy="42" r="4.5" fill="#1b1b1b"/><path d="M54 33 l12 -3" stroke="#1b1b1b" stroke-width="2.5" stroke-linecap="round"/>`;
    case "alert": return `<circle cx="38" cy="44" r="6" fill="#fff" stroke="#1b1b1b" stroke-width="2"/><circle cx="62" cy="44" r="6" fill="#fff" stroke="#1b1b1b" stroke-width="2"/><circle cx="38" cy="44" r="2.6" fill="#1b1b1b"/><circle cx="62" cy="44" r="2.6" fill="#1b1b1b"/>`;
    case "sad": return `<circle cx="38" cy="46" r="4" fill="#1b1b1b"/><circle cx="62" cy="46" r="4" fill="#1b1b1b"/><path d="M31 37 l10 3 M69 37 l-10 3" stroke="#1b1b1b" stroke-width="2.5" stroke-linecap="round"/>`;
    case "sleep": return `<path d="M33 45 h10 M57 45 h10" stroke="#1b1b1b" stroke-width="3" stroke-linecap="round"/>`;
    default: return `<circle cx="38" cy="44" r="4.5" fill="#1b1b1b"/><circle cx="62" cy="44" r="4.5" fill="#1b1b1b"/><circle cx="39.5" cy="42.5" r="1.4" fill="#fff"/><circle cx="63.5" cy="42.5" r="1.4" fill="#fff"/>`;
  }
}
function mouth(mood) {
  if (mood === "happy") return `<path d="M42 56 q8 8 16 0" stroke="#1b1b1b" stroke-width="3" fill="#fff" stroke-linecap="round"/>`;
  if (mood === "alert") return `<ellipse cx="50" cy="58" rx="4" ry="5" fill="#1b1b1b"/>`;
  if (mood === "sad") return `<path d="M43 60 q7 -6 14 0" stroke="#1b1b1b" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if (mood === "think") return `<path d="M44 58 h10" stroke="#1b1b1b" stroke-width="3" stroke-linecap="round"/>`;
  return `<path d="M44 56 q6 5 12 0" stroke="#1b1b1b" stroke-width="3" fill="none" stroke-linecap="round"/>`;
}
function hat(kind, c) {
  switch (kind) {
    case "helmet": return `<path d="M22 30 q28 -26 56 0 v4 h-56z" fill="${shade(c, .75)}"/><rect x="18" y="31" width="64" height="5" rx="2" fill="${shade(c, .6)}"/>`;
    case "cap": return `<path d="M26 28 q24 -20 48 0z" fill="${shade(c, .7)}"/><rect x="48" y="25" width="34" height="5" rx="2.5" fill="${shade(c, .55)}"/>`;
    case "band": return `<rect x="22" y="26" width="56" height="7" rx="3" fill="#fff" opacity=".85"/>`;
    case "glasses": return `<circle cx="38" cy="44" r="9" fill="none" stroke="#1b1b1b" stroke-width="2"/><circle cx="62" cy="44" r="9" fill="none" stroke="#1b1b1b" stroke-width="2"/><path d="M47 44 h6" stroke="#1b1b1b" stroke-width="2"/>`;
    case "hood": return `<path d="M16 50 q0 -40 34 -40 q34 0 34 40 q-6 -26 -34 -26 q-28 0 -34 26z" fill="#2d2d2d"/>`;
    default: return "";
  }
}
function prop(kind) {
  switch (kind) {
    case "wrench": return `<g transform="translate(80 62) rotate(30)"><rect x="-2" y="0" width="5" height="22" rx="2" fill="#95a5a6"/><circle cx="0.5" cy="0" r="6" fill="none" stroke="#95a5a6" stroke-width="4"/></g>`;
    case "abacus": return `<g transform="translate(74 60)"><rect width="22" height="16" rx="2" fill="#8d6e63"/><g fill="#ffe082">${[3, 9, 15].map(y => `<circle cx="6" cy="${y}" r="2.3"/><circle cx="12" cy="${y}" r="2.3"/>`).join("")}</g></g>`;
    case "flag": return `<g transform="translate(80 46)"><rect x="0" y="0" width="3" height="34" fill="#6d4c41"/><path d="M3 2 h16 l-4 6 l4 6 h-16z" fill="#f1c40f"/></g>`;
    case "tray": return `<rect x="70" y="66" width="26" height="6" rx="2" fill="#bdc3c7"/><rect x="74" y="58" width="8" height="8" fill="#ecf0f1" stroke="#95a5a6"/><rect x="84" y="60" width="8" height="6" fill="#ecf0f1" stroke="#95a5a6"/>`;
    case "box": return `<g transform="translate(70 58)"><rect width="22" height="18" fill="#c49a6c" stroke="#8d6e63"/><path d="M0 6 h22 M11 0 v6" stroke="#8d6e63"/></g>`;
    case "brush": return `<g transform="translate(80 58) rotate(-20)"><rect width="4" height="20" fill="#6d4c41"/><path d="M-2 0 h8 l-4 -8z" fill="#e84393"/></g>`;
    case "cart": return `<g transform="translate(68 64)"><rect width="26" height="10" fill="#95a5a6"/><circle cx="6" cy="13" r="3" fill="#333"/><circle cx="20" cy="13" r="3" fill="#333"/></g>`;
    case "parcel": return `<g transform="translate(70 56)"><rect width="22" height="18" rx="2" fill="#f5cba7" stroke="#b9770e"/><path d="M11 0 v18 M0 9 h22" stroke="#b9770e"/></g>`;
    case "sign": return `<g transform="translate(82 40)"><rect x="0" y="0" width="3" height="40" fill="#6d4c41"/><path d="M3 2 h18 l5 5 l-5 5 h-18z" fill="#fff" stroke="#333"/><path d="M3 16 h18 l5 5 l-5 5 h-18z" fill="#fff" stroke="#333" transform="scale(-1 1) translate(-6 0)"/></g>`;
    case "book": return `<g transform="translate(70 58)"><rect width="22" height="16" fill="#fdfefe" stroke="#2c3e50"/><path d="M11 0 v16" stroke="#2c3e50"/></g>`;
    case "badge": return `<g transform="translate(74 58)"><rect width="18" height="14" rx="2" fill="#fff" stroke="#e67e22"/><circle cx="6" cy="7" r="3" fill="#e67e22"/></g>`;
    case "key": return `<g transform="translate(78 58)"><circle cx="5" cy="5" r="5" fill="none" stroke="#f1c40f" stroke-width="3"/><path d="M10 5 h14 M20 5 v5 M24 5 v4" stroke="#f1c40f" stroke-width="3"/></g>`;
    default: return "";
  }
}

/** char(kind, {size, mood, label, title}) → SVGElement */
export function char(kind, o = {}) {
  const r = ROLES[kind] || ROLES.data, c = o.color || r.color, size = o.size || 64, mood = o.mood || "normal";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("width", size); svg.setAttribute("height", size);
  svg.setAttribute("class", "bits bits-" + kind + (o.cls ? " " + o.cls : ""));
  svg.setAttribute("role", "img"); svg.setAttribute("aria-label", (o.title || r.name) + "（" + r.means + "）");
  svg.innerHTML = `
    <ellipse cx="50" cy="94" rx="24" ry="4" fill="#000" opacity=".12"/>
    <rect x="34" y="78" width="9" height="14" rx="4" fill="${shade(c, .7)}"/><rect x="57" y="78" width="9" height="14" rx="4" fill="${shade(c, .7)}"/>
    <rect x="18" y="22" width="64" height="62" rx="28" fill="${c}"/>
    <rect x="26" y="30" width="48" height="38" rx="18" fill="#fff" opacity=".9"/>
    ${o.text ? `<text x="50" y="80" font-size="11" text-anchor="middle" fill="#fff" font-weight="700" font-family="system-ui">${o.text}</text>` : ""}
    ${hat(r.hat, c)}${eyes(mood)}${mouth(mood)}
    <circle cx="30" cy="54" r="4" fill="#ff8a80" opacity=".45"/><circle cx="70" cy="54" r="4" fill="#ff8a80" opacity=".45"/>
    ${prop(r.prop)}
    ${o.label ? `<title>${r.name}: ${r.means}</title>` : ""}`;
  return svg;
}
/** 吹き出し付き: speak(host, kind, text, mood) */
export function speak(host, kind, html, mood = "normal") {
  const w = document.createElement("div"); w.className = "speak";
  w.appendChild(char(kind, { size: 52, mood }));
  const b = document.createElement("div"); b.className = "bubble"; b.innerHTML = html; w.appendChild(b);
  host.appendChild(w); return w;
}
/** 凡例: 画面に出ているキャラが何を表すか */
export function legend(kinds) {
  // 狭い画面では見出しだけ（タップで開く）
  const d = document.createElement("details"); d.className = "legend"; d.open = !window.matchMedia || matchMedia("(min-width: 861px)").matches;
  d.innerHTML = `<summary><b>登場キャラの意味</b></summary>`;
  kinds.forEach(k => { const row = document.createElement("div"); row.className = "lg"; row.appendChild(char(k, { size: 28 })); const s = document.createElement("span"); s.innerHTML = `<b>${ROLES[k].name}</b> … ${ROLES[k].means}`; row.appendChild(s); d.appendChild(row); });
  return d;
}
