// Lưu game: mã lưu, link chơi tiếp, file lưu, khôi phục quán trước đó.
const OLDKEY = KEY + '-truoc', onWeb = () => /^https?:$/.test(location.protocol) && !window.claude && !/claude/.test(location.hostname); // bản đăng riêng (GitHub Pages) có thêm link và file
const b64 = u => { let s = ''; for (const c of u) s += String.fromCharCode(c); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') };
const unb64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const pipe = async (u, t) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(t)).arrayBuffer());
async function toCode(s) { const u = new TextEncoder().encode(JSON.stringify(s)); return window.CompressionStream ? 'TRA1.' + b64(await pipe(u, new CompressionStream('deflate'))) : 'TRA0.' + b64(u) }

// Mã có thể do người khác gửi: bỏ ký tự HTML, kiểm tra kiểu dữ liệu, vẽ thử trước khi nhận.
const scrub = v => typeof v == 'string' ? v.replace(/[<>"'`&]/g, '').slice(0, 300) : Array.isArray(v) ? v.map(scrub) : v && typeof v == 'object' ? Object.fromEntries(Object.entries(v).filter(([k]) => /^\w{1,40}$/.test(k) && k != '__proto__').map(([k, x]) => [k, scrub(x)])) : v;
async function fromCode(t) {
  const m = /TRA([01])\.([\w-]+)/.exec(t.replace(/\s+/g, '')); if (!m || m[2].length > 4e5) throw 0;
  let u = unb64(m[2]); if (m[1] == '1') u = await pipe(u, new DecompressionStream('deflate'));
  const s = scrub(JSON.parse(new TextDecoder().decode(u))), n = newState(); if (s?.v !== 1) throw 0;
  for (const k in n) { if (!(k in s)) continue; if (n[k] !== null && (typeof s[k] != typeof n[k] || s[k] === null || Array.isArray(s[k]) != Array.isArray(n[k]))) throw 0; if (typeof n[k] == 'number' && !Number.isFinite(s[k])) throw 0 }
  if (s.day < 1 || s.ev && !EVENTS.some(e => e.id == s.ev) || Object.keys(s.stock || {}).some(k => !ALL[k])) throw 0;
  const full = { ...n, ...s }, keep = S; try { S = full; theme(); [pQuan, pKho, pUp, pGia, pSao, pSo].forEach(f => f()); vTitle(); G.expected() } finally { S = keep; theme() }
  return full;
}

const brief = s => `<div class="slot"><b>${esc(s.name)}</b><span>Ngày ${s.day} · ${fmt(s.money)}</span>${s.ts ? `<small>Lưu lúc ${new Date(s.ts).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })}</small>` : ''}</div>`;
const oldShop = () => { try { return JSON.parse(localStorage.getItem(OLDKEY)) } catch { return null } };
function stash() { const s = loadLocal() || S; if (s) try { localStorage.setItem(OLDKEY, JSON.stringify(s)) } catch { } }
const canStore = () => { try { localStorage.setItem(KEY + '-thu', 1); localStorage.removeItem(KEY + '-thu'); return true } catch { return false } };
let code = '', incoming = null;
async function saves() {
  const s = view == 'day' ? loadLocal() || S : S, old = oldShop(); code = s ? await toCode(s) : '';
  sheet(`<h2>Lưu game</h2>${s ? `${brief(s)}<p>${canStore() ? 'Game tự lưu trên máy này.' : '<b>Trình duyệt đang chặn việc lưu. Hãy chép mã trước khi thoát.</b>'} Muốn chơi tiếp ở máy khác thì mang mã theo.${view == 'day' ? ' Mã tính từ đầu ngày hôm nay.' : ''}</p>${onWeb() ? btn('copyLink', 'Chép link chơi tiếp', 'big') + `<div class="duo2">${btn('copyCode', 'Chép mã lưu', 'soft')}${btn('saveFile', 'Tải file lưu', 'soft')}</div>` : btn('copyCode', 'Chép mã lưu', 'big')}` : ''}<h3>Mở quán từ máy khác</h3><label for="cd">Dán mã hoặc link vào đây</label><textarea id="cd" rows="2" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea><div class="duo2">${btn('openCode', 'Mở quán này', 'soft')}<label class="btn soft" for="sf">Chọn file lưu</label></div><input type="file" id="sf" accept=".txt,text/plain" class="hid">${old ? btn('undoShop', `Lấy lại quán trước đó (ngày ${+old.day})`, 'link') : ''}${btn('close', 'Xong', s ? 'soft wide' : 'link')}`);
}
async function copy(t, ok) { try { await navigator.clipboard.writeText(t); toast(ok) } catch { const x = $('#cd'); if (!x) return; x.value = t; x.focus(); x.select(); toast(document.execCommand?.('copy') ? ok : 'Giữ vào ô mã rồi chọn Sao chép') } }
async function offer(t) {
  let s; try { s = await fromCode(t) } catch { return toast('Mã không đúng hoặc bị thiếu, chép lại cả đoạn nhé') }
  incoming = s; const cur = loadLocal() || S;
  sheet(`<h2>Mở quán này?</h2>${brief(s)}${cur ? `<p>Quán đang chơi trên máy (ngày ${cur.day}, ${fmt(cur.money)}) sẽ được cất lại, vào Lưu game là lấy về được.</p>` : ''}${btn('takeShop', 'Mở và chơi tiếp', 'big')}${btn('close', 'Thôi', 'soft wide')}`);
}
function takeShop() { if (!incoming) return; stash(); S = incoming; incoming = null; after = null; D = null; G.today = null; G.cart = {}; tab = 'quan'; $('#sheet').innerHTML = ''; theme(); save(1); A.go(); toast('Đã mở quán, chơi tiếp thôi!') }

const wipe0 = A.wipe;
Object.assign(A, {
  saves, takeShop, copyCode: () => copy(code, 'Đã chép mã. Gửi cho chính bạn rồi dán ở máy khác'),
  copyLink: () => copy(location.href.split('#')[0] + '#' + code, 'Đã chép link. Mở ở máy khác là chơi tiếp'),
  saveFile() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([code], { type: 'text/plain' })); a.download = `tiem-tra-ngay-${(loadLocal() || S).day}.txt`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Đã tải file lưu') },
  openCode() { const v = $('#cd').value.trim(); v ? offer(v) : toast('Dán mã vào ô trước nhé') }, undoShop() { incoming = { ...newState(), ...oldShop() }; takeShop() },
  wipe() { stash(); wipe0() },
});
document.addEventListener('change', async e => { if (e.target.id == 'sf' && e.target.files[0]) { const f = e.target.files[0]; f.size > 1e6 ? toast('File này không phải file lưu') : offer(await f.text()) } });
document.addEventListener('click', () => { navigator.storage?.persist?.().catch(() => { }) }, { once: true }); // xin trình duyệt đừng tự dọn
function fromHash() { if (!/^#TRA[01]\./.test(location.hash)) return; const t = location.hash; try { history.replaceState(null, '', location.pathname + location.search) } catch { } offer(t) }
addEventListener('hashchange', fromHash); fromHash();
