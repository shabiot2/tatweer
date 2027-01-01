/* يعمل بدون إنترنت بعد أول فتحة: الصفحة أولًا، ثم حزم الصوت واحدة واحدة مع نسبة التقدّم */
(() => {
  if (!('serviceWorker' in navigator) || !window.caches) return;
  const digits = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]); let el, timer;
  const show = (t, ms) => { if (!el) { el = document.createElement('p'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); } el.textContent = t; el.hidden = false; clearTimeout(timer); if (ms) timer = setTimeout(() => { el.hidden = true; }, ms); };
  /* عند نزول إصدار جديد نعيد فتح الصفحة الرئيسية وحدها، ولا نقطع طفلًا يحل */
  let had = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !document.querySelector('#home').hidden) location.reload(); had = true; });
  const run = async () => {
    await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready;
    const c = await caches.open('natoot-audio'), files = Object.keys(VOX).map(f => `v/${f}.mp3`), name = r => 'v/' + new URL(r.url).pathname.split('/').pop(), have = new Set();
    for (const r of await c.keys()) files.includes(name(r)) ? have.add(name(r)) : await c.delete(r);
    const need = files.filter(f => !have.has(f)); let n = have.size; if (!need.length) return;
    for (const f of need) {
      show(`جارٍ التحميل ليعمل بدون إنترنت: ${digits(Math.round(n / files.length * 100))}٪`);
      let ok = false;
      for (let i = 0; i < 3 && !ok; i++) try { const r = await fetch(f); if (r.ok) { if (!await c.match(f)) await c.put(f, r); ok = true; } } catch { await new Promise(z => setTimeout(z, 1500 * (i + 1))); }
      if (!ok) return show('توقف التحميل. افتح التطبيق مرة ثانية مع الإنترنت ليكمل.', 8000);
      n++;
    }
    show('جاهز! صار يعمل بدون إنترنت', 8000);
  };
  addEventListener('load', () => run().catch(() => {}));
})();
