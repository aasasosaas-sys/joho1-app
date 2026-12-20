// 線画アイコン（自作・24x24・stroke=currentColor）。Unicode記号は端末で絵文字化するのでこちらを使う。
const P = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
  today: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
  course: '<rect x="3" y="4.5" width="18" height="13" rx="2.5"/><path d="M10.5 8.5v5l4-2.5z" fill="currentColor"/><path d="M8 21h8"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5.5 5.5"/>',
  explore: '<path d="M12 3c.6 4.2 1.8 5.4 6 6-4.2.6-5.4 1.8-6 6-.6-4.2-1.8-5.4-6-6 4.2-.6 5.4-1.8 6-6z"/><path d="M18.5 15.5c.3 1.6.8 2.1 2.5 2.5-1.7.4-2.2.9-2.5 2.5-.3-1.6-.8-2.1-2.5-2.5 1.7-.4 2.2-.9 2.5-2.5z"/>',
  lab3d: '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
  units: '<path d="M4 5.5h3M4 12h3M4 18.5h3M10 5.5h10M10 12h10M10 18.5h10"/>',
  kmap: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="9" cy="18" r="2.5"/><path d="M8.4 6.5 15.5 7.6M7 8.3l1.4 7.3M16.3 9.9l-5.4 6.4"/>',
  practice: '<path d="M4 20l1-4.5L16 4.5l3.5 3.5-11 11z"/><path d="M13.5 7l3.5 3.5"/>',
  weak: '<path d="M5 21V4"/><path d="M5 4.5h12l-2.5 4 2.5 4H5"/>',
  cards: '<rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 4h12a2 2 0 0 1 2 2v11"/>',
  diag: '<path d="M9 4.5a4 4 0 0 0-5 4.8A3.5 3.5 0 0 0 5.5 16 3.5 3.5 0 0 0 12 18V5.5A3 3 0 0 0 9 4.5zM15 4.5a4 4 0 0 1 5 4.8 3.5 3.5 0 0 1-1.5 6.7A3.5 3.5 0 0 1 12 18"/>',
  daimon: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  mock: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M10 3h4"/>',
  records: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  dash: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="m12 17 4-5"/><circle cx="12" cy="17" r="1.2" fill="currentColor"/>',
  analysis: '<path d="M6 3h9l4 4v14H6z"/><path d="M14.5 3v4.5H19M9 12h7M9 15.5h7M9 19h4"/>',
  account: '<circle cx="12" cy="8.5" r="4"/><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  menu: '<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',
  chev: '<path d="m9 5 7 7-7 7"/>',
  play: '<path d="M8 5v14l11-7z" fill="currentColor"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  // 分野
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>',
  net: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5"/>',
  media: '<rect x="3" y="4.5" width="18" height="15" rx="2"/><circle cx="8.5" cy="9.5" r="1.8"/><path d="m3 17 5.5-5 4 4 3-2.5L21 18"/>',
  design: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2.5-1.5H18a3 3 0 0 0 3-3c0-5-4-9-9-9z"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="10.5" cy="7" r="1.2" fill="currentColor"/><circle cx="15.5" cy="7.5" r="1.2" fill="currentColor"/>',
  chart: '<path d="M3 21h18"/><rect x="5" y="11" width="3.5" height="7"/><rect x="10.5" y="6" width="3.5" height="12"/><rect x="16" y="13.5" width="3.5" height="4.5"/>',
  logic: '<path d="M4 7h4M6 5v4M4 17h4M15 6l5 5M20 6l-5 5M15 17h5"/>',
  model: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
  db: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
  society: '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M2.5 19.5c.7-3.4 2.8-5.5 5.5-5.5s4.8 2.1 5.5 5.5M14 14.3c.8-.4 1.6-.6 2.5-.6 2.4 0 4.2 1.8 4.8 4.8"/>',
};
export function icon(name, size = 22) {
  return `<svg class="ico" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.chev}</svg>`;
}
// 分野ごとの色とアイコン（体験一覧・レッスン一覧で共通）
export const AREA_STYLE = {
  "コンピュータ（3D）": ["#6366f1", "cpu"], "プログラミング": ["#0ea5e9", "code"], "ネットワーク": ["#14b8a6", "net"],
  "セキュリティ": ["#ef4444", "lock"], "デジタル化・メディア": ["#f59e0b", "media"], "情報デザイン": ["#ec4899", "design"],
  "データ分析": ["#8b5cf6", "chart"], "論理・数値": ["#64748b", "logic"], "モデル化・シミュレーション": ["#22c55e", "model"],
  "データベース": ["#3b82f6", "db"], "情報社会": ["#f97316", "society"],
};
export function areaTile(area, size = 22) {
  const [c, ic] = AREA_STYLE[area] || ["#0f766e", "explore"];
  return `<span class="atile" style="--ac:${c}">${icon(ic, size)}</span>`;
}
