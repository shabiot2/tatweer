/* يعمل بدون إنترنت بعد أول فتحة: الصفحة أولًا، ثم حزم صوت الصف المختار واحدة واحدة مع نسبة التقدّم */
(() => {
  try { localStorage.removeItem('natoot-code'); } catch { /* بلا تخزين */ }
  if (!('serviceWorker' in navigator) || !window.caches) return;
  const digits = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]); let el, timer, turn = 0;
  const show = (t, ms) => { if (!el) { el = document.createElement('p'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); } el.textContent = t; el.hidden = false; clearTimeout(timer); if (ms) timer = setTimeout(() => { el.hidden = true; }, ms); };
  /* عند نزول إصدار جديد نعيد فتح الصفحة الرئيسية وحدها، ولا نقطع طفلًا يحل */
  let had = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !document.querySelector('#home').hidden) location.reload(); had = true; });
  const mine = (f, g) => g === 6 ? !/^(n\d|ks\d|k[1-5]_)/.test(f) : /^(n|ks)\d/.test(f) || f.startsWith('k' + g + '_') || /^c[01]-/.test(f);
  const run = async g => {
    const me = ++turn; await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready; if (!g) return;
    const c = await caches.open('natoot-audio'), all = Object.keys(VOX), files = all.filter(f => mine(f, g)).map(f => `v/${f}.mp3`), name = r => 'v/' + new URL(r.url).pathname.split('/').pop(), have = new Set();
    for (const r of await c.keys()) { const x = name(r); if (!all.includes(x.slice(2, -4))) await c.delete(r); else if (files.includes(x)) have.add(x); }
    const need = files.filter(f => !have.has(f)); let n = have.size; if (!need.length) return;
    for (const f of need) {
      if (me !== turn) return; show(`جارٍ التحميل ليعمل بدون إنترنت: ${digits(Math.round(n / files.length * 100))}٪`);
      let ok = false;
      for (let i = 0; i < 3 && !ok; i++) try { const r = await fetch(f); if (r.ok) { if (!await c.match(f)) await c.put(f, r); ok = true; } } catch { await new Promise(z => setTimeout(z, 1500 * (i + 1))); }
      if (!ok) return show('توقف التحميل. افتح التطبيق مرة ثانية مع الإنترنت ليكمل.', 8000);
      n++;
    }
    if (me === turn) show('جاهز! صار يعمل بدون إنترنت', 8000);
  }, go = g => run(g).catch(() => {});
  document.addEventListener('grade', e => go(e.detail));
  addEventListener('load', () => { let g = 0; try { const s = JSON.parse(localStorage.getItem('qafila1') || '{}'); g = s.gr || (Object.keys(s.ex || {}).length || Object.keys(s.sk || {}).length ? 6 : 0); } catch { /* */ } go(g); });
})();
