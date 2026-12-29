// Əsl 3D model: ustanın STL faylı brauzerdə yüngülləşdirilir, sıxılır və saytda barmaqla fırlanır.
export const METALS = { silver: ['Gümüş', 0xe9e8e6], yellow: ['Sarı qızıl', 0xf2bf5e], white: ['Ağ qızıl', 0xdedbd5], rose: ['Çəhrayı qızıl', 0xeba88c] };
const three = () => import('./lib/three.module.min.js');

function parseSTL(buf) {
  const v = new DataView(buf), n = buf.byteLength > 84 ? v.getUint32(80, true) : 0;
  if (n && 84 + n * 50 === buf.byteLength || (n && buf.byteLength > 84 + n * 50 - 2 && !/^solid[\s\S]{0,400}facet/.test(new TextDecoder().decode(buf.slice(0, 500))))) {
    const o = new Float32Array(n * 9); for (let i = 0, p = 96; i < n; i++, p += 50) for (let k = 0; k < 9; k++) o[i * 9 + k] = v.getFloat32(p + k * 4, true); return o;
  }
  const o = [], re = /vertex\s+(\S+)\s+(\S+)\s+(\S+)/g, s = new TextDecoder().decode(buf); let m; while (m = re.exec(s)) o.push(+m[1], +m[2], +m[3]);
  if (o.length < 9 || o.some(Number.isNaN)) throw { stl: 1 }; return new Float32Array(o.slice(0, o.length - o.length % 9));
}
// 16 bitlik tor üzərində eyni nöqtələri birləşdirir
function weld(soup, mid, scale) {
  const N = soup.length / 3, size = 2 ** Math.ceil(Math.log2(N * 1.6 + 16)), tab = new Int32Array(size).fill(-1), pos = [], idx = new Uint32Array(N); let c = 0;
  for (let i = 0; i < N; i++) {
    const q = [0, 1, 2].map(k => Math.round((soup[i * 3 + k] - mid[k]) * scale)); let h = (Math.imul(q[0], 73856093) ^ Math.imul(q[1], 19349663) ^ Math.imul(q[2], 83492791)) >>> 0 & size - 1;
    for (;; h = h + 1 & size - 1) { const j = tab[h]; if (j < 0) { tab[h] = c; pos.push(q[0], q[1], q[2]); idx[i] = c++; break; } if (pos[j * 3] === q[0] && pos[j * 3 + 1] === q[1] && pos[j * 3 + 2] === q[2]) { idx[i] = j; break; } }
  }
  const out = []; for (let i = 0; i < N; i += 3) if (idx[i] !== idx[i + 1] && idx[i + 1] !== idx[i + 2] && idx[i] !== idx[i + 2]) out.push(idx[i], idx[i + 1], idx[i + 2]);
  return { pos: Float32Array.from(pos), idx: Uint32Array.from(out) };
}
const zip = async (parts, way) => new Response(new Blob(parts).stream().pipeThrough(new (way ? CompressionStream : DecompressionStream)('gzip'))).arrayBuffer();

// Fayllar: [metal STL, daş STL]. Nəticə limitə sığana qədər üçbucaqlar azaldılır.
export async function pack(files, limit) {
  const soups = []; for (const f of files) soups.push(f ? parseSTL(await f.arrayBuffer()) : null);
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const s of soups) if (s) for (let i = 0; i < s.length; i++) { const k = i % 3; if (s[i] < lo[k]) lo[k] = s[i]; if (s[i] > hi[k]) hi[k] = s[i]; }
  const mid = lo.map((a, k) => (a + hi[k]) / 2), scale = 32000 / (Math.max(...hi.map((a, k) => a - lo[k])) / 2); if (!isFinite(scale)) throw { stl: 1 };
  const { MeshoptSimplifier: M } = await import('./lib/meshopt_simplifier.module.js'); await M.ready;
  const mesh = soups.map(s => s && weld(s, mid, scale)), all = mesh.reduce((n, m) => n + (m ? m.idx.length : 0), 0);
  for (let target = Math.min(all, 330000); ; target = target * .72) {
    const parts = [], head = { v: 1, g: [] };
    for (const m of mesh) {
      if (!m) { head.g.push(null); continue; }
      let ix = m.idx; const want = Math.max(300, Math.floor(m.idx.length * target / all / 3) * 3); if (want < ix.length) for (const e of [.002, .01, .05, 1]) { [ix] = M.simplify(m.idx, m.pos, 3, want, e); if (ix.length <= want * 1.15) break; }
      const map = new Int32Array(m.pos.length / 3).fill(-1), P = [], I = new Uint32Array(ix.length); let c = 0; for (let i = 0; i < ix.length; i++) { const j = ix[i]; if (map[j] < 0) { map[j] = c++; P.push(m.pos[j * 3], m.pos[j * 3 + 1], m.pos[j * 3 + 2]); } I[i] = map[j]; }
      const wide = c > 65535; head.g.push([c, I.length, wide ? 1 : 0]); parts.push(Int16Array.from(P)); if (c % 2) parts.push(new Uint8Array(2)); parts.push(wide ? I : Uint16Array.from(I)); if (!wide && I.length % 2) parts.push(new Uint8Array(2));
    }
    const h = new TextEncoder().encode(JSON.stringify(head)), pad = new Uint8Array((4 - h.length % 4) % 4).fill(32), z = await zip([new Uint32Array([h.length + pad.length]), h, pad, ...parts], 1);
    if (z.byteLength <= limit || target < 6000) return { blob: new Blob([z], { type: 'application/octet-stream' }), tris: head.g.reduce((n, g) => n + (g ? g[1] / 3 : 0), 0) };
  }
}
async function unpack(blob) {
  const b = await zip([blob], 0), n = new DataView(b).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); let p = 4 + n;
  return head.g.map(g => { if (!g) return null; const [c, i, w] = g, pos = new Int16Array(b, p, c * 3); p += c * 6 + (c % 2) * 2; const idx = w ? new Uint32Array(b, p, i) : new Uint16Array(b, p, i); p += w ? i * 4 : i * 2 + (i % 2) * 2; return { pos, idx }; });
}
// Kəskin tilləri saxlayan hamar normallar
function geometry(T, { pos, idx }, crease) {
  const F = idx.length / 3, fn = new Float32Array(F * 3), ar = new Float32Array(F), V = pos.length / 3, st = new Uint32Array(V + 1), P = new Float32Array(F * 9), N = new Float32Array(F * 9);
  for (let f = 0; f < F; f++) {
    const [a, b, c] = [idx[f * 3] * 3, idx[f * 3 + 1] * 3, idx[f * 3 + 2] * 3], ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2], vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1; fn[f * 3] = x / l; fn[f * 3 + 1] = y / l; fn[f * 3 + 2] = z / l; ar[f] = l;
  }
  for (const i of idx) st[i + 1]++; for (let i = 0; i < V; i++) st[i + 1] += st[i]; const at = st.slice(), li = new Uint32Array(idx.length); for (let i = 0; i < idx.length; i++) li[at[idx[i]]++] = i / 3 | 0;
  const cos = Math.cos(crease);
  for (let i = 0; i < idx.length; i++) {
    const v = idx[i], f = (i / 3 | 0) * 3; let x = 0, y = 0, z = 0; for (let k = st[v]; k < st[v + 1]; k++) { const g = li[k], q = g * 3; if (fn[f] * fn[q] + fn[f + 1] * fn[q + 1] + fn[f + 2] * fn[q + 2] >= cos) { x += fn[q] * ar[g]; y += fn[q + 1] * ar[g]; z += fn[q + 2] * ar[g]; } }
    const l = Math.hypot(x, y, z) || 1; N[i * 3] = x / l; N[i * 3 + 1] = y / l; N[i * 3 + 2] = z / l; for (let k = 0; k < 3; k++) P[i * 3 + k] = pos[v * 3 + k] / 32000;
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); return g;
}
let now = null;
export function stop() { if (!now) return; cancelAnimationFrame(now.raf); now.ro.disconnect(); now.r.dispose(); now.r.forceContextLoss(); now.r.domElement.remove(); now = null; }
export async function show(box, blob, { metal = 'silver', stone = '#3d8fd1' } = {}) {
  const [T, parts] = await Promise.all([three(), unpack(blob)]), G = new T.Group();
  if (parts[0]) G.add(new T.Mesh(geometry(T, parts[0], .7), new T.MeshStandardMaterial({ color: METALS[metal]?.[1] ?? METALS.silver[1], metalness: 1, roughness: .17, side: T.DoubleSide })));
  if (parts[1]) G.add(new T.Mesh(geometry(T, parts[1], .15), new T.MeshPhysicalMaterial({ color: stone, metalness: .15, roughness: .02, ior: 2.2, clearcoat: 1, envMapIntensity: 1.7, transparent: true, opacity: .9, side: T.DoubleSide })));
  G.rotation.x = -Math.PI / 2; // CAD proqramlarında yuxarı ox Z-dir
  stage(T, box, G, .6, .35);
}
// Şəkildən qurulan həcm
export async function showSolid(box, blob, opt) {
  const [T, S] = await Promise.all([three(), import('./solid.js')]), s = await S.readSolid(blob); stage(T, box, S.solidMesh(T, s, opt), -.35, .12);
}
function stage(T, box, G, ry, rx) {
  stop(); if (!box.isConnected) return;
  const r = new T.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(2, devicePixelRatio)); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
  const env = new T.Scene(), panel = (w, h, x, y, z, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(k, k, k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  env.background = new T.Color(.13, .13, .15); panel(6, 8, -8, 5, 5, 5); panel(3, 9, 9, 2, 2, 4); panel(12, 3, 0, 10, 0, 6); panel(2, 6, 3, 1, 10, 3); panel(10, 4, 0, -9, 2, .6); panel(4, 6, -3, 2, -10, 2.5);
  const pm = new T.PMREMGenerator(r), sc = new T.Scene(); sc.environment = pm.fromScene(env, .02).texture; pm.dispose();
  const cam = new T.PerspectiveCamera(30, 1, .1, 50);
  const O = new T.Group(); O.add(G); sc.add(O); let zoom = 4.6, idle = 0; const c = r.domElement, pts = new Map();
  c.tabIndex = 0; c.setAttribute('role', 'img'); c.setAttribute('aria-label', '3D model. Barmaqla və ya oxlarla çevirin'); box.prepend(c);
  c.onpointerdown = e => { try { c.setPointerCapture(e.pointerId); } catch {} pts.set(e.pointerId, [e.clientX, e.clientY]); };
  c.onpointermove = e => { const p = pts.get(e.pointerId); if (!p) return; const two = [...pts.values()], d0 = two.length > 1 && Math.hypot(two[0][0] - two[1][0], two[0][1] - two[1][1]); const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; if (two.length > 1) zoom *= d0 / (Math.hypot(two[0][0] - two[1][0], two[0][1] - two[1][1]) || d0); else { ry += dx * .009; rx += dy * .009; } idle = 0; };
  c.onpointerup = c.onpointercancel = e => pts.delete(e.pointerId);
  c.addEventListener('wheel', e => { e.preventDefault(); zoom *= 1 + e.deltaY * .001; }, { passive: false });
  c.onkeydown = e => { const k = { ArrowLeft: [-.2, 0], ArrowRight: [.2, 0], ArrowUp: [0, -.2], ArrowDown: [0, .2] }[e.key]; if (k) { e.preventDefault(); ry += k[0]; rx += k[1]; idle = 0; } };
  const size = () => { const w = box.clientWidth, h = box.clientHeight; if (w && h) { r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); } }, ro = new ResizeObserver(size); ro.observe(box); size();
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, me = now = { r, ro, raf: 0 }; let last = performance.now();
  const tick = t => { if (now !== me) return; if (!c.isConnected || !c.offsetWidth) return stop(); const dt = Math.min(60, t - last); last = t; idle += dt; if (!calm && !pts.size && idle > 900) ry += dt * .00035; zoom = Math.min(9, Math.max(2.2, zoom)); O.rotation.set(rx, ry, 0); cam.position.set(0, 0, zoom * Math.max(1, .9 / cam.aspect)); r.render(sc, cam); me.raf = requestAnimationFrame(tick); };
  me.raf = requestAnimationFrame(tick);
}
