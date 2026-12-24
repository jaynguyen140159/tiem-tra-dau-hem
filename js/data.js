// Dữ liệu game. Tiền tính theo nghìn đồng (k).
const TEAS = [
  { id: 'suatra', n: 'Trà sữa', lb: ['TRÀ', 'SỮA'], c: 8, p: 28, buy: 0, life: 2, col: '#d6a67a' },
  { id: 'hongtra', n: 'Hồng trà', lb: ['HỒNG', 'TRÀ'], c: 5, p: 22, buy: 0, life: 2, col: '#c4553a' },
  { id: 'luctra', n: 'Lục trà', lb: ['LỤC', 'TRÀ'], c: 5, p: 22, buy: 120, life: 2, col: '#b5c25a' },
  { id: 'olong', n: 'Trà olong', lb: ['Ô', 'LONG'], c: 7, p: 28, buy: 200, life: 2, col: '#b98a3e' },
  { id: 'matcha', n: 'Matcha sữa', lb: ['MAT', 'CHA'], c: 10, p: 34, buy: 280, life: 2, col: '#8fb56a' },
  { id: 'thai', n: 'Trà Thái', lb: ['TRÀ', 'THÁI'], c: 9, p: 32, buy: 260, life: 2, col: '#ee8a45' },
];
const FLAVS = [
  { id: 'dao', n: 'Đào', c: 3, p: 8, buy: 0, life: 9, col: '#ffa97a' },
  { id: 'vai', n: 'Vải', c: 3, p: 8, buy: 120, life: 9, col: '#f7c1cb' },
  { id: 'dau', n: 'Dâu', c: 3, p: 8, buy: 140, life: 9, col: '#ee5a6f' },
  { id: 'chanh', n: 'Chanh', c: 2, p: 6, buy: 90, life: 9, col: '#cfe06a' },
  { id: 'xoai', n: 'Xoài', c: 3.5, p: 9, buy: 200, life: 9, col: '#ffbf3f' },
  { id: 'nho', n: 'Nho', c: 3.5, p: 9, buy: 200, life: 9, col: '#8d5bb0' },
  { id: 'oi', n: 'Ổi', c: 3, p: 9, buy: 220, life: 9, col: '#f48a8f' },
  { id: 'tao', n: 'Táo', c: 3, p: 8, buy: 180, life: 9, col: '#a5cf5f' },
  { id: 'me', n: 'Me', c: 2.5, p: 7, buy: 160, life: 9, col: '#a5683a' },
  { id: 'mangcau', n: 'Mãng cầu', c: 4, p: 11, buy: 280, life: 7, col: '#dfe8b8' },
];
const TOPS = [
  { id: 'den', n: 'Trân châu đen', s: 'TC đen', c: 2, p: 6, buy: 0, life: 2 },
  { id: 'traicay', n: 'Thạch trái cây', s: 'Trái cây', c: 2, p: 6, buy: 0, life: 4 },
  { id: 'hoangkim', n: 'Trân châu hoàng kim', s: 'Hoàng kim', c: 2.5, p: 8, buy: 120, life: 2 },
  { id: 'suongsao', n: 'Sương sáo', s: 'Sương sáo', c: 1.5, p: 5, buy: 90, life: 3 },
  { id: 'soi', n: 'Trân châu sợi', s: 'TC sợi', c: 2.5, p: 8, buy: 180, life: 2 },
  { id: 'popping', n: 'Trân châu popping', s: 'Popping', c: 3.5, p: 9, buy: 220, life: 7 },
  { id: 'ba3q', n: 'Thạch 3Q', s: '3Q', c: 1.5, p: 6, buy: 140, life: 4 },
  { id: 'cunang', n: 'Thạch củ năng', s: 'Củ năng', c: 2, p: 7, buy: 150, life: 3 },
  { id: 'pudding', n: 'Pudding trứng', s: 'Pudding', c: 3, p: 9, buy: 240, life: 2 },
  { id: 'caphe', n: 'Thạch cà phê', s: 'Cà phê', c: 2, p: 7, buy: 180, life: 4 },
  { id: 'khoaideo', n: 'Khoai dẻo', s: 'Khoai dẻo', c: 3, p: 9, buy: 260, life: 2 },
  { id: 'cheese', n: 'Kem cheese', s: 'Kem cheese', c: 4, p: 12, buy: 320, life: 1 },
];
const CUPS = [
  { id: 'cupM', n: 'Ly giấy size M', c: 1, step: 5 },
  { id: 'cupL', n: 'Ly giấy size L', c: 1.5, step: 5 },
];
const GEAR = [
  { id: 'coi', n: 'Mèo thần tài', d: 'Khách tip thường xuyên hơn', buy: 120, w: 0, ic: 'cat' },
  { id: 'ghe', n: 'Bàn ghế nhựa', d: 'Khách chịu chờ lâu hơn 25%', buy: 220, w: 0, ic: 'chair' },
  { id: 'tu', n: 'Tủ lạnh lớn', d: 'Trà và topping để thêm được 1 ngày', buy: 380, w: 5, ic: 'fridge' },
  { id: 'den', n: 'Biển hiệu đèn LED', d: 'Thêm 20% khách ghé quán', buy: 450, w: 3, ic: 'bulb' },
  { id: 'quay', n: 'Mở rộng quầy', d: 'Xếp hàng cùng lúc 5 khách', buy: 520, w: 0, ic: 'shop' },
  { id: 'lanh', n: 'Quạt hơi nước', d: 'Khách ít chê khi phải chờ, trời nóng vẫn đông', buy: 600, w: 5, ic: 'snow' },
  { id: 'tudong', n: 'Máy dán nắp tự động', d: 'Pha đúng món là máy tự dán nắp và giao ly', buy: 1800, w: 6, ic: 'robot' },
];
const ONLINE = [
  { id: 'trang', n: 'Trang mạng của quán', d: 'Thêm 10% khách, trả lời đánh giá dễ được sửa sao hơn', buy: 150, ic: 'chat' },
  { id: 'app', n: 'Bán qua app giao đồ ăn', d: 'Có thêm đơn online, app thu 20% mỗi đơn. Trời mưa càng nhiều đơn', buy: 400, ic: 'phone' },
];
const STAFF = [
  { id: 'na', n: 'Bé Na', role: 'Sinh viên, phụ pha chế', d: 'Tự pha bớt đơn khi quán đông, làm lâu ngày sẽ nhanh tay hơn', hire: 150, wage: 45, look: { i: 'a7' } },
  { id: 'sau', n: 'Cô Sáu', role: 'Hàng xóm, nấu trà', d: 'Nấu khéo nên rẻ hơn 12% và để thêm được 1 ngày', hire: 120, wage: 35, look: { i: 'a8' } },
  { id: 'ti', n: 'Anh Tí', role: 'Giữ xe, chào khách', d: 'Trò chuyện nên khách chịu chờ lâu hơn 25%', hire: 100, wage: 30, look: { i: 'a9' } },
];
const SUGAR = [0, 30, 50, 70, 100];
const ICE = ['không đá', 'ít đá', 'đá vừa', 'nhiều đá'];
const REGULARS = [
  { id: 'mi', n: 'Bé Mi', job: 'Học lớp 7, nhà cuối hẻm', self: 'em', look: { i: 'a1' }, o: { size: 'M', tea: 'suatra', fl: null, tops: ['den'], sugar: 4, ice: 3 },
    st: ['Hôm nay em được 9 điểm Văn đó, tự thưởng một ly!', 'Mẹ em bảo quán mình làm sạch nên cho em uống mỗi tuần hai lần.', 'Em vẽ tặng quán bức tranh nè, dán lên tường nha!'] },
  { id: 'bay', n: 'Bác Bảy', job: 'Chạy xe ôm đầu hẻm', self: 'bác', look: { i: 'a2' }, o: { size: 'L', tea: 'hongtra', fl: null, tops: [], sugar: 2, ice: 3 },
    st: ['Chạy cả sáng, làm ngụm trà đá là tỉnh liền.', 'Có khách hỏi quán nước ngon, bác chỉ qua đây hết.', 'Con gái bác đậu đại học rồi! Bác đãi cả hẻm luôn.'] },
  { id: 'han', n: 'Chị Hân', job: 'Kế toán tòa nhà bên cạnh', self: 'chị', look: { i: 'a3' }, o: { size: 'M', tea: 'luctra', fl: 'dao', tops: [], sugar: 1, ice: 1 },
    st: ['Cuối tháng chốt sổ, không có ly này chắc chị gục.', 'Chị coi sổ giùm em nha: nhớ để dành tiền nhà trước đã.', 'Sếp chị khen trà ngon, tháng sau họp là đặt quán mình.'] },
  { id: 'sen', n: 'Bà Sen', job: 'Bà ngoại bán bông đầu chợ', self: 'bà', look: { i: 'a4' }, o: { size: 'M', tea: 'olong', fl: null, tops: ['suongsao'], sugar: 0, ice: 0 },
    st: ['Bà uống lạt thôi con, bác sĩ dặn kiêng ngọt.', 'Bữa nay ế bông, bà cho con mấy nhành cắm quầy.', 'Hồi trẻ bà cũng bán nước ở hẻm này nè. Ráng nghe con.'] },
  { id: 'khoa', n: 'Anh Khoa', job: 'Lập trình viên thuê trọ tầng 3', self: 'anh', look: { i: 'a5' }, o: { size: 'L', tea: 'matcha', fl: null, tops: ['pudding'], sugar: 2, ice: 2 },
    st: ['Anh thức tới 3 giờ sáng sửa lỗi, cứu anh với.', 'Hết lỗi rồi! Mà lại ra ba lỗi mới.', 'Anh làm xong dự án rồi, mời cả đội ra quán nha.'] },
  { id: 'vy', n: 'Cô Vy', job: 'Cô giáo mầm non', self: 'cô', look: { i: 'a6' }, o: { size: 'L', tea: 'thai', fl: null, tops: ['den'], sugar: 3, ice: 2 },
    st: ['Ba mươi bé ngủ trưa cùng lúc, cô trốn ra đây xíu.', 'Mấy bé tập vẽ ly trà sữa của quán, dễ thương lắm.', 'Trường tổ chức hội chợ, cô giới thiệu quán mình rồi đó!'] },
];
const NAMES = [['Quang Huy', 'Minh Tuấn', 'Gia Bảo', 'Hoàng Nam', 'Đức Anh', 'Tôm', 'Hải Đăng', 'Trọng Nghĩa', 'Tuấn Kiệt'], ['Phương Linh', 'Thảo Nhi', 'Ngọc Trâm', 'Cẩm Tú', 'Yến Nhi', 'Mai Chi', 'Bống', 'Tuệ Lâm', 'Diễm My', 'Su Su']];
const SAY = {
  good: ['Trà thơm, đúng ý luôn!', 'Uống ly này xong yêu đời hẳn', 'Quán nhỏ mà có tâm, sẽ ghé lại', 'Đậm vị trà, topping dẻo vừa', 'Ngon mà làm nhanh nữa, 10 điểm', 'Đi ngang ghé thử ai ngờ ghiền'],
  ok: ['Ổn, uống được', 'Cũng ngon, chờ hơi lâu xíu', 'Tạm ổn, lần sau ghé lại coi sao'],
  slow: ['Hẹn bạn mà chờ nước trễ luôn giờ hẹn', 'Đứng xếp hàng mà hàng không nhúc nhích', 'Ngon nhưng chờ mỏi chân quá', 'Quán cần thêm người phụ'],
  wrong: ['Gọi một đằng làm một nẻo', 'Dặn kỹ rồi mà vẫn sai món', 'Ly của mình hình như của người khác', 'Sai đường sai đá, uống không quen'],
  price: ['Ngon nhưng giá hơi chát', 'Giá này ra trung tâm uống cũng được'],
  left: ['Chờ không nổi nên về, tiếc ghê', 'Đói nước mà đứng hoài không tới lượt'],
  out: ['Hỏi món nào cũng hết'],
};
const WEATHER = {
  nong: { n: 'Nắng gắt', k: 1.15, tip: 'Khách khát, thích trà trái cây và nhiều đá', ic: 'sun' },
  mat: { n: 'Trời mát', k: 1, tip: 'Dễ bán, món nào cũng có người gọi', ic: 'cloud' },
  mua: { n: 'Mưa rả rích', k: 0.7, tip: 'Ít khách ghé, hợp món sữa béo và đơn online', ic: 'rain' },
};
const WDAY = ['Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy', 'Chủ nhật'];
// Chuyện trong ngày: f nhận trạng thái S, trả về câu kết quả
const EVENTS = [
  { id: 'dien', t: 'Tiền điện tăng', ic: 'bolt', x: 'Tháng này nóng quá, chị hàng xóm khuyên bạn vệ sinh máy móc cho đỡ hao điện.', o: [['Gọi thợ, 40k', S => { S.money -= 40; S.powerCut = 10; return 'Máy chạy êm hẳn. Tiền điện giảm một nửa trong 10 ngày.' }], ['Để sau', S => { S.money -= 15; return 'Hóa đơn đội thêm 15k.' }]] },
  { id: 'mangca', t: 'Đơn đặt trước', ic: 'chat', x: 'Lớp 9A đặt 10 ly hồng trà cho tiệc liên hoan, trả một giá 170k. Nhận là phải trích trà ra liền.', o: [['Nhận, cần 10 hồng trà và 10 ly M', S => { if (G.qty('hongtra') < 10 || G.qty('cupM') < 10) { return 'Kiểm lại kho thì không đủ hàng, đành xin lỗi các em.' } for (let i = 0; i < 10; i++) { G.take('hongtra'); G.take('cupM') } S.money += 170; G.today.extra += 170; return 'Các em mừng lắm, trả đủ 170k.' }], ['Từ chối khéo', () => 'Các em hẹn dịp khác.']] },
  { id: 'meo', t: 'Mèo hoang trước cửa', ic: 'cat', x: 'Một bé mèo ốm nhom nằm ngủ trên bao đường. Khách nhìn thấy ai cũng xuýt xoa.', o: [['Mua cho bé hộp pa tê, 15k', S => { S.money -= 15; S.boost = Math.max(S.boost, 1.2); S.energy = Math.min(100, S.energy + 10); return 'Bé mèo ở lại chơi cả ngày, khách ghé chụp hình đông hơn.' }], ['Xua nhẹ', () => 'Bé mèo lững thững qua nhà bên cạnh.']] },
  { id: 'chunha', t: 'Chủ nhà ghé chơi', ic: 'house', x: 'Cô chủ nhà than vật giá leo thang, muốn tăng tiền thuê thêm 30k mỗi tuần.', o: [['Mời nước, năn nỉ', S => { if (Math.random() < .6) return 'Cô uống xong cười: thôi để qua tháng tính.'; S.rent += 30; return 'Cô uống xong vẫn tăng. Tiền nhà lên ' + fmt(S.rent) + ' mỗi tuần.' }], ['Chịu tăng 20k cho lẹ', S => { S.rent += 20; return 'Tiền nhà lên ' + fmt(S.rent) + ' mỗi tuần.' }]] },
  { id: 'ong', t: 'Ống nước bị rò', ic: 'drop', x: 'Nước rỉ dưới chân quầy, sàn trơn trượt.', o: [['Gọi thợ, 50k', S => { S.money -= 50; return 'Thợ sửa mười phút là xong.' }], ['Tự xắn tay sửa', S => { S.energy -= 20; return 'Loay hoay cả buổi cũng xong, mệt phờ người.' }]] },
  { id: 'vesinh', t: 'Đoàn kiểm tra vệ sinh', ic: 'note', x: 'Phường báo sáng nay ghé kiểm tra quán ăn uống trong hẻm.', o: [['Dậy sớm dọn sạch bong', S => { S.energy -= 15; S.boost = Math.max(S.boost, 1.15); return 'Được dán giấy khen trước cửa, khách yên tâm ghé.' }], ['Dọn sơ sơ', S => { if (Math.random() < .5) { S.money -= 45; return 'Bị nhắc nhở và phạt 45k.' } return 'May quá, đoàn chỉ liếc qua.' }]] },
  { id: 'doithu', t: 'Quán mới khai trương', ic: 'shop', x: 'Quán đối diện mở nhạc xập xình, mua một tặng một.', o: [['Phát tờ rơi, 35k', S => { S.money -= 35; S.boost = Math.max(S.boost, 1.1); return 'Khách quen vẫn ủng hộ mình.' }], ['Kệ, mình bán phần mình', S => { S.boost = .85; return 'Hôm nay vắng hơn chút đỉnh.' }]] },
  { id: 'dau', t: 'Trái cây rớt giá', ic: 'basket', x: 'Bạn hàng ngoài chợ gọi: trái cây đang rẻ, lấy không?', o: [['Lấy luôn, 25k', S => { S.money -= 25; for (const f of FLAVS) if (S.own[f.id]) G.put(f.id, 5, f.life); return 'Mỗi loại siro đang bán được thêm 5 phần.' }], ['Thôi, còn đủ', () => 'Bạn hàng hẹn bữa khác.']] },
  { id: 'thogiay', t: 'Bạn cũ ghé thăm', ic: 'heart', x: 'Đứa bạn cấp ba lâu ngày ghé, rủ tối đi ăn lẩu.', o: [['Đi chứ, 40k', S => { S.money -= 40; S.energy = Math.min(100, S.energy + 30); return 'Cười đau bụng, thấy khỏe hẳn ra.' }], ['Hẹn lần sau', S => { S.energy -= 5; return 'Bạn hơi buồn nhưng hiểu cho mình.' }]] },
  { id: 'vietblog', t: 'Bạn trẻ xin quay clip', ic: 'phone', x: 'Một bạn quay clip ăn vặt xin một ly miễn phí để giới thiệu quán.', o: [['Mời một ly', S => { G.take('suatra'); if (Math.random() < .7) { S.boost = 1.35; return 'Clip lên xu hướng, hôm nay chuẩn bị đông nha!' } return 'Clip được 12 lượt xem, mà bạn ấy dễ thương.' }], ['Ngại lên hình', () => 'Bạn ấy cười và mua một ly mang về.']] },
];
const EVENING = [
  { id: 'ngu', t: 'Ngủ sớm', d: 'Hồi nhiều sức nhất', ic: 'bed', f: S => { S.energy += 45; return 'Ngủ một mạch tới sáng.' } },
  { id: 'cho', t: 'Dạo chợ đêm tìm mối', d: 'Mai nhập hàng rẻ hơn 15%', ic: 'basket', f: S => { S.energy += 18; S.deal = .85; return 'Kiếm được mối giá tốt cho ngày mai.' } },
  { id: 'dang', t: 'Chụp ảnh đăng bài', d: 'Mai thêm 20% khách', ic: 'phone', f: S => { S.energy += 15; S.boost = 1.2; return 'Bài đăng được nhiều người thả tim.' } },
  { id: 'me', t: 'Gọi điện cho mẹ', d: 'Ấm lòng, hồi sức khá', ic: 'heart', f: S => { S.energy += 30; if (Math.random() < .3) { S.money += 50; return 'Mẹ lén chuyển cho 50k: "ăn uống đàng hoàng nha con".' } return 'Mẹ kể chuyện vườn rau, nghe mà nhớ nhà.' } },
];
const THEMES = [
  ['dau', 'Hồng dâu', '#fdeaec', '#fff8f7', '#e45d84', '#b83e64', '#432a33', '#8b5a68', '#f3cbd4'],
  ['kem', 'Kem sữa', '#fff3dc', '#fffdf6', '#ea7186', '#bf4c62', '#43302a', '#86675a', '#f0dcb8'],
  ['cafe', 'Nâu cà phê', '#efe2d0', '#fffaf2', '#9b623c', '#744427', '#3b2a20', '#7d6250', '#dcc7ac'],
  ['cacao', 'Sô cô la', '#e2d0b8', '#fbf3e6', '#6d4022', '#4b2912', '#33211a', '#745747', '#cdb595'],
  ['dao', 'Cam đào', '#ffeadc', '#fffaf5', '#e87c4e', '#bd5830', '#452c22', '#8d6251', '#f6d0b8'],
  ['thai', 'Trà Thái', '#fde8cb', '#fffaf1', '#dd6c22', '#ac4d10', '#432b1c', '#87644a', '#f1cf9f'],
  ['chanh', 'Vàng chanh', '#fdf6cf', '#fffef4', '#b8960f', '#8d7103', '#3d351c', '#77693c', '#ece09a'],
  ['matcha', 'Xanh matcha', '#e9f2dd', '#fafdf5', '#5d9a42', '#437330', '#2b3823', '#5d7050', '#cbdfb7'],
  ['bacha', 'Bạc hà', '#def5ee', '#f7fefb', '#2f9f83', '#1f7761', '#1f3a34', '#4c7268', '#b5e2d5'],
  ['bien', 'Xanh biển', '#e0effb', '#f7fcff', '#3a86cc', '#2763a0', '#20334a', '#527091', '#bcd9f1'],
  ['mon', 'Tím khoai môn', '#eee6f9', '#fcf9ff', '#9263cf', '#6d44a6', '#33264a', '#6f5f8c', '#d8c8ef'],
  ['dem', 'Đêm dịu', '#2a2433', '#383043', '#ee86a8', '#b95a7b', '#fbeef2', '#cbb6c6', '#54485f'],
];
const ALL = {}; for (const [k, l] of [['tea', TEAS], ['fl', FLAVS], ['top', TOPS], ['cup', CUPS]]) for (const i of l) { i.k = k; ALL[i.id] = i }
const fmt = x => (Math.round(x * 2) / 2).toLocaleString('vi-VN') + 'k';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const pick = a => a[Math.floor(Math.random() * a.length)];
const rnd = (a, b) => a + Math.random() * (b - a);
