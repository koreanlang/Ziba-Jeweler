import { config } from './config.js';
import { backend as B } from './backend.js';
import { SITE, CATEGORIES, STATUS, MODES, PAPERS, FONTS } from './defaults.js';
import { cutout } from './cutout.js';
import { LANGS, getLang, setLang, tr } from './i18n.js';
import './depth.js';
import { STARTER } from './starter.js';
import { METALS, pack, show as show3d, showSolid, stop as stop3d } from './model3d.js';
import { makeSolid } from './solid.js';
import { packSpin, showSpin } from './spin.js';
import { POLICY, POLICY_DATE } from './policy.js';

/* ---------- Köməkçilər ---------- */
const $ = q => document.querySelector(q), dlg = $('#dlg'), dlg2 = $('#dlg2'), main = $('#main');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const src = u => { const s = B.src(String(u || '')); return /^(https:|blob:|assets\/|data:image\/gif;)/.test(s) ? esc(s) : ''; };
const I = {
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.4C19.500 15.400 12 20 12 20z"/>',
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', book: '<path d="M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2zm0 0v14"/>',
  bag: '<path d="M5 8h14l1 12H4zM9 8V6a3 3 0 0 1 6 0v2"/>', chat: '<path d="M4 5h16v11H11l-5 4v-4H4z"/>', me: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>',
  ig: '<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.700"/><path d="M16.600 7.400h.01"/>',
  pause: '<path d="M9 6v12M15 6v12"/>', play: '<path d="M8 5l11 7-11 7z"/>', seal: '<circle cx="12" cy="9" r="5"/><path d="M9 13.500L8 21l4-2 4 2-1-7.500"/>',
  gem: '<circle cx="12" cy="15.500" r="5.500"/><path d="M8.500 3h7l2 3-5.500 4L6.500 6z"/>', cal: '<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>',
  tool: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  l: '<path d="M15 5l-7 7 7 7"/>', r: '<path d="M9 5l7 7-7 7"/>', clip: '<path d="M19 11l-7.500 7.500a4.500 4.500 0 0 1-6.400-6.400L13 4.300a3 3 0 0 1 4.300 4.300l-7.700 7.700a1.500 1.500 0 0 1-2.200-2.200L14 7.500"/>', file: '<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>'
};
const ico = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const two = n => String(n).padStart(2, '0');
const day = t => { if (!t) return ''; const d = new Date(t); return `${two(d.getDate())}.${two(d.getMonth() + 1)}.${d.getFullYear()}`; };
const clock = t => { const d = new Date(t); return `${day(t)} ${two(d.getHours())}:${two(d.getMinutes())}`; };
const dateText = s => /^\d{4}-\d\d-\d\d$/.test(s || '') ? s.split('-').reverse().join('.') : s || '';
const money = p => String(p ?? '').trim() ? (/^[\d\s.,]+$/.test(p) ? `${p} AZN` : String(p)) : 'Qiymət razılaşma ilə';
let tt; const T0 = $('#toast'), toast = m => { const t = T0; t.textContent = m; (dlg.open ? dlg : document.body).append(t); t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3600); };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const field = (label, id, val = '', x = '') => `<label class="f"><span>${label}</span><input id="${id}" value="${esc(val)}" ${x}></label>`;
// Tarix təqvimdən seçilir; bazada 2026-12-31, ekranda 31.12.2026
const dfield = (label, id, iso = '') => `<label class="f"><span>${label}</span><span class="dt"><input id="${id}" value="${esc(dateText(iso))}" placeholder="Təqvimdən seçin" readonly data-a="cal" data-id="${id}" aria-haspopup="dialog">${ico('cal')}</span></label>`;
const dval = id => val(id).split('.').reverse().join('-');
const MON = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'];
function calendar(id) {
  const inp = document.getElementById(id), now = new Date(), iso = (y, m, d) => `${y}-${two(m + 1)}-${two(d)}`, today = iso(now.getFullYear(), now.getMonth(), now.getDate()), cur = dval(id);
  let [y, m] = (cur || today).split('-').map(Number); m--;
  const end = v => { dlg2.onclick = dlg2.onclose = null; dlg2.close(); if (v === undefined) return; const e = document.getElementById(id) || inp; e.value = dateText(v); };
  const draw = () => {
    const pad = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(), past = iso(y, m, 1) <= today;
    dlg2.innerHTML = `<div class="dl cal"><header><button type="button" class="ic" data-m="-1" ${past ? 'disabled' : ''} aria-label="Əvvəlki ay">${ico('l')}</button><h3 aria-live="polite">${MON[m]} ${y}</h3><button type="button" class="ic" data-m="1" aria-label="Növbəti ay">${ico('r')}</button></header>
    <div class="days">${['B.e.', 'Ç.a.', 'Ç.', 'C.a.', 'C.', 'Ş.', 'B.'].map(d => `<span>${d}</span>`).join('')}${'<span></span>'.repeat(pad)}${Array.from({ length: n }, (_, i) => { const d = iso(y, m, i + 1); return `<button type="button" data-d="${d}" ${d < today ? 'disabled' : ''} ${d === cur ? 'aria-current="date"' : ''} class="${d === today ? 'td' : ''}" aria-label="${i + 1} ${MON[m]} ${y}">${i + 1}</button>`; }).join('')}</div>
    <footer>${cur ? '<button type="button" class="b3" data-d="">Tarixi sil</button>' : ''}<button type="button" class="b2" data-x="1">Bağla</button></footer></div>`;
  };
  dlg2.className = 'small'; draw();
  dlg2.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.x) return end(); if (b.dataset.m) { m += +b.dataset.m; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } draw(); } else end(b.dataset.d); };
  dlg2.onclose = () => end(); dlg2.showModal();
}
const area = (label, id, val = '', x = '') => `<label class="f"><span>${label}</span><textarea id="${id}" ${x}>${esc(val)}</textarea></label>`;
const val = id => $('#' + id)?.value.trim() ?? '';
function open(html, wide) { dlg.className = wide ? 'wide' : ''; dlg.onclose = null; dlg.innerHTML = html; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
const head = t => `<header><h2>${t}</h2><button type="button" class="ic" data-a="close" aria-label="Bağla">✕</button></header>`;
const ask = (q, yes) => new Promise(ok => {
  dlg2.className = ''; dlg2.innerHTML = `<div class="dl"><h3>${esc(q)}</h3><footer><button type="button" class="b2" value="0">Yox</button><button type="button" class="b1" value="1">${esc(yes)}</button></footer></div>`;
  const end = v => { dlg2.onclick = dlg2.onclose = null; dlg2.close(); ok(v); };
  dlg2.onclick = e => { const b = e.target.closest('button'); if (b) end(b.value === '1'); }; dlg2.onclose = () => end(false); dlg2.showModal();
});
const ERR = { 'auth/invalid-credential': 'E-poçt və ya şifrə yanlışdır.', 'auth/email-already-in-use': 'Bu e-poçtla hesab var. "Daxil ol" düyməsini seçin.', 'auth/weak-password': 'Şifrə ən azı 6 simvol olmalıdır.', 'auth/invalid-email': 'E-poçt ünvanı düzgün deyil.', 'auth/invalid-phone-number': 'Nömrəni +994 ilə yazın.', 'auth/invalid-verification-code': 'Kod yanlışdır.', 'auth/too-many-requests': 'Çox cəhd edildi. Bir az sonra yenidən yoxlayın.', 'auth/popup-closed-by-user': 'Giriş pəncərəsi bağlandı.', 'auth/popup-blocked': 'Brauzer giriş pəncərəsini blokladı. İcazə verib yenidən basın.', 'auth/operation-not-allowed': 'Bu giriş üsulu Firebase-də hələ aktiv edilməyib.', 'permission-denied': 'Buna icazə yoxdur. Yenidən daxil olub yoxlayın.', 'storage/unauthorized': 'Fayl qəbul edilmədi: növü və ya ölçüsü uyğun deyil.' };
const why = e => ERR[e?.code] || 'Alınmadı. İnterneti yoxlayıb yenidən cəhd edin.';

/* ---------- Məlumat ---------- */
const S = { site: { ...SITE }, works: [], orders: [], chats: [], msgs: [], users: [], contracts: [], certs: [], cert: null, certId: '', slide: 0, still: false, user: null, me: null, ready: false,
  cat: '', q: '', mode: 'album', only: false, page: 0, tab: 'eserler', peer: null, attach: null };
let subs = [], msgSub = null, siteSub, worksSub;
const bad = e => { console.error(e); toast(why(e)); };
const watch = (p, w, cb) => B.watch(p, w, cb, bad);
B.onUser(u => {
  subs.forEach(f => f()); subs = []; msgSub?.(); msgSub = null; worksSub?.(); siteSub?.();
  Object.assign(S, { user: u, me: null, orders: [], chats: [], msgs: [], users: [], contracts: [], certs: [], peer: null, attach: null, meLoaded: false, conLoaded: false });
  siteSub = watch('site/main', null, d => { S.site = { ...SITE, ...d }; theme(); render(); });
  worksSub = watch('works', u?.admin ? null : ['published', true], d => { S.works = d.sort((a, b) => (a.order ?? 0) - (b.order ?? 0)); S.ready = true; render(); });
  if (u) {
    const mine = u.admin ? null : ['uid', u.uid];
    subs.push(watch('orders', mine, d => { S.orders = d.sort((a, b) => b.at - a.at); render(); }), watch('contracts', mine, d => { S.contracts = d.sort((a, b) => b.at - a.at); S.conLoaded = true; render(); gate(); }));
    if (u.admin) subs.push(watch('chats', null, d => { S.chats = d.sort((a, b) => (b.lastAt || 0) - (a.lastAt || 0)); render(); }), watch('users', null, d => { S.users = d; render(); }), watch('certs', null, d => { S.certs = d.sort((a, b) => b.at - a.at); render(); }));
    else { subs.push(watch('chats/' + u.uid, null, d => { S.chats = d ? [d] : []; render(); }), watch('users/' + u.uid, null, d => { S.me = d; S.meLoaded = true; render(); gate(); })); openPeer(u.uid); }
    if (dlg.open && dlg.dataset.k === 'login') { dlg.close(); if (u.admin) { after = null; toast('Usta kimi daxil oldunuz'); location.hash = 'usta'; } }
  }
  render();
});
function openPeer(id) { msgSub?.(); S.peer = id; S.msgs = []; S.attach = null; msgSub = watch(`chats/${id}/messages`, null, d => { S.msgs = d.sort((a, b) => a.at - b.at); render(); }); }

/* Giriş və müqavilə: istifadəçi əməli seçir, əvvəl hesab və imza alınır, sonra əməl davam edir */
let after = null;
const signed = () => S.contracts.find(c => c.uid === S.user?.uid && c.version === S.site.contractVersion);
function need(act, contract = true) {
  if (S.user?.admin) return act();
  if (S.user && (!contract || signed())) return act();
  after = { act, contract, fromLogin: !S.user };
  S.user ? signDialog() : loginDialog();
}
function gate() {
  if (!S.user || S.user.admin || !S.meLoaded || !S.conLoaded || !after) return;
  const { act, contract, fromLogin } = after;
  if (!signed() && (contract || fromLogin)) { if (dlg.dataset.k !== 'sign' || !dlg.open) signDialog(); return; }
  after = null; if (dlg.open) dlg.close(); act?.();
}

/* ---------- Görünüş ---------- */
let myMode = null; try { myMode = localStorage.getItem('ziba-mod'); } catch {}
const mode = () => MODES[myMode] ? myMode : MODES[S.site.mode] ? S.site.mode : 'goy';
function theme() {
  const lum = h => { const v = [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  const r = document.documentElement.style, m = MODES[mode()], p = Object.values(PAPERS).includes(S.site.paper) ? S.site.paper : SITE.paper;
  for (const k of ['bg', 'deep', 'surf', 'line', 'soft']) r.setProperty('--' + k, m[k]);
  r.setProperty('--paper', p); r.setProperty('--onpaper', lum(p) > .3 ? '#1f1b1d' : '#f3f1ee');
  r.setProperty('--disp', `'${Object.values(FONTS).includes(S.site.font) ? S.site.font : SITE.font}'`);
  document.title = S.site.name; $('meta[name=theme-color]').content = m.deep;
}
const slides = () => { const L = S.works.filter(w => w.published && w.images?.length), P = L.filter(w => w.portfolio); return (P.length ? P : L).slice(0, 10); };
// Ana səhifədə məhsullar növbə ilə, yavaş yaxınlaşma və yumşaq keçidlə görünür
function show() {
  const L = slides(), a = S.user?.admin; if (!L.length) return `<div class="shot none"><img src="${src(S.site.logo?.mark || S.site.logo?.url)}" alt=""><p>Məhsullar tezliklə burada görünəcək</p>${a ? '<button class="b2" data-a="new">Məhsul əlavə et</button>' : ''}</div>`;
  S.slide %= L.length;
  return `<div class="shot show ${S.still ? 'still' : ''}">${L.map((w, i) => `<button class="sl ${i === S.slide ? 'on' : ''}" data-a="view" data-id="${esc(w.id)}" ${i === S.slide ? '' : 'tabindex="-1" aria-hidden="true"'}>${pic(w)}<span>${esc(nm(w))}</span></button>`).join('')}${L.length > 1 ? `<div class="dots">${L.map((w, i) => `<button data-a="slide" data-id="${i}" aria-label="Məhsul ${i + 1}" aria-current="${i === S.slide}"></button>`).join('')}<button class="ic" data-a="still" aria-label="${S.still ? 'Hərəkəti davam etdir' : 'Hərəkəti dayandır'}">${ico(S.still ? 'play' : 'pause')}</button></div>` : ''}</div>`;
}
function slideTo(n) {
  const E = main.querySelectorAll('.show .sl'), D = main.querySelectorAll('.dots [data-a=slide]'); if (!E.length) return;
  S.slide = (n + E.length) % E.length;
  E.forEach((e, i) => { const on = i === S.slide; e.classList.toggle('on', on); e.tabIndex = on ? 0 : -1; on ? e.removeAttribute('aria-hidden') : e.setAttribute('aria-hidden', 'true'); D[i]?.setAttribute('aria-current', on); });
}
let beat = Date.now();
setInterval(() => { if (Date.now() - beat < 4800 || S.still || document.hidden || dlg.open || matchMedia('(prefers-reduced-motion:reduce)').matches || !main.querySelector('.show')) return; beat = Date.now(); slideTo(S.slide + 1); }, 400);
const cats = () => S.site.cats?.length ? S.site.cats : CATEGORIES;

/* ---------- Səhifə çərçivəsi ---------- */
const ROUTES = ['home', 'kataloq', 'sifarisler', 'mesajlar', 'hesab', 'usta', 'mexfilik', 'sertifikat'];
const route = () => { const h = location.hash.slice(1); return h.startsWith('sertifikat-') ? 'sertifikat' : ROUTES.includes(h) ? h : 'home'; };
const unread = c => S.user?.admin ? c.lastFrom === 'u' && c.lastAt > (c.readA || 0) : c.lastFrom === 'a' && c.lastAt > (c.readU || 0);
function chrome() {
  const a = S.user?.admin, r = route(), un = S.chats.filter(unread).length, od = S.orders.filter(o => o.status === (a ? 'new' : 'offer')).length;
  const L = [['home', 'Ana səhifə', 'home'], ['kataloq', 'Kataloq', 'book'], ['sifarisler', 'Sifarişlər', 'bag', od], ['mesajlar', 'Mesajlar', 'chat', un], a ? ['usta', 'İdarə', 'tool'] : ['hesab', S.user ? 'Hesab' : 'Daxil ol', 'me']];
  const link = ([h, t, i, n], tab) => `<a href="#${h}" ${r === h ? 'aria-current="page"' : ''}>${tab ? ico(i) : ''}<span>${t}</span>${n ? `<b class="dot">${n}</b>` : ''}</a>`;
  $('#top').innerHTML = `<div class="wrap"><a class="brand" href="#home">${S.site.logo?.url ? `<img src="${src(S.site.logo.mark || S.site.logo.url)}" alt="">` : ''}<span>${esc(S.site.name)}</span></a><nav aria-label="Əsas">${L.map(x => link(x)).join('')}</nav><div class="modes" role="group" aria-label="Səhifənin rəngi">${Object.entries(MODES).map(([k, m]) => `<button data-a="mod" data-id="${k}" aria-pressed="${mode() === k}" title="${m.name}" aria-label="${m.name} mod"><i style="background:${m.bg}"></i></button>`).join('')}</div><select id="lang" aria-label="Dil" data-raw>${Object.entries(LANGS).map(([k, v]) => `<option value="${k}" ${getLang() === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>`;
  $('#tabs').innerHTML = L.map(x => link(x, 1)).join('');
  const s = S.site, web = (u, base) => { u = String(u).trim(); return /^https:\/\//.test(u) ? u : base + encodeURIComponent(u.replace(/^@/, '')); };
  const c = [s.phone && `Telefon: <a href="tel:${esc(s.phone.replace(/[^+\d]/g, ''))}">${esc(s.phone)}</a>`, s.email && `E-poçt: <a href="mailto:${esc(s.email)}">${esc(s.email)}</a>`, s.address && `Ünvan: ${esc(s.address)}`,
s.facebook && `<a href="${esc(web(s.facebook, 'https://facebook.com/'))}" target="_blank" rel="noopener">Facebook</a>`].filter(Boolean);
  const igUrl = s.instagram && web(s.instagram, 'https://www.instagram.com/'), ig = igUrl && `<a class="ig" href="${esc(igUrl)}" target="_blank" rel="noopener">${ico('ig')}<span>@${esc(decodeURIComponent(igUrl.replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop()))}</span></a>`;
  $('#foot').innerHTML = `<div class="wrap"><div><h2>${esc(s.name)}</h2><p>${esc(s.about)}</p></div><div><h2>Əlaqə</h2>${ig || ''}${c.length ? `<ul>${c.map(x => `<li>${x}</li>`).join('')}</ul>` : ig ? '' : a ? '<a href="#usta" data-a="tab" data-id="gorunus">Əlaqə məlumatını əlavə et</a>' : '<a href="#mesajlar">Ustaya yaz</a>'}</div><div class="by"><span>© 2026 mehfam</span><a href="#mexfilik">Məxfilik siyasəti</a><a href="#sertifikat">Sertifikatı yoxla</a></div></div>`;
  if (B.demo) {
    const d = $('#demo'), ro = B.role(); d.hidden = false;
    d.innerHTML = `<div class="wrap"><span><b>Sınaq rejimi.</b> Məhsullar nümunədir, yazdıqlarınız yalnız bu brauzerdə qalır.</span><button class="rs" data-a="reset">Sıfırla</button><span class="seg"><button data-a="role" data-id="guest" aria-pressed="${ro !== 'admin'}">Müştəri</button><button data-a="role" data-id="admin" aria-pressed="${ro === 'admin'}">Usta</button></span></div>`;
  }
}
let shown = '';
function render() {
  if (!S.ready) return;
  const r = route(), key = r + S.tab + S.peer, keep = {}, box = main.querySelector('.msgs'), low = !box || box.scrollHeight - box.scrollTop - box.clientHeight < 60, pos = box?.scrollTop, port = main.querySelector('.port')?.scrollLeft;
  const act = document.activeElement, fid = main.contains(act) && act.id, sel = fid && 'selectionStart' in act ? [act.selectionStart, act.selectionEnd] : null;
  if (shown === key) main.querySelectorAll('input[id],textarea[id],select[id]').forEach(e => { if (/checkbox|radio/.test(e.type) ? e.checked !== e.defaultChecked : e.tagName === 'SELECT' ? !e.selectedOptions[0]?.defaultSelected : e.value !== e.defaultValue) keep[e.id] = /checkbox|radio/.test(e.type) ? e.checked : e.value; });
  chrome();
  main.innerHTML = { home, kataloq, sifarisler, mesajlar, hesab, usta, mexfilik, sertifikat }[r]();
  for (const [k, v] of Object.entries(keep)) { const e = document.getElementById(k); if (e) typeof v === 'boolean' ? e.checked = v : e.value = v; }
  if (fid) { const e = document.getElementById(fid); if (e) { e.focus({ preventScroll: true }); try { sel && e.setSelectionRange(...sel); } catch {} } }
  if (r === 'kataloq') mountBook();
  const p = main.querySelector('.port'); if (p && port) p.scrollLeft = port;
  const b = main.querySelector('.msgs'); if (b) { b.scrollTop = shown !== key || low ? b.scrollHeight : pos; markRead(); }
  if (lastRoute !== r) scrollTo(0, 0);
  lastRoute = r; shown = key;
}
let lastRoute = '';
addEventListener('hashchange', () => { if (dlg.open) dlg.close(); certLoad(); render(); });

/* ---------- Məhsullar ---------- */
const nm = w => w[`name_${getLang()}`] || w.name, ds = w => w[`desc_${getLang()}`] || w.desc;
const dep = i => i?.depth && src(i.depth) ? `data-depth="${src(i.depth)}"` : '';
const pic = (w, x = '') => { const i = w.images?.[0]; return i ? `<img src="${src(i.url)}" alt="${esc(nm(w))}" class="${i.png ? 'png' : ''}" ${dep(i)} ${x} draggable="false">` : ''; };
const liked = id => !!S.me?.likes?.includes(id);
// Hazır məhsulların 3D görünüşü köhnə yazılarda da işləsin
const sol = i => 'solid' in i ? i.solid : STARTER.find(s => s.images[0].url === i.url)?.images[0].solid;
const tri = w => { const i = (w.images || []).map(x => ({ solid: sol(x) })).find(x => x.solid); return w.model ? { kind: 'model', ...w.model } : w.spin ? { kind: 'spin', ...w.spin } : i ? { kind: 'solid', ...i.solid } : null; };
const tag3 = w => tri(w) ? '<b class="t3">3D</b>' : '';
const heart = w => S.user?.admin ? '' : `<button class="ic like" data-a="like" data-id="${esc(w.id)}" aria-pressed="${liked(w.id)}" aria-label="Bəyən: ${esc(nm(w))}">${ico('heart')}</button>`;
const spec = w => `<dl class="sp2">${[['Material', w.material], ['Daş', w.stone], ['Çəki', w.weight], ['Ölçü', w.sizes]].filter(x => x[1]).map(x => `<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('')}</dl>`;
const mainBtn = w => S.user?.admin ? `<button class="b1" data-a="edit" data-id="${esc(w.id)}">Dəyiş</button>` : `<button class="b1" data-a="order" data-id="${esc(w.id)}">Sifariş ver</button>`;

function home() {
  const s = S.site, a = S.user?.admin, P = S.works.filter(w => w.portfolio && w.published);
  return `<section class="hero on-cover"><div class="tx">${s.logo?.url ? `<h1 style="margin:0"><img class="lockup" src="${src(s.logo.url)}" alt="${esc(s.name)}"></h1>` : `<h1>${esc(s.name)}</h1>`}<p>${esc(s.intro)}</p><div class="row"><a class="b1" href="#kataloq">Kataloqu vərəqlə</a>${a ? '<a class="b2" href="#usta" data-a="tab" data-id="gorunus">Görünüşü dəyiş</a>' : '<button class="b2" data-a="custom">Fərdi sifariş</button>'}</div></div>${show()}</section>
  <section class="sec"><div class="wrap row sp"><h2>Portfolio</h2><div class="row">${a ? '<button class="b2" data-a="new">Məhsul əlavə et</button>' : ''}<button class="ic" data-a="port" data-id="-1" aria-label="Əvvəlki məhsullar">${ico('l')}</button><button class="ic" data-a="port" data-id="1" aria-label="Növbəti məhsullar">${ico('r')}</button></div></div>
  ${P.length ? `<div class="port" tabindex="0" aria-label="Portfolio">${P.map(w => `<button data-a="view" data-id="${esc(w.id)}">${pic(w)}<span>${esc(nm(w))}</span></button>`).join('')}</div>` : `<div class="wrap"><div class="empty" style="margin-top:22px"><p>Portfolioda hələ məhsul yoxdur.</p></div></div>`}</section>
  <section class="road"><div class="wrap"><h2>Sifariş necə gedir</h2><div class="way"><svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M50 18C100 18 100 42 150 42S200 18 250 18S300 42 350 42"/></svg><ol>${[['heart', 'Seçin', 'Kataloqdan və ya öz fikriniz'], ['bag', 'Sifariş verin', 'Ölçü və istəkləriniz'], ['chat', 'Razılaşın', 'Qiymət və təhvil tarixi'], ['gem', 'Təhvil alın', 'Hazır məhsul']].map(x => `<li><i>${ico(x[0])}</i><b>${x[1]}</b><span>${x[2]}</span></li>`).join('')}</ol></div></div></section>`;
}

const shownWorks = () => { const q = S.q.toLocaleLowerCase('az'); return S.works.filter(w => w.catalog && w.published && (!S.cat || w.cat === S.cat) && (!S.only || liked(w.id)) && (!q || [w.name, w.name_en, w.name_ru, w.material, w.stone, w.desc].join(' ').toLocaleLowerCase('az').includes(q))); };
function kataloq() {
  const used = [...new Set([...cats(), ...S.works.map(w => w.cat)])].filter(c => S.works.some(w => w.catalog && w.published && w.cat === c)), W = shownWorks(), a = S.user?.admin;
  return `<section class="wrap" style="padding-top:28px"><div class="row sp"><h1 style="font-size:clamp(32px,4vw,46px)">${esc(S.site.albumTitle)}</h1>${a ? '<button class="b1" data-a="new">Məhsul əlavə et</button>' : '<button class="b2" data-a="custom">Fərdi sifariş</button>'}</div>
  <div class="tools"><div class="chips"><button data-a="cat" data-id="" aria-pressed="${!S.cat && !S.only}">Hamısı</button>${used.map(c => `<button data-a="cat" data-id="${esc(c)}" aria-pressed="${S.cat === c}">${esc(c)}</button>`).join('')}${a ? '' : `<button data-a="only" aria-pressed="${S.only}">Bəyəndiklərim</button>`}</div>
  <input id="q" type="search" placeholder="Ad, material, daş" aria-label="Kataloqda axtar" value="${esc(S.q)}"><span class="seg"><button data-a="mode" data-id="album" aria-pressed="${S.mode === 'album'}">Albom</button><button data-a="mode" data-id="list" aria-pressed="${S.mode === 'list'}">Siyahı</button></span></div></section>
  ${!W.length ? `<div class="wrap" style="padding-bottom:60px"><div class="empty"><p>${S.only ? 'Hələ heç nə bəyənməmisiniz. Məhsulun yanındakı ürəyə basın.' : S.q || S.cat ? 'Bu seçimə uyğun məhsul yoxdur.' : 'Kataloq hələ boşdur.'}</p><button class="b2" data-a="cat" data-id="">Bütün məhsulları göstər</button></div></div>`
    : S.mode === 'album' ? `<section class="desk"><div class="book" tabindex="0" role="region" aria-label="Albom. Sol və sağ oxla vərəqləyin"></div><div class="turn"><button class="ic" data-a="turn" data-id="-1" aria-label="Əvvəlki səhifə">${ico('l')}</button><span id="pn"></span><button class="ic" data-a="turn" data-id="1" aria-label="Növbəti səhifə">${ico('r')}</button></div></section>`
      : `<section class="wrap" style="padding-bottom:60px"><div class="grid">${W.map(w => `<article><button class="ph" data-a="view" data-id="${esc(w.id)}">${pic(w, 'loading="lazy"')}${tag3(w)}</button><div class="inf"><div><h3>${esc(nm(w))}</h3><p class="hint">${esc(w.material)}</p><p class="pr" style="white-space:normal">${esc(money(w.price))}</p></div>${heart(w)}</div></article>`).join('')}</div></section>`}`;
}

/* Vərəqlənən albom */
const book = { el: null, pages: [], one: false, busy: false };
function mountBook() {
  const el = main.querySelector('.book'); if (!el) { book.el = null; return; }
  const W = shownWorks(), s = S.site, P = [{ hard: 1, h: `<div class="cov">${s.logo?.url ? `<img src="${src(s.logo.url)}" alt="${esc(s.name)}" draggable="false">` : `<p>${esc(s.name)}</p>`}<h2 style="font-size:30px">${esc(s.albumTitle)}</h2></div>` }];
  const pr = w => `<span class="pr">${esc(money(w.price))}</span>`;
  for (const w of W) {
    const photo = `<button class="ph" data-a="view" data-id="${esc(w.id)}" aria-label="${esc(nm(w))}: ətraflı bax">${pic(w)}${tag3(w)}</button>`;
    if (s.layout === 'spread') { P.push({ h: photo }, { h: `<div class="inf full"><h3>${esc(nm(w))}</h3><p>${esc(ds(w))}</p>${spec(w)}${pr(w)}<div class="row">${mainBtn(w)}${heart(w)}</div></div>` }); }
    else P.push({ h: photo + `<div class="inf"><div class="row sp"><h3>${esc(nm(w))}</h3>${heart(w)}</div>${spec(w)}<div class="row sp">${pr(w)}${mainBtn(w)}</div></div>` });
  }
  if (P.length % 2 === 0) P.push({ h: '' });
  P.push({ hard: 1, h: `<div class="cov"><p>${esc(s.name)}</p>${S.user?.admin ? '' : '<button class="b2" data-a="custom">Fərdi sifariş</button>'}</div>` });
  Object.assign(book, { el, pages: P, one: innerWidth < 760, busy: false });
  el.classList.toggle('one', book.one);
  S.page = Math.max(0, Math.min(S.page, P.length - (book.one ? 1 : 0))); if (!book.one && S.page % 2) S.page++;
  paint();
  let x0 = null, y0; el.onpointerdown = e => { x0 = e.clientX; y0 = e.clientY; };
  el.onpointerup = e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 45 && Math.abs(d) > Math.abs(e.clientY - y0)) { swiped = Date.now(); turn(d < 0 ? 1 : -1); } };
  el.onpointercancel = () => x0 = null;
  el.onkeydown = e => { if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); };
}
let swiped = 0;
const pgH = (i, c) => { const p = book.pages[i]; return p ? `<div class="pg ${c} ${p.hard ? 'hard on-cover' : ''}">${p.h}</div>` : ''; };
function paint(l = S.page - 1, r = S.page) {
  const n = book.pages.length;
  book.el.innerHTML = book.one ? pgH(S.page, '') : pgH(l, 'L') + pgH(r, 'R');
  book.el.classList.toggle('start', S.page === 0); book.el.classList.toggle('end', S.page >= n);
  $('#pn').textContent = book.one ? `${S.page + 1} / ${n}` : S.page === 0 ? 'Qabıq' : S.page >= n ? 'Arxa qabıq' : `${S.page - 1 || 1}–${S.page} / ${n - 2}`;
}
function turn(d) {
  const { el, one, pages, busy } = book; if (!el || busy) return;
  const to = S.page + d * (one ? 1 : 2), max = one ? pages.length - 1 : pages.length; if (to < 0 || to > max) return;
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { S.page = to; paint(); return; }
  const from = S.page, leaf = document.createElement('div'); leaf.className = 'leaf'; S.page = to; book.busy = true;
  if (one) { const under = d > 0 ? to : from; el.innerHTML = pgH(under, ''); leaf.innerHTML = pgH(d > 0 ? from : to, ''); $('#pn').textContent = `${to + 1} / ${pages.length}`; }
  else { d > 0 ? paint(from - 1, to) : paint(to - 1, from); leaf.innerHTML = d > 0 ? pgH(from, 'R') + pgH(to - 1, 'L back') : pgH(to, 'R') + pgH(from - 1, 'L back'); }
  el.append(leaf);
  const an = leaf.animate(d > 0 ? [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }] : [{ transform: 'rotateY(-180deg)' }, { transform: 'rotateY(0deg)' }], { duration: one ? 520 : 760, easing: 'cubic-bezier(.45,.05,.3,1)' });
  const done = () => { if (book.el !== el) return; book.busy = false; paint(); }; an.onfinish = done; an.oncancel = done;
}
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (route() === 'kataloq' && book.el && book.one !== innerWidth < 760) render(); }, 150); });

function viewWork(id) {
  const w = S.works.find(x => x.id === id); if (!w) return; const t3 = tri(w);
  open(`<div class="dl">${head(esc(nm(w)))}${t3 ? `<div class="m3" id="m3"><p class="hint">3D görünüş açılır…</p></div><p class="hint m3h"><span>Barmaqla və ya siçanla çevirin.</span>${t3.kind === 'solid' ? ' <span>Şəkildən qurulub: görünməyən tərəflər təxminidir.</span>' : ''}</p>` : ''}<div class="big">${(w.images || []).map(i => `<span class="bi"><img src="${src(i.url)}" alt="${esc(nm(w))}" ${dep(i)}></span>`).join('')}</div>${ds(w) ? `<p>${esc(ds(w))}</p>` : ''}${spec(w)}<div class="row sp"><b style="font-size:20px">${esc(money(w.price))}</b><div class="row">${heart(w)}${S.user?.admin ? '' : `<button class="b2" data-a="askw" data-id="${esc(id)}">Sual ver</button>`}${mainBtn(w)}</div></div></div>`, true);
  dlg.dataset.k = 'view:' + id;
  if (t3) open3d($('#m3'), t3);
}
async function open3d(box, m, blob) {
  try { const f = blob || await B.file(m.url); if (m.kind !== 'spin') box.querySelectorAll('.spin').forEach(x => x.remove()); else stop3d(); await (m.kind === 'spin' ? showSpin(box, f) : m.kind === 'solid' ? showSolid(box, f, m) : show3d(box, f, m)); box.querySelector('p')?.remove(); } catch (e) { console.warn(e); const p = box.querySelector('p') || box.appendChild(document.createElement('p')); p.className = 'hint'; p.textContent = '3D görünüş açılmadı. Şəkillərə baxın.'; }
}

/* ---------- Qeydiyyat və müqavilə ---------- */
function loginDialog(phone) {
  const L = config.login, ig = 'Instagram ünvanınızı növbəti addımda əlavə edə bilərsiniz.';
  open(phone ? `<form id="fcode">${head('Kodu yazın')}<p>${esc(phone)} nömrəsinə SMS göndərildi.</p>${field('SMS kodu', 'code', '', 'inputmode="numeric" autocomplete="one-time-code" required')}<p class="err"></p><footer><button class="b1">Təsdiqlə</button></footer></form>`
    : `<form id="flogin">${head('Qeydiyyat və ya giriş')}<p>Baxmaq üçün hesab lazım deyil. Bəyənmək, sifariş vermək və yazışmaq üçün bir dəfə qeydiyyatdan keçin.</p>
    <div class="logins">${L.google ? '<button type="button" class="b2" data-a="with" data-id="google">Google (Gmail) ilə davam et</button>' : ''}${L.facebook ? '<button type="button" class="b2" data-a="with" data-id="facebook">Facebook ilə davam et</button>' : ''}</div>
    ${L.phone ? `<div class="or">telefonla</div><div class="row">${field('Telefon nömrəsi', 'lphone', '', 'type="tel" autocomplete="tel" placeholder="+994 50 000 00 00"').replace('class="f"', 'class="f" style="flex:1 1 200px"')}<button type="button" class="b2" style="align-self:end" data-a="with" data-id="phone">SMS göndər</button></div>` : ''}
    ${L.email ? `<div class="or">e-poçtla</div><div class="two">${field('E-poçt', 'lmail', '', 'type="email" autocomplete="email"')}${B.demo ? '' : field('Şifrə', 'lpass', '', 'type="password" autocomplete="current-password" minlength="6"')}</div><div class="row"><button type="button" class="b1" data-a="with" data-id="register">Qeydiyyatdan keç</button>${B.demo ? '' : '<button type="button" class="b2" data-a="with" data-id="email">Daxil ol</button><button type="button" class="b3" data-a="forgot">Şifrəni unutdum</button>'}</div>` : ''}
    <p class="hint"><span>Davam etməklə qəbul edirsiniz:</span> <a href="#mexfilik">Məxfilik siyasəti</a></p><p class="hint">${ig}${B.demo ? ' Sınaq rejimində real giriş açılmır, hesab bu brauzerdə yaranır.' : ''}</p><p class="err"></p></form>`);
  dlg.dataset.k = 'login'; if (phone) dlg.dataset.phone = phone;
  dlg.onclose = () => { if (!dlg.open && !S.user) after = null; };
}
async function signWith(kind) {
  const e = dlg.querySelector('.err'); e.textContent = '';
  const v = { email: val('lmail'), password: $('#lpass')?.value, phone: val('lphone').replace(/[^+\d]/g, '') };
  if (kind === 'phone' && !/^\+\d{9,15}$/.test(v.phone)) { e.textContent = 'Nömrəni ölkə kodu ilə yazın, məsələn +994501234567.'; return; }
  if (/email|register/.test(kind) && (!/.+@.+\..+/.test(v.email) || (!B.demo && !v.password))) { e.textContent = B.demo ? 'E-poçt ünvanını yazın.' : 'E-poçt və şifrəni yazın.'; return; }
  after ||= { contract: true }; after.fromLogin = true;
  try { await B.signIn(kind, v); if (kind === 'phone' && !B.demo) loginDialog(v.phone); } catch (x) { console.error(x); (dlg.querySelector('.err') || e).textContent = why(x); }
}
const contractText = name => S.site.contract.replaceAll('{satıcı}', S.site.seller || S.site.name).replaceAll('{müştəri}', name || '________').replaceAll('{tarix}', day(Date.now()));
let sig;
function signDialog() {
  const m = { ...S.user, ...S.me };
  open(`<form id="fsign">${head('Müqavilə')}<p>Sifariş verməzdən əvvəl müqaviləni oxuyub imzalayın. Bir nüsxəsi hesabınızda qalır.</p><div class="two">${field('Ad və soyad', 'sname', m.name, 'required autocomplete="name"')}${field('Telefon', 'sphone', m.phone, 'type="tel" required autocomplete="tel" placeholder="+994 50 000 00 00"')}${field('E-poçt (istəyə bağlı)', 'smail', m.email, 'type="email" autocomplete="email"')}${field('Instagram və ya Facebook (istəyə bağlı)', 'ssoc', m.social)}</div>
  ${getLang() === 'az' ? '' : '<p class="hint">Müqavilənin mətni Azərbaycan dilindədir.</p>'}<div class="paper" data-raw tabindex="0" id="ctext">${esc(contractText(m.name))}</div><div class="f"><span>İmzanız</span><canvas class="sig" id="sig" aria-label="Barmaqla və ya siçanla imzalayın"></canvas><div><button type="button" class="b3" data-a="sigclear" style="padding-left:0">İmzanı təmizlə</button></div></div>
  <label class="ck"><input type="checkbox" id="sok" required><span>Müqaviləni oxudum və şərtləri qəbul edirəm.</span></label><p class="err"></p><footer><button type="button" class="b2" data-a="close">Sonra</button><button class="b1">İmzala</button></footer></form>`);
  dlg.dataset.k = 'sign'; dlg.onclose = () => { if (!dlg.open) after = null; };
  $('#sname').oninput = e => $('#ctext').textContent = contractText(e.target.value.trim());
  const c = $('#sig'), r = c.getBoundingClientRect(); c.width = r.width * 2; c.height = r.height * 2; const g = c.getContext('2d'); Object.assign(g, { lineWidth: 4, lineCap: 'round', lineJoin: 'round', strokeStyle: '#1f1b1d' });
  sig = { n: 0, clear() { g.clearRect(0, 0, c.width, c.height); sig.n = 0; }, url: () => c.toDataURL('image/png') };
  let on = false; const p = e => { const b = c.getBoundingClientRect(); return [(e.clientX - b.left) * c.width / b.width, (e.clientY - b.top) * c.height / b.height]; };
  c.onpointerdown = e => { e.preventDefault(); on = true; try { c.setPointerCapture(e.pointerId); } catch {} g.beginPath(); g.moveTo(...p(e)); }; c.onpointermove = e => { if (!on) return; g.lineTo(...p(e)); g.stroke(); sig.n++; }; c.onpointerup = c.onpointercancel = () => on = false;
}
async function saveSign(f) {
  const e = f.querySelector('.err'), name = val('sname'), u = S.user; if (sig.n < 5) { e.textContent = 'İmza sahəsində imza atın.'; return; }
  const contact = { name, phone: val('sphone'), email: val('smail'), social: val('ssoc') }, v = S.site.contractVersion;
  await B.set('users/' + u.uid, { ...contact, likes: S.me?.likes || [] });
  await B.set(`contracts/${u.uid}_v${v}`, { uid: u.uid, ...contact, version: v, at: Date.now(), text: contractText(name), sign: sig.url() });
  toast('Müqavilə imzalandı'); if (dlg.dataset.k === 'sign' && dlg.open && !after) dlg.close();
}
function viewContract(id) {
  const c = S.contracts.find(x => x.id === id); if (!c) return;
  open(`<div class="dl">${head('Müqavilə')}<div class="paper" data-raw style="max-height:52vh">${esc(c.text)}</div><p>İmzaladı: <b>${esc(c.name)}</b>, ${clock(c.at)}</p>${/^data:image\/png;base64,/.test(c.sign) ? `<img src="${esc(c.sign)}" alt="İmza" style="max-height:110px;object-fit:contain;object-position:left">` : ''}${B.demo ? '' : '<footer><button class="b2" data-a="print">Çap et və ya PDF saxla</button></footer>'}</div>`);
}

/* ---------- Sifarişlər ---------- */
function orderDialog(id) {
  const w = S.works.find(x => x.id === id);
  open(`<form id="forder" data-id="${esc(id || '')}">${head(w ? 'Sifariş ver' : 'Fərdi sifariş')}${w ? `<p><b>${esc(nm(w))}</b>, <span>${esc(w.material)}</span>, <span>${esc(money(w.price))}</span></p>` : '<p>Nə istədiyinizi yazın, varsa şəkil əlavə edin. Usta qiymət və tarix təklif edəcək.</p>'}
  ${w ? '' : field('Nə hazırlansın', 'oname', '', 'required placeholder="Məsələn, iki daşlı sırğa"')}<div class="two">${field('Ölçü', 'osize', '', `placeholder="${esc(w?.sizes || 'Məsələn, 17 mm')}"`)}${field('Say', 'oqty', '1', 'type="number" min="1" max="99" required')}</div>
  <p class="hint">Üzük ölçüsü üçün sizə uyğun üzüyün daxili diametrini millimetrlə ölçün. Bilmirsinizsə, boş saxlayın.</p>
  ${area('İstəkləriniz', 'owish', '', w ? 'placeholder="Material, daş, həkk olunacaq yazı"' : 'required placeholder="Material, daş, həkk olunacaq yazı, təxmini büdcə"')}${dfield('Təhvil tarixi, nə vaxta lazımdır (istəyə bağlı)', 'owant')}
  <label class="f"><span>Şəkil (istəyə bağlı)</span><input type="file" id="ofile" accept="image/*"></label><p class="err"></p><footer><button type="button" class="b2" data-a="close">İmtina</button><button class="b1">Sifarişi göndər</button></footer></form>`);
  dlg.dataset.k = 'order';
}
async function sendOrder(f) {
  const w = S.works.find(x => x.id === f.dataset.id), u = S.user, name = S.me?.name || u.name, file = $('#ofile').files[0];
  let img = w?.images?.[0]?.url || '', ref = null;
  if (file) { const b = await shrink(file), r = await B.put(`chats/${u.uid}/${uid()}`, b); ref = { ...r, name: file.name, type: b.type, size: b.size }; if (!w) img = r.url; }
  const o = { uid: u.uid, name, workId: w?.id || '', workName: w?.name || val('oname'), img, size: val('osize'), qty: +val('oqty') || 1, wish: val('owish'), want: dval('owant'), status: 'new', price: '', due: '', contractId: signed().id, at: Date.now() };
  await B.add('orders', o);
  await say(u.uid, `Sifariş verdim: ${o.workName}${o.size ? ', ölçü ' + o.size : ''}, say ${o.qty}.${o.wish ? '\n' + o.wish : ''}`, ref);
  dlg.close(); location.hash = 'sifarisler'; toast('Sifariş göndərildi');
}
function orderRow(o) {
  const a = S.user.admin, info = [['Müştəri', a && o.name], ['Ölçü', o.size], ['Say', o.qty], ['İstək', o.wish], ['Lazım olduğu tarix', dateText(o.want)], ['Razılaşma qiyməti', o.price && money(o.price)], ['Təhvil tarixi', dateText(o.due)]].filter(x => x[1]), id = esc(o.id);
  const next = { accepted: ['making', 'Hazırlamağa başla'], making: ['ready', 'Hazırdır'], ready: ['done', 'Təhvil verildi'] }[o.status], live = !['done', 'canceled'].includes(o.status);
  return `<article class="it">${o.img ? `<img src="${src(o.img)}" alt="">` : '<span class="no"></span>'}<div><div class="row"><h3>${esc(nm(S.works.find(w => w.id === o.workId && w.name === o.workName) || { name: o.workName }))}</h3><span class="st ${esc(o.status)}">${STATUS[o.status] || ''}</span></div><p class="hint">${day(o.at)}</p><dl class="sp2" style="margin-top:8px">${info.map(x => `<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('')}</dl>
  ${a && ['new', 'offer', 'accepted'].includes(o.status) ? `<div class="deal">${field('Qiymət, AZN', 'p_' + id, o.price, 'inputmode="decimal"')}${dfield('Təhvil tarixi', 'd_' + id, o.due || o.want)}<button class="b1" data-a="offer" data-id="${id}">${o.status === 'new' ? 'Təklif göndər' : 'Təklifi yenilə'}</button></div>` : ''}</div>
  <div class="acts">${!a && o.status === 'offer' ? `<button class="b1" data-a="accept" data-id="${id}">Şərtlərlə razıyam</button>` : ''}${a && next ? `<button class="b1" data-a="st" data-id="${id}" data-v="${next[0]}">${next[1]}</button>` : ''}${o.cert ? `<button class="b1" data-a="cert" data-id="${esc(o.cert)}">Sertifikat</button>` : a && ['ready', 'done'].includes(o.status) ? `<button class="${o.status === 'done' ? 'b1' : 'b2'}" data-a="certnew" data-id="${id}">Sertifikat ver</button>` : ''}<button class="b2" data-a="talk" data-id="${esc(o.uid)}">Yaz</button>${live && (a || ['new', 'offer'].includes(o.status)) ? `<button class="b3" data-a="cancel" data-id="${id}">Ləğv et</button>` : ''}${a && !live ? `<button class="b3" data-a="delorder" data-id="${id}">Sil</button>` : ''}</div></article>`;
}
function sifarisler() {
  const t = '<h1 style="font-size:clamp(32px,4vw,46px);margin-bottom:20px">Sifarişlər</h1>';
  return `<section class="wrap sec" style="padding-top:28px">${t}${!S.user ? `<div class="empty"><p>Sifarişlərinizi görmək üçün daxil olun.</p><button class="b1" data-a="login">Daxil ol</button></div>` : S.orders.length ? `<div class="list">${S.orders.map(orderRow).join('')}</div>` : `<div class="empty"><p>${S.user.admin ? 'Hələ sifariş gəlməyib.' : 'Hələ sifarişiniz yoxdur.'}</p><a class="b1" href="#kataloq">Kataloqa bax</a></div>`}</section>`;
}

/* ---------- Sertifikat ----------
   Nömrəni təxmin etmək olmur. Açıq yoxlamada yalnız məhsulun məlumatı görünür, müştərinin adı yalnız öz sifarişindən çap olunur. */
const certNo = v => String(v || '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/^(ZB\d\d)([0-9A-Z]{8})$/, '$1-$2');
const certUrl = id => (B.demo ? 'https://ziba-jeweler.web.app/' : location.href.split('#')[0]) + '#sertifikat-' + id;
function qr(text) { try { const q = window.qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return `<svg class="qr" viewBox="-2 -2 ${n + 4} ${n + 4}" role="img" aria-label="QR"><path fill="#fff" d="M-2-2h${n + 4}v${n + 4}h-${n + 4}z"/><path fill="#111" d="${d}"/></svg>`; } catch { return ''; } }
function certCard(c, owner) {
  const s = S.site, rows = [['Məhsul', nm(c)], ['Material', c.material], ['Daş', c.stone], ['Çəki', c.weight], ['Ölçü', c.sizes], ['Müştəri', owner], ['Verilmə tarixi', day(c.at)]].filter(x => x[1]);
  return `<section class="cert ${c.revoked ? 'off' : ''}"><div class="in">${s.logo?.url ? `<img class="lg" src="${src(s.logo.url)}" alt="${esc(s.name)}">` : `<h3>${esc(s.name)}</h3>`}<h2>Orijinallıq sertifikatı</h2><p>Bu məhsulun ${esc(s.name)} tərəfindən hazırlandığını rəsmi olaraq təsdiq edirik.</p>
  <div class="cb">${c.img ? `<img src="${src(c.img)}" alt="">` : ''}<dl>${rows.map(x => `<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('')}</dl></div>
  <div class="cf"><div><span>Sertifikat nömrəsi</span><b>${esc(c.id)}</b></div><div class="line"><span>Usta imzası</span></div>${qr(certUrl(c.id))}</div><small>Bu sertifikat məhsulu hazırlayanın təsdiqidir. Dövlət əyar damğasını və daşın laboratoriya hesabatını əvəz etmir.</small></div></section>`;
}
let certSub = null;
function certLoad() {
  const id = /^#sertifikat-/.test(location.hash) ? certNo(location.hash.slice(12)) : ''; if (id === S.certId && certSub) return;
  certSub?.(); certSub = null; Object.assign(S, { certId: id, cert: undefined }); if (!id) return;
  certSub = B.watch('certs/' + id, null, d => { S.cert = d; render(); }, e => { bad(e); S.cert = null; render(); });
}
function sertifikat() {
  const c = S.cert, id = S.certId;
  return `<section class="wrap sec narrow" style="padding-top:28px"><h1 style="font-size:clamp(32px,4vw,46px)">Sertifikatı yoxla</h1><p style="margin:12px 0 18px;max-width:60ch">Sertifikatın üzərindəki nömrəni yazın. Nömrə bazada varsa, məhsulun məlumatı açılacaq.</p><form id="fcheck" class="row" style="align-items:end">${field('Sertifikat nömrəsi', 'cno', id, 'placeholder="ZB26-XXXXXXXX" autocomplete="off" autocapitalize="characters" required').replace('class="f"', 'class="f" style="flex:1 1 220px;max-width:340px"')}<button class="b1">Yoxla</button></form>
  ${!id ? '' : c === undefined ? '<p class="hint" style="margin-top:24px">Yoxlanır…</p>' : !c ? '<div class="empty" style="margin-top:24px"><p>Bu nömrə ilə sertifikat tapılmadı. Nömrəni yenidən yoxlayın və ya ustaya yazın.</p></div>' : `<p class="verdict ${c.revoked ? 'no' : ''}">${ico('seal')}<b>${c.revoked ? 'Bu sertifikat ləğv edilib' : 'Bu sertifikat etibarlıdır'}</b></p>${certCard(c)}`}</section>`;
}
function certOpen(id) {
  const o = S.orders.find(x => x.cert === id); let off = null, first = true;
  off = B.watch('certs/' + id, null, c => {
    if (!first) return; first = false; setTimeout(() => off?.()); if (!c) return toast('Bu nömrə ilə sertifikat tapılmadı. Nömrəni yenidən yoxlayın və ya ustaya yazın.');
    if (dlg.dataset.k === 'cert:' + id && dlg.open) return;
    open(`<div class="dl">${head('Sertifikat')}${certCard(c, o?.name)}<footer><a class="b2" href="#sertifikat-${esc(id)}">Sertifikatı yoxla</a>${B.demo ? '' : '<button class="b1" data-a="print">Çap et və ya PDF saxla</button>'}</footer></div>`, true); dlg.dataset.k = 'cert:' + id;
  }, bad);
}
function certDialog(oid) {
  const o = S.orders.find(x => x.id === oid), w = S.works.find(x => x.id === o?.workId) || {};
  open(`<form id="fcert" data-id="${esc(oid || '')}">${head('Yeni sertifikat')}<p>Yalnız dəqiq bildiyiniz məlumatı yazın. Sertifikat verildikdən sonra dəyişdirilmir, yalnız ləğv edilir.</p>${field('Məhsul', 'k_name', o?.workName, 'required')}<div class="two">${field('Material', 'k_material', w.material, 'required placeholder="Sarı qızıl, 585 əyar"')}${field('Daş', 'k_stone', w.stone)}${field('Çəki', 'k_weight', w.weight, 'placeholder="3,8 q"')}${field('Ölçü', 'k_sizes', o?.size)}</div><label class="f"><span>Şəkil (istəyə bağlı)</span><input type="file" id="k_file" accept="image/*"></label><p class="err"></p><footer><button type="button" class="b2" data-a="close">İmtina</button><button class="b1">Sertifikat ver</button></footer></form>`);
  dlg.dataset.k = 'certnew';
}
async function saveCert(f) {
  const o = S.orders.find(x => x.id === f.dataset.id), w = S.works.find(x => x.id === o?.workId), file = $('#k_file').files[0], C = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const id = `ZB${String(new Date().getFullYear()).slice(2)}-` + [...crypto.getRandomValues(new Uint8Array(8))].map(x => C[x % 32]).join(''), d = { at: Date.now(), revoked: false };
  for (const k of ['name', 'material', 'stone', 'weight', 'sizes']) d[k] = val('k_' + k);
  if (w && w.name === d.name) for (const k of ['name_en', 'name_ru']) d[k] = w[k] || '';
  d.img = file ? (await B.put('works/' + uid(), await shrink(file, 1000))).url : w?.images?.[0]?.url || '';
  await B.set('certs/' + id, d);
  if (o) { await B.set('orders/' + o.id, { cert: id }); await say(o.uid, `Məhsulunuzun sertifikatı hazırdır: ${id}. "Sifarişlər" bölməsində açıb çap edə bilərsiniz.`); }
  dlg.close(); toast('Sertifikat verildi'); certOpen(id);
}

/* ---------- Məxfilik siyasəti ---------- */
function mexfilik() {
  const [t, lead, parts, upd] = POLICY[getLang()](esc(S.site.name));
  return `<article class="wrap sec narrow policy" data-raw style="padding-top:28px"><h1 style="font-size:clamp(32px,4vw,46px)">${t}</h1><p class="hint">${upd}: ${POLICY_DATE}</p><p>${lead}</p>${parts.map(([h, p]) => `<h2>${h}</h2>${p.length > 1 ? `<ul>${p.map(x => `<li>${x}</li>`).join('')}</ul>` : `<p>${p[0]}</p>`}`).join('')}</article>`;
}

/* ---------- Mesajlar ---------- */
const TYPES = /^(image\/(png|jpeg|webp|gif)|video\/|application\/pdf)/;
async function say(peer, text, file = null, work = null) {
  const a = S.user.admin, at = Date.now(), from = a ? 'a' : 'u', d = { last: (text || file?.name || 'Fayl').slice(0, 90), lastFrom: from, lastAt: at, [a ? 'readA' : 'readU']: at };
  if (!a) d.name = S.me?.name || S.user.name || S.user.email || S.user.phone || 'Müştəri';
  await B.set('chats/' + peer, d); await B.add(`chats/${peer}/messages`, { from, text, at, ...(file && { file }), ...(work && { work }) });
}
let marking = 0;
function markRead() { const c = S.chats.find(x => x.id === S.peer); if (route() !== 'mesajlar' || !c || !unread(c) || document.hidden || marking === c.lastAt) return; marking = c.lastAt; B.set('chats/' + c.id, { [S.user.admin ? 'readA' : 'readU']: Date.now() }).catch(() => {}); }
addEventListener('visibilitychange', markRead);
// Saytın özünün yazdığı mesajlar baxanın dilində görünür, insanların yazdığı olduğu kimi qalır
const sys = t => /^(Sifariş verdim: |Razıyam: |Bu məhsul haqqında sualım var\.$|Məhsulunuzun sertifikatı hazırdır: )|Razısınızsa, "Sifarişlər" bölməsində təsdiqləyin\.$/.test(t) ? tr(t) : t;
function bubble(m) {
  const me = m.from === (S.user.admin ? 'a' : 'u'), f = m.file, u = f && src(f.url);
  return `<div class="ms ${me ? 'me on-cover' : ''}">${m.work ? `<button class="fl" data-a="view" data-id="${esc(m.work.id)}"><img src="${src(m.work.img)}" alt="" style="width:52px;height:60px;object-fit:cover;margin:0">${esc(m.work.name)}</button>` : ''}
  ${f ? /^image\//.test(f.type) ? `<button data-a="pic" data-id="${esc(m.id)}" aria-label="Şəkli böyüt"><img src="${u}" alt="${esc(f.name)}"></button>` : /^video\//.test(f.type) ? `<video src="${u}" controls playsinline preload="metadata"></video>` : `<a class="fl" href="${u}" target="_blank" rel="noopener">${ico('file').replace('<svg', '<svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6"')}${esc(f.name)}</a>` : ''}
  ${m.text ? `<p data-raw>${esc(sys(m.text))}</p>` : ''}<small>${clock(m.at)}${me ? `<button data-a="delmsg" data-id="${esc(m.id)}">Sil</button>` : ''}</small></div>`;
}
function mesajlar() {
  const a = S.user?.admin, w = x => `<section class="wrap" style="padding-block:22px"><h1 style="font-size:clamp(30px,4vw,42px);margin-bottom:14px">Mesajlar</h1>${x}</section>`;
  if (!S.user) return w('<div class="empty"><p>Usta ilə yazışmaq üçün daxil olun. Yazışmanı yalnız siz və usta görür.</p><button class="b1" data-a="login">Daxil ol</button></div>');
  if (!a && S.conLoaded && !signed()) return w('<div class="empty"><p>Yazışmaya başlamaq üçün müqaviləni imzalayın.</p><button class="b1" data-a="sign">Müqaviləyə bax</button></div>');
  const c = S.chats.find(x => x.id === S.peer), us = S.users.find(x => x.id === S.peer);
  const conv = !S.peer ? '<div class="msgs"><p class="hint" style="margin:auto">Soldan müştərini seçin.</p></div>' : `<header>${a ? `<button class="ic bk" data-a="back" aria-label="Müştərilərə qayıt">${ico('l')}</button>` : ''}<div><b>${esc(a ? c?.name || us?.name || 'Müştəri' : S.site.name)}</b>${a && us ? `<div class="hint">${esc([us.phone, us.email, us.social].filter(Boolean).join(', '))}</div>` : ''}</div></header>
  <div class="msgs">${S.msgs.length ? S.msgs.map(bubble).join('') : '<p class="hint" style="margin:auto">Hələ mesaj yoxdur. İlk mesajı yazın.</p>'}</div>
  <form class="send" id="fmsg">${S.attach ? `<div class="row sp"><span>${esc(S.attach.name)}${S.attach.p != null ? `, ${Math.round(S.attach.p * 100)}% yükləndi` : ''}</span><button type="button" class="b3" data-a="unattach">Çıxar</button></div>` : ''}<div class="ln"><label class="ic" title="${B.limit.video ? 'Şəkil, PDF və ya video' : 'Şəkil və ya PDF'}" style="cursor:pointer">${ico('clip')}<input type="file" id="mfile" accept="image/*,${B.limit.video ? 'video/*,' : ''}application/pdf" style="position:absolute;width:1px;height:1px;opacity:0" aria-label="${B.limit.video ? 'Şəkil, PDF və ya video' : 'Şəkil və ya PDF'} əlavə et"></label><textarea id="mtext" rows="1" placeholder="Mesaj yazın" aria-label="Mesaj"></textarea><button class="b1" ${sending ? 'disabled' : ''}>Göndər</button></div></form>`;
  return w(`<div class="chat ${a ? S.peer ? 'open' : '' : 'solo'}">${a ? `<div class="who">${S.chats.map(x => `<button data-a="peer" data-id="${esc(x.id)}" ${x.id === S.peer ? 'aria-current="true"' : ''}><span class="row sp"><b>${esc(x.name || 'Müştəri')}</b>${unread(x) ? '<span class="dot">yeni</span>' : ''}</span><small data-raw>${esc(sys(x.last || ''))}</small></button>`).join('') || '<p class="hint" style="padding:16px">Hələ yazan olmayıb.</p>'}</div>` : ''}<div class="conv">${conv}</div></div>`);
}
let sending = false;
async function sendMsg() {
  const text = val('mtext'), at = S.attach, peer = S.peer; if ((!text && !at) || sending) return;
  sending = true; render();
  try {
    let file = null;
    if (at) { const b = /^image\/(png|jpeg|webp)$/.test(at.f.type) ? await shrink(at.f) : at.f; const r = await B.put(`chats/${peer}/${uid()}`, b, p => { at.p = p; if (S.attach === at) render(); }); file = { ...r, name: at.name, type: b.type, size: b.size }; }
    await say(peer, text, file); S.attach = null; const t = $('#mtext'); if (t) t.value = '';
  } catch (e) { bad(e); } finally { sending = false; if (S.attach) S.attach.p = null; render(); const b = $('.msgs'); if (b) b.scrollTop = b.scrollHeight; }
}

/* ---------- Hesab ---------- */
function hesab() {
  if (S.user?.admin) return `<section class="wrap sec"><a class="b1" href="#usta">İdarəyə keç</a></section>`;
  if (!S.user) return `<section class="wrap sec" style="padding-top:28px"><h1 style="font-size:clamp(32px,4vw,46px);margin-bottom:20px">Hesab</h1><div class="empty"><p>Qeydiyyatdan keçin: məhsulları bəyənin, sifariş verin, usta ilə yazışın.</p><button class="b1" data-a="login">Qeydiyyat və ya giriş</button></div></section>`;
  const m = { ...S.user, ...S.me }, L = S.works.filter(w => liked(w.id));
  return `<section class="wrap sec" style="padding-top:28px"><h1 style="font-size:clamp(32px,4vw,46px);margin-bottom:20px">${esc(m.name || 'Hesab')}</h1><div class="form"><div class="two">${field('Ad və soyad', 'hname', m.name)}${field('Telefon', 'hphone', m.phone, 'type="tel"')}${field('E-poçt', 'hmail', m.email, 'type="email"')}${field('Instagram və ya Facebook', 'hsoc', m.social)}</div><div class="row"><button class="b1" data-a="saveme">Yadda saxla</button><button class="b2" data-a="out">Çıxış</button></div>
  <h3>Müqavilə</h3>${S.contracts.map(c => `<div class="row sp"><span>İmzalanıb: ${day(c.at)}${c.version !== S.site.contractVersion ? ' (köhnə variant)' : ''}</span><button class="b2" data-a="contract" data-id="${esc(c.id)}">Oxu</button></div>`).join('')}${signed() ? '' : '<div><button class="b1" data-a="sign">Müqaviləni imzala</button></div>'}</div>
  <h3 style="margin:36px 0 14px">Bəyəndiklərim</h3>${L.length ? `<div class="grid">${L.map(w => `<article><button class="ph" data-a="view" data-id="${esc(w.id)}">${pic(w, 'loading="lazy"')}</button><div class="inf"><h3>${esc(nm(w))}</h3>${heart(w)}</div></article>`).join('')}</div>` : '<p class="hint">Kataloqda ürəyə basdığınız məhsullar burada yığılır.</p>'}</section>`;
}

/* ---------- Usta: idarəetmə ---------- */
function usta() {
  if (!S.user?.admin) return `<section class="wrap sec"><div class="empty"><p>Bu bölmə yalnız ustaya açıqdır.</p><button class="b1" data-a="login">Usta kimi daxil ol</button></div></section>`;
  const T = [['eserler', 'Məhsullar'], ['gorunus', 'Görünüş'], ['muqavile', 'Müqavilə'], ['sertifikatlar', 'Sertifikatlar'], ['musteriler', 'Müştərilər']], s = S.site;
  const sw = (n, o, cur, bg) => `<div class="swt">${Object.entries(o).map(([k, v]) => `<label><input type="radio" name="${n}" id="${n}_${esc(v)}" value="${esc(v)}" ${cur === v ? 'checked' : ''}><span>${bg ? `<i style="background:${v}"></i>` : ''}<b style="font-weight:500;${n === 'gfont' ? `font:500 22px ${v}` : ''}">${esc(k)}</b></span></label>`).join('')}</div>`;
  const body = {
    eserler: () => `<div class="row sp" style="margin-bottom:14px"><p class="hint">Sıra kataloqdakı sıradır.</p><button class="b1" data-a="new">Məhsul əlavə et</button></div>${!s.starter && STARTER.some(x => !S.works.some(w => w.id === x.id)) ? `<div class="empty" style="margin-bottom:18px"><p>Instagramdan 4 iş hazırdır: üzük, qol düymələri, səhəng və lələk kulonu. Əlavə edəndən sonra qiyməti, materialı və ölçünü yazın.</p><button class="b1" data-a="starter">4 məhsulu əlavə et</button></div>` : ''}${S.works.length ? `<div class="list">${S.works.map((w, i) => { const lk = S.users.filter(u => u.likes?.includes(w.id)).length, id = esc(w.id); return `<article class="it">${pic(w) || '<span class="no"></span>'}<div><h3>${esc(w.name)}</h3><p>${esc([w.material, w.sizes].filter(Boolean).join(', '))}</p><p>${esc(money(w.price))}</p><p class="hint">${[w.published ? '' : 'Gizli', w.portfolio && 'Portfolioda', w.catalog && 'Kataloqda', lk && `${lk} bəyənmə`].filter(Boolean).join(', ')}</p></div><div class="acts"><button class="b2" data-a="edit" data-id="${id}">Dəyiş</button><button class="ic" data-a="mv" data-id="${id}" data-v="-1" ${i ? '' : 'disabled'} aria-label="Yuxarı apar"><span>↑</span></button><button class="ic" data-a="mv" data-id="${id}" data-v="1" ${i < S.works.length - 1 ? '' : 'disabled'} aria-label="Aşağı apar"><span>↓</span></button><button class="b3" data-a="delwork" data-id="${id}">Sil</button></div></article>`; }).join('')}</div>` : '<div class="empty"><p>Hələ məhsul yoxdur. İlk şəkli əlavə edin.</p></div>'}`,
    gorunus: () => `<form class="form" id="fsite">${field('Saytın adı', 'gname', s.name, 'required')}${area('Ana səhifədəki qısa mətn', 'gintro', s.intro)}<p class="hint">Ana səhifədə portfoliodakı məhsulların şəkilləri növbə ilə görünür.</p>
      <div class="f"><span>Loqo (şəffaf fonlu PNG)</span><div class="row"><span style="background:var(--deep);padding:10px 16px;display:block"><img id="glogoimg" src="${src(s.logo?.url)}" alt="" style="height:70px;width:auto"></span><label class="b2" style="cursor:pointer">Loqonu dəyiş<input type="file" id="glogo" accept="image/png,image/webp" hidden></label></div></div>
      <h3>Rəng</h3><div class="f"><span>Sayt ilk açılanda hansı modda olsun</span>${sw('gmode', Object.fromEntries(Object.entries(MODES).map(([k, m]) => [m.name, k])), s.mode)}</div><p class="hint">Müştəri yuxarıdakı üç rəngli düymə ilə özü də dəyişə bilir.</p>
      <h3>Növlər</h3>${area('Məhsul növləri, hər sətirdə biri', 'gcats', cats().join('\n'), 'style="min-height:190px"')}
      <h3>Albom</h3>${field('Albomun adı', 'galbum', s.albumTitle, 'required')}<div class="f"><span>Vərəqin rəngi</span>${sw('gpaper', PAPERS, s.paper, 1)}</div><div class="f"><span>Səhifə düzülüşü</span>${sw('glayout', { 'Hər səhifədə bir məhsul': 'card', 'Solda şəkil, sağda məlumat': 'spread' }, s.layout)}</div><div class="f"><span>Başlıq şrifti</span>${sw('gfont', FONTS, s.font)}</div>
      <h3>Haqqında və əlaqə</h3>${area('Haqqında', 'gabout', s.about)}<div class="two">${field('Telefon', 'gphone', s.phone, 'type="tel"')}${field('E-poçt', 'gmail', s.email, 'type="email"')}${field('Instagram', 'ginsta', s.instagram, 'placeholder="@ad və ya keçid"')}${field('Facebook', 'gface', s.facebook)}</div>${field('Ünvan', 'gaddr', s.address)}<div><button class="b1">Yadda saxla</button></div></form>`,
    muqavile: () => `<form class="form" id="fcon">${field('Satıcının tam adı, VÖEN və ünvanı', 'cseller', s.seller, 'placeholder="Müqavilədə {satıcı} yerinə yazılır"')}${area('Müqavilənin mətni', 'ctextarea', s.contract, 'style="min-height:380px" required')}<p class="hint">{satıcı}, {müştəri} və {tarix} avtomatik doldurulur. Mətni dəyişsəniz, müştərilər növbəti sifarişdən əvvəl yeni variantı imzalayır. Köhnə imzalar olduğu kimi qalır.</p><div><button class="b1">Yadda saxla</button></div></form><h3 style="margin:36px 0 10px">İmzalanmış müqavilələr</h3><div class="list">${S.contracts.map(c => `<div class="row sp" style="padding:12px 0;border-bottom:1px solid var(--line)"><span><b>${esc(c.name)}</b>, ${day(c.at)}</span><button class="b2" data-a="contract" data-id="${esc(c.id)}">Oxu</button></div>`).join('') || '<p class="hint" style="padding:12px 0">Hələ yoxdur.</p>'}</div>`,
    sertifikatlar: () => `<div class="row sp" style="margin-bottom:14px"><p class="hint" style="max-width:60ch">Sayta girməmiş satdığınız məhsula da sertifikat verə bilərsiniz.</p><button class="b1" data-a="certnew">Yeni sertifikat</button></div>${S.certs.length ? `<div class="list">${S.certs.map(c => `<article class="it">${c.img ? `<img src="${src(c.img)}" alt="">` : '<span class="no"></span>'}<div><h3>${esc(c.name)}</h3><p>${esc(c.id)}, ${day(c.at)}</p><span class="st ${c.revoked ? 'canceled' : 'done'}">${c.revoked ? 'Ləğv edilib' : 'Etibarlı'}</span></div><div class="acts"><button class="b2" data-a="cert" data-id="${esc(c.id)}">Oxu</button>${c.revoked ? '' : `<button class="b3" data-a="certoff" data-id="${esc(c.id)}">Ləğv et</button>`}</div></article>`).join('')}</div>` : '<div class="empty"><p>Hələ sertifikat verilməyib.</p></div>'}`,
    musteriler: () => `<div class="list">${S.users.map(u => `<div class="row sp" style="padding:14px 0;border-bottom:1px solid var(--line)"><div><b>${esc(u.name || 'Adsız')}</b><p class="hint">${esc([u.phone, u.email, u.social].filter(Boolean).join(', ') || 'Əlaqə məlumatı yazılmayıb')}</p><p class="hint">${S.orders.filter(o => o.uid === u.id).length} sifariş, ${u.likes?.length || 0} bəyənmə</p></div><button class="b2" data-a="talk" data-id="${esc(u.id)}">Yaz</button></div>`).join('') || '<p class="hint" style="padding:12px 0">Hələ qeydiyyatdan keçən yoxdur.</p>'}</div>`
  }[S.tab];
  return `<section class="wrap sec" style="padding-top:28px"><div class="row sp"><h1 style="font-size:clamp(32px,4vw,46px)">İdarə</h1><button class="b2" data-a="out">Çıxış</button></div><div class="tools"><div class="chips">${T.map(t => `<button data-a="tab" data-id="${t[0]}" aria-pressed="${S.tab === t[0]}">${t[1]}</button>`).join('')}</div></div>${body()}</section>`;
}

/* Şəkli yükləmədən əvvəl kiçildir; şəffaf PNG olduğu kimi PNG qalır */
async function shrink(file, max = 1800) {
  let b; try { b = await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch { throw { code: 'storage/unauthorized' }; }
  const k = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
  const type = file.type === 'image/png' ? 'image/png' : 'image/jpeg', out = await new Promise(ok => c.toBlob(ok, type, .87));
  return out.size > B.limit.size && max > 400 ? shrink(file, Math.max(c.width, c.height) * .82) : out;
}
let ed;
function editDialog(id) {
  const w = S.works.find(x => x.id === id) || { cat: cats()[0], portfolio: true, catalog: true, published: true, images: [] };
  ed = { id, w, model: w.model ? { ...w.model } : null, spin: w.spin ? { ...w.spin } : null, stl: [null, null], pics: (w.images || []).map(i => ({ ...i, solid: sol(i) ? { ...sol(i) } : null })), gone: [] };
  const ck = (l, k) => `<label class="ck"><input type="checkbox" id="e_${k}" ${w[k] ? 'checked' : ''}><span>${l}</span></label>`;
  open(`<form id="fwork">${head(id ? 'Məhsulu dəyiş' : 'Yeni məhsul')}<div class="f"><span>Şəkillər</span><div class="pics" id="pics"></div><div class="row"><label class="b2" style="cursor:pointer">Şəkil çək<input type="file" id="ecam" accept="image/*" capture="environment" hidden></label><label class="b2" style="cursor:pointer">Qalereyadan seç<input type="file" id="efile" accept="image/*" multiple hidden></label></div></div>
  <div class="f"><span>3D görünüş</span><div class="m3" id="em3" hidden></div><p class="hint" id="em3t" role="status">Şəkil əlavə edin, 3D görünüş özü qurulacaq.</p>
  <div class="two" id="esol" hidden><label class="f"><span>Qalınlıq</span><input type="range" id="e_k" min="5" max="100" value="50"></label><label class="f"><span>Arxa tərəf</span><select id="e_back"><option value="same">Öndəki kimi</option><option value="plain">Hamar metal</option></select></label></div>
  <div class="row"><label class="b2" style="cursor:pointer">360° video seç<input type="file" id="e_vid" accept="video/*" hidden></label><button type="button" class="b3" data-a="del3d" id="e_del3" hidden>3D görünüşü sil</button></div>
  <p class="hint">Hər tərəfi olduğu kimi göstərmək üçün məhsulu fırlanan altlığa qoyub bir tam dövrəni 8–15 saniyə çəkin. Telefon yerindən tərpənməsin.</p>
  <details class="more"><summary>STL faylım var</summary><p class="hint">Zərgərlik proqramından (Rhino, Matrix, ZBrush) STL faylını seçin. Müştəri məhsulu barmaqla çevirəcək.</p><div class="row"><label class="b2" style="cursor:pointer">Metal hissə (STL)<input type="file" id="e_stl0" accept=".stl,model/stl" hidden></label><label class="b2" style="cursor:pointer">Daşlar (STL)<input type="file" id="e_stl1" accept=".stl,model/stl" hidden></label></div>
  <div class="two"><label class="f"><span>Metalın rəngi</span><select id="e_metal">${Object.entries(METALS).map(([k, m]) => `<option value="${k}" ${(w.model?.metal || 'silver') === k ? 'selected' : ''}>${m[0]}</option>`).join('')}</select></label><label class="f"><span>Daşın rəngi</span><input type="color" id="e_gem" value="${esc(w.model?.gem || '#3d8fd1')}"></label></div>
  <p class="hint">Model saytda sadələşdirilmiş halda saxlanılır, amma bacaran adam onu saytdan götürə bilər. Gizli saxlamaq istədiyiniz dizaynın modelini yükləməyin.</p></details></div>
  ${field('Ad', 'e_name', w.name, 'required')}<div class="two"><label class="f"><span>Növ</span><select id="e_cat">${[...new Set([...cats(), w.cat])].map(c => `<option value="${esc(c)}" ${c === w.cat ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>${field('Qiymət, AZN (boş: razılaşma ilə)', 'e_price', w.price)}${field('Material', 'e_material', w.material, 'placeholder="Sarı qızıl, 585 əyar"')}${field('Daş', 'e_stone', w.stone)}${field('Çəki', 'e_weight', w.weight, 'placeholder="3,8 q"')}${field('Ölçü', 'e_sizes', w.sizes, 'placeholder="15 – 19 mm"')}</div>${area('Təsvir', 'e_desc', w.desc)}<details class="more"><summary>İngilis və rus dilində (istəyə bağlı)</summary><div class="two">${field('Ad, ingiliscə', 'e_name_en', w.name_en)}${field('Ad, rusca', 'e_name_ru', w.name_ru)}</div>${area('Təsvir, ingiliscə', 'e_desc_en', w.desc_en)}${area('Təsvir, rusca', 'e_desc_ru', w.desc_ru)}</details>
  <div>${ck('Ana səhifədə, portfolioda göstər', 'portfolio')}${ck('Kataloqda göstər, sifariş qəbul et', 'catalog')}${ck('Saytda görünsün', 'published')}</div><p class="err"></p><footer><button type="button" class="b2" data-a="close">İmtina</button><button class="b1">Yadda saxla</button></footer></form>`, true);
  dlg.dataset.k = 'edit'; drawPics(); prev3d();
}
const look3 = () => ({ metal: $('#e_metal').value, stone: $('#e_gem').value });
// Göstəriləcək 3D: STL model, sonra video, sonra şəkildən qurulan həcm
function now3() { const p = ed.pics.find(x => x.solid); return ed.model ? [{ kind: 'model', ...ed.model, ...look3() }, ed.m3] : ed.spin ? [{ kind: 'spin', ...ed.spin }, ed.spin.blob] : p ? [{ kind: 'solid', ...p.solid }, p.solid.blob] : null; }
function prev3d() {
  const b = $('#em3'), n = now3(); if (!b) return; b.hidden = !n; $('#e_del3').hidden = !n; $('#esol').hidden = n?.[0].kind !== 'solid'; if (!n) { stop3d(); b.replaceChildren(); return; }
  if (n[0].kind === 'solid') { $('#e_k').value = n[0].k ?? 50; $('#e_back').value = n[0].back || 'same'; } return open3d(b, ...n);
}
// Hər yeni şəkil növbə ilə 3D görünüşə çevrilir
let line = Promise.resolve(), busy = 0;
function solids(list) {
  const me = ed, live = () => ed === me && dlg.open, say3 = x => { if (live()) $('#em3t').textContent = x; };
  for (const p of list) busy++, line = line.then(async () => {
    if (!live() || !me.pics.includes(p)) return; say3('3D görünüş qurulur…');
    try {
      const b = p.blob || await B.file(p.url), r = await makeSolid(b, Math.min(B.limit.size, 9e5) - 2e4, q => say3(q < 1 ? `Bir dəfəlik hazırlıq: ${Math.round(q * 100)}%` : '3D görünüş qurulur…'));
      if (p.solid?.path) me.gone.push(p.solid.path); p.solid = { blob: r, k: p.solid?.k ?? 50, back: p.solid?.back || 'same' }; if (!live()) return; say3('3D görünüş hazırdır. Çevirib yoxlayın, lazım olsa qalınlığı dəyişin.'); drawPics(); await prev3d();
    } catch (e) { console.warn(e); say3(e?.empty ? 'Bu şəkildə məhsul aydın seçilmədi. Düz fonda, yaxından çəkin.' : '3D görünüş qurulmadı. İnterneti yoxlayıb "3D qur" düyməsini basın.'); }
  }).finally(() => busy--);
}
async function addSpin(file) {
  const t = $('#em3t'), me = ed; t.textContent = 'Video hazırlanır…';
  try { const r = await packSpin(file, Math.min(B.limit.size, 9e5) - 2e4, q => { if (ed === me) t.textContent = `Video hazırlanır: ${Math.round(q * 100)}%`; }); if (ed !== me || !dlg.open) return; if (me.spin?.path) me.gone.push(me.spin.path); me.spin = { blob: r }; t.textContent = '360° görünüş hazırdır.'; await prev3d(); }
  catch (e) { console.warn(e); if (ed === me) t.textContent = e?.short ? 'Video çox qısadır. Bir tam dövrəni 8–15 saniyə çəkin.' : 'Bu video açılmadı. MP4 formatında çəkib yenidən seçin.'; }
}
async function add3d(i, file) {
  const t = $('#em3t'), me = ed; if (file.size > 160e6) { t.textContent = 'STL faylı 160 MB-dan böyükdür. Proqramdan daha yüngül variant çıxarın.'; return; }
  me.stl[i] = file; if (!me.stl[0]) { t.textContent = 'İndi metal hissənin STL faylını seçin.'; return; }
  t.textContent = 'Model hazırlanır, bir az gözləyin…'; await new Promise(k => setTimeout(k, 60));
  try { const p = await pack(me.stl, B.limit.size < 1e6 ? 88e4 : 4e6); if (ed !== me || !dlg.open) return; me.m3 = p.blob; me.model = me.model || {}; t.textContent = `Hazırdır: ${me.stl.filter(Boolean).map(f => f.name).join(', ')}`; await prev3d(); }
  catch (e) { console.error(e); t.textContent = 'Bu fayl oxunmadı. STL formatında yadda saxlayıb yenidən seçin.'; }
}
function drawPics() { $('#pics').innerHTML = ed.pics.map((p, i) => `<figure><img src="${p.blob ? p.tmp : src(p.url)}" alt="Şəkil ${i + 1}"><button type="button" class="b2" data-a="cut" data-id="${i}">Fonu sil</button><button type="button" class="b2" data-a="mk3" data-id="${i}">${p.solid ? '3D yenilə' : '3D qur'}</button><div class="row" style="gap:0;justify-content:space-between">${i ? `<button type="button" class="b3" style="color:inherit" data-a="first" data-id="${i}">Əsas et</button>` : '<span class="hint" style="padding-left:12px">Əsas</span>'}<button type="button" class="b3" data-a="delpic" data-id="${i}">Sil</button></div></figure>`).join('') || '<p class="hint">Hələ şəkil yoxdur.</p>'; }
async function addPics(files) { const add = []; for (const f of files) try { const blob = await shrink(f), p = { blob, tmp: URL.createObjectURL(blob), png: false }; ed.pics.push(p); add.push(p); } catch { toast(`${f.name} açılmadı. JPG və ya PNG seçin.`); } drawPics(); solids(add); }
async function cutPic(i) {
  const p = ed.pics[i]; let b = p.blob;
  try { b ||= await (await fetch(B.src(p.url))).blob(); } catch { toast('Bu köhnə şəkil oxunmadı. Onu yenidən qalereyadan əlavə edib fonunu silin.'); return; }
  dlg2.className = 'wide'; const r = await cutout(b, dlg2); if (!r) return;
  if (p.path) ed.gone.push(p.path); if (p.solid?.path) ed.gone.push(p.solid.path); ed.pics[i] = { blob: r, tmp: URL.createObjectURL(r), png: true, solid: p.solid && { k: p.solid.k, back: p.solid.back, blob: p.solid.blob, url: p.solid.url } }; drawPics(); solids([ed.pics[i]]); toast('Fon silindi, şəkil PNG oldu');
}
async function saveWork(f) {
  if (!ed.pics.length) { f.querySelector('.err').textContent = 'Ən azı bir şəkil əlavə edin.'; return; }
  const d = {}, images = []; for (const k of ['name', 'cat', 'price', 'material', 'stone', 'weight', 'sizes', 'desc', 'name_en', 'name_ru', 'desc_en', 'desc_ru']) d[k] = val('e_' + k); for (const k of ['portfolio', 'catalog', 'published']) d[k] = $('#e_' + k).checked;
  const e = ed; if (busy) toast('3D görünüş qurulan kimi yadda saxlanılacaq'); await line;
  for (const p of e.pics) {
    let s = p.solid; if (s?.blob) s = { ...await B.put('works/' + uid(), s.blob), k: s.k, back: s.back }; else if (!s?.url) s = null;
    const { blob, tmp, solid, ...old } = p; images.push({ ...(blob ? { ...await B.put(`works/${uid()}${p.png ? '.png' : ''}`, blob), png: p.png || blob.type === 'image/png' } : old), solid: s || null });
  }
  if (e.spin?.blob) e.spin = await B.put('works/' + uid(), e.spin.blob); d.spin = e.spin ? { url: e.spin.url, path: e.spin.path } : null;
  if (e.m3) { if (e.w.model?.path) e.gone.push(e.w.model.path); e.model = await B.put('works/' + uid(), e.m3); }
  d.model = e.model ? { url: e.model.url, path: e.model.path, ...look3(), gem: $('#e_gem').value } : null;
  d.images = images; e.id ? await B.set('works/' + e.id, d) : await B.add('works', { ...d, order: Math.min(0, ...S.works.map(w => w.order ?? 0)) - 1, at: Date.now() });
  const used = new Set([...S.orders, ...S.certs].map(o => o.img)); e.gone.forEach(p => used.has('fs:' + p.split('/').pop()) || used.has('demo:' + p) || B.rm(p)); dlg.close(); toast(e.id ? 'Dəyişiklik yadda saxlanıldı' : 'Məhsul əlavə olundu');
}

/* ---------- Düymələr ---------- */
const go = h => { if (dlg.open) dlg.close(); if (route() === h) render(); else location.hash = h; };
const A = {
  slide: i => { beat = Date.now(); slideTo(+i); }, still: () => { S.still = !S.still; beat = Date.now(); render(); },
  certnew: id => certDialog(id), cert: id => certOpen(id), certprint: id => { certOpen(id); setTimeout(() => print(), 350); },
  certoff: async id => { if (await ask('Bu sertifikat ləğv edilsin? Yoxlayanlar onun etibarsız olduğunu görəcək.', 'Ləğv et')) await B.set('certs/' + id, { revoked: true }); },
  cal: calendar, mod: k => { myMode = k; try { localStorage.setItem('ziba-mod', k); } catch {} theme(); render(); },
  close: () => dlg.close(), print: () => print(), login: () => { after = { act: null, contract: true, fromLogin: true }; loginDialog(); }, with: signWith, sigclear: () => sig.clear(),
  async forgot() { const m = val('lmail'), e = dlg.querySelector('.err'); if (!m) { e.textContent = 'Əvvəl e-poçtunuzu yazın.'; return; } await B.forgot(m); toast('Şifrəni yeniləmək üçün e-poçtunuza məktub göndərildi'); },
  sign: () => { after = { act: null, contract: true }; signDialog(); }, contract: viewContract,
  like: id => need(async () => { const L = S.me?.likes || []; await B.set('users/' + S.user.uid, { likes: L.includes(id) ? L.filter(x => x !== id) : [...L, id] }); if (dlg.open && dlg.dataset.k === 'view:' + id) { const b = dlg.querySelector('.like'); b?.setAttribute('aria-pressed', liked(id)); } }, false),
  view: viewWork, order: id => need(() => orderDialog(id)), custom: () => need(() => orderDialog()),
  askw: id => need(async () => { const w = S.works.find(x => x.id === id); await say(S.user.uid, 'Bu məhsul haqqında sualım var.', null, { id, name: w.name, img: w.images?.[0]?.url || '' }); go('mesajlar'); }),
  port: (d) => { const p = $('.port'); p?.scrollBy({ left: d * p.clientWidth * .7, behavior: 'smooth' }); },
  cat: c => { S.cat = c; S.only = false; if (!c) S.q = ''; S.page = c ? 1 : 0; const q = $('#q'); if (q && !c) q.value = q.defaultValue = ''; render(); }, only: () => need(() => { S.only = !S.only; S.cat = ''; S.page = 0; render(); }, false), mode: m => { S.mode = m; render(); }, turn: d => turn(+d),
  accept: async id => { await B.set('orders/' + id, { status: 'accepted', answeredAt: Date.now() }); const o = S.orders.find(x => x.id === id); await say(S.user.uid, `Razıyam: ${o.workName}, ${money(o.price)}${o.due ? ', təhvil ' + dateText(o.due) : ''}.`); toast('Şərtlər təsdiqləndi'); },
  offer: async id => { const price = val('p_' + id), due = dval('d_' + id), o = S.orders.find(x => x.id === id); if (!price) { toast('Qiyməti yazın'); return; } await B.set('orders/' + id, { price, due, status: 'offer' }); ['p_', 'd_'].forEach(k => { const e = $('#' + k + id); if (e) e.defaultValue = e.value; }); await say(o.uid, `${o.workName}: ${money(price)}${due ? ', təhvil tarixi ' + dateText(due) : ''}. Razısınızsa, "Sifarişlər" bölməsində təsdiqləyin.`); toast('Təklif göndərildi'); },
  st: async (id, v) => { await B.set('orders/' + id, { status: v }); toast(STATUS[v]); },
  cancel: async id => { if (await ask('Bu sifariş ləğv edilsin?', 'Ləğv et')) { await B.set('orders/' + id, { status: 'canceled', answeredAt: Date.now() }); toast('Sifariş ləğv edildi'); } },
  delorder: async id => { if (await ask('Sifariş siyahıdan həmişəlik silinsin?', 'Sil')) await B.del('orders/' + id); },
  talk: id => { if (S.user.admin) openPeer(id); go('mesajlar'); }, peer: id => { openPeer(id); render(); }, back: () => { msgSub?.(); msgSub = null; S.peer = null; render(); },
  unattach: () => { S.attach = null; render(); }, pic: id => { const f = S.msgs.find(m => m.id === id)?.file; if (f) open(`<div class="dl">${head('Şəkil')}<img src="${src(f.url)}" alt="${esc(f.name)}" style="margin:auto;max-height:72vh"></div>`, true); },
  delmsg: async id => { if (!await ask('Mesaj hər iki tərəfdə silinsin?', 'Sil')) return; const m = S.msgs.find(x => x.id === id); await B.del(`chats/${S.peer}/messages/${id}`); if (m?.file?.path) B.rm(m.file.path); },
  saveme: async () => { await B.set('users/' + S.user.uid, { name: val('hname'), phone: val('hphone'), email: val('hmail'), social: val('hsoc'), likes: S.me?.likes || [] }); toast('Yadda saxlanıldı'); }, out: async () => { await B.signOut(); go('home'); },
  tab: t => { S.tab = t; go('usta'); }, new: () => editDialog(), edit: editDialog, cut: i => cutPic(+i), first: i => { ed.pics.unshift(...ed.pics.splice(+i, 1)); drawPics(); prev3d(); }, delpic: i => { const [p] = ed.pics.splice(+i, 1); for (const q of [p.path, p.solid?.path]) if (q) ed.gone.push(q); drawPics(); prev3d(); },
  mv: async (id, d) => { const L = [...S.works], i = L.findIndex(w => w.id === id), j = i + +d; [L[i], L[j]] = [L[j], L[i]]; await Promise.all(L.map((w, k) => w.order === k ? 0 : B.set('works/' + w.id, { order: k }))); },
  del3d: () => { if (ed.model) { if (ed.model.path) ed.gone.push(ed.model.path); Object.assign(ed, { model: null, m3: null, stl: [null, null] }); } else if (ed.spin) { if (ed.spin.path) ed.gone.push(ed.spin.path); ed.spin = null; } else for (const p of ed.pics) if (p.solid) { if (p.solid.path) ed.gone.push(p.solid.path); p.solid = null; } drawPics(); prev3d(); }, mk3: i => solids([ed.pics[+i]]),
  starter: async () => { const L = STARTER.filter(x => !S.works.some(w => w.id === x.id)); for (const { id, ...w } of L) await B.set('works/' + id, { ...w, at: Date.now() }); await B.set('site/main', { starter: true }); toast('Məhsullar əlavə olundu'); },
  delwork: async id => { const w = S.works.find(x => x.id === id); if (!await ask(`"${w.name}" həmişəlik silinsin?`, 'Sil')) return; await B.del('works/' + id); const used = new Set([...S.orders, ...S.certs].map(o => o.img)); for (const q of [w.model?.path, w.spin?.path, ...(w.images || []).map(i => i.solid?.path)]) if (q) B.rm(q); (w.images || []).forEach(i => i.path && !used.has(i.url) && B.rm(i.path)); toast('Məhsul silindi'); },
  role: r => { if (dlg.open) dlg.close(); after = null; B.setRole(r); if (r === 'admin') go('usta'); else if (route() === 'usta') go('home'); }, reset: async () => { if (await ask('Sınaqda etdiyiniz bütün dəyişikliklər silinsin?', 'Sıfırla')) B.reset(); }
};
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  if (b.closest('.book') && Date.now() - swiped < 350) { e.preventDefault(); return; }
  if (b.tagName === 'A') e.preventDefault();
  try { await A[b.dataset.a](b.dataset.id, b.dataset.v); } catch (x) { bad(x); }
});
document.addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target; if (f.id === 'fmsg') return sendMsg();
  const btn = f.querySelector('button.b1:not([type=button])'); if (btn?.disabled) return; if (btn) btn.disabled = true;
  const s = S.site;
  try {
    if (f.id === 'flogin') return;
    if (f.id === 'fcode') await B.signIn('code', { code: val('code') });
    if (f.id === 'fsign') await saveSign(f);
    if (f.id === 'forder') await sendOrder(f);
    if (f.id === 'fwork') await saveWork(f);
    if (f.id === 'fcert') await saveCert(f);
    if (f.id === 'fcheck') { const n = certNo(val('cno')); if (n) location.hash = 'sertifikat-' + n; }
    if (f.id === 'fsite') {
      const pick = n => f.querySelector(`[name=${n}]:checked`)?.value, lf = $('#glogo').files[0], ol = s.logo?.path;
      const d = { name: val('gname'), intro: val('gintro'), albumTitle: val('galbum'), mode: pick('gmode') || s.mode, cats: [...new Set(val('gcats').split('\n').map(x => x.trim()).filter(Boolean))], paper: pick('gpaper') || s.paper, layout: pick('glayout') || s.layout, font: pick('gfont') || s.font, about: val('gabout'), phone: val('gphone'), email: val('gmail'), instagram: val('ginsta'), facebook: val('gface'), address: val('gaddr') };
      if (lf) { const l = await B.put('works/' + uid(), await shrink(new File([lf], 'l.png', { type: 'image/png' }), 900)); d.logo = { ...l, mark: '' }; }
      shown = ''; await B.set('site/main', d); if (lf && ol) B.rm(ol); toast('Görünüş yadda saxlanıldı');
    }
    if (f.id === 'fcon') { const contract = $('#ctextarea').value.trim(), seller = val('cseller'), ch = contract !== s.contract || seller !== s.seller; shown = ''; await B.set('site/main', { contract, seller, contractVersion: s.contractVersion + (ch ? 1 : 0) }); toast('Müqavilə yadda saxlanıldı'); }
  } catch (x) { console.error(x); const er = f.querySelector('.err'); er ? er.textContent = why(x) : toast(why(x)); } finally { if (btn?.isConnected) btn.disabled = false; }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'lang') { setLang(t.value); if (dlg.open) dlg.close(); render(); }
  if (t.id === 'e_stl0' || t.id === 'e_stl1') { if (t.files[0]) add3d(+t.id.slice(-1), t.files[0]); t.value = ''; }
  if (t.id === 'e_vid') { if (t.files[0]) addSpin(t.files[0]); t.value = ''; }
  if (t.id === 'e_k' || t.id === 'e_back') { const p = ed.pics.find(x => x.solid); if (p) { p.solid.k = +$('#e_k').value; p.solid.back = $('#e_back').value; prev3d(); } }
  if ((t.id === 'e_metal' || t.id === 'e_gem') && ed.model) prev3d();
  if (t.id === 'efile' || t.id === 'ecam') { addPics([...t.files]); t.value = ''; }
  if (t.id === 'glogo' && t.files[0]) $('#glogoimg').src = URL.createObjectURL(t.files[0]);
  if (t.id === 'mfile' && t.files[0]) { const f = t.files[0]; if (!TYPES.test(f.type) && !/^image\//.test(f.type)) toast('Şəkil, PDF və ya video seçin'); else if (/^video/.test(f.type) && !B.limit.video) toast('Video hələ göndərilmir. Şəkil və ya PDF seçin.'); else if (f.size > B.limit.size && !/^image\/(png|jpeg|webp)$/.test(f.type)) toast(`Fayl ${B.limit.size < 1e6 ? '900 KB' : '50 MB'}-dan böyükdür`); else S.attach = { f, name: f.name }; t.value = ''; render(); }
});
let qt; document.addEventListener('input', e => { if (e.target.id === 'q') { clearTimeout(qt); qt = setTimeout(() => { S.q = e.target.value.trim(); S.page = S.q ? 1 : 0; render(); }, 250); } });
document.addEventListener('keydown', e => { if (e.target.id === 'mtext' && e.key === 'Enter' && !e.shiftKey && matchMedia('(hover:hover)').matches) { e.preventDefault(); sendMsg(); } });

certLoad(); theme();
if (!B.demo && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
