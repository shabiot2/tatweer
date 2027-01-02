/* لوحة التحكم: تقرأ وتحفظ ملفين في المستودع. vault.json مشفّر بكلمة المرور (الأسماء والأرقام ومفتاح المحتوى)، وaccess.json منشور (بصمات الأجهزة وتواريخها فقط) */
{
  const $ = s => document.querySelector(s), LS = 'othio-admin', REPO = 'https://api.github.com/repos/shabiot2/tatweer/';
  /* كل تطبيقات Othio من لوحة وحدة: لكل تطبيق ملف تفعيلات منشور وخزنة مشفّرة بنفس كلمة المرور */
  const APPS = { toot: ['توت', 'toot/', 'toot-access'], tv: ['Othio TV', 'tv/', 'tv-access'] };
  let app = 'toot'; try { if (APPS[localStorage.getItem('othio-admin-app')]) app = localStorage.getItem('othio-admin-app'); } catch { /* */ }
  let DIR = APPS[app][1], BR = APPS[app][2], lastPay = {};
  const DUR = [['شهر', 1], ['٣ شهور', 3], ['٦ شهور', 6], ['سنة', 12], ['دائم', 0]];
  let key = null, tok = '', V = null, dur = 1, busy = false, tm = 0;
  const say = (t, bad) => { const e = $('#say'); e.textContent = t; e.className = bad ? 'bad' : ''; e.hidden = false; clearTimeout(tm); tm = setTimeout(() => { e.hidden = true; }, bad ? 9000 : 5000); };
  const api = async (m, p, b) => { const r = await fetch(REPO + p, { method: m, cache: 'no-store', headers: { Authorization: `Bearer ${tok}`, Accept: 'application/vnd.github+json' }, body: b ? JSON.stringify(b) : undefined }); if (!r.ok) { const e = new Error(r.status); e.code = r.status; throw e; } return r.json(); };
  const why = e => e.code === 401 ? 'رمز GitHub انتهى أو غير صحيح. فك الربط واعمل رمز جديد.' : e.code === 403 || e.code === 404 ? 'الرمز ما له صلاحية على tatweer. تأكد من Contents: Read and write.' : e.code ? `ما انحفظ (${e.code}). جرّب مرة ثانية.` : 'ما فيه اتصال مع GitHub. واي فاي البيت يحجبه، جرّب من بيانات الجوال.';
  const read = async at => { let f; try { f = await api('GET', `contents/${DIR}admin/vault.json?ref=${at}`); } catch (e) { if (e.code !== 404) throw e; /* تطبيق جديد: خزنة فاضية بمفتاح جديد */ return { on: 1, msg: '', pay: { ...lastPay }, people: [], K: KIT.b64(crypto.getRandomValues(new Uint8Array(32))) }; } const o = JSON.parse(KIT.td.decode(KIT.un(f.content.replace(/\s/g, '')))), v = JSON.parse(KIT.td.decode(await KIT.open(key, KIT.un(o.d), 'vault'))); if (v.pay && v.pay.price !== undefined) lastPay = v.pay; return v; };
  const head = async () => (await api('GET', 'git/ref/heads/main')).object.sha;
  const plus = (from, n) => { const [y, m, d] = from.split('-').map(Number), t = new Date(Date.UTC(y, m - 1 + n, 1)), last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate(); t.setUTCDate(Math.min(d, last)); return t.toISOString().slice(0, 10); };
  /* نسخة الجهاز من مفتاح المحتوى، مربوطة بتاريخ الانتهاء */
  const stamp = async p => { const d = await KIT.device(p.c); p.id = d.id; p.w = KIT.b64(await KIT.seal(d.k, KIT.un(V.K), `${d.id}|${p.x}`)); };
  const live = p => !p.off && (!p.x || p.x >= KIT.day());
  const save = async (fn, ok) => {
    if (busy) return; busy = true; document.querySelectorAll('#ui button').forEach(b => { b.disabled = true; }); say('جاري الحفظ…');
    try {
      const sha = await head(); V = await read(sha); await fn(V);
      const A = { on: V.on, msg: V.msg || '', pay: V.pay, k: {} }; if (V.on) for (const p of V.people) if (live(p)) A.k[p.id] = { w: p.w, x: p.x }; else if (!p.off) A.k[p.id] = { w: '', x: p.x };
      const vault = JSON.stringify({ d: KIT.b64(await KIT.seal(key, KIT.te.encode(JSON.stringify(V)), 'vault')) });
      const base = await api('GET', `git/commits/${sha}`), tree = await api('POST', 'git/trees', { base_tree: base.tree.sha, tree: [['access.json', JSON.stringify(A)], ['admin/vault.json', vault]].map(([p, content]) => ({ path: DIR + p, mode: '100644', type: 'blob', content })) });
      const who = { name: 'Othio', email: 'shabiot2@users.noreply.github.com' }, c = await api('POST', 'git/commits', { message: 'تحديث الاشتراكات', tree: tree.sha, parents: [sha], author: who, committer: who });
      await api('PATCH', 'git/refs/heads/main', { sha: c.sha }); await api('PATCH', 'git/refs/heads/gh-pages', { sha: c.sha });
      /* نسخة صغيرة من التفعيلات في فرع مستقل، يقرؤها التطبيق إذا كان الموقع محجوبًا على شبكة المشترك */
      let par = []; try { par = [(await api('GET', `git/ref/heads/${BR}`)).object.sha]; } catch (e) { if (e.code !== 404) throw e; }
      const t2 = await api('POST', 'git/trees', { tree: [{ path: 'access.json', mode: '100644', type: 'blob', content: JSON.stringify(A) }] }), c2 = await api('POST', 'git/commits', { message: 'تحديث الاشتراكات', tree: t2.sha, parents: par, author: who, committer: who });
      if (par.length) await api('PATCH', `git/refs/heads/${BR}`, { sha: c2.sha }); else await api('POST', 'git/refs', { ref: `refs/heads/${BR}`, sha: c2.sha });
      setTimeout(() => { fetch(`https://purge.jsdelivr.net/gh/shabiot2/tatweer@${BR}/access.json`, { mode: 'no-cors' }).catch(() => {}); }, 1500);
      say(ok || 'انحفظ. يوصل للأجهزة خلال دقيقة تقريبًا.');
    } catch (e) { say(e.msg || why(e), true); try { V = await read(await head()); } catch { /* نبقى على آخر نسخة */ } }
    busy = false; draw(); document.querySelectorAll('#ui button').forEach(b => { b.disabled = false; });
  };
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
  const find = (v, c) => v.people.find(p => p.c === c);
  const draw = () => {
    $('#ap').textContent = ''; Object.entries(APPS).forEach(([k, a]) => { const x = el('button', '', a[0]); x.type = 'button'; x.setAttribute('aria-pressed', k === app); x.onclick = () => pick(k); $('#ap').append(x); });
    $('#st').textContent = (V.on ? 'شغّال: ' : 'موقوف عن الكل: ') + APPS[app][0]; $('#sm').textContent = V.on ? 'المفعّلون يدخلون عادي.' : 'ما يفتح عند أحد، والاشتراكات محفوظة.'; const b = $('#all'); b.textContent = V.on ? 'أوقف الكل' : 'شغّل الكل'; b.className = V.on ? 'off' : 'on';
    const n = V.people.filter(live).length; $('#pc').textContent = `المشتركون: ${KIT.ar(n)} مفعّل من ${KIT.ar(V.people.length)}`; const L = $('#pl'); L.textContent = '';
    if (!V.people.length) L.append(el('p', 'm', 'ما فيه مشتركين. أول ما يوصلك رقم جهاز فعّله من فوق.'));
    [...V.people].sort((a, c) => (live(c) - live(a)) || (a.x || '9').localeCompare(c.x || '9')).forEach(p => {
      const d = el('div', 'p'), r = el('div', 'r'), ok = live(p), lf = p.x ? KIT.left(p.x, Date.now()) : 0; r.append(el('b', '', p.n || 'بدون اسم'), el('span', 'tag' + (ok ? '' : ' x'), p.off ? 'موقوف' : ok ? 'مفعّل' : 'منتهي'));
      const i = el('p', 'm'), num = el('bdi', '', KIT.show(p.c)); i.append(num, ` · ${!p.x ? 'دائم' : `ينتهي ${KIT.nice(p.x)}${ok ? ` (باقي ${KIT.ar(lf)} يوم)` : ''}`}`);
      const c = el('div', 'ch'), bt = (t, f, k) => { const x = el('button', k || '', t); x.type = 'button'; x.onclick = f; c.append(x); return x; };
      if (p.x) bt('مدّد شهر', () => save(async v => { const q = find(v, p.c); q.x = plus(q.x > KIT.day() ? q.x : KIT.day(), 1); await stamp(q); }, `تمدّد اشتراك ${p.n || 'المشترك'} شهر.`));
      bt(p.off ? 'شغّله' : 'أوقفه', () => save(v => { const q = find(v, p.c); q.off = p.off ? 0 : 1; }, p.off ? 'رجع يشتغل خلال دقيقة تقريبًا.' : 'توقّف عنه خلال دقيقة تقريبًا.'));
      bt('انسخ الرقم', () => navigator.clipboard.writeText(KIT.show(p.c)).then(() => say('تم النسخ')).catch(() => say('انسخه يدويًا: ' + KIT.show(p.c))));
      const del = bt('احذفه', () => { if (!del.dataset.s) { del.dataset.s = 1; del.textContent = 'متأكد؟ اضغط مرة ثانية'; setTimeout(() => { if (del.isConnected) { delete del.dataset.s; del.textContent = 'احذفه'; } }, 4000); return; } save(v => { v.people = v.people.filter(q => q.c !== p.c); }, 'انحذف.'); }, 'red');
      d.append(r, i, c); L.append(d);
    });
    for (const k of ['price', 'bank', 'name', 'iban', 'wa']) if (document.activeElement !== $('#f_' + k)) $('#f_' + k).value = V.pay[k] || ''; $('#f_msg').value = V.msg || '';
  };
  const chips = () => { $('#du').textContent = ''; DUR.forEach(([t, m]) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', dur === m); b.onclick = () => { dur = m; chips(); }; $('#du').append(b); }); };
  const pick = async k => { if (busy || !APPS[k]) return; app = k; DIR = APPS[k][1]; BR = APPS[k][2]; try { localStorage.setItem('othio-admin-app', k); } catch { /* */ } try { V = await read(await head()); draw(); } catch (e) { say(why(e), true); } };
  const fill = async () => { const m = /app=(\w+)/.exec(location.hash); if (m && APPS[m[1]] && m[1] !== app) await pick(m[1]); const c = KIT.clean(location.hash.replace(/app=\w+/, '')).slice(0, 12); if (c.length === 12) { $('#cd').value = KIT.show(c); history.replaceState(null, '', location.pathname); const p = V && find(V, c); if (p) { $('#nm').value = p.n || ''; say(`هذا الرقم مسجّل باسم ${p.n || 'مشترك'}. التفعيل يجدّد مدته.`); } } };
  const enter = async () => { $('#in').hidden = true; if (!tok) { $('#tk').hidden = false; return; } $('#tk').hidden = true; try { V = await read(await head()); } catch (e) { say(why(e), true); $('#tk').hidden = e.code !== 401; $('#in').hidden = e.code === 401; return; } $('#sub').textContent = 'كل تعديل يوصل للأجهزة خلال دقيقة تقريبًا'; $('#ui').hidden = false; chips(); draw(); fill(); };
  $('#lf').onsubmit = async e => {
    e.preventDefault(); const b = $('#lf button'); b.disabled = true; b.textContent = 'لحظة…';
    try {
      key = await KIT.master($('#pw').value); let found = false;
      for (const a of Object.values(APPS)) { const r = await fetch(`../${a[1]}admin/vault.json?t=${Date.now()}`, { cache: 'no-store' }); if (r.ok) { const o = await r.json(); await KIT.open(key, KIT.un(o.d), 'vault'); found = true; break; } }
      if (!found) { const c = $('#pw2'); if (c.hidden) { c.hidden = false; $('#pw2l').hidden = false; c.focus(); say('أول دخول: اكتب كلمة المرور مرة ثانية للتأكيد.'); b.disabled = false; b.textContent = 'دخول'; return; } if (c.value !== $('#pw').value) { say('الكلمتين مو متطابقتين.', true); b.disabled = false; b.textContent = 'دخول'; return; } }
      let s = null; try { s = localStorage.getItem(LS); } catch { /* */ } tok = ''; if (s) try { tok = KIT.td.decode(await KIT.open(key, KIT.un(s), 'token')); } catch { /* رمز قديم */ } await enter();
    } catch (x) { say(x && x.name === 'OperationError' ? 'كلمة المرور غير صحيحة.' : 'ما قدرت أفتح اللوحة. تأكد من النت.', true); }
    b.disabled = false; b.textContent = 'دخول';
  };
  $('#tf').onsubmit = async e => { e.preventDefault(); tok = $('#tv').value.trim(); try { await head(); } catch (x) { tok = ''; return say(why(x), true); } try { localStorage.setItem(LS, KIT.b64(await KIT.seal(key, KIT.te.encode(tok), 'token'))); } catch { /* نكمل بدون حفظ */ } $('#tv').value = ''; enter(); };
  $('#all').onclick = () => save(v => { v.on = V.on ? 0 : 1; }, V.on ? 'توقّف التطبيق عن الكل خلال دقيقة تقريبًا.' : 'رجع التطبيق يشتغل خلال دقيقة تقريبًا.');
  $('#mk').onclick = () => { $('#cd').value = KIT.show(KIT.code()); };
  $('#af').onsubmit = e => { e.preventDefault(); const c = KIT.clean($('#cd').value), n = $('#nm').value.trim(); if (c.length !== 12) return say('رقم الجهاز لازم يكون ١٢ رقم.', true); save(async v => { let p = find(v, c); if (!p) v.people.push(p = { c }); if (n) p.n = n; p.off = 0; p.x = dur ? plus(p.x && p.x > KIT.day() ? p.x : KIT.day(), dur) : ''; await stamp(p); }, `تفعّل ${n || 'الجهاز'}. يفتح عنده خلال دقيقة تقريبًا.`).then(() => { if (find(V, c)) { $('#cd').value = ''; $('#nm').value = ''; } }); };
  $('#pf').onsubmit = e => { e.preventDefault(); const g = k => $('#f_' + k).value.trim(), P = { price: g('price'), bank: g('bank'), name: g('name'), iban: g('iban').toUpperCase(), wa: KIT.clean(g('wa')).replace(/^00/, '').replace(/^05/, '9665') }, m = g('msg'); save(v => { v.pay = P; v.msg = m; }); };
  $('#ut').onclick = () => { try { localStorage.removeItem(LS); } catch { /* */ } location.reload(); };
  addEventListener('hashchange', fill);
}
