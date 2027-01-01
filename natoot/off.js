/* التطبيق يعمل بالإنترنت: يتأكد من الاتصال في كل فتحة، ويحسب كل جهاز مرة واحدة (رقم فقط، بلا أسماء ولا بيانات)، ويحفظ صوت الصف المختار حتى لا يُحمّل كل مرة */
(() => {
  const SELF = 'access.json', SPARE = 'https://cdn.jsdelivr.net/gh/shabiot2/tatweer@natoot-access/access.json', COUNT = 'https://abacus.jasoncameron.dev/hit/othio-natoot/devices', DEV = 'natoot-dev';
  const read = () => { try { return JSON.parse(localStorage.getItem('qafila1') || 'null'); } catch { return null; } }, was = read();
  try { localStorage.removeItem('natoot-code'); } catch { /* بلا تخزين */ }
  const get = async (u, ms) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { const r = await fetch(u, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: c.signal }); if (!r.ok) throw r.status; return await r.json(); } finally { clearTimeout(t); } };

  /* بلا إنترنت: شاشة تنتظر الاتصال، ثم يكمل الطفل من حيث وقف */
  let wall = null, again = 0, okAt = 0;
  const block = (h, p) => {
    clearTimeout(again); if (!h) { if (wall) { wall.remove(); wall = null; } return; }
    if (!wall) { wall = document.createElement('div'); wall.id = 'net'; wall.setAttribute('role', 'alertdialog'); wall.setAttribute('aria-modal', 'true'); document.body.append(wall); }
    wall.innerHTML = `${ART.mascot('oops')}<h2>${h}</h2><p></p><button type="button" class="btn w big">حاول مرة ثانية</button>`; wall.querySelector('p').textContent = p; wall.querySelector('button').onclick = e => { e.target.disabled = true; check(); }; again = setTimeout(check, 15000);
  };
  const check = async () => {
    const no = () => block('التطبيق يحتاج إنترنت', 'اتصل بالإنترنت، ونكمل الرحلة من حيث وقفت.'); if (navigator.onLine === false) return no();
    let a; try { a = await get(`${SELF}?t=${Date.now()}`, 7000); } catch { try { a = await get(`${SPARE}?t=${Date.now()}`, 9000); } catch { return no(); } }
    if (!a.on) return block('التطبيق متوقف مؤقتًا', a.msg || 'نعود قريبًا إن شاء الله.'); okAt = Date.now(); block();
  };
  addEventListener('online', () => { if (wall) check(); }); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - okAt > 36e5) check(); });

  /* العدّاد: مرة واحدة لكل جهاز عند اختيار الصف. أيقونة الآيباد لها تخزين مستقل عن سفاري، فلا تُحسب مرتين */
  const tally = async () => {
    try { if (localStorage.getItem(DEV)) return; if (navigator.standalone === true && !was) { localStorage.setItem(DEV, '0'); return; } } catch { return; }
    try { await get(COUNT, 9000); localStorage.setItem(DEV, '1'); } catch { /* نعيد المحاولة في الفتحة القادمة */ }
  };

  /* حزم صوت الصف المختار */
  const digits = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]); let el, timer, turn = 0;
  const show = (t, ms) => { if (!el) { el = document.createElement('p'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); } el.textContent = t; el.hidden = false; clearTimeout(timer); if (ms) timer = setTimeout(() => { el.hidden = true; }, ms); };
  const mine = (f, g) => g === 6 ? !/^(n\d|ks\d|k[1-5]_)/.test(f) : /^(n|ks)\d/.test(f) || f.startsWith('k' + g + '_') || /^c[01]-/.test(f);
  const audio = async g => {
    if (!('serviceWorker' in navigator) || !window.caches) return; const me = ++turn; await navigator.serviceWorker.ready;
    const c = await caches.open('natoot-audio'), all = Object.keys(VOX), files = all.filter(f => mine(f, g)).map(f => `v/${f}.mp3`), name = r => 'v/' + new URL(r.url).pathname.split('/').pop(), have = new Set();
    for (const r of await c.keys()) { const x = name(r); if (!all.includes(x.slice(2, -4))) await c.delete(r); else if (files.includes(x)) have.add(x); }
    const need = files.filter(f => !have.has(f)); let n = have.size;
    for (const f of need) { if (me !== turn) return; show(`جارٍ تحميل الصوت: ${digits(Math.round(n / files.length * 100))}٪`); const r = await fetch(f); if (r.ok && !await c.match(f)) await c.put(f, r); n++; }
    if (need.length && me === turn) show('اكتمل تحميل الصوت', 4000);
  }, go = g => { if (!g) return; tally(); audio(g).catch(() => { if (el) el.hidden = true; }); };
  /* عند نزول إصدار جديد نعيد فتح الصفحة الرئيسية وحدها، ولا نقطع طفلًا يحل */
  if ('serviceWorker' in navigator) { let had = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !document.querySelector('#home').hidden) location.reload(); had = true; }); navigator.serviceWorker.register('sw.js').catch(() => {}); }
  document.addEventListener('grade', e => go(e.detail));
  check(); addEventListener('load', () => { const s = was || {}; go(s.gr || (Object.keys(s.ex || {}).length || Object.keys(s.sk || {}).length ? 6 : 0)); });
})();
