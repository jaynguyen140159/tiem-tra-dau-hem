// Tranh vẽ bằng SVG. Mỗi hàm trả về chuỗi SVG.
const O = '#5b3630';
let _u = 0; const uid = () => 'u' + (++_u);
const mix = (h, t, a) => { const f = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), x = f(h), y = f(t); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * a).toString(16).padStart(2, '0')).join('') };
const lite = (h, a) => mix(h, '#ffffff', a), dark = (h, a) => mix(h, '#4a2520', a);
const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const st = (w = 2) => `stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------- topping ---------- */
const TOPCOL = { den: '#3a2422', traicay: '#f2683c', hoangkim: '#e3a536', suongsao: '#2f2b35', soi: '#8a5434', popping: '#f58aa2', ba3q: '#f6ecdc', cunang: '#86c56e', pudding: '#ffd368', caphe: '#6f432b', khoaideo: '#a88bd2', cheese: '#fff3cf' };
function piece(id, x, y, r, k) {
  const c = TOPCOL[id];
  const ball = (c, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity="${o}" stroke="${dark(c, .45)}" stroke-width="${r * .14}"/><ellipse cx="${x - r * .32}" cy="${y - r * .38}" rx="${r * .3}" ry="${r * .2}" fill="#fff" opacity=".65"/>`;
  const cube = (c, o = 1) => `<g transform="rotate(${(k * 47) % 80 - 40} ${x} ${y})"><rect x="${x - r}" y="${y - r}" width="${r * 2}" height="${r * 2}" rx="${r * .4}" fill="${c}" fill-opacity="${o}" stroke="${dark(c, .4)}" stroke-width="${r * .16}"/><path d="M${x - r * .5} ${y - r * .55}h${r * .8}" stroke="#fff" stroke-width="${r * .28}" stroke-linecap="round" opacity=".55"/></g>`;
  if (id == 'den' || id == 'hoangkim') return ball(c);
  if (id == 'popping') return ball(c, .9);
  if (id == 'soi') return `<path d="M${x - r * 1.5} ${y}q${r * .8} ${-r * 1.4} ${r * 1.5} 0t${r * 1.5} 0" fill="none" stroke="${dark(c, .45)}" stroke-width="${r * .95}" stroke-linecap="round"/><path d="M${x - r * 1.5} ${y}q${r * .8} ${-r * 1.4} ${r * 1.5} 0t${r * 1.5} 0" fill="none" stroke="${lite(c, .12)}" stroke-width="${r * .6}" stroke-linecap="round"/>`;
  if (id == 'traicay') return cube(['#f04e45', '#ff9d3b', '#ffd84f', '#fdf3e4', '#8fce6a'][k % 5], .95);
  if (id == 'khoaideo') return ball(['#a88bd2', '#f2a65c', '#f6e2b5'][k % 3]);
  if (id == 'pudding') return `<path d="M${x - r * 1.1} ${y + r * .8}q0-${r * 1.9} ${r * 1.1}-${r * 1.9}t${r * 1.1} ${r * 1.9}z" fill="${c}" stroke="${dark(c, .4)}" stroke-width="${r * .16}"/><path d="M${x - r * .7} ${y - r * .45}q${r * .7}-${r} ${r * 1.4} 0q-${r * .3} ${r * .5}-${r * .7} ${r * .1}t-${r * .7}-${r * .1}" fill="#b5672c"/>`;
  if (id == 'cheese') return `<circle cx="${x}" cy="${y}" r="${r * 1.3}" fill="${c}"/><path d="M${x - r} ${y}q${r}-${r * 1.2} ${r * 2} 0" fill="none" stroke="#edd39a" stroke-width="${r * .25}" stroke-linecap="round"/>`;
  return cube(c, id == 'ba3q' ? .92 : 1);
}
function pile(id, x, y, w, h, r, seed = 7) {
  const R = seeded(seed), s = []; let k = 0;
  const dx = r * (id == 'soi' ? 2 : 1.65), dy = r * 1.45;
  for (let j = 0, yy = y + r * .6; yy < y + h; yy += dy, j++) for (let xx = x + (j % 2 ? r * .2 : r); xx < x + w + r * .5; xx += dx) s.push(piece(id, +(xx + (R() - .5) * r * .5).toFixed(1), +(yy + (R() - .5) * r * .4).toFixed(1), r, k++ + Math.floor(R() * 9)));
  return s.join('');
}
const topIcon = id => `<svg viewBox="0 0 232 170" class="ic"><image href="img/t_${id}.webp" width="232" height="170"/></svg>`;

const fruitIcon = id => `<svg viewBox="0 0 96 106" class="ic"><image href="img/f_${id}.webp" width="96" height="106"/></svg>`;

/* ---------- ly nước, khung 100x150 ---------- */
function cupG(o = {}) {
  const L = o.size == 'L', u = uid(), top = L ? 28 : 44, tw = L ? 35 : 32, bw = L ? 24 : 23, b = 140;
  const body = `M${50 - tw} ${top}L${50 - bw} ${b - 6}Q${50 - bw + 1} ${b} ${50 - bw + 8} ${b}H${50 + bw - 8}Q${50 + bw - 1} ${b} ${50 + bw} ${b - 6}L${50 + tw} ${top}Z`;
  const t = o.tea && ALL[o.tea], f = o.fl && ALL[o.fl], tops = (o.tops || []).filter(x => x != 'cheese'), ch = (o.tops || []).includes('cheese');
  const lv = top + (o.ice ? 10 : 15); let s = `<defs><clipPath id="${u}c"><path d="${body}"/></clipPath>`;
  if (t) s += `<linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lite(t.col, .34)}"/><stop offset=".45" stop-color="${f ? mix(t.col, f.col, .55) : t.col}"/><stop offset="1" stop-color="${f ? f.col : dark(t.col, .12)}"/></linearGradient>`;
  s += `</defs><ellipse cx="50" cy="${b + 1}" rx="${bw + 7}" ry="4" fill="#5b3630" opacity=".16"/><path d="${body}" fill="#fff" fill-opacity=".72"/><g clip-path="url(#${u}c)">`;
  if (t) s += `<rect x="8" y="${lv}" width="84" height="120" fill="url(#${u}g)"/><path d="M10 ${lv + 1}q10-5 20 0t20 0 20 0 20 0v6H10z" fill="${lite(t.col, .5)}"/>`;
  else if (f) s += `<rect x="8" y="118" width="84" height="30" fill="${f.col}"/>`;
  if (t && f) s += `<path d="M20 112q14-12 28 0t34-2v40H18z" fill="${f.col}" opacity=".75"/>`;
  if (o.sugar) s += `<rect x="8" y="${b - 3 - o.sugar * 1.6}" width="84" height="20" fill="#f0b54a" opacity=".45"/>`;
  tops.map((id, i) => [id, i]).reverse().forEach(([id, i]) => { const h = tops.length > 2 ? 17 : tops.length > 1 ? 21 : 30; s += `<image href="img/p_${id}.webp" x="${50 - h * 1.6}" y="${b - (h - 4) * i - h}" width="${h * 3.2}" height="${h * 2.2}" preserveAspectRatio="xMidYMin meet"/>` });
  if (o.ice) { const n = [0, 2, 4, 7][o.ice], P = [[36, 6, 12], [60, 8, -14], [48, 18, 30], [68, 22, 8], [32, 24, -20], [52, 34, 14], [38, 42, -8]]; for (let i = 0; i < n; i++) { const [x, y, r] = P[i], yy = (t ? lv : 104) + y * (t ? 1 : .5); s += `<g transform="rotate(${r} ${x} ${yy})"><rect x="${x - 7.5}" y="${yy - 7.5}" width="15" height="15" rx="3.5" fill="#eefaff" fill-opacity=".74" stroke="#a9d3e6" stroke-width="1.4"/><path d="M${x - 4} ${yy - 4}h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>` } }
  if (ch) s += `<path d="M8 ${top}h84v${20}q-9 9-18 1t-18 3-20-1-28 0z" fill="#fff6dc"/><path d="M20 ${top + 18}q8 6 15 0t16 2 18-1 12 0" fill="none" stroke="#ecd5a0" stroke-width="1.8"/>`;
  s += `</g><path d="M${50 - tw + 8} ${top + 12}l5 ${b - top - 40}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/><path d="${body}" fill="none" ${st(2.6)}/>`;
  if (o.lid) s += `${o.straw === 0 ? '' : `<path d="M54 ${top}L60 ${top - 26}" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M54 ${top}L60 ${top - 26}" stroke="var(--ac,#e45d84)" stroke-width="5" stroke-linecap="round"/>`}<rect x="${50 - tw - 4}" y="${top - 5}" width="${tw * 2 + 8}" height="10" rx="5" fill="#fff" ${st(2.4)}/><path d="M${50 - tw + 4} ${top}h${tw * 2 - 14}" stroke="var(--ac,#e45d84)" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 6"/>`;
  else s += `<ellipse cx="50" cy="${top}" rx="${tw}" ry="4.5" fill="#fff" fill-opacity=".5" ${st(2.4)}/>`;
  if (o.face) s += `<g ${st(2.4)} fill="none"><path d="M36 82q3-5 6 0M58 82q3-5 6 0M46 88q4 4 8 0"/></g><ellipse cx="34" cy="89" rx="4.5" ry="2.8" fill="#ff8b94" opacity=".7"/><ellipse cx="66" cy="89" rx="4.5" ry="2.8" fill="#ff8b94" opacity=".7"/>`;
  return s;
}
const cup = (o, c = '') => `<svg viewBox="8 0 84 148" class="cup ${c}" aria-hidden="true">${cupG(o)}</svg>`;

/* ---------- nhân vật: tranh cắt từ ảnh, mỗi người 3 nét mặt (n thường, h vui, a bực) ---------- */
const OLD = { 0: ['a1', 'b5'], 1: ['b3', 'b10'], 2: ['b11', 'b4', 'b7'], 3: ['b1', 'b8', 'a12'], 4: ['b6'], 5: ['a11', 'b2'] }; // đổi nhân vật của bản lưu cũ
const spriteOf = l => l.i || (l.ac == 'helmet' ? 'a10' : (a => a[(l.sk || '').charCodeAt(2) % a.length || 0])(OLD[l.hs] || ['a11']));
const personG = (l, mood = 1) => `<image href="img/${spriteOf(l)}${'anh'[mood]}.webp" width="340" height="350"/>`;
const person = (l, mood, c = '') => `<svg viewBox="0 0 340 350" preserveAspectRatio="xMidYMax meet" class="person ${c}" aria-hidden="true">${personG(l, mood)}</svg>`;
const GUESTS = [['a11', 0, 'anh'], ['a12', 1, 'chị'], ['b1', 1, 'em'], ['b2', 0, 'em'], ['b3', 1, 'mình'], ['b4', 0, 'anh'], ['b5', 1, 'mình'], ['b6', 1, 'bác'], ['b7', 0, 'anh'], ['b8', 1, 'chị'], ['b9', 0, 'ông'], ['b10', 1, 'chị'], ['b11', 0, 'em'], ['b12', 0, 'mình']];
let bag = []; const randomLook = () => { if (!bag.length) bag = [...GUESTS].sort(() => Math.random() - .5); const [i, g, self] = bag.pop(); return { i, g, self } };
const SHIPPER = { i: 'a10', g: 0 };

/* ---------- biểu tượng ---------- */
const IC = {
  shop: `<path d="M6 17v17h28V17" fill="#fff3dc" ${st()}/><path d="M4 9h32l2 9q-4 5-8 0-5 5-10 0-5 5-10 0-4 5-8 0z" fill="#ef7f93" ${st()}/><path d="M10 9l-1 9m12-9v9m9-9l1 9" stroke="#fff" stroke-width="3" opacity=".7"/><rect x="16" y="24" width="9" height="10" fill="#a9764f" ${st(1.700)}/>`,
  box: `<path d="M5 13l15-7 15 7v16l-15 7-15-7z" fill="#e7b684" ${st()}/><path d="M5 13l15 7 15-7M20 20v16" fill="none" ${st()}/><path d="M12 10l15 7v6" fill="none" stroke="#fff3dc" stroke-width="3"/>`,
  tool: `<path d="M9 31l15-15" stroke="${O}" stroke-width="8" stroke-linecap="round"/><path d="M9 31l15-15" stroke="#e79a5a" stroke-width="4.500" stroke-linecap="round"/><path d="M19 9l6-4 10 10-4 6-4-1-7-7z" fill="#a9bccb" ${st()}/>`,
  tag: `<path d="M5 20L20 5h13q2 0 2 2v13L20 35z" fill="#9ccb8a" ${st()}/><circle cx="28" cy="12" r="3" fill="#fff" ${st(1.700)}/><path d="M15 21l6 6m-2-10l6 6" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>`,
  star: `<path d="M20 4l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#ffcb57" ${st()}/>`,
  book: `<path d="M8 6h22q3 0 3 3v25H11q-4 0-4-4V8z" fill="#8fbfe0" ${st()}/><path d="M7 30q0-4 4-4h22" fill="none" ${st()}/><path d="M13 13h13m-13 6h9" stroke="#fff" stroke-width="2.800" stroke-linecap="round"/>`,
  tea: `<path d="M9 16h20v11q0 7-7 7h-6q-7 0-7-7z" fill="#f4b6a0" ${st()}/><path d="M29 19q7-1 6 5t-7 5" fill="none" ${st()}/><path d="M15 11q-3-3 0-6m8 6q-3-3 0-6" fill="none" ${st()}/>`,
  staff: `<circle cx="14" cy="14" r="7" fill="#ffd9bd" ${st()}/><circle cx="27" cy="16" r="6" fill="#ffe6d2" ${st()}/><path d="M3 34q0-12 11-12t11 12z" fill="#8cc5a2" ${st()}/><path d="M25 25q10-1 11 9H26z" fill="#f3a7b5" ${st()}/>`,
  phone: `<rect x="10" y="3" width="20" height="34" rx="4" fill="#8faedb" ${st()}/><rect x="13" y="8" width="14" height="22" rx="1.500" fill="#fff" /><path d="M20 24c-9-6-3-11 0-7 3-4 9 1 0 7z" fill="#ef6f86"/><circle cx="20" cy="33.500" r="1.300" fill="${O}"/>`,
  gear: `<path d="M17 4h6l1 5 4 2 5-2 3 5-4 4v4l4 4-3 5-5-2-4 2-1 5h-6l-1-5-4-2-5 2-3-5 4-4v-4l-4-4 3-5 5 2 4-2z" fill="#9ed0c0" ${st()}/><circle cx="20" cy="20" r="5" fill="#fff" ${st()}/>`,
  pause: `<rect x="10" y="8" width="7" height="24" rx="3" fill="#fff" ${st()}/><rect x="23" y="8" width="7" height="24" rx="3" fill="#fff" ${st()}/>`,
  sun: `<circle cx="20" cy="20" r="8" fill="#ffc94d" ${st()}/><path d="M20 3v5m0 24v5M3 20h5m24 0h5M8 8l3.500 3.500m17 17L32 32m0-24l-3.500 3.500m-17 17L8 32" stroke="#f0a02f" stroke-width="3" stroke-linecap="round"/>`,
  cloud: `<circle cx="14" cy="15" r="7" fill="#ffd86f" ${st()}/><path d="M11 32q-7-1-6-7t7-5q2-7 9-6t8 7q7 0 7 6t-7 5z" fill="#fff" ${st()}/>`,
  rain: `<path d="M11 24q-7-1-6-7t7-5q2-7 9-6t8 7q7 0 7 6t-7 5z" fill="#cbd9e8" ${st()}/><path d="M13 29l-2 6m10-6l-2 6m10-6l-2 6" stroke="#5a9bd5" stroke-width="3" stroke-linecap="round"/>`,
  bolt: `<path d="M23 3L8 23h10l-3 14 17-21H21z" fill="#ffd04f" ${st()}/>`,
  heart: `<path d="M20 34C3 23 5 8 14 8q4 0 6 4 2-4 6-4c9 0 11 15-6 26z" fill="#f07288" ${st()}/><path d="M11 14q1-2 3-2" stroke="#fff" stroke-width="2.600" stroke-linecap="round" fill="none"/>`,
  house: `<path d="M7 18v16h26V18" fill="#ffe9c9" ${st()}/><path d="M3 20L20 5l17 15z" fill="#e5795f" ${st()}/><rect x="16" y="23" width="8" height="11" fill="#a9764f" ${st(1.700)}/>`,
  cat: `<path d="M8 18L7 6l9 5h8l9-5-1 12q3 16-12 16T8 18z" fill="#fff4e4" ${st()}/><path d="M24 11l9-5-1 11q-7 0-8-6z" fill="#f0aa66"/><path d="M13 21q2-3 4 0m6 0q2-3 4 0m-8 5h2" fill="none" ${st(2)}/>`,
  chair: `<path d="M9 14h22l3 21h-6l-1-7H13l-1 7H6z" fill="#e8604c" ${st()}/><rect x="6" y="8" width="28" height="7" rx="3" fill="#f58270" ${st()}/><path d="M15 18h10" stroke="#fff" stroke-width="2.500" opacity=".6"/>`,
  fridge: `<rect x="9" y="3" width="22" height="33" rx="4" fill="#c4e2ee" ${st()}/><path d="M9 15h22M14 8v4m0 7v7" ${st()}/>`,
  bulb: `<path d="M13 25C2 16 10 4 20 4s18 12 7 21l-1 4H14z" fill="#ffe07a" ${st()}/><path d="M14 33h12M17 37h6" ${st(2.600)}/><path d="M16 17l4 4 4-4" fill="none" ${st(1.700)}/>`,
  snow: `<path d="M20 4v32M6 12l28 16M34 12L6 28M15 6l5 4 5-4M15 34l5-4 5 4" fill="none" stroke="#69afd8" stroke-width="3" stroke-linecap="round"/>`,
  robot: `<rect x="6" y="6" width="28" height="13" rx="4" fill="#f3a06b" ${st()}/><path d="M10 19v15h20V19" fill="#dfe6ea" ${st()}/><path d="M15 34l-1-9h12l-1 9z" fill="#d6a67a" ${st(1.700)}/><circle cx="13" cy="12.500" r="2" fill="#a5e05f"/><path d="M19 12.500h10" ${st()}/>`,
  chat: `<path d="M5 8h30v20H19l-8 7v-7H5z" fill="#ffd3dc" ${st()}/><path d="M12 15h16m-16 6h10" ${st()}/>`,
  drop: `<path d="M20 4q13 16 11 22-2 9-11 9T9 26Q7 20 20 4z" fill="#7dbde8" ${st()}/><path d="M14 25q1 5 5 5" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round"/>`,
  note: `<rect x="7" y="6" width="26" height="30" rx="3" fill="#fff" ${st()}/><rect x="14" y="3" width="12" height="7" rx="2" fill="#f3a06b" ${st()}/><path d="M13 18l3 3 6-6M13 28h14" fill="none" ${st()}/>`,
  basket: `<path d="M11 16Q12 4 20 4t9 12" fill="none" ${st(2.400)}/><circle cx="15" cy="15" r="5" fill="#ee5a6f" ${st(1.700)}/><circle cx="25" cy="15" r="5" fill="#ffbf3f" ${st(1.700)}/><path d="M5 17h30l-4 18H9z" fill="#dba56a" ${st()}/><path d="M8 25h24" stroke="#a9764f" stroke-width="2"/>`,
  bed: `<path d="M27 6q-10 2-10 12t11 12q-5 5-12 4Q5 32 4 21T14 5q7-3 13 1z" fill="#ffd86f" ${st()}/><path d="M27 12h7l-7 8h7" fill="none" ${st()}/>`,
  lock: `<path d="M12 18v-5q0-8 8-8t8 8v5" fill="none" ${st(3)}/><rect x="8" y="17" width="24" height="18" rx="4" fill="#ffcb57" ${st()}/><path d="M20 24v4" ${st(3)}/>`,
  paint: `<path d="M20 5C9 5 4 13 4 21s6 14 13 14q5 0 3-5t4-5h7q5 0 5-6C36 11 30 5 20 5z" fill="#fff" ${st()}/><circle cx="12" cy="18" r="3" fill="#ef6f86"/><circle cx="19" cy="12" r="3" fill="#ffc94d"/><circle cx="27" cy="15" r="3" fill="#7dbde8"/>`,
  sound: `<path d="M5 15h7l9-8v26l-9-8H5z" fill="#b7a3df" ${st()}/><path d="M26 14q4 6 0 12m5-16q7 10 0 20" fill="none" ${st(2.400)}/>`,
  music:  `<path d="M15 30V9l17-4v20" fill="none" ${st(3)}/><circle cx="11" cy="30" r="5" fill="#f07288" ${st()}/><circle cx="28" cy="26" r="5" fill="#f07288" ${st()}/>`,
  clock: `<circle cx="20" cy="20" r="15" fill="#fff" ${st(2.400)}/><path d="M20 11v9l6 4" fill="none" ${st(2.400)}/>`,
  bin: `<path d="M9 13h22l-3 22H12z" fill="#b9c4cc" ${st()}/><rect x="6" y="8" width="28" height="6" rx="3" fill="#dbe3e8" ${st()}/><path d="M16 8V4h8v4M17 18l1 12m5-12l-1 12" fill="none" ${st()}/>`,
  pen: `<path d="M6 34l2-9L27 6l7 7-19 19z" fill="#ffc94d" ${st()}/><path d="M23 10l7 7" ${st()}/>`,
};
const ic = (k, c = '') => `<svg viewBox="0 0 40 40" class="ic ${c}" aria-hidden="true">${IC[k]}</svg>`;
const iconOf = i => i.k == 'top' ? topIcon(i.id) : i.k == 'fl' ? fruitIcon(i.id) : i.k == 'cup' ? cup({ size: i.id.slice(3) }, 'mini') : i.k == 'tea' ? cup({ size: 'M', tea: i.id, lid: 1 }, 'mini') : ic(i.ic);

/* ---------- cảnh nền ---------- */
const awning = (y, h, w = 390, n = 9) => { const c = w / n; let s = ''; for (let i = 0; i < n; i++) s += `<path d="M${i * c} ${y}h${c}v${h}a${c / 2} ${c / 2.4} 0 0 1-${c} 0z" class="${i % 2 ? 'aw2' : 'aw1'}" ${st(1.8)}/>`; return s };
const catSleep = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-54 6q-8-8 2-10Q0-12 50-4q12 4 4 11-52 10-108-1z" fill="#f5c1c4" ${st(2)}/><g class="breathe"><path d="M-30 0q-6-24 20-30 34-8 48 14 6 14-4 18-34 4-64-2z" fill="#fffaf0" ${st(2.200)}/><path d="M-2-31q14-4 24 3-4 12-16 9-9-3-8-12zM30-20q10 6 8 16-8 2-12-5-2-8 4-11z" fill="#f2b071"/><path d="M38-2q4 6-10 6H2q-8-1-6-6 18 3 34-4" fill="#f2b071" ${st(2)}/></g><path d="M-46-16l-1-14 10 6h11l10-6v14q2 16-15 16t-15-16z" fill="#fffaf0" ${st(2.200)}/><path d="M-47-30l10 6-9 8zM-16-30l-10 6 3 7 7 1z" fill="#f2b071"/><path d="M-41-12q3 3 6 0m8 0q3 3 6 0m-11 4l1.500 1.500 1.500-1.500" fill="none" ${st(1.800)}/><ellipse cx="-42" cy="-6" rx="3" ry="1.800" fill="#ff9d9d" opacity=".7"/><ellipse cx="-20" cy="-6" rx="3" ry="1.800" fill="#ff9d9d" opacity=".7"/></g>`;
const petals = [[60, 0], [150, 3], [240, 6], [330, 1.5], [20, 5], [290, 8]].map(([x, d]) => `<path class="petal" style="animation-delay:-${d}s" d="M${x} -10q8-6 10 3-6 8-10-3z" fill="#f27aa5"/>`).join('');
const streetScene = (gear = {}) => `<img class="scene bg" src="img/street.webp" alt=""><svg class="scene leds" viewBox="0 0 390 60" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${gear.den ? `<path d="M0 34Q195 62 390 34" fill="none" stroke="#6b4a3e" stroke-width="1.5"/>` + Array.from({ length: 13 }, (_, i) => { const x = 15 + i * 30, k = x / 390; return `<circle cx="${x}" cy="${(37 + 56 * k * (1 - k)).toFixed(1)}" r="4.5" fill="${['#ffd65e', '#ff8fa8', '#8fd6ff'][i % 3]}" stroke="#6b4a3e" style="animation-delay:${i % 3 * .4}s"/>` }).join('') : ''}</svg><div class="nightd"></div>`;
const titleScene = () => `<img class="tbg" src="img/title.webp" alt=""><svg class="scene" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${petals}</svg><div class="zz" aria-hidden="true"><i>z</i><i>z</i></div>`;
const shelfScene = () => `<img class="shop" src="img/shop.webp" alt=""><div class="tint"></div>`;

/* ---------- quầy pha chế, khung 390x470 ---------- */
const TX = 'font-family="Baloo 2" font-weight="800" text-anchor="middle"';
const tap = (a, x, y, w, h, label, inner) => `<g class="tap" data-a="${a}" role="button" tabindex="0" aria-label="${label}"><g class="press" style="transform-origin:${x + w / 2}px ${y + h / 2}px">${inner}</g><rect class="hl" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/></g>`;
const badge = (x, y, n, id) => `<g class="badge${n < 1 ? ' zero' : n < 3 ? ' low' : ''}" id="b-${id}"><circle cx="${x}" cy="${y}" r="8.500"/><text x="${x}" y="${y + 3.500}" ${TX} font-size="10">${n}</text></g>`;
const lockG = (x, y, s = .5) => `<g transform="translate(${x - 20 * s} ${y - 20 * s}) scale(${s})" opacity=".8">${IC.lock}</g>`;
const im = (f, x, y, w, h, c = '') => `<image href="img/${f}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${c}/>`;
const dim = q => `opacity="${q ? 1 : .32}"`, lvl = q => 58 * Math.min(1, q / 10);
const plate = (x, y, w, h, a, b, s = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fffaf0" ${st(1.2)}/><text x="${x + w / 2}" y="${y + (b ? h / 2 - 1.5 : h / 2 + s * .36)}" ${TX} font-size="${s}" fill="${O}">${a}</text>${b ? `<text x="${x + w / 2}" y="${y + h / 2 + s - 1.5}" ${TX} font-size="${s}" fill="${O}">${b}</text>` : ''}`;
function jarG(t, i, own, q) {
  const x = 82 + i * 40.5, y = 24;
  if (!own) return `<g opacity=".5">${im('jar', x, y, 40, 90)}</g>${lockG(x + 20, y + 50)}`;
  return `${im('jar', x, y, 40, 90)}<clipPath id="cj${i}"><rect id="lv-${t.id}" x="${x}" y="${y + 87 - lvl(q)}" width="40" height="${lvl(q) + 4}"/></clipPath><g clip-path="url(#cj${i})">${im('j_' + t.id, x, y, 40, 90)}</g>${plate(x + 3, y + 33, 34, 26, t.lb[0], t.lb[1])}${badge(x + 33, y + 11, q, t.id)}`;
}
function trayG(t, i, own, q) {
  const x = 150 + (i % 4) * 58.5, y = 143 + Math.floor(i / 4) * 68, tx = `<text x="${x + 28}" y="${y + 60}" ${TX} font-size="10.5" fill="${O}" ${own ? '' : 'opacity=".6"'}>${t.s}</text>`;
  return own ? `<g id="im-${t.id}" ${dim(q)}>${im('t_' + t.id, x, y + 3, 56, 46)}</g>${tx}${badge(x + 49, y + 8, q, t.id)}` : `<g opacity=".28" filter="url(#gray)">${im('t_' + t.id, x, y + 3, 56, 46)}</g>${lockG(x + 28, y + 26)}${tx}`;
}
function bottleG(t, i, own, q) {
  const x = 149 + (i % 5) * 47, y = 356 + Math.floor(i / 5) * 69;
  return own ? `<g id="im-${t.id}" ${dim(q)}>${im('s_' + t.id, x + 5, y, 30, 62)}</g><text x="${x + 20}" y="${y + 61}" ${TX} font-size="10.5" fill="${O}" stroke="#fff8ea" stroke-width="3.5" paint-order="stroke">${t.n}</text>${badge(x + 37, y + 17, q, t.id)}` : `<g opacity=".28" filter="url(#gray)">${im('s_' + t.id, x + 5, y, 30, 62)}</g>${lockG(x + 20, y + 38, .45)}`;
}
const stackG = (x, y, w, h, n, q, id) => `<g id="im-${id}" ${dim(q)}>${im(id, x, y, w, h)}</g><text x="${x + w / 2}" y="${y + h - 9}" ${TX} font-size="15" fill="${O}" stroke="#fff" stroke-width="3" paint-order="stroke">${n}</text>${badge(x + w - 5, y - 1, q, id)}`;
const binG = (y, k, n) => `<rect x="8" y="${y}" width="134" height="66" rx="11" fill="${k == 'ice' ? '#dff1fa' : '#ffe7bb'}" ${st(1.8)}/>${im(k, 10, y + 2, 66, 60)}<text x="108" y="${y + 30}" ${TX} font-size="14" fill="${O}">${n}</text><text x="108" y="${y + 48}" ${TX} font-size="13" fill="#b8375e" id="${k}T"></text>`;
function counterSVG(own, qty) {
  return `<svg id="counter" viewBox="0 0 390 496" role="group" aria-label="Quầy pha chế"><defs><filter id="gray"><feColorMatrix type="saturate" values="0"/></filter></defs><rect x="-300" width="990" height="496" fill="#fff1d6"/><rect x="-300" width="990" height="110" fill="#fbdcb9"/>${Array.from({ length: 17 }, (_, i) => `<path d="M${i * 26 - 13} 0v110" stroke="#f3cba1" stroke-width="1.5"/>`).join('')}<path d="M-300 30h990M-300 60h990M-300 90h990" stroke="#f3cba1" stroke-width="1.5"/><rect x="-300" y="106" width="990" height="24" fill="#d9a077" ${st(1.8)}/><path d="M-300 113h300M20 120h90m40-6h120m30 7h70" stroke="#b9805a" stroke-width="1.5" stroke-linecap="round"/><path d="M-300 131h990v6h-990z" fill="#5b3630" opacity=".1"/>
  <g id="stacks">${stacksG(qty)}</g><g id="jars">${jarsG(own, qty)}</g>
  ${tap('seal', 326, 4, 62, 124, 'Máy dán nắp, giao cho khách', im('seal', 326, 34, 61, 88) + `<g class="plate">${plate(334, 10, 46, 20, 'GIAO', '', 13)}</g>`)}
  ${im('board', 8, 141, 134, 164)}<g id="mix"></g>
  ${tap('trash', 8, 309, 134, 40, 'Đổ bỏ ly đang pha', `<rect x="8" y="309" width="134" height="40" rx="11" fill="#fffaf0" ${st(1.8)}/>${im('bin', 21, 311, 24, 36)}<text x="90" y="334" ${TX} font-size="15" fill="${O}">Đổ bỏ</text>`)}
  <rect x="146" y="140" width="241" height="209" rx="10" fill="#f6dcb4" ${st(1.8)}/><g id="trays">${traysG(own, qty)}</g>
  ${tap('ice', 8, 354, 134, 66, 'Thêm đá', binG(354, 'ice', 'Đá'))}${tap('sugar', 8, 424, 134, 66, 'Thêm đường', binG(424, 'sugar', 'Đường'))}
  <rect x="146" y="353" width="241" height="139" rx="10" fill="#b9805a" ${st(1.8)}/><path d="M151 358h231v62H151zM151 427h231v61H151z" fill="#efc99c"/><g id="bottles">${bottlesG(own, qty)}</g></svg>`;
}
const stacksG = q => tap('cup:M', 4, 60, 38, 68, 'Ly size M', stackG(5, 74, 35, 44, 'M', q('cupM'), 'cupM')) + tap('cup:L', 43, 38, 38, 90, 'Ly size L', stackG(43, 52, 38, 66, 'L', q('cupL'), 'cupL'));
const jarsG = (own, q) => TEAS.map((t, i) => own[t.id] ? tap('add:' + t.id, 82 + i * 40.5, 20, 40, 98, t.n, jarG(t, i, 1, q(t.id))) : jarG(t, i, 0, 0)).join('');
const traysG = (own, q) => TOPS.map((t, i) => own[t.id] ? tap('add:' + t.id, 149 + (i % 4) * 58.5, 143 + Math.floor(i / 4) * 68, 58, 66, t.n, trayG(t, i, 1, q(t.id))) : trayG(t, i, 0, 0)).join('');
const bottlesG = (own, q) => FLAVS.map((t, i) => own[t.id] ? tap('add:' + t.id, 147 + (i % 5) * 47, 355 + Math.floor(i / 5) * 69, 46, 66, 'Siro ' + t.n, bottleG(t, i, 1, q(t.id))) : bottleG(t, i, 0, 0)).join('');
function updateStock(own, qty) { // chỉ sửa con số và mức nước, không vẽ lại ảnh
  for (const id in ALL) { const b = document.getElementById('b-' + id); if (!b) continue; const q = qty(id); b.setAttribute('class', 'badge' + (q < 1 ? ' zero' : q < 3 ? ' low' : '')); b.querySelector('text').textContent = q; document.getElementById('im-' + id)?.setAttribute('opacity', q ? 1 : .32); const l = document.getElementById('lv-' + id); if (l) { l.setAttribute('y', 111 - lvl(q)); l.setAttribute('height', lvl(q) + 4) } }
}
