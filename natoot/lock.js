/* بوابة التطبيق: تسأل عن الاشتراك من الإنترنت في كل فتحة، ومحتوى التطبيق مشفّر (app.enc) ولا يُفك إلا لجهاز مفعّل */
{
  const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), LS = 'natoot-code';
  const SELF = 'access.json', SPARE = 'https://cdn.jsdelivr.net/gh/shabiot2/tatweer@natoot-access/access.json';
  let code = ''; try { code = localStorage.getItem(LS) || ''; } catch { /* بلا تخزين */ }
  const keep = c => { code = c; try { localStorage.setItem(LS, c); } catch { /* */ } };
  if (!/^\d{12}$/.test(code)) keep(KIT.code());
  let me = null, now = Date.now(), okAt = 0, live = false, shown = '', timer = 0;
  const get = async (u, ms) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { const r = await fetch(`${u}?t=${Date.now()}`, { cache: 'no-store', signal: c.signal }); if (!r.ok) throw r.status; const d = Date.parse(r.headers.get('Date') || ''); now = d || Date.now(); return await r.json(); } finally { clearTimeout(t); } };
  const access = async () => { try { return await get(SELF, 7000); } catch { return get(SPARE, 9000); } };
  const check = async () => {
    let a; try { a = await access(); } catch { return { s: 'net' }; }
    if (!a.on) return { s: 'off', a };
    me = me && me.code === code ? me : { code, ...await KIT.device(code) };
    const e = a.k[me.id]; if (!e) return { s: 'new', a }; if (e.x && e.x < KIT.day(now)) return { s: 'end', a, x: e.x };
    try { return { s: 'ok', a, x: e.x, raw: await KIT.open(me.k, KIT.un(e.w), `${me.id}|${e.x}`) }; } catch { return { s: 'new', a }; }
  };
  const ios = /iPad|iPhone/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const copy = (b, t) => { const done = () => { const o = b.textContent; b.textContent = 'تم النسخ'; setTimeout(() => { b.textContent = o; }, 1500); }; navigator.clipboard && navigator.clipboard.writeText(t).then(done).catch(() => {}); };
  const draw = r => {
    const p = (r.a && r.a.pay) || {}, n = KIT.show(code), wa = KIT.clean(p.wa), id = r.s + JSON.stringify(p) + code + (r.x || ''); if (id === shown) return; shown = id;
    const T = { net: ['التطبيق يحتاج إنترنت', 'اتصل بالإنترنت ثم حاول مرة ثانية.'], off: ['التطبيق متوقف مؤقتًا', (r.a && r.a.msg) || 'نعود قريبًا إن شاء الله.'], new: ['افتح الرحلة كاملة', 'رياضيات الابتدائي من الأول إلى السادس، ونطّوط يشرح كل خطأ بالصوت والرسم.'], end: ['انتهى الاشتراك', `انتهى يوم ${r.x ? KIT.nice(r.x) : ''}. جدّده، وتقدّم طفلك محفوظ كما هو.`] }[r.s];
    const txt = encodeURIComponent(`السلام عليكم، حوّلت قيمة اشتراك «قافلة الأرقام»${r.s === 'end' ? ' (تجديد)' : ''}.\nرقم الجهاز: ${n}\nرابط التفعيل لصاحب التطبيق: ${new URL('admin/', location.href.split('#')[0])}#${code}`);
    $('#card').innerHTML = `<h1>${T[0]}</h1><p>${esc(T[1])}</p>` + (r.s === 'net' ? '<button type="button" class="b" id="re">حاول مرة ثانية</button>' : r.s === 'off' ? '<button type="button" class="b w" id="re">تحقّق الآن</button>' :
      (p.price ? `<div class="pr">${esc(KIT.ar(p.price))}</div>` : '') +
      (ios && navigator.standalone === false ? '<p class="tip">على الآيباد والآيفون: أضف التطبيق إلى الشاشة الرئيسية أولًا من زر المشاركة، ثم افتحه من هناك وأرسل رقمه.</p>' : '') +
      `<ol>${p.iban ? `<li><b>حوّل القيمة</b><span>${esc([p.bank, p.name].filter(Boolean).join('، '))}</span><span class="ib"><bdi>${esc(p.iban)}</bdi><button type="button" class="c" data-c="${esc(p.iban)}">نسخ</button></span></li>` : ''}<li><b>أرسل رقم هذا الجهاز${p.iban ? ' مع الإيصال' : ''}</b><span class="ib"><bdi class="n">${KIT.ar(n)}</bdi><button type="button" class="c" data-c="${n}">نسخ</button></span>${wa ? `<a class="b g" href="https://wa.me/${wa}?text=${txt}" target="_blank" rel="noopener">إرسال بالواتساب</a>` : ''}</li><li><b>يُفتح التطبيق لوحده</b><span>بعد التفعيل بدقيقة تقريبًا، ولا تحتاج إلى كتابة شيء.</span></li></ol>
      <form id="f"><label for="cd">عندك رمز تفعيل؟ اكتبه هنا</label><div><input id="cd" inputmode="numeric" autocomplete="off" maxlength="17" placeholder="٠٠٠٠-٠٠٠٠-٠٠٠٠"><button class="b">فتح</button></div><p id="er" role="alert"></p></form>`);
    const re = $('#re'); if (re) re.onclick = () => { re.disabled = true; shown = ''; go(); };
    document.querySelectorAll('[data-c]').forEach(b => { b.onclick = () => copy(b, b.dataset.c); });
    const f = $('#f'); if (f) f.onsubmit = async e => { e.preventDefault(); const c = KIT.clean($('#cd').value), er = $('#er'); if (c.length !== 12) { er.textContent = 'الرمز ١٢ رقمًا. راجعه مرة ثانية.'; return; } er.textContent = 'لحظة…'; const old = code; keep(c); const r2 = await check(); if (r2.s === 'ok') return run(r2); keep(old); er.textContent = r2.s === 'net' ? 'لا يوجد اتصال بالإنترنت.' : r2.s === 'end' ? 'هذا الرمز انتهى اشتراكه.' : 'الرمز غير مفعّل.'; };
  };
  const run = async r => {
    clearTimeout(timer); okAt = Date.now(); live = true;
    const p = JSON.parse(KIT.td.decode(await KIT.open(await KIT.key(r.raw), new Uint8Array(await (await fetch('app.enc')).arrayBuffer()))));
    $('#lockcss').remove(); const st = document.createElement('style'); st.textContent = p.css; document.head.append(st); document.body.innerHTML = p.html;
    for (const t of p.js) { const s = document.createElement('script'); s.textContent = t; document.body.append(s); }
    if (r.x) { const d = KIT.left(r.x, now); if (d <= 7) { const t = document.createElement('p'); t.className = 'toast'; t.textContent = d < 1 ? 'اليوم آخر يوم في الاشتراك' : `باقي على انتهاء الاشتراك: ${KIT.ar(d)} ${d > 2 && d < 11 ? 'أيام' : 'يوم'}`; document.body.append(t); setTimeout(() => t.remove(), 9000); } }
  };
  /* أثناء الاستخدام: فحص كل ١٠ دقائق وعند الرجوع للتطبيق. انقطاع النت وحده لا يقفل إلا بعد ساعة */
  const watch = async () => { const r = await check(); if (r.s === 'ok') okAt = Date.now(); else if (r.s !== 'net' || Date.now() - okAt > 36e5) location.reload(); };
  const go = async () => { clearTimeout(timer); const r = await check(); if (r.s === 'ok') { try { return await run(r); } catch { live = false; r.s = 'net'; } } draw(r); timer = setTimeout(go, document.hidden ? 120000 : 25000); };
  setInterval(() => { if (live && !document.hidden) watch(); }, 6e5);
  document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (live) { if (Date.now() - okAt > 12e4) watch(); } else go(); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  go();
}
