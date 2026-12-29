// İki yaddaş, eyni əmrlər: sınaq (bu brauzer) və Firebase (canlı sayt).
import { config } from './config.js';
import { SITE, SAMPLE_WORKS } from './defaults.js';
import { STARTER } from './starter.js';

export const backend = config.firebase ? await live() : await demo();

/* ---------- Sınaq rejimi ---------- */
async function demo() {
  let idb = null;
  try {
    idb = await new Promise((ok, no) => {
      const r = indexedDB.open('zerger-sinaq', 1);
      r.onupgradeneeded = () => { r.result.createObjectStore('state'); r.result.createObjectStore('files'); };
      r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); r.onblocked = no;
    });
  } catch { idb = null; }
  const run = (s, mode, fn) => idb ? new Promise((ok, no) => { const q = fn(idb.transaction(s, mode).objectStore(s)); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }) : Promise.resolve();
  let st = await run('state', 'readonly', s => s.get('all')).catch(() => null);
  const files = {};
  if (idb) {
    const [keys, vals] = await Promise.all([run('files', 'readonly', s => s.getAllKeys()), run('files', 'readonly', s => s.getAll())]).catch(() => [[], []]);
    keys.forEach((k, i) => files[k] = URL.createObjectURL(vals[i]));
  }
  if (!st) st = seed();
  // Əvvəlki sınaq görünüşü yenisinə keçir; ustanın özü dəyişdiyi mətnlər və məhsullar qalır
  const old = st.docs['site/main'];
  if (old && (old.look || 0) < SITE.look) {
    for (const k of ['cover', 'accent', 'band']) delete old[k];
    for (const k of ['intro', 'about']) if (/əsər/i.test(old[k] || '')) old[k] = SITE[k];
    if (!old.logo) Object.assign(old, { logo: SITE.logo, font: SITE.font });
    if (old.name === 'Zərgər emalatxanası') old.name = SITE.name;
    delete old.hero;
    old.instagram ||= SITE.instagram;
    Object.assign(old, { mode: SITE.mode, cats: SITE.cats, look: SITE.look });
    for (const { id, ...w } of SAMPLE_WORKS) {
      if (['sirga', 'bros', 'halqasirga', 'bilerzik'].includes(id)) st.docs['works/' + id] ||= w;
      else if (st.docs['works/' + id]) st.docs['works/' + id].cat = w.cat;
      const x = st.docs['works/' + id]; if (x) for (const k of ['name_en', 'name_ru', 'desc_en', 'desc_ru']) x[k] ||= w[k];
    }
  }
  if (old && !old.starter) { for (const { id, ...w } of STARTER) st.docs['works/' + id] ||= { ...w }; old.starter = true; }
  const subs = new Set(), userSubs = new Set();
  const parts = p => p.split('/');
  const read = (p, where) => {
    if (parts(p).length % 2 === 0) return st.docs[p] ? { ...st.docs[p], id: parts(p).pop() } : null;
    return Object.keys(st.docs).filter(k => k.startsWith(p + '/') && parts(k).length === parts(p).length + 1)
      .map(k => ({ ...st.docs[k], id: parts(k).pop() })).filter(d => !where || d[where[0]] === where[1]);
  };
  const save = () => { run('state', 'readwrite', s => s.put(JSON.parse(JSON.stringify(st)), 'all')).catch(() => {}); };
  const changed = p => { save(); for (const s of [...subs]) if (p === s.p || p.startsWith(s.p + '/')) s.cb(read(s.p, s.where)); };
  const who = () => st.role === 'admin' ? { uid: 'usta', name: 'Usta', email: 'usta@nümunə', admin: true } : st.me ? { ...st.me, admin: false } : null;
  const tell = () => { save(); userSubs.forEach(f => f(who())); };
  return {
    demo: true,
    limit: { size: 5e7, video: true },
    src: u => u.startsWith('demo:') ? files[u.slice(5)] || '' : u,
    onUser(cb) { userSubs.add(cb); queueMicrotask(() => cb(who())); },
    file: async u => (await fetch(u.startsWith('demo:') ? files[u.slice(5)] : u)).blob(),
    role: () => st.role || 'guest',
    setRole(r) { st.role = r; tell(); },
    async signIn(kind, v = {}) { st.role = 'guest'; st.me ||= { uid: 'men', name: v.name || '', email: v.email || '', phone: v.phone || '' }; tell(); },
    async signOut() { if (st.role === 'admin') st.role = 'guest'; else st.me = null; tell(); },
    async reset() { st = seed(); await run('files', 'readwrite', s => s.clear()).catch(() => {}); save(); await new Promise(r => setTimeout(r, 150)); location.reload(); },
    watch(p, where, cb) { const s = { p, where, cb }; subs.add(s); queueMicrotask(() => subs.has(s) && cb(read(p, where))); return () => subs.delete(s); },
    async set(p, d) { st.docs[p] = { ...st.docs[p], ...d }; changed(p); },
    async add(p, d) { const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7); st.docs[p + '/' + id] = d; changed(p + '/' + id); return id; },
    async del(p) { delete st.docs[p]; changed(p); },
    async put(p, blob) { files[p] = URL.createObjectURL(blob); await run('files', 'readwrite', s => s.put(blob, p)).catch(() => {}); return { url: 'demo:' + p, path: p }; },
    async rm(p) { delete files[p]; await run('files', 'readwrite', s => s.delete(p)).catch(() => {}); }
  };
}
function seed() {
  const d = {}, now = Date.now(), h = 36e5;
  d['site/main'] = { ...SITE };
  for (const { id, ...w } of SAMPLE_WORKS) d['works/' + id] = w;
  const u = 'numune', n = 'Nümunə müştəri';
  d['users/' + u] = { name: n, phone: '', email: '', social: '', likes: ['solitaire', 'halqa'] };
  d['contracts/numune_v1'] = { uid: u, name: n, version: 1, at: now - 30 * h, text: SITE.contract.replace('{satıcı}', SITE.name).replace('{müştəri}', n), sign: '' };
  d['orders/o1'] = { uid: u, name: n, workId: 'solitaire', workName: 'Tək daşlı üzük', img: 'assets/solitaire.jpg', size: '16,5 mm', qty: 1, wish: 'Daxilinə tarix yazılsın', want: '', status: 'new', price: '', due: '', contractId: 'numune_v1', at: now - 26 * h };
  d['chats/' + u] = { name: n, last: 'Çəhrayı qızıldan da olar?', lastFrom: 'u', lastAt: now - 2 * h, readA: 0, readU: now - 2 * h };
  const m = (i, from, text, ago, x = {}) => d[`chats/${u}/messages/m${i}`] = { from, text, at: now - ago * h, ...x };
  m(1, 'u', 'Sifariş verdim: Tək daşlı üzük, ölçü 16,5 mm.', 26);
  m(2, 'a', 'Salam. Şəkildəki kimi hazırlaya bilərəm, təxminən 10 gün çəkir.', 25);
  m(3, 'u', 'Çəhrayı qızıldan da olar?', 2);
  return { docs: d, me: null, role: 'guest' };
}

/* ---------- Canlı sayt: Firebase ---------- */
async function live() {
  const V = 'https://www.gstatic.com/firebasejs/13.5.1/firebase-';
  const [A, U, F, S] = await Promise.all(['app', 'auth', 'firestore', 'storage'].map(x => import(V + x + '.js')));
  const app = A.initializeApp(config.firebase), auth = U.getAuth(app), db = F.getFirestore(app), st = S.getStorage(app);
  auth.languageCode = 'az';
  // Usta: Firestore-da admins/<gmail> sənədi olan təsdiqlənmiş hesab. Ünvan açıq kodda yazılmır.
  const shape = async u => {
    if (!u) return null;
    let admin = false;
    if (u.email && u.emailVerified) try { admin = (await F.getDoc(F.doc(db, 'admins', u.email.toLowerCase()))).exists(); } catch (e) { console.warn(e); }
    return { uid: u.uid, name: u.displayName || '', email: u.email || '', phone: u.phoneNumber || '', admin };
  };
  // Kartsız variant: fayllar bazanın özündə, hər biri ayrıca sənəddə (900 KB-a qədər)
  const inDb = config.files !== 'storage', got = {}, asked = {}, HOLD = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==#';
  async function load(id) {
    const key = new URL('fayl/' + id, location.href).href; let blob = null, keep = null;
    try { keep = await caches.open('ziba-fayl'); blob = await (await keep.match(key))?.blob(); } catch { keep = null; }
    if (!blob) {
      const d = (await F.getDoc(F.doc(db, 'files', id))).data(); if (!d) return;
      blob = new Blob([d.data.toUint8Array()], { type: d.type });
      if (d.pub) keep?.put(key, new Response(blob, { headers: { 'Content-Type': d.type } })).catch(() => {});
    }
    got[id] = URL.createObjectURL(blob);
    document.querySelectorAll(`[src$="#${id}"]`).forEach(e => e.src = got[id]); document.querySelectorAll(`a[href$="#${id}"]`).forEach(e => e.href = got[id]);
  }
  let captcha, sms;
  return {
    demo: false,
    limit: inDb ? { size: 9e5, video: false } : { size: 5e7, video: true },
    src(u) {
      if (!u.startsWith('fs:')) return u;
      const id = u.slice(3); if (got[id]) return got[id];
      asked[id] ||= load(id).catch(e => { console.warn(e); delete asked[id]; });
      return HOLD + id;
    },
    async file(u) { if (u.startsWith('fs:')) { const id = u.slice(3); if (!got[id]) await (asked[id] ||= load(id)); u = got[id]; if (!u) throw Error('yoxdur'); } return (await fetch(u)).blob(); },
    onUser: cb => { let n = 0; return U.onAuthStateChanged(auth, async u => { const k = ++n, s = await shape(u); if (k === n) cb(s); }); },
    async signIn(kind, v = {}) {
      if (kind === 'google') return U.signInWithPopup(auth, new U.GoogleAuthProvider());
      if (kind === 'facebook') return U.signInWithPopup(auth, new U.FacebookAuthProvider());
      if (kind === 'email') return U.signInWithEmailAndPassword(auth, v.email, v.password);
      if (kind === 'register') {
        const c = await U.createUserWithEmailAndPassword(auth, v.email, v.password);
        await U.sendEmailVerification(c.user).catch(() => {});
        return c;
      }
      if (kind === 'phone') {
        captcha ||= new U.RecaptchaVerifier(auth, 'captcha', { size: 'invisible' });
        try { sms = await U.signInWithPhoneNumber(auth, v.phone, captcha); } catch (e) { captcha.clear(); captcha = null; throw e; }
        return;
      }
      if (kind === 'code') return sms.confirm(v.code);
    },
    forgot: email => U.sendPasswordResetEmail(auth, email),
    signOut: () => U.signOut(auth),
    watch(p, where, cb, fail) {
      const doc = p.split('/').length % 2 === 0;
      const ref = doc ? F.doc(db, p) : where ? F.query(F.collection(db, p), F.where(where[0], '==', where[1])) : F.collection(db, p);
      return F.onSnapshot(ref, s => cb(doc ? (s.exists() ? { ...s.data(), id: s.id } : null) : s.docs.map(x => ({ ...x.data(), id: x.id }))), fail);
    },
    set: (p, d) => F.setDoc(F.doc(db, p), d, { merge: true }),
    add: async (p, d) => (await F.addDoc(F.collection(db, p), d)).id,
    del: p => F.deleteDoc(F.doc(db, p)),
    put: inDb ? async (p, blob) => {
      const [dir, owner] = p.split('/'), pub = dir === 'works', r = F.doc(F.collection(db, 'files'));
      await F.setDoc(r, { pub, uid: pub ? auth.currentUser.uid : owner, type: blob.type, at: Date.now(), data: F.Bytes.fromUint8Array(new Uint8Array(await blob.arrayBuffer())) });
      return { url: 'fs:' + r.id, path: 'files/' + r.id };
    } : (p, blob, progress) => new Promise((ok, no) => {
      const t = S.uploadBytesResumable(S.ref(st, p), blob, { contentType: blob.type });
      t.on('state_changed', s => progress?.(s.bytesTransferred / s.totalBytes), no, async () => { try { ok({ url: await S.getDownloadURL(t.snapshot.ref), path: p }); } catch (e) { no(e); } });
    }),
    rm: p => p.startsWith('files/') ? F.deleteDoc(F.doc(db, p)).catch(() => {}) : S.deleteObject(S.ref(st, p)).catch(() => {})
  };
}
