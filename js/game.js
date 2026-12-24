// Luật chơi: kho, khách, tính tiền, qua ngày. Không đụng tới giao diện.
const KEY = 'tiem-tra-dau-hem';
let S = null;
const newState = () => ({
  v: 1, ts: 0, name: 'Tiệm Trà Đầu Hẻm', day: 1, money: 300, energy: 100, theme: 'dau', sfx: 1, music: 1, hint: 1,
  own: { hongtra: 1, suatra: 1, dao: 1, den: 1, traicay: 1 }, staff: {}, price: { sizeL: 8 },
  stock: { suatra: [{ q: 5, x: 2 }], hongtra: [{ q: 5, x: 2 }], den: [{ q: 6, x: 2 }], traicay: [{ q: 4, x: 4 }], dao: [{ q: 4, x: 9 }], cupM: [{ q: 15, x: 99 }], cupL: [{ q: 10, x: 99 }] },
  reviews: [], rsum: 0, rcount: 0, friends: {}, weather: 'mat', next: 'nong', market: null, src: 'quen', deal: 1, boost: 1, ads: 0,
  rent: 180, rentIn: 7, loan: null, powerCut: 0, hist: [], ev: null, served: 0,
});
const G = {
  today: null, cart: {},
  fresh() { return { rev: 0, tips: 0, cogs: 0, extra: 0, served: 0, lost: 0, stars: [], fee: 0, sold: {} } },
  qty: id => (S.stock[id] || []).reduce((a, b) => a + b.q, 0),
  life(id) { const i = ALL[id]; if (i.k == 'cup') return 99; return Math.max(1, i.life + (S.own.tu ? 1 : 0) + (S.staff.sau ? 1 : 0) - (S.src == 'cho' ? 1 : 0)) },
  cost(id) { const i = ALL[id]; let c = i.c * (S.src == 'cho' ? .8 : 1) * S.deal; if (S.market && S.market.id == id) c *= S.market.k; if (S.staff.sau && i.k != 'cup') c *= .88; return c },
  put(id, q, x) { (S.stock[id] ||= []).push({ q, x }) },
  take(id) { const l = (S.stock[id] || []).filter(b => b.q > 0).sort((a, b) => a.x - b.x); if (!l.length) return false; l[0].q--; S.stock[id] = l.filter(b => b.q > 0); if (G.today) G.today.cogs += ALL[id].c; return true },
  price: id => S.price[id] ?? ALL[id].p,
  owned: l => l.filter(i => S.own[i.id]),
  cartCost: () => Object.entries(G.cart).reduce((a, [id, n]) => a + n * G.cost(id), 0),
  rating: () => S.rcount ? S.rsum / S.rcount : 0,
  wages: () => STAFF.reduce((a, s) => a + (S.staff[s.id] ? s.wage : 0), 0),
  power() { const w = 10 + GEAR.reduce((a, g) => a + (S.own[g.id] ? g.w : 0), 0); return S.powerCut > 0 ? w / 2 : w },
  wday: () => (S.day - 1) % 7,
  buyCart() { const c = G.cartCost(); if (c > S.money + .01) return false; S.money -= c; for (const [id, n] of Object.entries(G.cart)) if (n) G.put(id, n, G.life(id)); G.cart = {}; return true },
  expected() {
    const its = [...G.owned(TEAS), ...G.owned(FLAVS), ...G.owned(TOPS)], r = its.reduce((a, i) => a + G.price(i.id) / i.p, 0) / its.length;
    let n = 7 + Math.min(S.day, 20) * .55; n *= WEATHER[S.weather].k; if (S.weather == 'nong' && S.own.lanh) n *= 1.1;
    if (G.wday() > 4) n *= 1.25; if (S.own.den) n *= 1.2; if (S.own.trang) n *= 1.1; if (S.ads) n *= 1.3; n *= S.boost;
    if (S.rcount > 5) n *= .7 + G.rating() / 5 * .4; n *= Math.max(.5, Math.min(1.2, 1 - (r - 1) * 1.1)); return Math.max(4, Math.round(n));
  },
  online: () => S.own.app ? Math.round(G.expected() * (S.weather == 'mua' ? .6 : .28)) : 0,
  suggest() { // gợi ý lượng cần nấu theo số khách dự đoán, trong tầm tiền đang có
    const n = (G.expected() + G.online()) * 1.12, t = G.owned(TEAS), p = G.owned(TOPS), f = G.owned(FLAVS), want = {};
    t.forEach(i => want[i.id] = Math.ceil(n / t.length * 1.25)); p.forEach(i => want[i.id] = Math.ceil(n * .85 / p.length * 1.2)); f.forEach(i => want[i.id] = Math.ceil(n * .35 / f.length * 1.3));
    want.cupM = Math.ceil(n * .65); want.cupL = Math.ceil(n * .5); G.cart = {};
    const need = Object.entries(want).map(([id, w]) => [id, Math.max(0, w - G.qty(id))]).filter(e => e[1]);
    const tot = need.reduce((a, [id, q]) => a + q * G.cost(id), 0), k = Math.min(1, S.money / (tot || 1)); need.forEach(([id, q]) => { const m = Math.floor(q * k); if (m) G.cart[id] = m });
  },

  /* ----- đơn hàng ----- */
  drink() {
    const hot = S.weather == 'nong', cold = S.weather == 'mua', w = l => { const a = l.flatMap(([i, k]) => Array(Math.max(1, Math.round(k * 4))).fill(i)); return pick(a) };
    const tea = w(G.owned(TEAS).map(t => [t.id, (['suatra', 'matcha', 'thai'].includes(t.id) ? cold ? 1.6 : 1 : hot ? 1.5 : 1) * Math.max(.4, 1.6 - G.price(t.id) / t.p * .6)]));
    const fl = G.owned(FLAVS), tp = G.owned(TOPS), tops = [], n = Math.random() < .14 ? 0 : Math.random() < .22 && tp.length > 1 ? 2 : 1;
    while (tops.length < n) { const x = pick(tp).id; if (!tops.includes(x)) tops.push(x) }
    return { size: Math.random() < (hot ? .5 : .38) ? 'L' : 'M', tea, fl: fl.length && Math.random() < (['hongtra', 'luctra', 'olong'].includes(tea) ? .5 : .15) ? pick(fl).id : null, tops, sugar: pick([1, 2, 2, 3, 3, 4, 0]), ice: hot ? pick([2, 3, 3, 1]) : cold ? pick([0, 1, 1, 2]) : pick([0, 1, 2, 2, 3]) };
  },
  value(d) { return G.price(d.tea) + (d.size == 'L' ? S.price.sizeL : 0) + (d.fl ? G.price(d.fl) : 0) + d.tops.reduce((a, t) => a + G.price(t), 0) },
  fair(d) { return ALL[d.tea].p + (d.size == 'L' ? 8 : 0) + (d.fl ? ALL[d.fl].p : 0) + d.tops.reduce((a, t) => a + ALL[t].p, 0) },
  customer(online) {
    const seen = G.today.regs ||= {}, here = REGULARS.filter(r => !seen[r.id] && S.own[r.o.tea] && r.o.tops.every(t => S.own[t]) && (!r.o.fl || S.own[r.o.fl]));
    const reg = !online && here.length && Math.random() < .2 ? pick(here) : null; if (reg) seen[reg.id] = 1;
    const look = online ? SHIPPER : reg ? reg.look : randomLook(), pts = reg ? S.friends[reg.id] || 0 : 0;
    const items = [reg ? { ...reg.o, tops: [...reg.o.tops] } : G.drink()]; if (!reg && Math.random() < (online ? .35 : S.day > 2 ? .14 : 0)) items.push(G.drink());
    let pat = 52 * (S.own.ghe ? 1.25 : 1) * (S.staff.ti ? 1.25 : 1) * (S.energy < 30 ? .82 : 1) * (online ? 1.35 : 1) * (S.weather == 'nong' && !S.own.lanh ? .92 : 1) * (S.day < 3 ? 1.4 : 1); pat *= 1 + (items.length - 1) * .55;
    return { id: Math.random(), look, reg, online, name: reg ? reg.n : online ? 'Đơn online' : look.i == 'b9' ? 'Ông Tư' : look.i == 'b6' ? 'Bác Lan' : pick(NAMES[look.g]), self: reg ? reg.self : look.self || 'mình', usual: !!reg && pts >= 3, items, idx: 0, pat, left: pat, errs: 0, pay: 0, over: 0 };
  },
  diff(d, c) { // số lỗi giữa đơn và ly đã pha
    if (!c.tea) return 9; let e = 0; if (c.tea != d.tea) e += 3; if (c.size != d.size) e += 1; if ((c.fl || null) != d.fl) e += 1.5;
    e += d.tops.filter(t => !c.tops.includes(t)).length + c.tops.filter(t => !d.tops.includes(t)).length; e += Math.min(1, Math.abs(c.sugar - d.sugar) * .5) + Math.min(1, Math.abs(c.ice - d.ice) * .5); return e;
  },
  finish(c) { // khách nhận đủ ly
    const f = c.left / c.pat, T = G.today; let s = 5 - c.errs * 1.1; const slow = f < .15 ? 2 : f < .4 ? 1 : 0; s -= Math.max(0, slow - (S.own.lanh ? .6 : 0));
    const over = c.pay / c.fairv; if (over > 1.25) s -= 1; if (over > 1.5) s -= 1; s = Math.max(1, Math.min(5, Math.round(s)));
    const refuse = c.errs >= 3; let pay = refuse ? 0 : c.pay, tip = 0; if (c.online) { T.fee += pay * .2; pay *= .8 }
    if (s == 5 && Math.random() < (S.own.coi ? .55 : .3) + (c.reg ? .25 : 0)) tip = pick([2, 3, 5]);
    S.money += pay + tip; T.rev += pay; T.tips += tip; T.served++; S.served++;
    G.rate(c, s, refuse || c.errs >= 1 ? 'wrong' : slow && s < 5 ? (s < 4 ? 'slow' : 'ok') : over > 1.25 ? 'price' : s > 4 ? 'good' : 'ok');
    let story = null; if (c.reg) { const p0 = S.friends[c.reg.id] || 0; if (s >= 4) { const p = S.friends[c.reg.id] = p0 + 1; if (p % 2 == 0 && p / 2 <= 3) story = c.reg.st[p / 2 - 1]; if (p == 6) { S.money += 60; T.extra += 60 } } else S.friends[c.reg.id] = Math.max(0, p0 - 1) }
    return { s, pay: pay + tip, tip, refuse, story };
  },
  rate(c, s, why) { G.today.stars.push(s); S.rsum += s; S.rcount++; if (Math.random() < (s < 4 ? .8 : .45)) { S.reviews.unshift({ n: c.name, l: c.look, s, t: pick(SAY[why]), d: S.day, o: c.items[0], r: '' }); S.reviews.length = Math.min(S.reviews.length, 40) } },
  leave(c) { G.today.lost++; G.rate(c, c.idx ? 2 : 1, 'left'); if (c.reg) S.friends[c.reg.id] = Math.max(0, (S.friends[c.reg.id] || 0) - 1) },
  inStock: d => G.qty(d.tea) > 0 && G.qty('cup' + d.size) > 0 && (!d.fl || G.qty(d.fl) > 0) && d.tops.every(t => G.qty(t) > 0),

  /* ----- hết ngày ----- */
  endDay() {
    const T = G.today, r = { ...T, day: S.day, wage: G.wages(), power: G.power(), rent: 0, loan: 0, spoil: 0, spoilList: [], quit: [] };
    S.rentIn--; if (S.rentIn <= 0) { r.rent = S.rent; S.rentIn = 7 } if (S.loan) { r.loan = Math.min(S.loan.left, 60); S.loan.left -= r.loan; if (S.loan.left <= 0) S.loan = null }
    S.money -= r.wage + r.power + r.rent + r.loan;
    for (const id in S.stock) { if (ALL[id].k == 'cup') continue; let gone = 0; S.stock[id].forEach(b => { b.x--; if (b.x <= 0) gone += b.q }); if (gone) { r.spoil += gone * ALL[id].c; r.spoilList.push(gone + ' ' + ALL[id].n.toLowerCase()) } S.stock[id] = S.stock[id].filter(b => b.x > 0) }
    for (const s of STAFF) { const m = S.staff[s.id]; if (!m) continue; m.days++; m.mood = Math.max(0, m.mood - 7 - (T.served > 20 ? 3 : 0)); if (m.mood < 12) { delete S.staff[s.id]; r.quit.push(s.n) } }
    S.energy = Math.max(0, S.energy - (S.staff.na ? 34 : 42)); r.net = T.rev + T.tips + T.extra - r.wage - r.power - r.rent - r.loan; r.avg = T.stars.length ? T.stars.reduce((a, b) => a + b, 0) / T.stars.length : 0;
    S.hist.push({ d: S.day, rev: T.rev + T.tips + T.extra, net: r.net, n: T.served, avg: r.avg }); S.hist = S.hist.slice(-30); if (S.powerCut > 0) S.powerCut--; S.boost = 1; S.deal = 1; S.ads = 0; return r;
  },
  nextDay() {
    S.day++; S.weather = S.next; S.next = pick(['nong', 'nong', 'mat', 'mat', 'mua']); S.energy = Math.max(0, Math.min(100, S.energy));
    const o = [...G.owned(TEAS), ...G.owned(TOPS), ...G.owned(FLAVS)]; S.market = Math.random() < .5 ? { id: pick(o).id, k: pick([.7, .8, 1.25, 1.4]) } : null;
    const pool = EVENTS.filter(e => e.id != S.lastEv && !(e.id == 'doithu' && S.day < 5) && !(e.id == 'chunha' && S.day < 6)); S.ev = Math.random() < .6 ? pick(pool).id : null; if (S.ev) S.lastEv = S.ev;
    if (S.money < 40 && S.loan && Object.keys(S.stock).filter(k => ALL[k].k == 'tea').reduce((a, k) => a + G.qty(k), 0) < 5) { S.money += 150; S.mom = 1 }
    G.today = null; G.cart = {};
  },
};
