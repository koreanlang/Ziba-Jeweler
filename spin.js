// Məhsulun ətrafında çəkilmiş qısa videodan əsl 360° görünüş: kadrlar bir şəkildə saxlanır, barmaqla çevrilir.
const N = 36, C = 6;
const until = (el, ok, ms = 15000) => new Promise((a, b) => { const t = setTimeout(() => b(Error('video')), ms); el.addEventListener(ok, () => { clearTimeout(t); a(); }, { once: true }); el.addEventListener('error', () => { clearTimeout(t); b(Error('video')); }, { once: true }); });
export async function packSpin(file, limit, step = () => {}) {
  const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; const url = v.src = URL.createObjectURL(file);
  try {
    if (v.readyState < 2) { v.load(); await until(v, 'loadeddata'); }
    let D = v.duration; if (!isFinite(D)) { v.currentTime = 1e6; await until(v, 'seeked'); D = v.currentTime; } if (D < 1.5) throw { short: 1 };
    const to = async t => { if (Math.abs(v.currentTime - t) > .001) { const p = until(v, 'seeked'); v.currentTime = t; await p; } };
    const s = document.createElement('canvas'); s.width = s.height = 24; const g = s.getContext('2d', { willReadFrequently: true });
    const side = Math.min(v.videoWidth, v.videoHeight), sx = (v.videoWidth - side) / 2, sy = (v.videoHeight - side) / 2, draw = (c, x, y, z) => c.drawImage(v, sx, sy, side, side, x, y, z, z);
    // Tam dövrənin sonu: başlanğıc kadra ən çox oxşayan an
    const M = 40, looks = []; for (let i = 0; i < M; i++) { await to(Math.min(D - .05, D * i / (M - 1))); draw(g, 0, 0, 24); looks.push(g.getImageData(0, 0, 24, 24).data); step(i / M * .5); }
    const diff = i => { let d = 0; for (let k = 0; k < looks[0].length; k++) d += Math.abs(looks[i][k] - looks[0][k]); return d; }, all = looks.map((_, i) => diff(i)), top = Math.max(...all); let end = M - 1; for (let i = M >> 1; i < M; i++) if (all[i] < all[end]) end = i; if (all[end] > top * .45) end = M - 1;
    const T = Math.min(D - .05, D * end / (M - 1)), full = document.createElement('canvas'), big = Math.min(480, side); full.width = big * C; full.height = big * N / C; const f = full.getContext('2d'); f.imageSmoothingQuality = 'high';
    for (let i = 0; i < N; i++) { await to(T * i / N); draw(f, i % C * big, (i / C | 0) * big, big); step(.5 + i / N * .5); }
    for (const [z, q] of [[1, .82], [1, .7], [.85, .7], [.7, .68], [.55, .62]]) {
      let c = full; if (z < 1) { c = document.createElement('canvas'); const b = Math.round(big * z); c.width = b * C; c.height = b * N / C; const h = c.getContext('2d'); h.imageSmoothingQuality = 'high'; h.drawImage(full, 0, 0, c.width, c.height); }
      let r = await new Promise(ok => c.toBlob(ok, 'image/webp', q)); if (r.type !== 'image/webp') r = await new Promise(ok => c.toBlob(ok, 'image/jpeg', q)); if (r.size < limit || z === .55) return r;
    }
  } finally { v.removeAttribute('src'); v.load(); URL.revokeObjectURL(url); }
}
export async function showSpin(box, blob) {
  const im = await createImageBitmap(blob); if (!box.isConnected) return; const z = im.width / C, c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = z; c.className = 'spin'; c.tabIndex = 0; c.setAttribute('role', 'img'); c.setAttribute('aria-label', '360° görünüş. Barmaqla və ya oxlarla çevirin');
  box.querySelectorAll('canvas').forEach(x => x.remove()); box.prepend(c); let at = 0, was = -1, down = null, idle = 0, last = performance.now(); const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  c.onpointerdown = e => { try { c.setPointerCapture(e.pointerId); } catch {} down = e.clientX; }; c.onpointermove = e => { if (down === null) return; at -= (e.clientX - down) / (c.clientWidth || 300) * N; down = e.clientX; idle = 0; }; c.onpointerup = c.onpointercancel = () => down = null;
  c.onkeydown = e => { const k = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (k) { e.preventDefault(); at += k; idle = 0; } };
  const tick = t => { if (!c.isConnected) return; const dt = Math.min(60, t - last); last = t; idle += dt; if (!calm && down === null && idle > 900) at += dt * .006; const i = ((Math.floor(at) % N) + N) % N; if (i !== was) { g.drawImage(im, i % C * z, (i / C | 0) * z, z, z, 0, 0, z, z); was = i; } requestAnimationFrame(tick); }; requestAnimationFrame(tick);
}
