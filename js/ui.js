// Giao diện: vẽ màn hình, nhận thao tác, chạy một ngày bán hàng.
const $ = s => document.querySelector(s), app = $('#app');
let view = 'title', tab = 'quan', sub = { kho: 'tea', up: 'tea', gia: 'tea', so: 'quen' }, D = null, db = null, uidv = null, saveT;

/* ---------- lưu ---------- */
function save(now) { if (!S) return; S.ts = Date.now(); const j = JSON.stringify(S); try { localStorage.setItem(KEY, j) } catch { } clearTimeout(saveT); saveT = setTimeout(() => { if (db && uidv) db.doc('data/users/' + uidv + '/save').set({ j, ts: S.ts }).catch(() => { }) }, now ? 0 : 1500) }
function loadLocal() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s?.v == 1) return { ...newState(), ...s } } catch { } return null }
async function cloud() { try { if (!window.claude?.use) return; const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]); if (!d || !u) return; const id = await u.id(); if (!id) return; const sn = await d.doc('data/users/' + id + '/save').get(); if (sn.exists) { const x = sn.data(); if (view == 'title' && x.ts > (S?.ts || 0)) { S = { ...newState(), ...JSON.parse(x.j) }; theme(); render() } } db = d; uidv = id } catch { } }

/* ---------- mảnh ghép ---------- */
const theme = () => { const t = THEMES.find(t => t[0] == (S?.theme || 'dau')), r = document.documentElement.style;['bg', 'panel', 'ac', 'acd', 'ink', 'soft', 'line'].forEach((k, i) => r.setProperty('--' + k, t[i + 2])); r.setProperty('--on', t[0] == 'dem' ? '#33202a' : '#fff') };
const stars = (v, c = '') => `<span class="stars ${c}" role="img" aria-label="${v.toFixed(1)} trên 5 sao"><i style="width:${v / 5 * 100}%"></i></span>`;
const btn = (a, t, c = '', x = '') => `<button class="btn ${c}" data-a="${a}" ${x}>${t}</button>`;
const row = (i, t, d, r, c = '') => `<li class="row ${c}"><span class="ico">${i}</span><span class="mid"><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span>${r}</li>`;
const chips = (g, l) => `<div class="chips" role="tablist">${l.map(([k, i, t]) => `<button role="tab" aria-selected="${sub[g] == k}" data-a="sub:${g}:${k}">${i}<span>${t}</span></button>`).join('')}</div>`;
const K3 = [['tea', ic('tea'), 'Trà'], ['fl', fruitIcon('dau'), 'Hương'], ['top', topIcon('den'), 'Topping']];
const LIST = { tea: TEAS, fl: FLAVS, top: TOPS, cup: CUPS };
const wic = w => ic(WEATHER[w].ic);
const hud = mid => `<header class="hud"><button class="round" data-a="${view == 'day' ? 'pause' : 'settings'}" aria-label="${view == 'day' ? 'Tạm dừng' : 'Cài đặt'}">${ic(view == 'day' ? 'pause' : 'gear')}</button><div class="hl1"><b>Ngày ${S.day}</b><small id="clock">${mid}</small></div><div class="hm"><small>${esc(S.name)}</small><b id="money">${fmt(S.money)}</b></div><div class="hr">${stars(G.rating())}<small id="rate">${S.rcount ? G.rating().toFixed(1).replace('.', ',') + ' · ' + S.rcount + ' đánh giá' : 'Chưa có đánh giá'}</small></div></header>`;

/* ---------- các màn ---------- */
function render(keep) {
  const y = keep ? $('.page')?.scrollTop : 0; app.className = view; app.innerHTML = { title: vTitle, prep: vPrep, day: vDay }[view](); if (y) $('.page').scrollTop = y;
}
const vTitle = () => `${titleScene()}<h1>Tiệm Trà<br>Đầu Hẻm</h1><div class="tbox">${S ? `<p>${esc(S.name)} · Ngày ${S.day} · ${fmt(S.money)}</p>${btn('go', 'Chơi tiếp', 'big')}<div class="duo">${btn('saves', 'Lưu game', 'link')}${btn('guide', 'Hướng dẫn', 'link')}${btn('askNew', 'Chơi lại', 'link')}</div>` : `<p>Pha trà, đón khách, lo tiền nhà, giữ sức mình</p>${btn('new', 'Mở tiệm', 'big')}<div class="duo">${btn('saves', 'Có mã lưu', 'link')}${btn('guide', 'Hướng dẫn', 'link')}</div>`}</div>`;
const NAV = [['quan', 'shop', 'Quán'], ['kho', 'box', 'Kho'], ['up', 'tool', 'Nâng cấp'], ['gia', 'tag', 'Giá bán'], ['sao', 'star', 'Đánh giá'], ['so', 'book', 'Sổ tay']];
function vPrep() {
  const c = G.cartCost(), ok = c <= S.money + .01, cta = c > 0 ? btn('cook', `Nấu và nhập · ${fmt(c)}`, 'big' + (ok ? '' : ' off')) : btn('open', `Mở cửa ngày ${S.day}`, 'big');
  return `${shelfScene()}${hud('Chuẩn bị')}<main class="page"><div class="valance"></div>${{ quan: pQuan, kho: pKho, up: pUp, gia: pGia, sao: pSao, so: pSo }[tab]()}</main><footer class="foot">${cta}<nav>${NAV.map(([k, i, t]) => `<button data-a="tab:${k}" ${tab == k ? 'aria-current="page"' : ''}>${ic(i)}<span>${t}</span></button>`).join('')}</nav></footer>`;
}
function pQuan() {
  const m = l => G.owned(l).map(i => `<li><span>${i.n}</span><b>${i.k == 'tea' ? '' : '+'}${fmt(G.price(i.id))}</b></li>`).join(''), W = WEATHER[S.weather], n = G.expected() + G.online();
  return `<button class="sign" data-a="rename">${esc(S.name)} ${ic('pen')}</button><section class="card today"><div class="wx">${wic(S.weather)}<div><b>${WDAY[G.wday()]}, ${W.n.toLowerCase()}</b><small>${W.tip}</small></div></div>
  <div class="facts"><div>${ic('staff')}<b>~${n}</b><small>khách dự kiến</small></div><div>${ic('house')}<b>${S.rentIn == 1 ? 'Hôm nay' : S.rentIn + ' ngày'}</b><small>trả nhà ${fmt(S.rent)}</small></div><div>${wic(S.next)}<b>Mai</b><small>${WEATHER[S.next].n.toLowerCase()}</small></div></div>
  <div class="energy"><span>${ic('heart')} Sức của bạn</span><div class="bar ${S.energy < 30 ? 'bad' : ''}"><i style="width:${S.energy}%"></i></div><b>${Math.round(S.energy)}</b></div>${S.energy < 30 ? `<p class="warn">Bạn đang đuối, pha chậm nên khách mau sốt ruột. Nghỉ một ngày nhé?</p>` : ''}
  ${S.market ? `<p class="news">${ic('basket')} ${ALL[S.market.id].n} hôm nay ${S.market.k > 1 ? 'tăng' : 'giảm'} giá ${Math.round(Math.abs(S.market.k - 1) * 100)}%</p>` : ''}${S.money < 60 && !S.loan ? btn('loan', 'Vay dì Tư 300k', 'soft wide') : ''}${btn('rest', 'Đóng cửa nghỉ một ngày', 'soft wide')}</section>
  <section class="board"><h2>Menu hôm nay</h2><ul>${m(TEAS)}</ul>${G.owned(FLAVS).length ? `<h3>Hương vị</h3><ul>${m(FLAVS)}</ul>` : ''}<h3>Topping</h3><ul>${m(TOPS)}</ul><p>Size L +${fmt(S.price.sizeL)}</p></section>`;
}
function pKho() {
  const k = sub.kho, l = k == 'cup' ? CUPS : G.owned(LIST[k]);
  return `<section class="card"><h2>Kho hàng</h2><div class="seg"><button data-a="src:quen" aria-pressed="${S.src == 'quen'}"><b>Đại lý quen</b><small>Tươi, giá chuẩn</small></button><button data-a="src:cho" aria-pressed="${S.src == 'cho'}"><b>Chợ đầu mối</b><small>Rẻ 20%, mau hư hơn 1 ngày</small></button></div>${chips('kho', [...K3, ['cup', cup({ size: 'M' }, 'mini'), 'Ly']])}<ul class="list">${l.map(i => {
    const q = G.qty(i.id), b = (S.stock[i.id] || []).filter(b => b.q).sort((a, b) => a.x - b.x)[0], n = G.cart[i.id] || 0, mk = S.market?.id == i.id ? (S.market.k > 1 ? ' up' : ' dn') : '';
    return row(iconOf(i), i.n, `Còn <b class="${q < 3 ? 'red' : ''}">${q}</b>${b && i.k != 'cup' ? ` · <span class="${b.x < 2 ? 'red' : ''}">${b.x < 2 ? 'hết hạn tối nay' : 'dùng ' + b.x + ' ngày'}</span>` : ''} · <span class="${mk}">${fmt(G.cost(i.id))}/${i.k == 'cup' ? 'cái' : 'phần'}</span>`, `<span class="step"><button data-a="cart:${i.id}:-1" aria-label="Bớt ${i.n}">−</button><output>${n}</output><button data-a="cart:${i.id}:1" aria-label="Thêm ${i.n}">+</button></span>`)
  }).join('')}</ul><div class="duo">${btn('suggest', 'Tính giúp theo ~' + (G.expected() + G.online()) + ' khách', 'soft')}${btn('clear', 'Xóa giỏ', 'soft')}</div></section>`;
}
const buyB = (a, p) => btn(a, `<b>${fmt(p)}</b><small>Mua</small>`, 'buy' + (S.money < p ? ' off' : '')), done = '<span class="ok" aria-label="Đã có">✓</span>';
function pUp() {
  const k = sub.up; let h = '';
  if (LIST[k]) h = LIST[k].map(i => row(iconOf(i), i.n, `Bán khoảng ${k == 'tea' ? '' : '+'}${fmt(i.p)}, vốn ${fmt(i.c)}`, S.own[i.id] ? done : buyB('buy:' + i.id, i.buy))).join('');
  if (k == 'gear') h = GEAR.map(i => row(ic(i.ic), i.n, i.d + (i.w ? `. Điện +${fmt(i.w)}/ngày` : ''), S.own[i.id] ? done : buyB('buy:' + i.id, i.buy))).join('');
  if (k == 'online') h = ONLINE.map(i => row(ic(i.ic), i.n, i.d, S.own[i.id] ? done : buyB('buy:' + i.id, i.buy))).join('') + row(ic('star'), 'Chạy quảng cáo hôm nay', 'Thêm 30% khách, chỉ trong ngày', S.ads ? done : buyB('ads', 60));
  if (k == 'staff') h = STAFF.map(s => { const m = S.staff[s.id]; return `<li class="row staff"><span class="face">${person(s.look, !m ? 1 : m.mood > 65 ? 2 : m.mood > 30 ? 1 : 0)}</span><span class="mid"><b>${s.n}</b><small>${s.role}. ${s.d}</small><small>Lương ${fmt(s.wage)}/ngày${m ? ` · làm ${m.days} ngày` : ''}</small>${m ? `<span class="bar ${m.mood < 30 ? 'bad' : ''}" title="Tinh thần"><i style="width:${m.mood}%"></i></span><span class="duo">${btn('bonus:' + s.id, 'Thưởng 20k', 'soft')}${btn('fire:' + s.id, 'Cho nghỉ', 'soft')}</span>` : ''}</span>${m ? '' : buyB('hire:' + s.id, s.hire).replace('Mua', 'Thuê')}</li>` }).join('');
  return `<section class="card"><h2>Nâng cấp</h2>${chips('up', [...K3, ['gear', ic('tool'), 'Trang bị'], ['staff', ic('staff'), 'Nhân viên'], ['online', ic('phone'), 'Online']])}<ul class="list">${h}</ul></section>`;
}
function pGia() {
  const k = sub.gia, r = (id, i, n, hint, c, v) => row(i, n, `Khách thấy hợp lý: ${fmt(hint)}${c != null ? ` · Vốn ${fmt(c)} · <b class="${v - c < 0 ? 'red' : ''}">Lãi ${fmt(v - c)}</b>` : ''}`, `<span class="step"><button data-a="price:${id}:-1" aria-label="Giảm giá ${n}">−</button><output class="${v > hint * 1.25 ? 'red' : ''}">${fmt(v)}</output><button data-a="price:${id}:1" aria-label="Tăng giá ${n}">+</button></span>`);
  return `<section class="card"><h2>Giá bán</h2><p class="note">Bán cao hơn nhiều so với giá hợp lý thì vắng khách và dễ bị chê đắt.</p>${chips('gia', [...K3, ['size', cup({ size: 'L' }, 'mini'), 'Size']])}<ul class="list">${k == 'size' ? r('sizeL', cup({ size: 'L', tea: 'hongtra' }, 'mini'), 'Phụ thu size L', 8, null, S.price.sizeL) : G.owned(LIST[k]).map(i => r(i.id, iconOf(i), i.n, i.p, i.c, G.price(i.id))).join('')}</ul></section>`;
}
function pSao() {
  return `<section class="card"><h2>Đánh giá của khách</h2>${S.reviews.length ? `<div class="score"><b>${G.rating().toFixed(1).replace('.', ',')}</b><div>${stars(G.rating(), 'lg')}<small>${S.rcount} đánh giá</small></div></div><ul class="revs">${S.reviews.map((r, i) => `<li><span class="face">${person(r.l, r.s > 3 ? 2 : r.s > 2 ? 1 : 0)}</span><div><header><b>${esc(r.n)}</b><small>Ngày ${r.d}</small></header>${stars(r.s)}<p class="${r.s < 3 ? 'red' : ''}">${esc(r.t)}</p>${r.r ? `<blockquote><b>Phản hồi của quán</b><p>${esc(r.r)}</p><button class="link" data-a="reply:${i}">Sửa</button></blockquote>` : `<button class="link" data-a="reply:${i}">Trả lời khách</button>`}</div>${cup({ ...r.o, lid: 1 }, 'rc')}</li>`).join('')}</ul>` : `<div class="empty">${catBox()}<p>Chưa có ai đánh giá. Mở cửa bán ngày đầu tiên đi nào!</p></div>`}</section>`;
}
const catBox = () => `<svg viewBox="-70 -45 140 60" class="cat">${catSleep(0, 0)}</svg>`;
function pSo() {
  const k = sub.so; let h;
  if (k == 'quen') h = `<p class="note">Phục vụ tốt để thân hơn. Từ 3 tim, khách chỉ nói "như mọi khi" và bạn phải nhớ món.</p><ul class="list">${REGULARS.map(r => { const p = S.friends[r.id] || 0; return p ? `<li class="row staff"><span class="face">${person(r.look, 2)}</span><span class="mid"><b>${r.n}</b><small>${r.job}</small><span class="hearts" aria-label="${Math.min(p, 6)} trên 6 tim">${[0, 1, 2, 3, 4, 5].map(i => `<i class="${i < p ? 'on' : ''}">${ic('heart')}</i>`).join('')}</span><small>Món ruột: ${say(r.o)}</small>${r.st.slice(0, Math.min(3, Math.floor(p / 2))).map(t => `<q>${t}</q>`).join('')}</span></li>` : row(ic('lock'), 'Khách chưa quen', S.own[r.o.tea] ? 'Phục vụ một lần là quen' : 'Cần bán thêm ' + ALL[r.o.tea].n.toLowerCase(), '') }).join('')}</ul>`;
  if (k == 'tien') { const H = S.hist.slice(-7), mx = Math.max(1, ...H.map(x => x.rev)); h = (H.length ? `<div class="chart">${H.map(x => `<div><b>${Math.round(x.rev)}</b><i style="height:${Math.max(3, x.rev / mx * 110)}px"></i><small>N${x.d}</small></div>`).join('')}</div><p class="note">Tiền thu 7 ngày gần nhất, nghìn đồng</p><ul class="list bill">${H.slice().reverse().map(x => `<li><span>Ngày ${x.d} · ${x.n} khách · ${x.avg.toFixed(1).replace('.', ',')} sao</span><b class="${x.net < 0 ? 'red' : 'grn'}">${x.net > 0 ? '+' : ''}${fmt(x.net)}</b></li>`).join('')}</ul>` : '<p class="note">Bán xong ngày đầu tiên là có sổ sách.</p>') }
  if (k == 'bill') h = `<ul class="list bill"><li><span>Tiền nhà, trả sau ${S.rentIn} ngày</span><b>${fmt(S.rent)}</b></li><li><span>Điện, nước, đá, đường mỗi ngày</span><b>${fmt(G.power())}</b></li><li><span>Lương nhân viên mỗi ngày</span><b>${fmt(G.wages())}</b></li><li><span>Nợ dì Tư${S.loan ? ', trả 60k mỗi ngày' : ''}</span><b>${S.loan ? fmt(S.loan.left) : 'Không nợ'}</b></li></ul>${S.loan ? '' : `<p class="note">Dì Tư cho vay 300k, trả dần 360k, mỗi ngày 60k.</p>${btn('loan', 'Vay dì Tư 300k', 'soft wide')}`}`;
  return `<section class="card"><h2>Sổ tay</h2>${chips('so', [['quen', ic('heart'), 'Khách quen'], ['tien', ic('star'), 'Tổng kết'], ['bill', ic('house'), 'Hóa đơn']])}${h}</section>`;
}
const say = d => `${ALL[d.tea].n.toLowerCase()}${d.fl ? ' ' + ALL[d.fl].n.toLowerCase() : ''} size ${d.size}, ${d.tops.length ? d.tops.map(t => ALL[t].n.toLowerCase()).join(' và ') : 'không topping'}, ${d.sugar ? SUGAR[d.sugar] + '% đường' : 'không đường'}, ${ICE[d.ice]}`;

/* ---------- hộp thoại ---------- */
let after = null;
function sheet(h, close = true, c = '') { $('#sheet').innerHTML = `<div class="shade" ${close ? 'data-a="close"' : ''}></div><div class="sheet ${c}" role="dialog" aria-modal="true" tabindex="-1">${h}</div>`; $('#sheet .sheet').focus() }
const close = () => { $('#sheet').innerHTML = ''; if (after) { const f = after; after = null; f() } };
let toastT; function toast(t) { $('#toast').textContent = t; $('#toast').className = 'on'; clearTimeout(toastT); toastT = setTimeout(() => $('#toast').className = '', 2600) }
function morning() {
  if (S.mom) { S.mom = 0; save(); after = morning; return sheet(`${ic('heart', 'hero')}<h2>Mẹ gửi tiền lên</h2><p>"Mẹ bán được lứa rau, gửi con 150k xoay vốn. Ráng lên con!"</p>${btn('close', 'Thương mẹ', 'big')}`, false) }
  if (S.energy <= 5) { return sheet(`${ic('bed', 'hero')}<h2>Bạn đổ bệnh rồi</h2><p>Làm quá sức mấy ngày liền. Hôm nay buộc phải đóng cửa nằm nghỉ.</p>${btn('restGo', 'Nằm nghỉ', 'big')}`, false) }
  if (!S.ev) return; const e = EVENTS.find(e => e.id == S.ev);
  sheet(`${ic(e.ic, 'hero')}<h2>${e.t}</h2><p>${e.x}</p>${e.o.map((o, i) => btn('ev:' + i, o[0], i ? 'soft wide' : 'big')).join('')}`, false);
}
const settings = () => sheet(`<h2>${view == 'day' ? 'Tạm nghỉ tay' : 'Cài đặt'}</h2>${view == 'day' ? btn('close', 'Bán tiếp', 'big') : ''}<ul class="list">${[['sfx', 'Âm thanh', 'sound'], ['music', 'Nhạc nền', 'music'], ['hint', 'Viền gợi ý khi pha', 'bulb']].map(([k, t, i]) => row(ic(i), t, '', `<button class="sw" role="switch" aria-checked="${!!S[k]}" aria-label="${t}" data-a="set:${k}"><i></i></button>`)).join('')}</ul>${btn('saves', ic('box') + ' Lưu game, đổi máy', 'soft wide')}${btn('themes', ic('paint') + ' Màu giao diện', 'soft wide')}${btn('guide', ic('note') + ' Hướng dẫn', 'soft wide')}${view == 'day' ? btn('closeEarly', 'Ngưng nhận khách, dọn quán', 'soft wide') : ''}${btn('home', 'Về màn hình chính', 'link')}${view == 'day' ? '' : btn('close', 'Xong', 'big')}`);
const themes = () => sheet(`<h2>Màu giao diện</h2><div class="themes">${THEMES.map(t => `<button data-a="theme:${t[0]}" aria-pressed="${S.theme == t[0]}"><i style="background:linear-gradient(135deg,${t[2]} 50%,${t[4]} 50%)"></i>${t[1]}</button>`).join('')}</div>${btn('close', 'Xong', 'big')}`);
const guide = () => sheet(`<h2>Cách chơi</h2><ol class="guide"><li>${ic('box')}<div><b>Buổi sáng</b>Coi thời tiết, nấu trà và nhập hàng vừa đủ. Trà để qua ngày sẽ hư.</div></li><li>${cup({ size: 'M', tea: 'suatra', tops: ['den'], ice: 1 }, 'mini')}<div><b>Pha đúng lời khách</b>Lấy ly, rót trà, thêm siro, topping. Chạm ĐƯỜNG và ĐÁ nhiều lần để chỉnh mức.</div></li><li>${ic('robot')}<div><b>Dán nắp là giao</b>Chạm máy dán nắp để giao ly. Chạm hình khách ở trên để đổi người đang phục vụ.</div></li><li>${ic('house')}<div><b>Lo chuyện đời thường</b>Cứ 7 ngày trả tiền nhà. Mỗi ngày trả điện và lương.</div></li><li>${ic('heart')}<div><b>Giữ sức</b>Tối đến chọn ngủ, đi chợ, đăng bài hay gọi cho mẹ. Kiệt sức là phải đóng cửa.</div></li></ol>${btn('close', 'Hiểu rồi', 'big')}`);
function summary(r) {
  const L = (t, v, c) => v ? `<li><span>${t}</span><b class="${c}">${c == 'red' ? '−' : '+'}${fmt(v)}</b></li>` : '';
  sheet(`<h2>Hết ngày ${r.day}</h2><div class="score mid">${stars(r.avg, 'lg')}</div><div class="facts"><div><b>${r.served}</b><small>khách đã phục vụ</small></div><div><b>${r.lost}</b><small>khách bỏ về</small></div><div><b>${Math.round(S.energy)}</b><small>sức còn lại</small></div></div><ul class="list bill">${L('Bán nước' + (r.fee ? ' (đã trừ phí app ' + fmt(r.fee) + ')' : ''), r.rev, 'grn')}${L('Tiền tip', r.tips, 'grn')}${L('Thu khác', r.extra, 'grn')}${L('Điện, nước, đá, đường', r.power, 'red')}${L('Lương nhân viên', r.wage, 'red')}${L('Tiền nhà', r.rent, 'red')}${L('Trả nợ dì Tư', r.loan, 'red')}<li class="sum"><span>Còn lại trong ngày</span><b class="${r.net < 0 ? 'red' : 'grn'}">${r.net > 0 ? '+' : ''}${fmt(r.net)}</b></li></ul><p class="note">Chưa trừ tiền nhập hàng buổi sáng.${r.spoilList.length ? ` Phải đổ bỏ vì hết hạn: ${r.spoilList.join(', ')}, mất ${fmt(r.spoil)} vốn.` : ' Không phải đổ bỏ món nào, giỏi quá!'}${r.quit.length ? ` ${r.quit.join(', ')} mệt quá nên xin nghỉ việc.` : ''}</p>${btn('evening', 'Dọn quán, về nhà', 'big')}<p class="saved">Đã tự lưu</p>`, false);
}
const evening = () => sheet(`${ic('bed', 'hero')}<h2>Tối nay làm gì?</h2><p>Sức của bạn: ${Math.round(S.energy)} trên 100</p><div class="eve">${EVENING.map((e, i) => `<button data-a="eve:${i}">${ic(e.ic)}<b>${e.t}</b><small>${e.d}</small></button>`).join('')}</div>`, false);
function wake(msg) { G.nextDay(); S.pend = 0; view = 'prep'; tab = 'quan'; save(1); $('#sheet').innerHTML = ''; render(); if (msg) toast(msg); setTimeout(morning, 500) }

/* ---------- một ngày bán hàng ---------- */
function openDay() {
  if (!G.owned(TEAS).some(t => G.qty(t.id))) { tab = 'kho'; render(); return toast('Chưa có trà để bán, nấu trà trước đã') } if (G.qty('cupM') + G.qty('cupL') < 1) { tab = 'kho'; sub.kho = 'cup'; render(); return toast('Hết ly rồi, nhập thêm ly nhé') }
  save(1); G.today = G.fresh(); const n = G.expected(), on = G.online(), len = Math.min(180, 105 + S.day * 6), at = [];
  for (let i = 0; i < n; i++) at.push([(i + rnd(.1, .9)) / n * len * .93, 0]); for (let i = 0; i < on; i++) at.push([rnd(8, len * .9), 1]); at.sort((a, b) => a[0] - b[0]); at[0][0] = 1;
  D = { t: 0, len, at, q: [], cur: null, cup: null, naT: 9, run: 1, busy: 0, max: S.own.quay ? 5 : 3 }; view = 'day'; render(); Snd.play('bell'); last = performance.now(); preload(); requestAnimationFrame(loop);
}
const keep = []; function preload() { if (keep.length) return; for (const p of ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a10', ...GUESTS.map(g => g[0])]) for (const m of 'nha') { const x = new Image(); x.src = `img/${p}${m}.webp`; keep.push(x) } }
const vDay = () => `${hud('')}<section class="street ${S.weather}">${streetScene(S.own)}<svg class="awn" viewBox="0 0 390 40" preserveAspectRatio="none" aria-hidden="true">${awning(0, 22, 390, 11)}</svg><div class="queue" id="queue"></div><div class="talk" id="talk"></div><div id="fx"></div></section>${counterSVG(S.own, G.qty)}`;
let last = 0;
function loop(now) {
  if (view != 'day' || !D) return; const dt = Math.min(.1, (now - last) / 1000); last = now; requestAnimationFrame(loop); if ($('#sheet').innerHTML || document.hidden) return;
  D.t += dt; while (D.at.length && D.at[0][0] <= D.t) { const [, on] = D.at.shift(); if (D.q.length >= D.max) { G.today.lost++; toast('Quầy kín chỗ, một khách bỏ đi'); continue } const c = G.customer(on); D.q.push(c); Snd.play('bell'); if (!D.cur) D.cur = c; drawQ() }
  let ch = 0; for (const c of [...D.q]) { if (c.done) continue; c.left -= dt; if (c.left <= 0) { G.leave(c); drop(c); Snd.play('bad'); fx('Bỏ về', 'bad'); ch = 1 } } if (ch) drawQ();
  if (S.staff.na) { D.naT -= dt; if (D.naT <= 0) naHelp() }
  for (const c of D.q) { const f = Math.max(0, c.left / c.pat), e = document.getElementById('q' + c.id); if (e) { e.style.setProperty('--p', f * 360 + 'deg'); e.style.setProperty('--c', f > .5 ? '#4aa583' : f > .25 ? '#efac34' : '#e2514f') } if (c == D.cur) { const p = $('#pat'); if (p) { p.style.width = f * 100 + '%'; p.style.background = f > .5 ? '#4aa583' : f > .25 ? '#efac34' : '#e2514f'; const m = f > .35 ? 1 : 0; if (m != D.mood) { D.mood = m; $('#talk .person').innerHTML = personG(c.look, m) } } } }
  const h = 8 + Math.min(1, D.t / D.len) * 12, k = $('#clock'), tx = String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.floor(h % 1 * 6) * 10).padStart(2, '0'); if (k.textContent != tx) { k.textContent = tx; const s = $('.street'); s.style.setProperty('--n', Math.max(0, (h - 16) / 4)); s.style.setProperty('--d', Math.max(0, Math.min(1, (h - 14) / 4))) }
  if (!D.at.length && !D.q.length && D.t > 3 && !D.busy) { D.run = 0; const r = G.endDay(); G.sum = r; D = null; S.pend = 1; save(1); Snd.play('win'); summary(r) }
}
function drop(c) { D.q = D.q.filter(x => x != c); if (D.cur == c) D.cur = D.q[0] || null }
function naHelp() { // Bé Na tự pha cho khách đang chờ mà bạn chưa phục vụ
  const m = S.staff.na, c = D.q.find(c => c != D.cur && !c.done && G.inStock(c.items[c.idx])); D.naT = c ? Math.max(9, 19 - m.days * .4) * (m.mood < 30 ? 1.5 : 1) : 2; if (!c) return; const d = c.items[c.idx];
  G.take('cup' + d.size); G.take(d.tea); if (d.fl) G.take(d.fl); d.tops.forEach(t => G.take(t)); if (Math.random() < .07) c.errs += 1; toast('Bé Na pha giúp một ly cho ' + c.name); hand(c, d); stock();
}
function hand(c, d) { c.pay += G.value(d); c.fairv = (c.fairv || 0) + G.fair(d); c.idx++; if (c.idx < c.items.length) { drawQ(); return } const r = G.finish(c); drop(c); drawQ(); hudUp(); Snd.play(r.refuse ? 'bad' : 'coin'); fx(`<span class="pf">${person(c.look, r.s > 3 ? 2 : r.s > 2 ? 1 : 0)}</span>` + (r.refuse ? 'Khách trả lại ly' : '+' + fmt(r.pay)) + `<br>${stars(r.s)}`, r.refuse ? 'bad' : ''); if (r.story) { const g = c.reg; setTimeout(() => D && sheet(`<div class="storyface">${person(g.look, 2)}</div><h2>${g.n}</h2><p>"${g.st[(S.friends[g.id] / 2) - 1] || r.story}"</p>${S.friends[g.id] == 6 ? '<p class="note">Đã thành khách ruột, gửi tặng quán 60k.</p>' : ''}${btn('close', 'Cười với ' + g.self, 'big')}`), 500) } }
const hudUp = () => { $('#money').textContent = fmt(S.money); $('.hud .stars i').style.width = G.rating() * 20 + '%'; $('#rate').textContent = G.rating().toFixed(1).replace('.', ',') + ' · ' + S.rcount + ' đánh giá' };
function fx(h, c = '') { const e = document.createElement('div'); e.className = 'pop ' + c; e.innerHTML = h; $('#fx')?.append(e); setTimeout(() => e.remove(), 1500) }
const order = () => D.cur && D.cur.items[D.cur.idx];
function drawQ() {
  if (!$('#queue')) return; D.mood = 1; $('#queue').innerHTML = D.q.map(c => `<button id="q${c.id}" class="${c == D.cur ? 'on' : ''}" data-a="pickc:${c.id}" aria-label="Phục vụ ${c.name}"><span>${person(c.look, 1)}</span>${c.reg ? ic('heart') : c.online ? ic('phone') : ''}</button>`).join('');
  const c = D.cur, d = order(); if (!c) { $('#talk').innerHTML = `<div class="wait">${D.at.length ? 'Chưa có khách, tranh thủ lau quầy' : 'Sắp đóng cửa rồi'}</div>`; return draw() }
  const hid = c.usual && !c.peek, e = ['bác', 'bà', 'ông'].includes(c.self) ? 'nghe con.' : c.self == 'em' ? 'ạ!' : 'nha.';
  const tx = c.online ? `Đơn online: <b>${ALL[d.tea].n.toLowerCase()}${d.fl ? ' ' + ALL[d.fl].n.toLowerCase() : ''}</b> size <b>${d.size}</b>, ${rest(d)}.` : hid ? `Cho ${c.self} <b>món như mọi khi</b> ${e}` : `Cho ${c.self} 1 ly <b>${ALL[d.tea].n.toLowerCase()}${d.fl ? ' ' + ALL[d.fl].n.toLowerCase() : ''}</b> size <b>${d.size}</b>, ${rest(d)} ${e}`;
  $('#talk').innerHTML = `${person(c.look, 1, 'in')}<div class="bubble">${hid ? `<div class="qm">?</div>` : cup({ ...d, lid: 1 }, 'bc')}<div><small class="who">${esc(c.name)}${c.items.length > 1 ? ` · ly ${c.idx + 1} trên ${c.items.length}` : ''}</small><p>${tx}</p><div class="pat"><i id="pat"></i></div><div class="acts">${hid ? '<button data-a="peek">Mở sổ coi lại</button>' : ''}${!G.inStock(d) && !D.cup ? '<button data-a="soldout">Báo hết món</button>' : ''}</div></div></div>`; draw();
}
const rest = d => `${d.tops.length ? d.tops.map(t => ALL[t].n.toLowerCase()).join(' và ') : 'không topping'}, ${d.sugar ? SUGAR[d.sugar] + '% đường' : 'không đường'}, ${ICE[d.ice]}`;
function stock() { if (view != 'day') return; updateStock(S.own, G.qty); hints() }
function draw() {
  if (!D || view != 'day') return; const c = D.cup, pip = (y, n, v, col) => Array.from({ length: n }, (_, i) => `<rect x="${17 + i * (54 / n)}" y="${y}" width="${54 / n - 3}" height="6" rx="3" fill="${i < v ? col : '#fff5e2'}" stroke="${O}" stroke-width="1"/>`).join('');
  $('#mix').innerHTML = c ? `<g transform="translate(21 146) scale(1.05)" class="${c.lid ? 'fly' : 'bounce'}">${cupG(c)}</g>` : `<path d="M40 176h70l-10 96H50z" fill="#fff" fill-opacity=".4" stroke="#b57d4c" stroke-width="2" stroke-dasharray="6 6"/><text x="75" y="222" ${TX} font-size="14" fill="#8a5a35">Lấy ly</text><text x="75" y="239" ${TX} font-size="14" fill="#8a5a35">M hoặc L</text>`;
  $('#sugarT').textContent = SUGAR[c?.sugar || 0] + '%'; $('#iceT').textContent = ICE[c?.ice || 0]; hints();
}
function hints() {
  document.querySelectorAll('#counter .hint').forEach(e => e.classList.remove('hint')); const d = order(), c = D?.cup; if (!d || !S.hint || (D.cur.usual && !D.cur.peek)) return; const H = a => $(`#counter [data-a="${a}"]`)?.classList.add('hint');
  if (!c) return H('cup:' + d.size); if (c.lid) return; if (!c.tea) H('add:' + d.tea); if (d.fl && !c.fl) H('add:' + d.fl); d.tops.forEach(t => c.tops.includes(t) || H('add:' + t)); if (c.sugar != d.sugar) H('sugar'); if (c.ice != d.ice) H('ice'); if (G.diff(d, c) == 0) H('seal'); else if ((c.tea && c.tea != d.tea) || c.size != d.size || (c.fl && c.fl != d.fl) || c.tops.some(t => !d.tops.includes(t))) H('trash');
}
function auto() { if (S.own.tudong && D.cup && order() && G.diff(order(), D.cup) == 0) A.seal() }
const need = () => { if (D.cup && !D.cup.lid) return true; if (!D.cup) toast('Lấy ly M hoặc L trước nhé'); return false };

/* ---------- thao tác ---------- */
const buy = (p, f) => { if (S.money < p) return toast('Còn thiếu ' + fmt(p - S.money)); S.money -= p; f(); Snd.play('coin'); save(); render(1) };
const A = {
  close, guide, themes, settings, pause: settings, evening,
  new() { S = newState(); theme(); view = 'prep'; tab = 'quan'; save(1); render(); Snd.music(1); A.rename(); after = guide },
  askNew() { sheet(`<h2>Chơi lại từ đầu?</h2><p>Quán hiện tại ở ngày ${S.day} sẽ được cất lại. Đổi ý thì vào Lưu game để lấy về.</p>${btn('close', 'Giữ quán cũ', 'big')}${btn('wipe', 'Mở quán mới', 'soft wide')}`) }, wipe() { $('#sheet').innerHTML = ''; A.new() },
  go() { view = 'prep'; render(); Snd.music(1); S.pend ? evening() : morning() }, home() { after = null; $('#sheet').innerHTML = ''; if (view == 'day') { S = loadLocal() || S; D = null; G.today = null } view = 'title'; render() },
  tab(k) { tab = k; render(); Snd.play('tap') }, sub(g, k) { sub[g] = k; render(1); Snd.play('tap') },
  rename() { sheet(`<h2>Đặt tên quán</h2><label for="nm">Tên trên bảng hiệu</label><input id="nm" maxlength="24" value="${esc(S.name)}" autocomplete="off">${btn('saveName', 'Treo bảng', 'big')}`) }, saveName() { S.name = $('#nm').value.trim() || S.name; save(); render(); close() },
  src(k) { S.src = k; save(); render(1) }, cart(id, n) { const st = ALL[id].k == 'cup' ? 5 : 1; G.cart[id] = Math.max(0, Math.min(60, (G.cart[id] || 0) + n * st)); Snd.play('tap'); render(1) }, suggest() { G.suggest(); render(1); toast(G.cartCost() ? 'Đã tính cho cả trà, siro, topping và ly' : 'Kho đang đủ hàng rồi') }, clear() { G.cart = {}; render(1) },
  cook() { if (!G.buyCart()) return toast('Còn thiếu ' + fmt(G.cartCost() - S.money) + ', bớt vài món nhé'); Snd.play('pour'); save(); render(1); toast('Nấu xong, thơm cả hẻm!') }, open: openDay,
  buy(id) { const i = ALL[id] || GEAR.find(g => g.id == id) || ONLINE.find(g => g.id == id); buy(i.buy, () => { S.own[id] = 1; toast(ALL[id] ? `Có thêm ${i.n.toLowerCase()}. Nhớ nhập hàng nhé` : `Đã mua ${i.n.toLowerCase()}`) }) },
  ads() { buy(60, () => { S.ads = 1; toast('Quảng cáo đang chạy') }) }, hire(id) { const s = STAFF.find(s => s.id == id); buy(s.hire, () => { S.staff[id] = { mood: 85, days: 0 }; toast(s.n + ' bắt đầu làm từ hôm nay') }) }, bonus(id) { buy(20, () => { S.staff[id].mood = Math.min(100, S.staff[id].mood + 30); toast('Vui ra mặt!') }) }, fire(id) { delete S.staff[id]; save(); render(1) },
  price(id, n) { const v = id == 'sizeL' ? S.price.sizeL : G.price(id); S.price[id] = Math.max(0, Math.min(99, v + +n)); Snd.play('tap'); save(); render(1) },
  reply(i) { const r = S.reviews[i]; sheet(`<h2>Trả lời ${esc(r.n)}</h2><p>"${esc(r.t)}"</p><div class="quick">${(r.s > 3 ? ['Cảm ơn bạn, mai ghé nữa nha!', 'Đọc xong vui cả ngày luôn', 'Lần sau quán tặng thêm trân châu'] : ['Quán xin lỗi, lần sau quán làm kỹ hơn', 'Bữa đó đông quá, thương bạn chờ lâu', 'Ghé lại quán đền bạn một ly nha']).map((t, k) => `<button data-a="quick:${k}">${t}</button>`).join('')}</div><label for="rp">Lời của quán</label><textarea id="rp" rows="3" maxlength="140">${esc(r.r)}</textarea>${btn('saveReply:' + i, 'Gửi phản hồi', 'big')}`) }, quick(k) { $('#rp').value = document.querySelectorAll('.quick button')[k].textContent },
  saveReply(i) { const r = S.reviews[i], v = $('#rp').value.trim(), first = !r.r; if (!v) return toast('Viết vài chữ đã nhé'); r.r = v; if (first && r.s < 4 && Math.random() < (S.own.trang ? .6 : .35)) { r.s++; S.rsum++; toast(r.n + ' đọc xong đã sửa lên ' + r.s + ' sao') } else toast('Đã gửi phản hồi'); save(); close(); render(1) },
  loan() { S.money += 300; S.loan = { left: 360 }; save(); render(1); toast('Dì Tư đưa 300k, dặn trả đúng hẹn') },
  rest() { sheet(`${ic('bed', 'hero')}<h2>Nghỉ một ngày?</h2><p>Hồi 70 sức. Vẫn tốn tiền điện, lương và tiền nhà. Hàng trong kho cũ thêm một ngày.</p>${btn('restGo', 'Đóng cửa đi ngủ', 'big')}${btn('close', 'Thôi, vẫn bán', 'soft wide')}`) }, restGo() { after = null; G.today = G.fresh(); G.endDay(); S.hist.pop(); S.energy += 110; wake('Ngủ đã đời, người nhẹ tênh') },
  ev(i) { const e = EVENTS.find(e => e.id == S.ev); G.today = G.fresh(); const t = e.o[i][1](S); G.today = null; S.ev = null; S.energy = Math.max(0, S.energy); save(); render(1); sheet(`${ic(e.ic, 'hero')}<h2>${e.t}</h2><p>${t}</p>${btn('close', 'Bắt đầu ngày mới', 'big')}`) },
  eve(i) { wake(EVENING[i].f(S)) }, set(k) { S[k] = S[k] ? 0 : 1; if (view != 'day') save(); if (k == 'hint' && D) hints(); settings() }, theme(k) { S.theme = k; theme(); if (view != 'day') { save(); render(1) } themes() },
  closeEarly() { D.at = []; close(); toast('Phục vụ nốt khách đang chờ rồi dọn') },
  pickc(id) { D.cur = D.q.find(c => c.id == id) || D.cur; Snd.play('tap'); drawQ(); auto() }, peek() { D.cur.peek = 1; drawQ() },
  soldout() { const c = D.cur; if (c.reg || Math.random() < .7) { const o = c.items[c.idx]; let d, k = 0; do { d = G.drink() } while (!G.inStock(d) && k++ < 60); if (G.inStock(d)) { c.items[c.idx] = d; c.usual = 0; c.left = Math.min(c.pat, c.left + 8); toast('Khách vui vẻ đổi món khác'); return drawQ() } } G.today.lost++; G.rate(c, 3, 'out'); drop(c); fx('Hẹn lần sau', 'bad'); drawQ() },
  cup(s) { if (D.cup) return toast('Đang có ly trên thớt. Đổ bỏ nếu muốn làm lại'); if (!G.take('cup' + s)) return toast('Hết ly size ' + s); D.cup = { size: s, tops: [], sugar: 0, ice: 0 }; Snd.play('tap'); stock(); draw() },
  add(id) { if (!need()) return; const i = ALL[id], c = D.cup; if (i.k == 'tea' && c.tea || i.k == 'fl' && c.fl) return toast(i.k == 'tea' ? 'Ly đã có trà rồi' : 'Ly đã có siro rồi'); if (i.k == 'top' && (c.tops.includes(id) || c.tops.length > 2)) return toast('Ly đã đủ topping này'); if (!G.take(id)) return toast('Hết ' + i.n.toLowerCase() + ' rồi'); if (i.k == 'tea') c.tea = id; else if (i.k == 'fl') c.fl = id; else c.tops.push(id); Snd.play(i.k == 'top' ? 'plop' : 'pour'); stock(); draw(); auto() },
  sugar() { if (!need()) return; D.cup.sugar = (D.cup.sugar + 1) % 5; Snd.play('plop'); draw(); auto() }, ice() { if (!need()) return; D.cup.ice = (D.cup.ice + 1) % 4; Snd.play('ice'); draw(); auto() },
  trash() { if (!D.cup || D.cup.lid) return; D.cup = null; Snd.play('bad'); drawQ() },
  seal() { if (!D.cup) return toast('Chưa có ly để dán nắp'); if (D.cup.lid) return; if (!D.cup.tea) return toast('Ly chưa có trà'); if (!D.cur) return toast('Chưa có khách để giao'); const c = D.cur, d = order(); D.cup.lid = 1; D.busy = 1; c.done = 1; Snd.play('seal'); $('#counter').classList.add('sealing'); draw(); setTimeout(() => { if (!D) return; $('#counter').classList.remove('sealing'); c.done = 0; c.errs += G.diff(d, D.cup); D.cup = null; D.busy = 0; hand(c, d); drawQ() }, S.energy < 30 ? 1000 : 620) },
};
document.addEventListener('click', e => { const t = e.target.closest('[data-a]'); Snd.init(); if (!t) return; const [a, ...r] = t.dataset.a.split(':'); if (t.classList.contains('tap')) { t.classList.add('hit'); setTimeout(() => t.classList.remove('hit'), 160) } A[a]?.(...(a == 'cart' ? [r[0], +r[1]] : r)); if (S && !Snd.t && Snd.ctx && view != 'title') Snd.music(1) });
document.addEventListener('keydown', e => { if ((e.key == 'Enter' || e.key == ' ') && e.target.matches?.('g.tap')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })) } if (e.key == 'Escape' && $('#sheet .shade[data-a]')) close(); if (e.key == 'Enter' && e.target.id == 'nm') A.saveName() });
S = loadLocal(); theme(); render(); cloud();
