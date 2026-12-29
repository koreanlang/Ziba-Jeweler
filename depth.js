// Dərinlik xəritəsi olan şəkli 3D kimi tərpədir: baxış bucağı dəyişəndə yaxın hissələr fondan çox sürüşür.
const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;varying vec2 v;uniform sampler2D c,d;uniform vec2 o;
void main(){vec2 u=(v-.5)*.93+.5;float h=1.,s=1./28.;vec2 q=u;
 for(int i=0;i<28;i++){q=u+o*(h-.45);if(texture2D(d,q).r>=h)break;h-=s;}
 float a=h,b=min(1.,h+s);for(int i=0;i<4;i++){float m=(a+b)*.5;vec2 r=u+o*(m-.45);if(texture2D(d,r).r>=m){a=m;q=r;}else b=m;}
 gl_FragColor=texture2D(c,clamp(q,0.,1.));}`;
const pool = new Map(), MAX = 4, calm = matchMedia('(prefers-reduced-motion:reduce)');
const pic = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
let mx = 0, my = 0, moved = -1e9, running = false;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; moved = performance.now(); }, { passive: true });

async function make(img, key) {
  const it = { cv: document.createElement('canvas'), ready: false, x: 0, y: 0 }; pool.set(key, it);
  if (pool.size > MAX) for (const [k, v] of pool) if (k !== key && !v.cv.isConnected) { v.gl?.getExtension('WEBGL_lose_context')?.loseContext(); pool.delete(k); break; }
  try {
    const [a, b] = await Promise.all([pic(img.src), pic(img.dataset.depth)]), g = it.cv.getContext('webgl', { antialias: false, alpha: false }); if (!g) throw 0;
    const k = Math.min(1, 1100 / Math.max(a.naturalWidth, a.naturalHeight)); it.cv.width = a.naturalWidth * k; it.cv.height = a.naturalHeight * k; it.gl = g;
    const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(h)); g.attachShader(p, h); }
    g.linkProgram(p); g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    const l = g.getAttribLocation(p, 'p'); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
    [a, b].forEach((im, i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, g.createTexture()); for (const [q, w] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, q, w); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im); g.uniform1i(g.getUniformLocation(p, i ? 'd' : 'c'), i); });
    it.o = g.getUniformLocation(p, 'o'); it.asp = it.cv.width / it.cv.height; it.ready = true; draw(it, performance.now()); it.cv.style.visibility = '';
  } catch (e) { console.warn('3D şəkil açılmadı', e); it.bad = true; it.cv.remove(); }
}
function draw(it, t) {
  const live = t - moved < 1600, tx = live ? mx : calm.matches ? 0 : Math.sin(t / 1700), ty = live ? my : calm.matches ? 0 : Math.cos(t / 2300) * .6;
  it.x += (tx - it.x) * .07; it.y += (ty - it.y) * .07;
  it.gl.viewport(0, 0, it.cv.width, it.cv.height); it.gl.uniform2f(it.o, -it.x * .05, -it.y * .05 * it.asp); it.gl.drawArrays(it.gl.TRIANGLES, 0, 3);
}
function loop(t) {
  let any = false;
  for (const it of pool.values()) if (it.cv.isConnected && !it.bad) { any = true; if (it.ready && !document.hidden) { const r = it.cv.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth) draw(it, t); } }
  if (any) requestAnimationFrame(loop); else running = false;
}
// Səhifə yenidən çəkiləndə eyni kətan yeni yerinə keçir, şəkil təzədən yüklənmir
export function scan() {
  const want = [...document.querySelectorAll('.sl.on img[data-depth],.bi img[data-depth],.book>.pg img[data-depth]')].slice(0, MAX);
  for (const im of want) {
    const key = (im.closest('.show') ? 'h' : im.closest('.bi') ? 'v' : 'b') + im.dataset.depth; if (!pool.has(key)) make(im, key);
    const it = pool.get(key); if (it.bad || it.cv.parentElement === im.parentElement) continue;
    it.cv.className = 'd3'; it.cv.setAttribute('aria-hidden', 'true'); if (!it.ready) it.cv.style.visibility = 'hidden'; im.after(it.cv);
  }
  if (!running && want.length) { running = true; requestAnimationFrame(loop); }
}
let due = 0; new MutationObserver(() => { if (!due) due = setTimeout(() => { due = 0; scan(); }, 30); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
