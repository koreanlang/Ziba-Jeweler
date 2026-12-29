// Bir şəkildən hər tərəfə çevrilən həcm qurur: məhsul fondan ayrılır, dərinliyi ölçülür, qalınlıq verilir.
// Arxa tərəf şəkildə görünmür, ona görə təxminidir.
let wk, n = 0; const wait = new Map(); let step = () => {};
function ask(net, px, side) {
  if (!wk) {
    wk = new Worker(new URL('./ai/worker.js', import.meta.url), { type: 'module' });
    wk.onmessage = ({ data: d }) => { if (d.got !== undefined) return step(d.got); const p = wait.get(d.id); wait.delete(d.id); d.err ? p[1](Error(d.err)) : p[0](d.y); };
    wk.onerror = e => { for (const p of wait.values()) p[1](Error(e.message || 'worker')); wait.clear(); wk = null; };
  }
  return new Promise((a, b) => { wait.set(++n, [a, b]); wk.postMessage({ id: n, net, px, side }); });
}
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const grab = (im, x, y, w, h, W, H) => { const c = canvas(W, H), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.drawImage(im, x, y, w, h, 0, 0, W, H); return g.getImageData(0, 0, W, H).data; };
const norm = y => { let a = 1e9, b = -1e9; for (const v of y) { if (v < a) a = v; if (v > b) b = v; } return y.map(v => (v - a) / (b - a || 1)); };
function resize(a, w, h, W, H) {
  const o = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = Math.min(w - 1, Math.max(0, (x + .5) * w / W - .5)), v = Math.min(h - 1, Math.max(0, (y + .5) * h / H - .5)), i = u | 0, j = v | 0, p = u - i, q = v - j, i1 = Math.min(w - 1, i + 1), j1 = Math.min(h - 1, j + 1); o[y * W + x] = (a[j * w + i] * (1 - p) + a[j * w + i1] * p) * (1 - q) + (a[j1 * w + i] * (1 - p) + a[j1 * w + i1] * p) * q; }
  return o;
}
function blur(a, w, h, r, times = 2) {
  let s = Float32Array.from(a), o = new Float32Array(w * h);
  for (let t = 0; t < times; t++) for (const [n, m, dn, dm] of [[h, w, w, 1], [w, h, 1, w]]) {
    for (let i = 0; i < n; i++) { let sum = 0; const b = i * dn, at = k => s[b + Math.min(m - 1, Math.max(0, k)) * dm]; for (let k = -r; k <= r; k++) sum += at(k); for (let k = 0; k < m; k++) { o[b + k * dm] = sum / (2 * r + 1); sum += at(k + r + 1) - at(k - r); } } [s, o] = [o, s];
  }
  return s;
}
// Yalnız maskanın içindəki qiymətlərlə hamarlama
const blurIn = (a, m, w, h, r) => { const p = blur(a.map((v, i) => v * m[i]), w, h, r), q = blur(m, w, h, r); return p.map((v, i) => q[i] > 1e-4 ? v / q[i] : 0); };

// Əmin olduğumuz yerlərdən başlayıb rəng və dərinlik sərhədində dayanan sel: kənar dəqiq çıxır
function flood(sure, col, dep, W, H) {
  const N = W * H, cost = new Float32Array(N);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; let g = 0; for (let c = 0; c < 3; c++) g += Math.abs(col[(i + 1) * 4 + c] - col[(i - 1) * 4 + c]) + Math.abs(col[(i + W) * 4 + c] - col[(i - W) * 4 + c]); cost[i] = Math.min(1, g / 900) + 7 * Math.min(.3, Math.abs(dep[i + 1] - dep[i - 1]) + Math.abs(dep[i + W] - dep[i - W])); }
  const L = 512, q = Array.from({ length: L }, () => []), lab = Int8Array.from(sure);
  const push = (i, l, at) => { for (const j of [i % W ? i - 1 : -1, i % W < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < N && !lab[j]) q[Math.max(at, Math.min(L - 1, cost[j] * 200 | 0))].push(j, l); };
  for (let i = 0; i < N; i++) if (sure[i]) push(i, sure[i], 0);
  for (let k = 0; k < L; k++) for (let p = 0; p < q[k].length; p += 2) { const i = q[k][p]; if (lab[i]) continue; lab[i] = q[k][p + 1]; push(i, lab[i], k); }
  return Float32Array.from(lab, v => v > 0 ? 1 : 0);
}
function pieces(m, W, H, least) {
  const N = W * H, id = new Int32Array(N), size = [0], st = [];
  for (let s = 0; s < N; s++) if (m[s] > .5 && !id[s]) { const k = size.length; let c = 0; id[s] = k; st.push(s); while (st.length) { const i = st.pop(); c++; for (const j of [i % W ? i - 1 : -1, i % W < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < N && m[j] > .5 && !id[j]) { id[j] = k; st.push(j); } } size.push(c); }
  const big = Math.max(...size); for (let i = 0; i < N; i++) if (id[i] && size[id[i]] < big * least) id[i] = 0; return id;
}
const box = (m, W, H, t) => { let a = W, b = H, c = -1, d = -1; for (let i = 0; i < W * H; i++) if (m[i] > t) { const x = i % W, y = i / W | 0; if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; } return c < a ? null : [a, b, c + 1, d + 1]; };

export async function makeSolid(blob, limit, onload = () => {}) {
  step = onload;
  const im = await createImageBitmap(blob, { imageOrientation: 'from-image' }), IW = im.width, IH = im.height; let alpha = null, S = 320;
  { const k = Math.min(1, 400 / Math.max(IW, IH)), w = Math.round(IW * k), h = Math.round(IH * k), c = canvas(w, h), g = c.getContext('2d'); g.drawImage(im, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data, a = new Float32Array(w * h); let clear = 0; for (let i = 0; i < w * h; i++) { a[i] = d[i * 4 + 3] / 255; if (a[i] < .1) clear++; } if (clear > w * h * .04) alpha = { a, w, h }; }
  // 1. Məhsulun yeri
  let b;
  if (alpha) { const r = box(alpha.a, alpha.w, alpha.h, .5); if (!r) throw { empty: 1 }; b = [r[0] / alpha.w, r[1] / alpha.h, r[2] / alpha.w, r[3] / alpha.h]; }
  else { const m = norm(await ask('seg', grab(im, 0, 0, IW, IH, S, S), S)), id = pieces(m, S, S, .05), r = box(id, S, S, .5); if (!r) throw { empty: 1 }; b = r.map(v => v / S); }
  const pad = .16 * Math.max((b[2] - b[0]) * IW, (b[3] - b[1]) * IH) + 4, X = Math.max(0, b[0] * IW - pad), Y = Math.max(0, b[1] * IH - pad), CW = Math.min(IW, b[2] * IW + pad) - X, CH = Math.min(IH, b[3] * IH + pad) - Y;
  // 2. Yaxından: maska və dərinlik
  const k = Math.min(420 / Math.max(CW, CH), 2), W = Math.round(CW * k), H = Math.round(CH * k), N = W * H, col = grab(im, X, Y, CW, CH, W, H);
  const dep = resize(norm(await ask('dep', grab(im, X, Y, CW, CH, 518, 518), 518)), 518, 518, W, H); let m;
  if (alpha) { const c = canvas(W, H), g = c.getContext('2d'); g.drawImage(im, X, Y, CW, CH, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data; m = new Float32Array(N); for (let i = 0; i < N; i++) m[i] = d[i * 4 + 3] > 127 ? 1 : 0; }
  else {
    const near = resize(norm(await ask('seg', grab(im, X, Y, CW, CH, S, S), S)), S, S, W, H), far = resize(norm(await ask('seg', grab(im, 0, 0, IW, IH, S, S), S)), S, S, IW > 900 ? 900 : IW, IW > 900 ? Math.round(IH * 900 / IW) : IH), fw = Math.min(900, IW), fk = fw / IW, p = new Float32Array(N);
    for (let i = 0; i < N; i++) { const x = Math.min(fw - 1, (X + (i % W + .5) / k) * fk | 0), y = Math.min(Math.round(IH * fk) - 1, (Y + ((i / W | 0) + .5) / k) * fk | 0); p[i] = near[i] * .65 + far[y * fw + x] * .35; }
    const soft = blur(p, W, H, 3), sure = Int8Array.from(p, (v, i) => v > .82 && soft[i] > .74 ? 1 : v < .1 && soft[i] < .13 ? -1 : 0); m = flood(sure, col, dep, W, H);
  }
  // Qulpun arası, zəncirin içi: maskanın içində qalsa da dərinliyi fonla eynidirsə, boşluqdur
  if (!alpha) for (let t = 0; t < 3; t++) { const df = blurIn(dep, m, W, H, 22), db = blurIn(dep, m.map(v => 1 - v), W, H, 22); m = m.map((v, i) => v && df[i] - db[i] > .07 && dep[i] < db[i] + .38 * (df[i] - db[i]) ? 0 : v); }
  let id = pieces(m, W, H, .06), soft = blur(Float32Array.from(id, v => v ? 1 : 0), W, H, 1, 2); if (!box(soft, W, H, .5)) throw { empty: 1 };
  // 3. Hər parçanın öz dərinliyi
  const inside = Float32Array.from(blur(Float32Array.from(id, v => v ? 1 : 0), W, H, 3, 1), (v, i) => id[i] && v > .8 ? 1 : 0), by = {}; for (let i = 0; i < N; i++) if (inside[i]) (by[id[i]] ||= []).push(dep[i]);
  const mid = {}, all = []; for (const q in by) { by[q].sort((x, y) => x - y); mid[q] = by[q][by[q].length >> 1]; } for (let i = 0; i < N; i++) if (inside[i]) all.push(dep[i] - mid[id[i]]); all.sort((x, y) => x - y);
  const lo = Math.min(-.02, all[all.length * .04 | 0]), hi = Math.max(.02, all[all.length * .96 | 0]), rel = new Float32Array(N); for (let i = 0; i < N; i++) if (inside[i]) rel[i] = Math.min(1, Math.max(0, (dep[i] - mid[id[i]] - lo) / (hi - lo)));
  // Kənarda dərinlik fonla qarışır, ona görə orada içəridəki qiymət davam etdirilir
  { const a = blurIn(rel, inside, W, H, 3), b = blurIn(rel, inside, W, H, 9), c = blur(inside, W, H, 3); for (let i = 0; i < N; i++) if (!inside[i]) rel[i] = c[i] > .02 ? a[i] : b[i] || .5; rel.set(blur(rel, W, H, 1, 2)); }
  // 4. Bir şəkildə: solda rəng, sağda dərinlik və maska
  const out = async (side, q) => {
    const s = side / Math.max(W, H), w = Math.round(W * s / 2) * 2, h = Math.round(H * s / 2) * 2, c = canvas(w * 1.5, h), g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
    g.drawImage(im, X, Y, CW, CH, 0, 0, w, h); bleed(g, w, h, soft, W, H);
    const gray = a => { const t = canvas(W, H), z = t.getContext('2d'), d = z.createImageData(W, H); for (let i = 0; i < N; i++) { d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = a[i] * 255; d.data[i * 4 + 3] = 255; } z.putImageData(d, 0, 0); return t; };
    g.drawImage(gray(rel), w, 0, w / 2, h / 2); g.drawImage(gray(soft), w, h / 2, w / 2, h / 2);
    let r = await new Promise(ok => c.toBlob(ok, 'image/webp', q)); if (r.type !== 'image/webp') r = await new Promise(ok => c.toBlob(ok, 'image/jpeg', q)); return r;
  };
  const big = Math.min(1100, Math.max(620, Math.max(CW, CH))); for (const [s, q] of [[big, .9], [big, .8], [big * .8, .8], [620, .75]]) { const r = await out(s, q); if (r.size < limit || s === 620) return r; }
}
// Fonun rəngi modelin kənarına düşməsin deyə məhsulun öz rəngi bayıra yayılır
function bleed(g, w, h, m, W, H) {
  const d = g.getImageData(0, 0, w, h), p = d.data, big = resize(m, W, H, w, h), ok = Uint8Array.from(big, (v, i) => v > .97 && p[i * 4 + 3] > 250 ? 1 : 0); let ring = [];
  const nb = i => [i % w ? i - 1 : -1, i % w < w - 1 ? i + 1 : -1, i - w, i + w].filter(j => j >= 0 && j < w * h);
  for (let i = 0; i < w * h; i++) if (ok[i] && nb(i).some(j => !ok[j])) ring.push(i);
  for (let t = 0; t < 26 && ring.length; t++) { const next = new Set(); for (const i of ring) for (const j of nb(i)) if (!ok[j]) next.add(j); const set = []; for (const j of next) { let r = 0, a = 0, b = 0, c = 0; for (const q of nb(j)) if (ok[q]) { r += p[q * 4]; a += p[q * 4 + 1]; b += p[q * 4 + 2]; c++; } set.push([j, r / c, a / c, b / c]); } for (const [j, r, a, b] of set) { p[j * 4] = r; p[j * 4 + 1] = a; p[j * 4 + 2] = b; ok[j] = 1; } ring = [...next]; }
  let r = 0, a = 0, b = 0, c = 0; for (let i = 0; i < w * h; i += 7) if (ok[i]) { r += p[i * 4]; a += p[i * 4 + 1]; b += p[i * 4 + 2]; c++; } for (let i = 0; i < w * h; i++) if (!ok[i]) { p[i * 4] = r / c; p[i * 4 + 1] = a / c; p[i * 4 + 2] = b / c; }
  for (let i = 3; i < p.length; i += 4) p[i] = 255; g.putImageData(d, 0, 0);
}

/* ---------- Şəkildən üçölçülü səth ---------- */
export async function readSolid(blob) {
  const im = await createImageBitmap(blob), w = Math.round(im.width / 1.5), h = im.height, c = canvas(w, h); c.getContext('2d').drawImage(im, 0, 0, w, h, 0, 0, w, h);
  const k = 230 / Math.max(w, h), W = Math.round(w * k), H = Math.round(h * k), red = d => { const o = new Float32Array(W * H); for (let i = 0; i < W * H; i++) o[i] = d[i * 4] / 255; return o; };
  return { tex: c, W, H, rel: red(grab(im, w, 1, w / 2 - 1, h / 2 - 3, W, H)), m: red(grab(im, w, h / 2 + 2, w / 2 - 1, h / 2 - 3, W, H)) };
}
export function solidMesh(T, s, { k = 50, back = 'same' } = {}) {
  const { W, H, m, rel } = s, N = W * H, size = Math.max(W, H), full = Math.min(1, k / 100), ins = Uint8Array.from(m, (v, i) => { const x = i % W, y = i / W | 0; return v > .5 && x && y && x < W - 1 && y < H - 1 ? 1 : 0; });
  // Poisson tənliyi: nazik hissə nazik, enli hissə dolğun, en kəsiyi dairəvi alınır
  const u = new Float32Array(N), id = pieces(ins, W, H, 0); for (let t = 0; t < 420; t++) for (let odd = 0; odd < 2; odd++) for (let y = 1; y < H - 1; y++) for (let x = 1 + (y + odd & 1); x < W - 1; x += 2) { const i = y * W + x; if (ins[i]) u[i] += 1.93 * ((u[i - 1] + u[i + 1] + u[i - W] + u[i + W] + 2.6) / 4 - u[i]); }
  const cap = size * (.05 + .3 * full), inn = Float32Array.from(ins), wide = blurIn(rel, inn, W, H, Math.round(size * .035)), F = new Float32Array(N), B = new Float32Array(N), M = new Float32Array(N);
  for (let i = 0; i < N; i++) { const h = cap * Math.tanh(Math.sqrt(Math.max(0, u[i])) * (.35 + .75 * full) / cap), low = (wide[i] - .5) * size * .13 * (.35 + full), fine = (rel[i] - wide[i]) * size * .26 * (.4 + full) * Math.min(1, h / (size * .02)); M[i] = low; F[i] = low + h + fine; B[i] = low - h; if (F[i] < B[i] + 1) F[i] = B[i] + 1; }
  // Marching squares: kənar pilləsiz, ön və arxa üz eyni nöqtələrdə birləşir
  const P = [], uv = [], fi = [], bi = [], fv = new Int32Array(N).fill(-1), bv = new Int32Array(N).fill(-1), ex = new Map();
  const add = (x, y, z) => { P.push((x - W / 2) / size * 2, (H / 2 - y) / size * 2, z / size * 2); uv.push((x + .5) / W, 1 - (y + .5) / H); return P.length / 3 - 1; };
  const vert = (i, f) => { const t = f ? fv : bv; return t[i] < 0 ? t[i] = add(i % W, i / W | 0, (f ? F : B)[i]) : t[i]; };
  const edge = (i, j) => { const key = Math.min(i, j) * N + Math.max(i, j); let v = ex.get(key); if (v === undefined) { const [a, b] = ins[i] ? [i, j] : [j, i], t = Math.min(.95, Math.max(.05, (m[a] - .5) / (m[a] - m[b] || 1))); v = add(a % W + (b % W - a % W) * t, (a / W | 0) + ((b / W | 0) - (a / W | 0)) * t, M[a]); ex.set(key, v); } return v; };
  for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) {
    const q = [y * W + x, (y + 1) * W + x, (y + 1) * W + x + 1, y * W + x + 1], on = q.map(i => ins[i]), c = on[0] + on[1] + on[2] + on[3]; if (!c) continue;
    const polys = c === 2 && on[0] === on[2] ? q.map((i, a) => on[a] && [[q[a]], [q[a], q[(a + 1) % 4]], [q[a], q[(a + 3) % 4]]]).filter(Boolean) : [q.flatMap((i, a) => { const j = q[(a + 1) % 4], o = []; if (on[a]) o.push([i]); if (on[a] !== on[(a + 1) % 4]) o.push([i, j]); return o; })];
    for (const poly of polys) for (const f of [1, 0]) { const v = poly.map(e => e.length > 1 ? edge(e[0], e[1]) : vert(e[0], f)); for (let a = 1; a < v.length - 1; a++) f ? fi.push(v[0], v[a], v[a + 1]) : bi.push(v[0], v[a + 1], v[a]); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(fi.concat(bi)); g.addGroup(0, fi.length, 0); g.addGroup(fi.length, bi.length, 1); g.computeVertexNormals(); g.computeBoundingBox(); const c = g.boundingBox.getCenter(new T.Vector3()), z = g.boundingBox.getSize(new T.Vector3()); g.translate(-c.x, -c.y, -c.z); const f = 2 / Math.max(z.x, z.y, z.z * .8); g.scale(f, f, f);
  const map = new T.CanvasTexture(s.tex); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 8;
  const bump = new T.CanvasTexture(s.tex), px = s.tex.getContext('2d').getImageData(0, 0, s.tex.width, s.tex.height).data, sum = [0, 0, 0]; let cnt = 0; for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (ins[y * W + x]) { const i = ((y * s.tex.height / H | 0) * s.tex.width + (x * s.tex.width / W | 0)) * 4; if (px[i] + px[i + 1] + px[i + 2] > 270) { cnt++; for (let q = 0; q < 3; q++) sum[q] += px[i + q]; } }
  const lum = Math.min(1.15, 135 / ((sum[0] + sum[1] + sum[2]) / 3 / (cnt || 1) || 135)); // açıq rəngli məhsul ağarmasın
  const face = new T.MeshStandardMaterial({ map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: .42 * lum, envMapIntensity: lum, metalness: .25, roughness: .34, bumpMap: bump, bumpScale: 1.4 });
  const plain = new T.MeshStandardMaterial({ color: new T.Color().setRGB(...sum.map(v => Math.min(1, v / (cnt || 1) / 255 * 1.12)), T.SRGBColorSpace), metalness: .95, roughness: .3 });
  return new T.Mesh(g, [face, back === 'plain' ? plain : face]);
}
