// Şəklin fonunu brauzerin içində silir, nəticə şəffaf PNG olur. Şəkil heç yerə göndərilmir.
const MAX = 1300;
export async function cutout(blob, dialog) {
  const bmp = await createImageBitmap(blob, { imageOrientation: 'from-image' });
  const k = Math.min(1, MAX / Math.max(bmp.width, bmp.height)), W = Math.round(bmp.width * k), H = Math.round(bmp.height * k);
  dialog.innerHTML = `<form method="dialog" class="cut">
    <header><h2>Fonu sil</h2><button type="button" class="ic" data-c="no" aria-label="Bağla">✕</button></header>
    <p class="hint">Düz, bir rəngli fonda çəkin. Gümüş və ağ qızıl üçün rəngli kağız (mavi, qırmızı) daha təmiz nəticə verir.</p>
    <div class="cutbox"><canvas width="${W}" height="${H}" aria-label="Şəkil, fon silinmiş halda"></canvas></div>
    <div class="seg" role="radiogroup" aria-label="Alət">
      <label><input type="radio" name="tool" value="wand" checked><span>Sahəyə toxunub sil</span></label>
      <label><input type="radio" name="tool" value="erase"><span>Fırça ilə sil</span></label>
      <label><input type="radio" name="tool" value="keep"><span>Geri qaytar</span></label></div>
    <label class="rng">Fon həssaslığı <input type="range" id="cutTol" min="6" max="70" value="24"></label>
    <label class="rng">Fırça ölçüsü <input type="range" id="cutSize" min="6" max="120" value="36"></label>
    <footer><button type="button" class="b2" data-c="undo">Geri al</button><button type="button" class="b2" data-c="reset">Sıfırla</button><button type="button" class="b1" data-c="ok">PNG kimi saxla</button></footer></form>`;
  const cv = dialog.querySelector('canvas'), g = cv.getContext('2d', { willReadFrequently: true });
  g.drawImage(bmp, 0, 0, W, H);
  const org = g.getImageData(0, 0, W, H), px = org.data, N = W * H;
  let m = new Uint8Array(N).fill(1); const hist = [];
  const $ = q => dialog.querySelector(q), tol = () => +$('#cutTol').value;

  // Fon hamar dəyişən rəng səthi kimi hesablanır (işıq bir tərəfdən düşəndə də), hər nöqtə öz yerindəki fonla müqayisə olunur
  const feat = (x, y) => { const u = x / W - .5, v = y / H - .5; return [1, u, v, u * u, u * v, v * v]; };
  function fit(list) {
    const M = Array.from({ length: 6 }, () => new Float64Array(9));
    for (const i of list) { const f = feat(i % W, i / W | 0); for (let a = 0; a < 6; a++) { for (let b = 0; b < 6; b++) M[a][b] += f[a] * f[b]; for (let c = 0; c < 3; c++) M[a][6 + c] += f[a] * px[i * 4 + c]; } }
    for (let a = 0; a < 6; a++) M[a][a] += list.length * 1e-6;
    for (let a = 0; a < 6; a++) { let p = a; for (let r = a + 1; r < 6; r++) if (Math.abs(M[r][a]) > Math.abs(M[p][a])) p = r; [M[a], M[p]] = [M[p], M[a]]; for (let r = 0; r < 6; r++) if (r !== a) { const k = M[r][a] / M[a][a]; for (let c = a; c < 9; c++) M[r][c] -= k * M[a][c]; } }
    return [0, 1, 2].map(c => M.map((r, a) => r[6 + c] / r[a]));
  }
  // Rəng çalarının fərqi parlaqlıqdan ağır sayılır: kölgə fondur, metal deyil
  const dist = new Float32Array(N), grad = new Uint8Array(N);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; let g2 = 0; for (let c = 0; c < 3; c++) g2 += Math.abs(px[(i + 1) * 4 + c] - px[(i - 1) * 4 + c]) + Math.abs(px[(i + W) * 4 + c] - px[(i - W) * 4 + c]); grad[i] = Math.min(255, g2 / 2); }
  function measure(K) {
    for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) {
      const f = feat(x, y); let r = px[i * 4], a = px[i * 4 + 1], b = px[i * 4 + 2], R = 0, A = 0, B = 0;
      for (let k = 0; k < 6; k++) { R += K[0][k] * f[k]; A += K[1][k] * f[k]; B += K[2][k] * f[k]; }
      const l = (r + a + b) / 3, L = Math.max(1, (R + A + B) / 3), s = l / L, dl = l - L;
      dist[i] = 2 * Math.hypot(r - R * s, a - A * s, b - B * s) + (dl < 0 ? -dl * .35 : dl * .9);
    }
  }
  function spread(seeds, can, seen) {
    const st = new Int32Array(N), out = []; let n = 0;
    for (const s of seeds) if (!seen[s] && can[s]) { seen[s] = 1; st[n++] = s; }
    while (n) { const i = st[--n], x = i % W; out.push(i); for (const j of [x ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < N && !seen[j] && can[j]) { seen[j] = 1; st[n++] = j; } }
    return out;
  }
  const grow = (a, v, times) => { for (; times--;) { const c = a.slice(); for (let i = 0; i < N; i++) if (c[i] === v) { const x = i % W; if (x) a[i - 1] = v; if (x < W - 1) a[i + 1] = v; if (i >= W) a[i - W] = v; if (i < N - W) a[i + W] = v; } } return a; };
  const edge = []; for (let x = 0; x < W; x++) edge.push(x, N - 1 - x); for (let y = 0; y < H; y++) edge.push(y * W, y * W + W - 1);
  let model = null;
  function auto() {
    const T = tol(), can = new Uint8Array(N); let list = [], bgm, seen;
    if (!model) { const d = Math.max(2, Math.min(W, H) * .03 | 0); for (let i = 0; i < N; i += 3) { const x = i % W, y = i / W | 0; if (x < d || y < d || x >= W - d || y >= H - d) list.push(i); } model = fit(list); }
    for (let pass = 0; pass < 3; pass++) {
      measure(model);
      for (let i = 0; i < N; i++) can[i] = dist[i] < T && grad[i] < 26 ? 1 : 0;
      const tight = grow(can.slice(), 0, 2); for (const i of edge) tight[i] = can[i]; // dar yarıqlardan metala sızmasın
      seen = new Uint8Array(N); bgm = new Uint8Array(N);
      const add = r => { for (const i of r) bgm[i] = 1; }; add(spread(edge, tight, seen));
      // Üzüyün içi kimi qapalı boşluqlar
      for (let y = 4; y < H; y += 9) for (let x = 4; x < W; x += 9) { const i = y * W + x; if (seen[i] || !tight[i]) continue; const r = spread([i], tight, seen); if (r.length > N * .012) add(r); }
      if (pass < 2) { list = []; for (let i = 0; i < N; i += 7) if (bgm[i]) list.push(i); if (list.length > N * .03) model = fit(list); }
    }
    for (let k = 0; k < 4; k++) { const c = bgm.slice(); for (let i = W; i < N - W; i++) if (!c[i] && dist[i] < T * 1.6 && (c[i - 1] || c[i + 1] || c[i - W] || c[i + W])) bgm[i] = 1; }
    // Fonda qalan xırda ləkələri at
    const obj = new Uint8Array(N), s2 = new Uint8Array(N); for (let i = 0; i < N; i++) obj[i] = bgm[i] ? 0 : 1;
    for (let i = 0; i < N; i++) if (obj[i] && !s2[i]) { const r = spread([i], obj, s2); if (r.length < N * .0006) for (const j of r) bgm[j] = 1; }
    for (let i = 0; i < N; i++) m[i] = bgm[i] ? 0 : 1;
    draw();
  }
  function wand(i) {
    const T = Math.max(14, tol() * 1.4), can = new Uint8Array(N), c = [px[i * 4], px[i * 4 + 1], px[i * 4 + 2]];
    for (let j = 0; j < N; j++) can[j] = m[j] && Math.hypot(px[j * 4] - c[0], px[j * 4 + 1] - c[1], px[j * 4 + 2] - c[2]) < T ? 1 : 0;
    for (const j of spread([i], can, new Uint8Array(N))) m[j] = 0; draw();
  }
  function draw(x0 = 0, y0 = 0, x1 = W, y1 = H) {
    x0 = Math.max(0, x0 | 0); y0 = Math.max(0, y0 | 0); x1 = Math.min(W, Math.ceil(x1)); y1 = Math.min(H, Math.ceil(y1)); if (x1 <= x0 || y1 <= y0) return;
    const o = g.createImageData(x1 - x0, y1 - y0), D = o.data; let k = 0;
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++, k += 4) {
      const i = y * W + x; let s = 0;
      for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) s += m[Math.min(H - 1, Math.max(0, y + b)) * W + Math.min(W - 1, Math.max(0, x + a))];
      D[k] = px[i * 4]; D[k + 1] = px[i * 4 + 1]; D[k + 2] = px[i * 4 + 2];
      D[k + 3] = px[i * 4 + 3] * Math.min(1, Math.max(0, (s / 9 - .4) / .55));
    }
    g.putImageData(o, x0, y0);
  }
  const push = () => { hist.push(m.slice()); if (hist.length > 12) hist.shift(); };
  const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height, W / r.width]; };
  let last = null;
  function dab(x, y, R, v) { for (let b = Math.max(0, y - R | 0); b < Math.min(H, y + R); b++) for (let a = Math.max(0, x - R | 0); a < Math.min(W, x + R); a++) if ((a - x) ** 2 + (b - y) ** 2 < R * R) m[b * W + a] = v; }
  function stroke(e) {
    const [x, y, s] = at(e), R = +$('#cutSize').value * s / 2, v = $('[name=tool]:checked').value === 'keep' ? 1 : 0, [a, b] = last || [x, y];
    const n = Math.max(1, Math.ceil(Math.hypot(x - a, y - b) / (R / 2))); for (let i = 0; i <= n; i++) dab(a + (x - a) * i / n, b + (y - b) * i / n, R, v);
    draw(Math.min(a, x) - R - 2, Math.min(b, y) - R - 2, Math.max(a, x) + R + 2, Math.max(b, y) + R + 2); last = [x, y];
  }
  cv.onpointerdown = e => {
    e.preventDefault(); push();
    if ($('[name=tool]:checked').value === 'wand') {
      const [x, y] = at(e); wand(Math.min(H - 1, y | 0) * W + Math.min(W - 1, x | 0)); return;
    }
    try { cv.setPointerCapture(e.pointerId); } catch {} last = null; cv.onpointermove = stroke; stroke(e);
  };
  cv.onpointerup = cv.onpointercancel = () => { cv.onpointermove = null; last = null; };
  $('#cutTol').onchange = () => { push(); auto(); };
  auto(); dialog.showModal();
  return new Promise(done => {
    const end = v => { dialog.onclose = null; dialog.close(); dialog.innerHTML = ''; done(v); };
    dialog.onclose = () => end(null);
    dialog.onclick = e => {
      const c = e.target.closest('[data-c]')?.dataset.c;
      if (c === 'no') end(null);
      if (c === 'undo' && hist.length) { m = hist.pop(); draw(); }
      if (c === 'reset') { push(); auto(); }
      if (c === 'ok') {
        let a = W, b = H, x1 = 0, y1 = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y * W + x]) { if (x < a) a = x; if (x > x1) x1 = x; if (y < b) b = y; if (y > y1) y1 = y; }
        if (x1 < a) return; const p = Math.round(Math.max(x1 - a, y1 - b) * .06), w = x1 - a + 1 + 2 * p, h = y1 - b + 1 + 2 * p, o = document.createElement('canvas'); o.width = w; o.height = h;
        o.getContext('2d').drawImage(cv, a, b, x1 - a + 1, y1 - b + 1, p, p, x1 - a + 1, y1 - b + 1); o.toBlob(end, 'image/png');
      }
    };
  });
}
