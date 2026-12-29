// Süni zəka modelləri brauzerin içində, ayrıca axında işləyir. Şəkil heç yerə göndərilmir.
import * as ort from './ort.wasm.min.mjs';
const SIZE = {'dep-0': 22000000, 'dep-1': 4318678, 'run-0': 3798999, 'seg-0': 22000000, 'seg-1': 5537727};
let got = 0; const all = Object.values(SIZE).reduce((a, b) => a + b, 0);
async function part(name) {
  let keep = null; try { keep = await caches.open('ziba-ai-1'); } catch {}
  const url = new URL(`./${name}.bin`, import.meta.url).href; let r = await keep?.match(url).catch(() => null);
  if (r) { got += SIZE[name]; postMessage({ got: got / all }); return r.blob(); }
  r = await fetch(url); if (!r.ok) throw Error(`${name}: ${r.status}`);
  const rd = r.body.getReader(), out = []; for (;;) { const { done, value } = await rd.read(); if (done) break; out.push(value); got += value.length; postMessage({ got: got / all }); }
  const b = new Blob(out); if (b.size !== SIZE[name]) throw Error(`${name}: yarımçıq`); keep?.put(url, new Response(b)).catch(() => {}); return b;
}
const file = async (n, k) => { const p = []; for (let i = 0; i < k; i++) p.push(await part(`${n}-${i}`)); return new Response(new Blob(p).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); };
const N = n => Object.keys(SIZE).filter(k => k.startsWith(n + '-')).length;
let ready;
const init = () => ready ||= (async () => {
  ort.env.wasm.numThreads = 1; ort.env.logLevel = 'error'; ort.env.wasm.wasmPaths = new URL('./', import.meta.url).href;
  ort.env.wasm.wasmBinary = await file('run', N('run'));
  const s = {}; for (const n of ['seg', 'dep']) s[n] = await ort.InferenceSession.create(new Uint8Array(await file(n, N(n))), { executionProviders: ['wasm'] });
  return s;
})().catch(e => { ready = null; got = 0; throw e; });
onmessage = async ({ data: { id, net, px, side } }) => {
  try {
    const s = (await init())[net], n = side * side, x = new Float32Array(n * 3), M = [.485, .456, .406], D = [.229, .224, .225]; let top = 255;
    if (net === 'seg') { top = 1; for (let i = 0; i < n * 4; i++) if (i % 4 < 3 && px[i] > top) top = px[i]; }
    for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) x[c * n + i] = (px[i * 4 + c] / top - M[c]) / D[c];
    const r = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, side, side]) }), y = Float32Array.from(r[s.outputNames[0]].data.subarray(0, n)); postMessage({ id, y }, [y.buffer]);
  } catch (e) { postMessage({ id, err: String(e?.message || e) }); }
};
