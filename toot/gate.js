/* بوابة Othio للتطبيقات: تسأل عن التفعيل من الإنترنت في كل فتحة، وكل رقم جهاز يتفعّل من لوحة Othio.
   قبلها: window.OTHIO_GATE = {app:'toot', name:'توت'} و kit.js */
{
  const G = window.OTHIO_GATE || {}, APP = G.app, LS = `othio-code-${APP}`;
  const SELF = 'access.json', SPARE = `https://cdn.jsdelivr.net/gh/shabiot2/tatweer@${APP}-access/access.json`;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  let code = ''; try { code = localStorage.getItem(LS) || ''; } catch { /* */ }
  if (!/^\d{12}$/.test(code)) { code = KIT.code(); try { localStorage.setItem(LS, code); } catch { /* */ } }
  let me = null, now = Date.now(), timer = 0, shown = '';
  const get = async (u, ms) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { const r = await fetch(`${u}?t=${Date.now()}`, { cache: 'no-store', signal: c.signal }); if (r.status === 404) return null; if (!r.ok) throw r.status; now = Date.parse(r.headers.get('Date') || '') || Date.now(); return await r.json(); } finally { clearTimeout(t); } };
  const access = async () => { try { return await get(SELF, 7000); } catch { return get(SPARE, 9000); } };
  const check = async () => {
    let a; try { a = await access(); } catch { return { s: 'net' }; }
    if (!a) return { s: 'ok' }; /* ما فيه ملف تفعيلات بعد: التطبيق مفتوح */
    if (!a.on) return { s: 'off', a };
    me = me || await KIT.device(code);
    const e = a.k && a.k[me.id]; if (!e || !e.w) return { s: e ? 'end' : 'new', a, x: e && e.x };
    if (e.x && e.x < KIT.day(now)) return { s: 'end', a, x: e.x };
    try { await KIT.open(me.k, KIT.un(e.w), `${me.id}|${e.x}`); return { s: 'ok' }; } catch { return { s: 'new', a }; }
  };
  const box = document.createElement('div'); box.id = 'othio-gate';
  box.innerHTML = '<style>#othio-gate{position:fixed;inset:0;z-index:2147483000;overflow:auto;background:radial-gradient(90% 60% at 50% 0,#0f4a44,#062a30);color:#eafaf7;font:500 17px/1.6 "Baloo Bhaijaan 2",Tahoma,sans-serif;direction:rtl;padding:32px 16px}#og{max-width:520px;margin:auto;background:#0c3b43;border-radius:26px;padding:24px;text-align:center}#og .o{font:800 30px/1 Tahoma,sans-serif;letter-spacing:.12em;color:#35d0bd}#og h1{font-size:26px;margin:12px 0 6px}#og p{margin:0 0 8px}#og .pr{font-size:26px;font-weight:800;background:#35d0bd;color:#04252a;border-radius:16px;padding:8px;margin:12px 0}#og ol{text-align:right;padding-right:22px;margin:12px 0}#og li{margin:10px 0}#og bdi{direction:ltr;background:#082f36;border-radius:10px;padding:4px 10px;font-weight:800;display:inline-block;margin:4px 0}#og .n{font-size:24px;letter-spacing:.06em}#og button,#og a.b{font:inherit;font-weight:700;min-height:44px;border:0;border-radius:12px;padding:6px 16px;background:#1b5660;color:#eafaf7;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;margin:4px}#og a.b{background:#35d0bd;color:#04252a}#og small{display:block;opacity:.6;margin-top:14px}</style><div id="og"><div class="o">OTHIO</div><p>لحظة…</p></div>';
  const mount = () => { if (!box.isConnected) document.body.appendChild(box); };
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  const copy = (b, t) => navigator.clipboard && navigator.clipboard.writeText(t).then(() => { const o = b.textContent; b.textContent = 'تم النسخ'; setTimeout(() => { b.textContent = o; }, 1500); }).catch(() => {});
  const draw = r => {
    const p = (r.a && r.a.pay) || {}, n = KIT.show(code), wa = KIT.clean(p.wa), id = r.s + JSON.stringify(p) + (r.x || ''); if (id === shown) return; shown = id;
    const T = { net: ['التطبيق يحتاج إنترنت', 'اتصل بالإنترنت ثم حاول مرة ثانية.'], off: ['التطبيق متوقف مؤقتًا', (r.a && r.a.msg) || 'نعود قريبًا إن شاء الله.'], new: [`فعّل ${G.name || 'التطبيق'}`, 'شراء مرة وحدة، ويشتغل على هذا الجهاز فقط.'], end: ['التفعيل متوقف', 'تواصل مع صاحب التطبيق.'] }[r.s];
    const admin = new URL(`../natoot/admin/#${code}&app=${APP}`, location.href.split('#')[0]);
    const txt = encodeURIComponent(`السلام عليكم، حوّلت قيمة «${G.name || APP}».\nرقم الجهاز: ${n}\nرابط التفعيل لصاحب التطبيق: ${admin}`);
    box.querySelector('#og').innerHTML = `<div class="o">OTHIO</div><h1>${esc(T[0])}</h1><p>${esc(T[1])}</p>` + (r.s === 'net' || r.s === 'off' ? '<button type="button" id="ogr">حاول مرة ثانية</button>' :
      (p.price ? `<div class="pr">${esc(KIT.ar(p.price))}</div>` : '') +
      `<ol>${p.iban ? `<li>حوّل القيمة: ${esc([p.bank, p.name].filter(Boolean).join('، '))}<br><bdi>${esc(p.iban)}</bdi> <button type="button" data-c="${esc(p.iban)}">نسخ</button></li>` : ''}<li>أرسل رقم هذا الجهاز${p.iban ? ' مع الإيصال' : ''}:<br><bdi class="n">${n}</bdi> <button type="button" data-c="${n}">نسخ</button>${wa ? `<br><a class="b" href="https://wa.me/${wa}?text=${txt}" target="_blank" rel="noopener">إرسال بالواتساب</a>` : ''}</li><li>يفتح التطبيق لحاله بعد التفعيل بدقيقة تقريبًا.</li></ol>`) + '<small>© Othio · جميع الحقوق محفوظة</small>';
    const re = box.querySelector('#ogr'); if (re) re.onclick = () => { shown = ''; go(); };
    box.querySelectorAll('[data-c]').forEach(b => { b.onclick = () => copy(b, b.dataset.c); });
  };
  const go = async () => { clearTimeout(timer); const r = await check(); if (r.s === 'ok') { box.remove(); return; } mount(); draw(r); timer = setTimeout(go, document.hidden ? 120000 : 25000); };
  /* أثناء الاستخدام: فحص كل ١٠ دقائق، وانقطاع النت وحده ما يقفل */
  setInterval(async () => { if (box.isConnected || document.hidden) return; const r = await check(); if (r.s !== 'ok' && r.s !== 'net') go(); }, 6e5);
  go();
}
