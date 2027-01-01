/* قافلة الأرقام: الشاشات والتصحيح والحفظ. */
{
  const { mk, ar, V, G, SK, CH, steps, gcd, pf, speak: toSpeech } = EX, { scene, hero, mascot, stamp, icon, ui, paw, othio, camel } = ART;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const LET = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'], home = $('#home'), view = $('#view'), ls = $('#ls');
  const pick = a => a[Math.floor(Math.random() * a.length)], still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const byId = id => EXAMS.find(e => e.id === id), pl = (n, a, b, c) => `${n} ${n > 2 && n < 11 ? b : n === 1 || n > 10 ? a : c || b}`;

  /* ---------- الحفظ على الجهاز ---------- */
  const KEY = 'qafila1', blank = () => ({ ts: 0, name: '', snd: 1, ex: {}, sk: {}, star: {} });
  let S = blank();
  try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* بلا تخزين */ }
  const save = () => { S.ts = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* ممتلئ أو ممنوع */ } };
  const X = id => S.ex[id] || (S.ex[id] = { a: {}, i: 0, mode: 'x', done: 0, ok: {}, fix: {}, sec: 0, n: 0, best: 0 });
  let last = Date.now();
  const clock = id => { const n = Date.now(); X(id).sec += Math.min(120, (n - last) / 1000); last = n; };

  /* ---------- الصوت ---------- */
  let ac = null;
  const tone = (f, t = 0, d = .14, v = .12, y = 'sine') => { if (!S.snd) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + t; o.type = y; o.frequency.value = f; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .012); g.gain.exponentialRampToValueAtTime(.0008, n + d); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + d + .02); } catch { /* بلا صوت */ } };
  const sfx = { tap: () => tone(540, 0, .07, .06), ok: () => { tone(660); tone(880, .1, .2); }, no: () => tone(190, 0, .2, .1, 'triangle'), win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .12, .26)) };
  /* صوت نطّوط: مقاطع MP3 مسجّلة في مجلد v (الفهرس في vox.js)، وصوت الجهاز بديل إن تعذّر المقطع */
  const YES = ['أحسنت!', 'ممتاز!', 'رائع!', 'صحيح!', 'تفكير جميل!', 'إجابة صحيحة!'], NO = ['ليس بعد.', 'قريب! فكّر مرة أخرى.', 'جرّب مرة ثانية.', 'لا بأس، نفكر معًا.'];
  const FR = 144, clips = new Map(), packs = new Map(), hash = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619) >>> 0; return h.toString(36); };
  for (const f in VOX) { let o = 0; VOX[f].split(' ').forEach(x => { const [k, n] = x.split('.'); clips.set(k, [f, o * FR, (o += +n) * FR]); }); }
  const pack = f => { let p = packs.get(f); if (p) packs.delete(f); else p = fetch(`v/${f}.mp3`).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).catch(e => { packs.delete(f); throw e; }); packs.set(f, p); if (packs.size > 14) packs.delete(packs.keys().next().value); return p; };
  /* النص ← مفاتيح مقاطعه. g=1: يُسمح بالجملة العامة (بلا أرقام) للأسئلة المولّدة، g=2: تُركّب الجملة بأرقامها (speak.js) */
  const comp = t => { const k = SPK.clips(t).map(c => c[0] === '_' ? '_' : hash(c[0])); return k.length && k.every(x => clips.has(x)) ? k : null; };
  const keysOf = (t, g) => { const l = [...YES, ...NO, 'أتقنت الدرس!'].find(x => t.startsWith(`**${x}**`)), r = (l ? t.slice(l.length + 4) : t).trim(), k = [], e = r && hash(r), own = !r || clips.has(e), v = g === 1 && !own && VOICE.find(r), c = g && !own && !v && comp(r); if (l) k.push('_', hash(l)); if (r && own) k.push(e); else if (v) k.push(hash('#' + v)); else if (c) k.push(...c); return k.filter(x => clips.has(x)); };
  const warm = list => { if (reads()) new Set(list.flatMap(p => [...keysOf(p.s || '', p.lo ? 2 : 1), ...keysOf(p.y || '', p.lo ? 2 : 0), ...(typeof p.h === 'string' ? keysOf(p.h, p.lo ? 2 : 0) : [])]).map(k => clips.get(k)[0])).forEach(f => pack(f).catch(() => {})); };
  const au = new Audio(), lit = () => { const b = $('.sy'); if (b) b.classList.toggle('on', !au.paused && !au.ended); }; let url = '', turnNo = 0, free = false;
  ['playing', 'pause', 'ended'].forEach(e => au.addEventListener(e, lit));
  const load = parts => { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(parts, { type: parts.wav || 'audio/mpeg' })); au.src = url; return au.play(); };
  /* أول لمسة تفتح الصوت على الآيباد */
  const unlock = () => { if (free) return; free = true; if (!au.paused) return; const n = 800, d = new DataView(new ArrayBuffer(44 + n)), w = (o, x) => [...x].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); d.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); w(36, 'data'); d.setUint32(40, n, true); for (let i = 0; i < n; i++) d.setUint8(44 + i, 128); const q = [d.buffer]; q.wav = 'audio/wav'; load(q).catch(e => { if (e && e.name === 'NotAllowedError') free = false; }); };
  ['click', 'keydown'].forEach(e => addEventListener(e, unlock, true));
  let arV = null; const syn = window.speechSynthesis, vo = () => { try { const a = (syn.getVoices() || []).filter(v => /^ar/i.test(v.lang)), m = v => (/premium|enhanced|natural|neural|online|siri/i.test(v.name + v.voiceURI) ? 2 : 0) + (/SA/i.test(v.lang) ? 1 : 0); arV = a.sort((x, y) => m(y) - m(x))[0] || null; } catch { arV = null; } };
  if (syn) { vo(); syn.addEventListener && syn.addEventListener('voiceschanged', vo); }
  const device = t => { if (!syn) return; if (!arV) vo(); if (!arV) return; const u = new SpeechSynthesisUtterance(toSpeech(t)); u.voice = arV; u.lang = arV.lang; u.rate = .92; syn.speak(u); };
  const hush = () => { turnNo++; try { au.pause(); } catch { /* */ } try { if (syn && (syn.speaking || syn.pending)) syn.cancel(); } catch { /* */ } };
  const say = async (t, g) => { hush(); const me = turnNo, list = [].concat(t).filter(Boolean), ks = list.flatMap((x, i) => { const k = keysOf(x, g); return i && k.length ? ['_', ...k] : k; }); if (!ks.length) return device(list.join(' ')); try { const bs = await Promise.all(ks.map(k => pack(clips.get(k)[0]))); if (me === turnNo) await load(ks.map((k, i) => new Uint8Array(bs[i], clips.get(k)[1], clips.get(k)[2] - clips.get(k)[1]))); } catch (e) { if (me === turnNo && !/Abort|NotAllowed/.test(e && e.name)) device(list.join(' ')); } };
  const reads = () => !!(S.snd && (S.rd ?? 1));
  /* قراءة السؤال في الصفوف الأولى، ومعه خياراته المكتوبة بكلمات للأول والثاني */
  const ocr = o => o.filter(x => /[\u0621-\u064a]/.test(String(x).replace(/\{[is]:[^}]*\}/g, ''))), spoken = q => q.gr ? [q.sp || q.q, ...(q.gr < 3 ? ocr(q.o) : [])] : [];
  const party = el => { if (still) return; const r = el.getBoundingClientRect(), c = ['#d7263d', '#ffc24d', '#1e9e5a', '#0e8fb8', '#ff8fa3', '#fff']; for (let i = 0; i < 26; i++) { const e = document.createElement('i'); e.className = 'cf'; e.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${c[i % 6]};--x:${(Math.random() - .5) * 420}px;--y:${-60 - Math.random() * 260 + (i % 3) * 120}px;--r:${Math.random() * 720}deg`; document.body.append(e); setTimeout(() => e.remove(), 1050); } };

  /* ---------- الإجابة والتصحيح ---------- */
  const empty = f => ({ n: '', c: null, fr: ['', ''], mx: ['', '', ''], pw: ['', ''], fac: [], ord: [], dot: {} }[f.t] ?? (f.t === 'set' ? f.a.map(() => '') : f.t === 'match' ? f.R.map(() => null) : null));
  const clone = x => JSON.parse(JSON.stringify(x)), fresh = q => q.t === 'f' ? q.f.map(f => clone(empty(f))) : [null];
  const num = s => s === '' || s == null || s === '.' ? NaN : +s;
  const g1 = (f, v) => {
    if (v == null) return 0;
    switch (f.t) {
      case 'c': return v === f.a ? 1 : 0;
      case 'n': { const x = num(v); return x === +f.a || (f.alt || []).some(a => +a === x) ? 1 : 0; }
      case 'fr': { const [n, d] = v.map(num); return d > 0 && n * f.a[1] === d * f.a[0] && (!f.simp || gcd(n, d) === 1) ? 1 : 0; }
      case 'mx': { const [w, n, d] = v.map(num); return d > 0 && w > 0 && n < d && (w * d + n) * f.a[2] === (f.a[0] * f.a[2] + f.a[1]) * d ? 1 : 0; }
      case 'pw': return num(v[0]) === f.a[0] && num(v[1]) === f.a[1] ? 1 : 0;
      case 'set': return v.map(num).sort((a, b) => a - b).join() === f.a.map(Number).sort((a, b) => a - b).join() ? 1 : 0;
      case 'fac': return v.length > 1 && v.every(p => pf(p).length === 1) && v.reduce((a, b) => a * b, 1) === f.a ? 1 : 0;
      case 'ord': return v.join() === f.a.join() ? 1 : 0;
      case 'match': { const k = f.a.map((a, i) => a < 0 ? null : v[i] === a ? 1 : 0).filter(x => x != null); return k.reduce((a, b) => a + b, 0) / k.length; }
      case 'dot': { let s = 0, t = 0, x = 0; for (let k = f.lo; k <= f.hi; k++) { const a = f.a[k] || 0, b = +v[k] || 0; if (a) { t++; if (a === b) s++; } else if (b) x++; } return Math.max(0, s - x) / t; }
    } return 0;
  };
  const marks = (q, v) => q.t === 'f' ? q.f.map((f, i) => g1(f, v[i])) : [v[0] === q.a ? 1 : 0];
  const grade = (q, v) => { const m = marks(q, v || fresh(q)); return m.reduce((a, b) => a + b, 0) / m.length; };
  const filled = (f, v) => v == null ? false : f.t === 'c' ? true : f.t === 'n' ? v !== '' : ['fr', 'mx', 'pw', 'set'].includes(f.t) ? v.every(x => x !== '') : f.t === 'fac' ? v.length > 0 : f.t === 'ord' ? v.length === f.o.length : f.t === 'match' ? v.filter(x => x != null).length >= f.L.length : Object.values(v).some(Boolean);
  const touched = (f, v) => v == null ? false : Array.isArray(v) ? v.some(x => x !== '' && x != null) : typeof v === 'object' ? Object.values(v).some(Boolean) : v !== '';
  const state = (q, v) => { if (!v) return 0; if (q.t !== 'f') return v[0] == null ? 0 : 2; return q.f.every((f, i) => filled(f, v[i])) ? 2 : q.f.some((f, i) => touched(f, v[i])) ? 1 : 0; };
  const show1 = (f, v) => { if (!touched(f, v) && f.t !== 'c') return 'بدون إجابة'; switch (f.t) { case 'c': return v == null ? 'بدون إجابة' : mk(f.o[v]); case 'n': return ar(v) + (f.u ? ' ' + f.u : ''); case 'fr': return mk(`{${v[0] || '□'}/${v[1] || '□'}}`); case 'mx': return mk(`{${v[0] || '□'} ${v[1] || '□'}/${v[2] || '□'}}`); case 'pw': return mk(`{${v[0] || '□'}^${v[1] || '□'}}`); case 'set': return ar(v.filter(Boolean).join(' و ')); case 'fac': return mk(`[[${v.join('×')}]]`); case 'ord': return v.map(i => mk(f.o[i])).join(' ، '); case 'match': return v.map((x, i) => x == null ? '' : `${mk(f.R[i])}: ${f.num ? ar(x + 1) : LET[x]}`).filter(Boolean).join(' ، '); case 'dot': return Object.entries(v).filter(x => x[1]).map(([k, n]) => `${ar(k)}: ${ar(n)}`).join(' ، '); } return ''; };
  const shown = (q, v) => { v = v || fresh(q); return q.t === 'm' ? (v[0] == null ? 'بدون إجابة' : mk(q.o[v[0]])) : q.t === 't' ? (v[0] == null ? 'بدون إجابة' : v[0] ? 'صح' : 'خطأ') : q.f.map((f, i) => show1(f, v[i])).join(' ، '); };
  const right = q => q.t === 'f' ? q.f.map(f => f.t === 'fac' ? pf(f.a) : f.t === 'match' ? f.a.map(a => a < 0 ? null : a) : f.a) : [q.a];
  const whyX = (q, v) => { const m = marks(q, v || fresh(q)); if (q.t !== 'f') return q.x; const own = q.f.some(f => f.x || f.xs); if (!own) return q.x; const o = []; q.f.forEach((f, i) => { if (m[i] === 1) return; if (f.xs) f.a.forEach((a, j) => { if (a >= 0 && (!v || v[i][j] !== a)) o.push(...f.xs[j]); }); else if (f.x) o.push(...f.x); }); return o.length ? o : q.x.length ? q.x : q.f.flatMap(f => f.x || (f.xs || []).flat()); };
  const ENG = { conv: 'conv', rng: 'rng', mod: 'mod', est: 'est', combo: 'perm', ops: 'sub', divs: 'gcf', feq: 'feq', mult: 'lcm', unit: p => ({ len: 'ulen' }[p.k] || 'ucap') };
  const skOf = x => { for (const [n, p] of x) if (ENG[n]) return typeof ENG[n] === 'string' ? ENG[n] : ENG[n](p); return null; };
  const skills = (q, v) => { const m = marks(q, v || fresh(q)), mt = q.t === 'f' && q.f[0].t === 'match' && q.f[0]; if (mt) return mt.a.map((a, j) => a < 0 ? null : [skOf(mt.xs[j]), !!v && v[0][j] === a]).filter(z => z && z[0]); return q.t === 'f' && q.f.some(f => f.k) ? q.f.map((f, i) => [f.k || q.k, m[i] === 1]) : [[q.k, m.every(x => x === 1)]]; };

  const fig = g => { if (!g) return ''; let h = ''; if (g.t === 'h') h = g.h; else if (g.t === 'tbl') h = V.tbl(g); else if (g.t === 'sq') h = V.sq([1, 2, 3]); else if (g.t === 'box') h = `<svg class="v" viewBox="0 0 420 150" style="max-width:520px"><rect x="20" y="46" width="300" height="82" rx="5" fill="#ffd9a0" stroke="#2b1038" stroke-width="4"/><g font-size="24" font-weight="800" fill="#2b1038" text-anchor="middle"><text x="170" y="34">${ar(g.a)}</text><text x="368" y="95">${ar(g.b)}</text></g></svg>`; else if (g.t === 'jars') h = `<div class="jars"><span>${icon('tank', 104)}عبوة ماء<br>٢ ل</span><span>${icon('bottle', 84)}عبوة حليب<br>١٫٥ ل</span><span>${icon('jar', 58)}عبوة عصير<br>٣٠٠ مل</span></div>`; else if (g.t === 'ovals') h = `<div class="ovs"><p>${mk(g.ti)}</p>${g.v.map(x => `<b>${ar(x)}</b>`).join('')}</div>`; else h = V.chart(g); return `<div class="fig">${h}</div>`; };
  const slim = r => $$('.fig .tb', r).forEach(t => { const b = t.parentElement; t.style.zoom = 1; if (t.offsetWidth > b.clientWidth + 1) t.style.zoom = (b.clientWidth / t.offsetWidth - .01).toFixed(3); }); // جدول أعرض من مكانه
  const shortO = o => o.every(x => String(x).replace(/\{[is]:[^}]*\}/g, '').replace(/[{}[\]]/g, '').length < 9);
  const opsH = (o, v, k, sh) => `<div class="ops ${shortO(o) ? 's' : ''}" role="radiogroup">${o.map((x, i) => `<button type="button" class="op ${v === i ? 'on' : ''}" role="radio" aria-checked="${v === i}" data-c="${k}" data-i="${i}"><i>${LET[i]}</i><span>${mk(x)}</span></button>`).join('')}</div>`;
  const box = (f, p, v, c = '', l = '') => `<button type="button" class="nb ${c}" data-f="${f}" data-p="${p}" aria-label="${l || 'خانة الإجابة'}">${ar(v)}</button>`;

  /* مكوّن السؤال: يرسم السؤال ويسمع الإجابة */
  let keyTo = null;
  const ask = (root, q, v, cb, o = {}) => {
    const num0 = q.t === 'f' && q.f.some(f => ['n', 'fr', 'mx', 'pw', 'set'].includes(f.t)); let act = null, mr = {};
    const field = (f, i) => {
      const x = v[i], lab = f.l ? `<p>${mk(f.l)}</p>` : ''; let h = '';
      if (f.t === 'c') h = opsH(f.o, x, i);
      else if (f.t === 'n') h = `<div class="ent">${box(i, 0, x, 'l')}<span>${f.u || ''}</span></div>`;
      else if (f.t === 'fr') h = `<div class="ent"><span class="fb2">${box(i, 0, x[0], '', 'البسط')}${box(i, 1, x[1], '', 'المقام')}</span></div>`;
      else if (f.t === 'mx') h = `<div class="ent" dir="ltr" style="justify-content:flex-end">${f.u ? `<span>${f.u}</span>` : ''}${box(i, 0, x[0], '', 'العدد الصحيح')}<span class="fb2">${box(i, 1, x[1], '', 'البسط')}${box(i, 2, x[2], '', 'المقام')}</span></div>`;
      else if (f.t === 'pw') h = `<div class="ent" style="align-items:flex-start">${box(i, 0, x[0], '', 'الأساس')}${box(i, 1, x[1], 'sm', 'الأس')}</div>`;
      else if (f.t === 'set') h = `<div class="ent">${x.map((z, p) => box(i, p, z)).join('<span>و</span>')}</div>`;
      else if (f.t === 'fac') h = `<div class="slot" data-fac="${i}">${x.length ? x.map((p, k) => (k ? '<span>×</span>' : '') + `<button type="button" class="chip" data-un="${i}" data-i="${k}">${ar(p)}</button>`).join('') : '<small>انقر الأعداد لتبني عملية الضرب، وانقر العدد هنا لحذفه</small>'}</div><div class="chips">${[2, 3, 4, 5, 6, 7, 9, 10].map(p => `<button type="button" class="chip" data-add="${i}" data-i="${p}">${ar(p)}</button>`).join('')}</div>`;
      else if (f.t === 'ord') h = `<div class="slot">${x.length ? x.map(k => `<button type="button" class="chip" data-uo="${i}" data-i="${k}">${mk(f.o[k])}</button>`).join('<span>،</span>') : `<small>انقر بالترتيب: ${f.hint}</small>`}</div><div class="chips">${f.o.map((t, k) => `<button type="button" class="chip" data-or="${i}" data-i="${k}" ${x.includes(k) ? 'disabled' : ''}>${mk(t)}</button>`).join('')}</div>`;
      else if (f.t === 'match') { const on = mr[i] ?? x.findIndex(z => z == null), L = k => f.num ? ar(k + 1) : LET[k]; h = `<div class="mr">${f.R.map((r, j) => `<button type="button" class="${x[j] != null ? 'has' : ''} ${j === on ? 'on' : ''}" data-mr="${i}" data-i="${j}"><i>${x[j] != null ? L(x[j]) : ''}</i><span>${mk(r)}</span></button>`).join('')}</div><div class="ml">${f.L.map((t, k) => `<button type="button" class="${x.includes(k) ? 'u' : ''}" data-ml="${i}" data-i="${k}"><i>${L(k)}</i><span>${mk(t)}</span></button>`).join('')}</div>`; }
      else if (f.t === 'dot') { const ks = Array.from({ length: f.hi - f.lo + 1 }, (_, k) => f.lo + k); h = `<p style="font-weight:600">انقر فوق العدد لتضيف ×، وانقر − لتحذف.</p><div class="dpb">${ks.map(k => `<div><button type="button" class="ad" data-dp="${i}" data-i="${k}" data-d="1" aria-label="أضف فوق ${ar(k)}">${'<b>×</b>'.repeat(x[k] || 0)}</button></div>`).join('')}</div><div class="dpl">${ks.map(k => `<span>${ar(k)}<button type="button" data-dp="${i}" data-i="${k}" data-d="-1" aria-label="احذف من ${ar(k)}">−</button></span>`).join('')}</div>`; }
      return `<div class="fl" data-fl="${i}">${lab}${h}</div>`;
    };
    const head = o.head || '';
    root.innerHTML = `${head}<div class="qt">${mk(q.q)}</div>${fig(q.g)}<div class="ans">${q.t === 'm' ? opsH(q.o, v[0], 0) : q.t === 't' ? `<div class="ops s" role="radiogroup">${[1, 0].map(k => `<button type="button" class="op ${v[0] === k ? 'on' : ''}" role="radio" aria-checked="${v[0] === k}" data-c="0" data-i="${k}"><i>${ui(k ? 'check' : 'x', 26)}</i><span>${k ? 'صح' : 'خطأ'}</span></button>`).join('')}</div>` : q.f.map(field).join('')}${num0 ? `<div class="pad" aria-label="لوحة الأرقام">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.'].map(k => `<button type="button" data-key="${k}">${k === '.' ? '٫' : ar(k)}</button>`).join('')}<button type="button" class="del" data-key="del" aria-label="حذف">${ui('del', 28)}</button></div>` : ''}</div>`;
    slim(root);
    const focus = b => { act = b; $$('.nb', root).forEach(n => n.classList.toggle('on', n === b)); };
    const redo = i => { const e = $(`[data-fl="${i}"]`, root); if (e) { const t = document.createElement('div'); t.innerHTML = field(q.f[i], i); e.replaceWith(t.firstElementChild); } };
    const type = k => { if (!act) return; const i = +act.dataset.f, p = +act.dataset.p, one = q.f[i].t === 'n'; let s = one ? v[i] : v[i][p]; if (k === 'del') s = s.slice(0, -1); else if (k === '.') { if (s.includes('.')) return; s = (s || '0') + '.'; } else if (s.length < 8) s = s === '0' ? k : s + k; if (one) v[i] = s; else v[i][p] = s; act.textContent = ar(s).replace(/\.$/, '٫'); sfx.tap(); cb(v); };
    if (num0) focus($('.nb', root)); keyTo = num0 ? type : null;
    root.onclick = e => {
      const b = e.target.closest('button'); if (!b || !root.contains(b)) return; const d = b.dataset, i = +d.i; let f;
      if (d.key) return type(d.key); if (d.f != null) { sfx.tap(); return focus(b); }
      if (d.c != null) { f = +d.c; v[f] = i; $$(`[data-c="${f}"]`, root).forEach(x => { const on = +x.dataset.i === i; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); }); }
      else if (d.add) { f = +d.add; if (v[f].length < 8) v[f].push(i); redo(f); } else if (d.un) { f = +d.un; v[f].splice(i, 1); redo(f); }
      else if (d.or) { f = +d.or; v[f].push(i); redo(f); } else if (d.uo) { f = +d.uo; v[f] = v[f].filter(x => x !== i); redo(f); }
      else if (d.mr) { f = +d.mr; if (v[f][i] != null && mr[f] === i) v[f][i] = null; mr[f] = i; redo(f); }
      else if (d.ml) { f = +d.ml; const j = mr[f] ?? v[f].findIndex(x => x == null); if (j < 0) return; v[f] = v[f].map(x => x === i ? null : x); v[f][j] = i; const n = v[f].findIndex((x, z) => x == null && z > j); mr[f] = n >= 0 ? n : v[f].findIndex(x => x == null); if (mr[f] < 0) delete mr[f]; redo(f); }
      else if (d.dp) { f = +d.dp; v[f][i] = Math.max(0, Math.min(7, (v[f][i] || 0) + +d.d)); redo(f); } else return;
      sfx.tap(); cb(v);
    };
  };
  addEventListener('keydown', e => { if (!keyTo || e.ctrlKey || e.metaKey || e.target.tagName === 'INPUT') return; const k = e.key, a = '٠١٢٣٤٥٦٧٨٩'.indexOf(k); if (/^\d$/.test(k)) keyTo(k); else if (a >= 0 && k.length === 1) keyTo(String(a)); else if ('.,٫'.includes(k) && k.length === 1) keyTo('.'); else if (k === 'Backspace') { keyTo('del'); e.preventDefault(); } });

  /* ---------- المسودة ---------- */
  const pads = {}; let pad = null;
  const padH = `<aside class="pd" aria-label="المسودة"><header><b>المسودة</b>${[['#2b1038', 'أسود'], ['#d7263d', 'أحمر'], ['#0e6f9a', 'أزرق']].map(([c, n], i) => `<button type="button" class="tl2 ${i ? '' : 'on'}" data-pen="${c}" aria-label="قلم ${n}"><i class="ink" style="background:${c}"></i></button>`).join('')}<button type="button" class="tl2" data-pen="er" aria-label="ممحاة">${ui('erase')}</button><button type="button" class="tl2" data-pu="1" aria-label="تراجع">${ui('undo')}</button><button type="button" class="tl2" data-pc="1" aria-label="مسح المسودة">${ui('trash')}</button></header><div class="cv"><canvas></canvas></div></aside>`;
  const initPad = key => {
    const a = $('.pd', view); if (!a) return; const c = $('canvas', a), x = c.getContext('2d'), st = pads[key] = pads[key] || []; let pen = '#2b1038', cur = null, stylus = false;
    const line = s => { x.globalCompositeOperation = s.c === 'er' ? 'destination-out' : 'source-over'; x.strokeStyle = s.c === 'er' ? '#000' : s.c; x.lineWidth = s.c === 'er' ? 30 : 3.4; x.lineCap = x.lineJoin = 'round'; x.beginPath(); s.p.forEach(([a1, b1], i) => i ? x.lineTo(a1, b1) : x.moveTo(a1, b1)); if (s.p.length === 1) x.lineTo(s.p[0][0] + .1, s.p[0][1]); x.stroke(); };
    const draw = () => { const r = c.getBoundingClientRect(), k = devicePixelRatio || 1; if (!r.width) return; if (c.width !== Math.round(r.width * k) || c.height !== Math.round(r.height * k)) { c.width = Math.round(r.width * k); c.height = Math.round(r.height * k); } x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, r.width, r.height); st.forEach(line); };
    const at = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    c.onpointerdown = e => { if (e.pointerType === 'pen') stylus = true; else if (stylus && e.pointerType === 'touch') return; c.setPointerCapture(e.pointerId); cur = { c: pen, p: [at(e)] }; st.push(cur); line(cur); };
    c.onpointermove = e => { if (!cur) return; (e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).forEach(z => cur.p.push(at(z))); line({ c: cur.c, p: cur.p.slice(-6) }); };
    c.onpointerup = c.onpointercancel = () => { cur = null; };
    a.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.pen) { pen = b.dataset.pen; $$('[data-pen]', a).forEach(z => z.classList.toggle('on', z === b)); } else if (b.dataset.pu) { st.pop(); draw(); } else if (b.dataset.pc) { st.length = 0; draw(); } };
    pad = draw; requestAnimationFrame(draw);
  };
  addEventListener('resize', () => { pad && pad(); const f = !ls.hidden && $('.fit', ls); if (f) f.style.zoom = size(f).toFixed(3); });

  /* ---------- التنقل ---------- */
  let cur = null, padOn = innerWidth >= 700;
  const paint = c => { const r = document.documentElement.style; ['--c1', '--c2', '--c3', '--c4'].forEach((k, i) => c ? r.setProperty(k, c[i]) : r.removeProperty(k)); };
  /* لوحة الشرح مكانها الشاشة كلها، أو تحت السؤال داخل الصفحة (inl) */
  const lsBox = ls.parentElement, inl = () => ls.classList.contains('inl'), dock = at => { ls.classList.toggle('inl', !!at); ls.setAttribute('role', at ? 'region' : 'dialog'); at ? ls.removeAttribute('aria-modal') : ls.setAttribute('aria-modal', 'true'); (at || lsBox).append(ls); };
  const go = v => { hush(); dock(); ls.hidden = true; ls.innerHTML = ''; home.hidden = v !== 'home'; view.hidden = v === 'home'; keyTo = null; pad = null; document.body.style.overflow = ''; scrollTo(0, 0); };
  const wrongs = e => e.q.filter(q => X(e.id).ok[q.id] < 1), left = e => wrongs(e).filter(q => !X(e.id).fix[q.id]);
  const sealed = e => { const x = S.ex[e.id]; return !!(x && x.seal); };
  const ansN = e => { const x = S.ex[e.id]; return x ? e.q.filter(q => state(q, x.a[q.id])).length : 0; };
  const f1 = n => ar(+n.toFixed(2)), mk2 = m => m === 1 ? 'درجة' : m === 2 ? 'درجتان' : `${+m.toFixed(2)} ${m > 10 ? 'درجة' : 'درجات'}`;

  /* الصف: يُحفظ اختيار الطفل، ومن بدأ في السادس قبل إضافة الصفوف يبقى فيه */
  const NG = GRADES.T, grOf = () => S.gr || (Object.keys(S.ex).length || Object.keys(S.sk).length ? 6 : 0), mine = g => EXAMS.filter(e => (e.g || 6) === g), full = e => e.tot || 40, RUG = ['', '#d7263d', '#0e8fb8', '#1e9e5a', '#8a4fb5', '#d9731a', '#0b6e76'];
  const drawHome = () => {
    const g = grOf(), L = mine(g || 6), open = L.find(e => S.ex[e.id] && !S.ex[e.id].done && ansN(e)), todo = L.find(e => S.ex[e.id] && S.ex[e.id].done && left(e).length), chs = g ? GRADES.chapters(g) : [], six = g === 6;
    $('#grades').innerHTML = [1, 2, 3, 4, 5, 6].map(k => `<button type="button" class="gr1 ${k === g ? 'on' : ''}" style="--rg:${RUG[k]}" data-act="grade" data-g="${k}" aria-pressed="${k === g}"><svg viewBox="0 0 205 190" aria-hidden="true">${camel({ rug: RUG[k], n: ar(k) })}</svg><b>${NG[k]}</b></button>`).join('');
    $$('.need', home).forEach(x => { x.hidden = !g; }); $('#grH').textContent = g ? `أنت في الصف ${NG[g]}` : 'أنت في أي صف؟'; $('#grP').textContent = g ? 'تريد صفًا آخر؟ انقر الجمل الذي يحمل رقمه. تقدّمك في كل صف محفوظ.' : 'انقر الجمل الذي يحمل رقم صفك، وتبدأ رحلتك.';
    $('#heroP').textContent = six ? 'رياضيات السادس: ٨ اختبارات مركزية تحلّها كاملة، وكل خطأ يفتح لك شرحًا مرسومًا.' : g ? `رياضيات الصف ${NG[g]}: كل دروس الفصل الأول، ونماذج تدرّبك على الاختبار، وكل خطأ يفتح لك شرحًا مرسومًا.` : 'رياضيات الابتدائي من الأول إلى السادس: دروس مرسومة، ونماذج تدرّبك على الاختبار، وكل خطأ يفتح لك شرحًا.';
    $('#cta').innerHTML = !g ? '<button type="button" class="btn w big" data-act="toGr">اختر صفك</button>' : open ? `<button type="button" class="btn w big" data-act="exam" data-id="${open.id}">أكمل ${six ? 'اختبار ' : ''}${open.n}</button>` : todo ? `<button type="button" class="btn w big" data-act="fix" data-id="${todo.id}">افهم أخطاء ${todo.n} (${ar(left(todo).length)})</button>` : `<button type="button" class="btn w big" data-act="station" data-id="${(L.find(e => !S.ex[e.id] || !S.ex[e.id].done) || L[0]).id}">ابدأ الرحلة</button>`;
    $('#stP').textContent = six ? 'كل محطة اختبار حقيقي من ٤٠ درجة. حلّ الورقة كاملة، ثم افهم أخطاءك واحدًا واحدًا لتكسب ختم المنطقة.' : ar(`كل محطة نموذج تدريبي من ${full(L[0])} درجة، فيه أسئلة من كل فصول الكتاب. حلّه كاملًا، ثم افهم أخطاءك واحدًا واحدًا لتكسب الختم.`);
    $('#leP').textContent = ar(`منهج الفصل الدراسي الأول كله في ${chs.length} ${chs.length > 2 && chs.length < 11 ? 'فصول' : 'فصلًا'} و ${chs.reduce((a, c) => a + c[1].length, 0)} درسًا. اختر أي درس، وخذ شرحًا بأرقام جديدة كل مرة.`);
    $('#stations').innerHTML = L.map(e => { const x = S.ex[e.id], n = ansN(e), l = x && x.done ? left(e).length : 0, t = x && x.done ? `${f1(x.score)} من ${full(e)}${l ? `، وبقي ${pl(l, 'خطأ', 'أخطاء', 'خطآن').replace(/^2 خطآن/, 'خطآن')} لم تُفهم` : '، وكل الأخطاء مفهومة'}` : n ? `حللت ${n} من ${e.q.length}` : `${e.q.length} سؤالًا، لم تبدأ بعد`, p = x && x.done ? x.score / full(e) : n / e.q.length; return `<button type="button" class="sc8" data-act="station" data-id="${e.id}">${scene(e.sc || e.id)}${sealed(e) ? stamp(e.sc || e.id, e.n, 1).replace('class="stamp on"', `class="stamp on" style="--sc:${e.c[2]}"`) : ''}<div><h3>${e.n}</h3><p>${ar(t)}</p><div class="pb"><i style="width:${Math.round(p * 100)}%;background:${e.c[0]}"></i></div></div></button>`; }).join('');
    $('#lessons').innerHTML = chs.map(([t, ks], i) => `<div><h3><i>${ar(i + 1)}</i>${ar(t)}</h3>${ks.map(k => { const s = SK[k], z = S.sk[k] || { w: 0, r: 0 }, weak = z.w > z.r && z.w > 0 && !S.star[k]; return `<button type="button" class="sk" data-act="lesson" data-k="${k}"><span>${ar(s[0])}</span>${weak ? '<small>يحتاج تدريب</small>' : ''}${S.star[k] ? ui('check', 26) : ''}</button>`; }).join('')}</div>`).join('');
    $('#stamps').innerHTML = L.map(e => stamp(e.sc || e.id, e.n, sealed(e)).replace('class="stamp', `style="--sc:${e.c[0]}" class="stamp`)).join('');
    const d = L.filter(e => S.ex[e.id] && S.ex[e.id].n); $('#report').innerHTML = d.length ? `<table class="rep"><thead><tr><th>المحطة</th><th>أفضل درجة</th><th>أخطاء باقية</th><th>الوقت</th></tr></thead><tbody>${d.map(e => { const x = S.ex[e.id]; return `<tr><td>${e.n}</td><td>${f1(x.best)} / ${ar(full(e))}</td><td>${x.done ? ar(left(e).length) : 'يعيد الحل'}</td><td>${ar(Math.max(1, Math.round(x.sec / 60)))} د</td></tr>`; }).join('')}</tbody></table>` : '';
    $('#nm').value = S.name || '';
  };
  const pickGrade = g => { S.gr = g; save(); drawHome(); document.dispatchEvent(new CustomEvent('grade', { detail: g })); const s = $('#stations').closest('section'); s.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); };
  const toHome = () => { cur = null; paint(); go('home'); drawHome(); };

  const station = id => {
    const e = byId(id), x = S.ex[id]; cur = e; paint(e.c); go('view'); const n = ansN(e), mid = x && !x.done && n;
    view.innerHTML = `<div class="sta st1"><div class="big0">${scene(e.sc || id)}<button type="button" class="sq" data-act="home" aria-label="رجوع">${ui('back', 28)}</button></div><div class="pnl"><h2>${e.n}</h2><p>${ar(e.g ? `نموذج تدريبي للصف ${NG[e.g]} من تأليفنا على دروس الفصل الأول: ${e.q.length} سؤالًا، من ${full(e)} درجة.` : `اختبار نهاية الفصل الأول 1447هـ: ${e.q.length} سؤالًا، من 40 درجة. الزمن الرسمي ساعتان ونصف.`)}</p><div class="md">${mid ? `<button type="button" data-act="exam" data-id="${id}"><b>أكمل الحل</b>${ar(`حللت ${n} من ${e.q.length}`)}</button>` : `<button type="button" data-act="start" data-id="${id}" data-m="x"><b>الورقة كاملة</b>حلّها كلها مثل يوم الاختبار، وتحت كل سؤال زر «اشرح لي» إذا احتجته.</button>`}${mid ? `<button type="button" data-act="start" data-id="${id}" data-m="x"><b>ابدأ من جديد</b>نمسح الإجابات ونعيد الورقة.</button>` : `<button type="button" data-act="start" data-id="${id}" data-m="t"><b>تدريب</b>تتحقق بعد كل سؤال، والشرح يفتح فورًا عند الخطأ.</button>`}${x && x.done ? `<button type="button" data-act="result" data-id="${id}"><b>نتيجتي</b>${f1(x.score)} من ${ar(full(e))}</button>` : ''}</div><ul class="prt">${e.s.map(s => `<li><b>${s.n}</b><span>${ar(s.d)}</span><em>${ar(mk2(s.m))}</em></li>`).join('')}</ul></div></div>`;
  };

  const exam = (id, i) => {
    const e = byId(id), x = X(id), n = e.q.length; cur = e; paint(e.c); go('view'); last = Date.now(); if (i != null) x.i = Math.max(0, Math.min(n - 1, i)); const q = e.q[x.i], s = e.s[q.sec], v = x.a[q.id] ? clone(x.a[q.id]) : fresh(q), tr = x.mode === 't', chk = tr && x.ok[q.id] != null;
    view.innerHTML = `<div class="bar">${scene(e.sc || id)}<div class="row"><button type="button" class="sq" data-act="station" data-id="${id}" aria-label="رجوع">${ui('back', 28)}</button><h2>${e.n}</h2><button type="button" class="sq pdb ${padOn ? 'on' : ''}" data-act="pad" aria-label="المسودة">${ui('pen', 26)}</button><button type="button" class="sq ${S.snd ? '' : 'on'}" data-act="snd" aria-label="الصوت">${ui(S.snd ? 'say' : 'mute', 26)}</button></div><div class="road"><i id="cam"><svg viewBox="0 0 205 190">${camel({ rug: e.c[2], n: '' })}</svg></i></div></div><div class="work two"><div class="qcol"><article class="card" id="q"></article><button type="button" class="help" data-act="help" aria-expanded="false" aria-controls="exp"><i>${mascot('hi')}</i><span>اشرح لي هذا السؤال</span><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="exp"></div></div>${padH}</div><nav class="nav"><button type="button" class="btn t" style="color:#fff" data-act="prev" ${x.i ? '' : 'disabled'}>السابق</button><button type="button" class="btn m" data-act="grid" aria-label="كل الأسئلة">${ui('grid')}<span>${ar(`${x.i + 1} من ${n}`)}</span></button><button type="button" class="btn w" data-act="${tr && !chk ? 'check' : x.i === n - 1 ? 'grid' : 'next'}" id="nx">${tr && !chk ? 'تحقق' : x.i === n - 1 ? 'راجع وسلّم' : 'التالي'}</button></nav>`;
    const road = () => { $('#cam').style.right = `calc((100% - 64px) * ${ansN(e) / n})`; }; road(); $('.pd', view).classList.toggle('on', padOn);
    ask($('#q'), q, v, z => { x.a[q.id] = clone(z); clock(id); save(); road(); }, { head: `<div class="qh"><b>${ar(q.num)}</b><span>${s.n}: ${mk(s.d)}</span>${q.gr ? `<button type="button" class="sy" data-act="rdq" aria-label="اقرأ لي السؤال">${ui('say', 24)}</button>` : ''}<em>${ar(mk2(q.m))}</em></div>` }); if (q.gr && q.gr < 3 && reads()) say(spoken(q), 2);
    initPad(id + q.id); save();
  };
  /* الشرح تحت السؤال: يفتح بطلب الطفل، وعند نهايته يرجع ليجاوب على السؤال نفسه. نسجّل أنه استعان به حتى تبقى الدرجة واضحة لولي الأمر */
  const shut = back => { if (!inl()) return; hush(); ls.hidden = true; ls.innerHTML = ''; dock(); const b = $('.help', view); if (b) { b.classList.remove('on'); b.setAttribute('aria-expanded', 'false'); $('span', b).textContent = 'اشرح لي هذا السؤال'; } if (back) $('#q').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); };
  const help = b => {
    if (inl()) return shut(1); const e = cur, x = X(e.id), q = e.q[x.i], list = steps(whyX(q, null)), k = q.k || (skills(q, null)[0] || [])[0]; (x.help = x.help || {})[q.id] = 1; save(); low = q.gr < 3;
    shell(q.t === 'f' && q.f[0].t === 'match' ? 'نصل كل عبارة بما يناسبها' : (SK[k] || ['الشرح'])[0], list.length, () => shut(1), $('#exp')); b.classList.add('on'); b.setAttribute('aria-expanded', 'true'); $('span', b).textContent = 'أغلق الشرح';
    const run = () => play(list, 0, () => { paws(99); mood('yay'); talk('الآن ارجع إلى السؤال نفسه، والجواب عندك!', 'ok'); ctl(`${btn('جاوب على السؤال', 'a')}<button type="button" class="btn t" data-re="1">أعد الشرح</button>`).onclick = n => { const z = n.target.closest('button'); if (!z) return; sfx.tap(); z.dataset.re ? run() : shut(1); }; see(); }); run();
  };
  const check1 = () => { shut(); const e = cur, x = X(e.id), q = e.q[x.i], v = x.a[q.id]; if (state(q, v) < 2) { const c = $('#q'); c.classList.remove('sh'); void c.offsetWidth; c.classList.add('sh'); sfx.no(); const n = $('#nx'); n.textContent = 'أكمل الإجابة أولًا'; setTimeout(() => { if (n.isConnected) n.textContent = 'تحقق'; }, 1600); return; } const g = grade(q, v); x.ok[q.id] = g; tally(q, v); save(); if (g === 1) { sfx.ok(); party($('#nx')); setTimeout(() => cur === e && !view.hidden && ls.hidden && (x.i < e.q.length - 1 ? exam(e.id, x.i + 1) : grid()), 700); } else explain(e, q, v, () => x.i < e.q.length - 1 ? exam(e.id, x.i + 1) : grid(), 'السؤال التالي'); };
  const tally = (q, v) => skills(q, v).forEach(([k, ok]) => { const z = S.sk[k] = S.sk[k] || { w: 0, r: 0 }; z[ok ? 'r' : 'w']++; });

  const grid = () => {
    const e = cur, x = X(e.id); go('view'); const un = e.q.filter(q => state(q, x.a[q.id]) < 2).length;
    view.innerHTML = `<div class="sta"><div class="big0" style="height:210px;min-height:210px">${scene(e.sc || e.id)}<button type="button" class="sq" data-act="exam" data-id="${e.id}" aria-label="رجوع">${ui('back', 28)}</button></div><div class="pnl"><h2>راجع ورقتك</h2><p>${ar(un ? `بقي ${un} بدون إجابة كاملة. انقر الرقم لترجع إليه.` : 'كل الأسئلة لها إجابة. انقر أي رقم لتراجعه.')}</p><div class="ls" style="margin-top:10px">${e.s.map((s, k) => `<h3>${s.n}</h3><div class="gr">${s.q.map(q => { const t = state(q, x.a[q.id]), i = e.q.indexOf(q); return `<button type="button" class="${t === 2 ? 'y' : t ? 'p' : ''} ${i === x.i ? 'cu' : ''}" data-act="jump" data-i="${i}" aria-label="سؤال ${ar(q.num)}${t === 2 ? ' مجاب' : ''}">${ar(q.num)}</button>`; }).join('')}</div>`).join('')}</div><div class="acts"><button type="button" class="btn a big" data-act="submit">سلّم الورقة</button></div></div></div>`;
  };
  const submit = () => { const e = cur, x = X(e.id); e.q.forEach(q => { if (x.mode === 't' && x.ok[q.id] != null) return; x.ok[q.id] = grade(q, x.a[q.id]); tally(q, x.a[q.id]); }); x.score = e.q.reduce((a, q) => a + q.m * x.ok[q.id], 0); x.best = Math.max(x.best || 0, x.score); x.done = 1; x.n++; if (!left(e).length) x.seal = 1; save(); result(e.id, 1); };
  const word = s => s >= 40 ? 'الدرجة الكاملة!' : s >= 36 ? 'ممتاز!' : s >= 30 ? 'جيد جدًا!' : s >= 24 ? 'بداية جيدة' : 'الرحلة بدأت';
  const result = (id, hot) => {
    const e = byId(id), x = X(id); cur = e; paint(e.c); go('view'); const w = wrongs(e), l = left(e), okN = e.q.length - w.length, hp = x.help || {}, nh = e.q.filter(q => hp[q.id]).length;
    const weak = Object.entries(w.reduce((a, q) => { skills(q, x.a[q.id]).forEach(([k, ok]) => { if (!ok) a[k] = (a[k] || 0) + 1; }); return a; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 4);
    view.innerHTML = `<div class="sta"><div class="big0">${scene(e.sc || id)}<button type="button" class="sq" data-act="home" aria-label="الرئيسية">${ui('back', 28)}</button></div><div class="pnl"><h2>${word(x.score / full(e) * 40)}</h2><div class="scr">${mascot(x.score >= full(e) * .6 ? 'yay' : 'hi')}<div class="n">${f1(x.score)}<small> / ${ar(full(e))}</small></div>${sealed(e) ? stamp(e.sc || id, e.n, 1) : ''}</div><div class="cnt"><span>${ar(okN)} صحيحة</span><span>${ar(w.length)} تحتاج مراجعة</span>${nh ? `<span>${ar(nh)} بمساعدة الشرح</span>` : ''}<span>${ar(Math.max(1, Math.round(x.sec / 60)))} دقيقة</span></div><p>${l.length ? 'الخطأ هو المكان الذي نتعلم منه. نطّوط يمشي معك في كل سؤال خطوة خطوة.' : w.length ? 'فهمت كل أخطائك، وأخذت ختم المحطة!' : 'لا توجد أخطاء! أخذت ختم المحطة.'}</p><div class="acts" style="margin-top:20px">${l.length ? `<button type="button" class="btn a big" data-act="fix" data-id="${id}">افهم أخطاءك (${ar(l.length)})</button>` : `<button type="button" class="btn a big" data-act="home">إلى المحطة التالية</button>`}<button type="button" class="btn t" data-act="start" data-id="${id}" data-m="x">أعد الورقة</button></div>${weak.length ? `<div class="ls"><h3>دروس تقوّيك</h3><div class="chips">${weak.map(([k]) => `<button type="button" class="chip" style="font-size:18px" data-act="lesson" data-k="${k}">${ar(SK[k][0])}</button>`).join('')}</div></div>` : ''}<div class="ls">${e.s.map(s => `<h3>${s.n}</h3>${s.q.map(q => { const g = x.ok[q.id], fx = x.fix[q.id], c = g === 1 ? '' : fx ? 'und' : g > 0 ? 'h' : 'x'; return `<button type="button" class="ri ${c}" data-act="one" data-q="${q.id}"><i>${g === 1 || fx ? ui('check', 24) : ui('x', 24)}</i><span><span class="rq">${ar(q.num)}. ${mk(q.q.replace(/\n/g, ' '))}</span><small>${hp[q.id] ? 'بعد الشرح. ' : ''}إجابتك: ${shown(q, x.a[q.id])}${g === 1 ? '' : fx ? `، والصحيح: ${shown(q, right(q))}` : ''}</small></span><em>${g === 1 ? '' : fx ? 'فهمتها' : 'افهمها'}</em></button>`; }).join('')}`).join('')}</div></div></div>`;
    if (hot) { sfx.win(); setTimeout(() => $('.scr', view) && party($('.scr', view)), 350); }
  };

  /* ---------- جلسة الشرح ---------- */
  const night = `<svg class="ngt" viewBox="0 0 800 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#fff">${Array.from({ length: 34 }, (_, i) => `<circle class="tw${i % 3}" cx="${(i * i * 53 + i * 97) % 800}" cy="${(i * i * 31 + i * 59) % 470}" r="${1 + (i % 3) * .7}" opacity=".55"/>`).join('')}</g><g fill="#fff"><path opacity=".05" d="M0 620Q150 540 320 600T620 580T800 610V800H0z"/><path opacity=".06" d="M0 700Q200 610 420 690T800 660V800H0z"/><path opacity=".07" d="M0 760Q260 690 500 750T800 740V800H0z"/></g></svg>`;
  const shell = (title, n, close, at) => {
    dock(at); ls.hidden = false; if (!at) { document.body.style.overflow = 'hidden'; keyTo = null; }
    ls.innerHTML = `${night}<div class="lh"><button type="button" class="sq" id="lx" aria-label="إغلاق">${ui('x', 28)}</button><h2>${ar(title)}</h2><button type="button" class="sq ${reads() ? 'on' : ''}" id="lsay" aria-label="اقرأ لي تلقائيًا" aria-pressed="${reads()}">${ui('say', 26)}</button></div><div class="paws" aria-hidden="true">${paw.repeat(n)}</div><div class="lb"><div class="stage" id="stage"></div><div class="talk"><div class="jr" id="jr"></div><div class="bub" id="bub" aria-live="polite"></div><div class="ctl" id="ctl"></div></div></div>`;
    $('#lx').onclick = () => { hush(); close(); }; const sb = $('#lsay'); sb.onclick = () => { const on = !reads(); S.rd = on ? 1 : 0; if (on) S.snd = 1; save(); sb.classList.toggle('on', on); sb.setAttribute('aria-pressed', on); on ? now() : hush(); };
  };
  let now = () => {};
  const mood = m => { $('#jr').innerHTML = mascot(m); }, talk = (t, c = '', v = t, g = 0) => { const b = $('#bub'); b.className = 'bub ' + c; b.innerHTML = `<button type="button" class="sy" aria-label="اقرأ لي">${ui('say', 24)}</button>` + mk(t); now = () => say(v, g); $('.sy', b).onclick = now; if (reads()) now(); };
  const stage = (h, c = '') => { const s = $('#stage'); s.className = 'stage ' + c; s.onclick = null; if (h != null) { s.innerHTML = h; slim(s); } s.scrollTop = 0; return s; };
  /* يكبّر الرسمة حتى تملأ المسرح، ويصغّرها إذا كانت أعرض منه */
  const size = f => { f.style.zoom = 1; const s = $('#stage'), cs = getComputedStyle(s), W = s.clientWidth - parseFloat(cs.paddingLeft) * 2, H = s.clientHeight - parseFloat(cs.paddingTop) * 2, w = Math.max(1, ...[...f.children].map(c => Math.max(c.getBoundingClientRect().width, c.scrollWidth, c.firstElementChild ? c.firstElementChild.scrollWidth : 0))); return Math.max(.55, Math.min(innerWidth > 700 ? 2 : 1.35, W / w, H / f.scrollHeight)); };
  const put = (st, h, max = 9, near = 0) => { st.innerHTML = `<div class="fit">${h}</div>`; const f = st.firstElementChild; let z = size(f); if (!near || Math.abs(z - max) < max * .3) z = Math.min(max, z); f.style.zoom = z.toFixed(3); return z; };
  const ctl = h => { const c = $('#ctl'); c.innerHTML = h; c.onclick = null; return c; };
  const paws = k => $$('.paws svg', ls).forEach((p, i) => p.setAttribute('class', i < k ? 'd' : i === k ? 'c' : ''));
  const btn = (t, c = 'w') => `<button type="button" class="btn ${c}" data-go="1">${t}</button>`;

  let low = false; // الأول والثاني: نقرأ الخيارات المكتوبة أيضًا
  const see = () => { if (inl()) ls.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'nearest' }); };
  const play = (list, from, end) => {
    let i = -1; warm(list);
    const next = () => {
      i++; if (i >= list.length) return end(); paws(from + i); const p = list[i]; let hits = 0, miss = 0, over = false; const S0 = p.sl, st = stage(null, '');
      mood(p.o || p.tap || p.ord || S0 ? 'think' : 'point'); talk(p.s, '', p.lo ? [p.s, ...(low && p.o ? ocr(p.o) : [])] : p.s, p.lo ? 2 : 1); ls.scrollTop = 0;
      const zs = S0 ? Math.min(...[S0.min, Math.round((S0.min + S0.max) / 2), S0.max].map(k => put(st, S0.f(k)))) : 9, set = h => put(st, h, zs); const keep = !S0 && p.v == null && $('.fit', st), z0 = keep ? +keep.style.zoom || 1 : set(S0 ? S0.f(S0.v) : p.v || '');
      const win = el => { if (over) return; over = true; if (!inl()) keyTo = null; sfx.ok(); mood('yay'); talk(`**${pick(YES)}** ${p.y || ''}`, 'ok', undefined, p.lo ? 2 : 0); if (typeof p.w === 'function') p.w(st); else if (p.w) put(st, p.w, z0, 1); if (!still) party(el || $('#jr')); const c = ctl(btn(i === list.length - 1 ? 'تمام' : 'كمّل')); c.onclick = e => { if (e.target.closest('[data-go]') && c.contains(e.target)) { sfx.tap(); next(); } }; $('[data-go]', c).focus({ preventScroll: true }); see(); };
      const lose = (el, hint) => { if (over) return; miss++; sfx.no(); mood('oops'); const h = typeof p.h === 'function' ? p.h(S0 ? +$('#rng').value : 0) : p.h; talk(`**${pick(NO)}** ${hint || h || ''}`, 'no', undefined, p.lo ? 2 : 0); if (el) { el.classList.remove('sh'); void el.getBoundingClientRect(); el.classList.add('sh'); } if (p.hf) p.hf(st, miss); if (miss === 2 && !$('#hlp')) { const b = document.createElement('button'); b.type = 'button'; b.id = 'hlp'; b.className = 'btn t'; b.textContent = 'أرني الجواب'; b.onclick = () => { b.remove(); reveal(); }; $('#ctl').append(b); } see(); };
      const reveal = () => { if (p.o) { const b = $$('.co', $('#ctl')).find(x => x.dataset.r); win(b); } else if (S0) { for (let z = S0.min; z <= S0.max; z++) if (S0.ok(z)) { $('#rng').value = z; set(S0.f(z)); break; } win(); } else { if (p.tap) $$('[data-ok]', st).forEach(b => { if (!b.classList.contains('hit2')) { b.classList.add('hit', 'hit2'); hits++; p.t && p.t(b, hits, st); } }); else p.ord.slice(hits).forEach(k => drop(k)); win(); } };
      const drop = k => { const b = $$('[data-k]', st).find(x => x.dataset.k === String(k) && !x.classList.contains('used')); if (b) b.classList.add('used'); const t = $('.tray', st); if (t) t.insertAdjacentHTML('beforeend', `<span class="cd">${mk(k)}</span>`); hits++; };
      if (p.tap || p.ord) st.onclick = e => { const b = e.target.closest('[data-ok],[data-no],[data-k]'); if (!b || over || !st.contains(b)) return; if (p.ord) { if (b.classList.contains('used')) return; if (b.dataset.k === String(p.ord[hits])) { sfx.tap(); drop(p.ord[hits]); if (hits === p.ord.length) win(b); } else lose(b); return; } if (b.hasAttribute('data-ok')) { if (b.classList.contains('hit2')) return; b.classList.add('hit', 'hit2'); if (b.dataset.sub) b.classList.add('sub'); hits++; sfx.tap(); p.t && p.t(b, hits, st); if (hits >= p.tap) win(b); } else lose(b, p.hu && p.hu[b.dataset.u]); };
      let h = ''; if (S0) h += `<div class="sld"><button type="button" class="sq" data-s="1" aria-label="زد">+</button><input type="range" id="rng" min="${S0.min}" max="${S0.max}" value="${S0.v}" aria-label="حرّك"><button type="button" class="sq" data-s="-1" aria-label="أنقص">−</button><output id="out">${mk(S0.lab(S0.v))}</output></div>`;
      if (p.o) { const r = p.o[p.a || 0], l = p.sh === 0 ? p.o : EX.shf(p.o); h += l.map(x => `<button type="button" class="co" ${x === r ? 'data-r="1"' : ''}><span>${mk(x)}</span></button>`).join(''); } else if (S0) h += btn('هذا هو', 'a'); else if (p.tap || p.ord) h += `<span class="tip">${ui('hand', 28)} المس الرسمة</span>`; else h += btn(p.btn || 'كمّل');
      const c = ctl(h);
      if (S0) { const r = $('#rng'), up = () => { set(S0.f(+r.value)); $('#out').innerHTML = mk(S0.lab(+r.value)); }; r.oninput = up; }
      c.onclick = e => { const b = e.target.closest('button'); if (!b || !c.contains(b) || over || b.id === 'hlp') return; if (b.dataset.s) { const r = $('#rng'); r.value = +r.value + +b.dataset.s; r.oninput(); sfx.tap(); return; } if (b.dataset.go) { if (S0) S0.ok(+$('#rng').value) ? win() : lose(); else { sfx.tap(); next(); } return; } if (b.classList.contains('co')) { if (b.dataset.r) { b.classList.add('ok'); win(b); } else { b.classList.add('bad'); b.disabled = true; lose(null); } } };
      see();
    }; next();
  };
  /* سؤال داخل الجلسة */
  const keep = (q, v) => q.t !== 'f' || !v ? fresh(q) : q.f.map((f, i) => { const e = clone(empty(f)); return f.t === 'match' ? f.a.map((a, j) => a >= 0 && v[i][j] === a ? a : null) : g1(f, v[i]) === 1 ? clone(v[i]) : e; });
  const quiz = (q, t, done, again, v = fresh(q), re = 'اشرح لي') => {
    const st = stage('', 'ask'); ask(st, q, v, () => {}); mood('hi'); low = q.gr < 3; talk(t, '', [t, ...spoken(q)], 2); const c = ctl(`${btn('تحقق', 'a')}<button type="button" class="btn t" data-re="1">${re}</button>`);
    c.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.re) return again(); if (!b.dataset.go) return; if (!state(q, v)) { talk('اختر إجابتك أولًا، ثم انقر تحقق.', 'no'); return; } if (grade(q, v) === 1) { keyTo = null; st.onclick = null; sfx.win(); mood('yay'); party(st); done(); } else { sfx.no(); mood('oops'); talk(`**${pick(NO)}** ارجع للخطوات التي مشيناها، أو أعد الشرح.`, 'no'); $('[data-re]', c).textContent = 'أعد الشرح'; } };
  };
  const gen = k => { let q; for (let i = 0; i < 20; i++) { q = G[k](); if (q.o.length > 2) break; } return q; };
  /* شرح سؤال من الورقة */
  const explain = (e, q, v, after, label) => {
    const x = X(e.id), g = x.ok[q.id] ?? grade(q, v), list = steps(g === 1 ? (q.x.length ? q.x : q.f.flatMap(f => f.x || (f.xs || []).flat())) : whyX(q, v)), mt = q.t === 'f' && q.f[0].t === 'match', k = (skills(q, v).find(s => !s[1]) || [mt ? null : q.k])[0], close = () => { ls.hidden = true; document.body.style.overflow = ''; x.mode === 't' && !x.done ? exam(e.id, x.i) : result(e.id); }; warm(list);
    low = q.gr < 3; const w = g === 1 ? '' : q.t === 't' ? q.w : q.w && v && q.w[v[0]];
    shell(mt ? 'نصل كل عبارة بما يناسبها' : SK[k][0], list.length + 2, close); paws(0); stage(`<div class="qt">${mk(q.q)}</div>${fig(q.g)}`, 'intro'); mood(g === 1 ? 'hi' : 'point');
    talk(g === 1 ? 'إجابتك صحيحة. نمشي في الطريق مرة أخرى لنثبّت الفكرة؟' : state(q, v) ? `كتبت: **${q.t === 'f' ? 'إجابة تحتاج مراجعة' : q.t === 't' ? (v[0] ? 'صح' : 'خطأ') : q.o[v[0]]}**.\n${w || 'لن أعطيك الجواب، بل سنكتشفه معًا.'}` : 'تركت هذا السؤال. نكتشف حله معًا خطوة خطوة.', '', g === 1 || !state(q, v) ? undefined : ['انظر إلى إجابتك مرة أخرى.', w || 'لن أعطيك الجواب، بل سنكتشفه معًا.']);
    const c = ctl(btn('هيّا نفكّر', 'a')), run = () => play(list, 1, () => { paws(list.length + 1); quiz(q, 'الآن ارجع إلى السؤال نفسه، والجواب عندك!', () => { x.fix[q.id] = 1; if (x.done && !left(e).length) x.seal = 1; save(); paws(99); const z = ctl(`${btn(label || 'تمام', 'a')}${k ? '<button type="button" class="btn w" data-sim="1">جرّب سؤالًا مشابهًا</button>' : ''}`); talk(`**${pick(YES)}** فهمتها، ولن تخدعك مرة ثانية.`, 'ok'); z.onclick = n => { const b = n.target.closest('button'); if (!b) return; if (b.dataset.sim) similar(k, after, label); else if (b.dataset.go) after(); }; }, run, keep(q, v), 'أعد الشرح'); });
    c.onclick = n => { if (n.target.closest('[data-go]')) { sfx.tap(); run(); } };
  };
  const similar = (k, after, label) => { const q = gen(k), run = () => play(steps(q.x), 0, () => quiz(q, 'والآن؟', fin, run)), fin = () => { const z = ctl(`${btn(label || 'تمام', 'a')}<button type="button" class="btn w" data-sim="1">واحد غيره</button>`); talk(`**${pick(YES)}** حتى مع أرقام جديدة!`, 'ok'); z.onclick = n => { const b = n.target.closest('button'); if (!b) return; if (b.dataset.sim) similar(k, after, label); else if (b.dataset.go) after(); }; }; quiz(q, 'نفس الفكرة بأرقام جديدة. جرّبها وحدك.', fin, run); };
  const fixAll = id => { const e = byId(id); cur = e; paint(e.c); const nx = () => { const l = left(e); if (!l.length) { X(id).seal = 1; save(); return result(id, 1); } const q = l[0]; explain(e, q, X(id).a[q.id], nx, l.length > 1 ? `الخطأ التالي (${ar(l.length - 1)})` : 'شاهد الختم'); }; nx(); };
  /* درس مستقل: شرح ثم ثلاث إجابات صحيحة */
  const lesson = k => {
    const back = home.hidden ? () => result(cur.id) : () => { ls.hidden = true; document.body.style.overflow = ''; drawHome(); }; let won = 0; const q = gen(k), list = steps(q.x); shell(SK[k][0], list.length + 4, back); paws(0); warm(list);
    stage(`<div class="qt">${mk(q.q)}</div>${fig(q.g)}`, 'intro'); mood('hi'); low = q.gr < 3; talk('هذا مثال على الدرس. نحلّه معًا خطوة خطوة، ثم تجرّب وحدك.', '', ['هذا مثال على الدرس. نحلّه معًا خطوة خطوة، ثم تجرّب وحدك.', ...spoken(q)], 2);
    const turn = () => { paws(list.length + 1 + won); const z = gen(k), rerun = () => play(steps(z.x), 0, () => quiz(z, 'والآن؟', good, rerun)), good = () => { won++; paws(list.length + 1 + won); const t = S.sk[k] = S.sk[k] || { w: 0, r: 0 }; t.r++; if (won > 2) { S.star[k] = 1; save(); sfx.win(); talk(`**أتقنت الدرس!** ثلاث إجابات صحيحة في «${SK[k][0]}».`, 'ok'); ctl(`${btn('تمام', 'a')}<button type="button" class="btn w" data-m="1">أسئلة أكثر</button>`).onclick = e => { const b = e.target.closest('button'); if (b) { if (b.dataset.m) { won = 2; turn(); } else back(); } }; } else { save(); talk(`**${pick(YES)}** ${won === 1 ? 'واحدة من ثلاث.' : 'اثنتان من ثلاث.'}`, 'ok'); ctl(btn('السؤال التالي', 'a')).onclick = e => e.target.closest('button') && turn(); } }; quiz(z, won ? 'سؤال جديد:' : 'دورك الآن! أجب عن 3 أسئلة لتتقن الدرس.', good, rerun); };
    ctl(btn('ابدأ الشرح', 'a') + '<button type="button" class="btn t" data-sk="1">إلى الأسئلة مباشرة</button>').onclick = e => { const b = e.target.closest('button'); if (!b) return; sfx.tap(); b.dataset.sk ? turn() : play(list, 1, turn); };
  };

  /* ---------- الأوامر ---------- */
  const sure = (b, t) => { if (b.dataset.sure) { delete b.dataset.sure; return true; } const o = b.innerHTML; b.dataset.sure = 1; b.textContent = t; setTimeout(() => { if (b.dataset.sure) { delete b.dataset.sure; b.innerHTML = o; } }, 4000); return false; };
  const A = {
    home: toHome, station: b => station(b.dataset.id), exam: b => exam(b.dataset.id), result: b => result(b.dataset.id), fix: b => fixAll(b.dataset.id), lesson: b => lesson(b.dataset.k), grid, check: check1,
    submit: b => { const e = cur, n = e.q.filter(q => state(q, X(e.id).a[q.id]) < 2).length; if (!n || sure(b, ar(`بقي ${n}. اضغط مرة ثانية للتسليم`))) submit(); },
    start: b => { const o = S.ex[b.dataset.id] || {}, e0 = byId(b.dataset.id); if ((o.done ? left(e0).length : ansN(e0)) && !sure(b, 'تُمسح إجاباتك. اضغط مرة ثانية للتأكيد')) return; S.ex[b.dataset.id] = { a: {}, help: {}, i: 0, mode: b.dataset.m, done: 0, ok: {}, fix: {}, sec: 0, n: o.n || 0, best: o.best || 0, seal: o.seal || 0 }; EXAMS.forEach(e => e.q.forEach(q => delete pads[b.dataset.id + q.id])); save(); exam(b.dataset.id, 0); },
    help: b => help(b),
    next: () => exam(cur.id, X(cur.id).i + 1), prev: () => exam(cur.id, X(cur.id).i - 1), jump: b => exam(cur.id, +b.dataset.i),
    one: b => { const e = cur, q = e.q.find(z => z.id === b.dataset.q); explain(e, q, X(e.id).a[q.id], () => result(e.id), 'إلى النتيجة'); },
    pad: b => { padOn = !padOn; b.classList.toggle('on', padOn); $('.pd', view).classList.toggle('on', padOn); pad && pad(); if (padOn) $('.pd', view).scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'nearest' }); },
    snd: b => { S.snd = S.snd ? 0 : 1; save(); b.classList.toggle('on', !S.snd); b.innerHTML = ui(S.snd ? 'say' : 'mute', 26); sfx.tap(); },
    rdq: b => { S.snd = 1; say(spoken(cur.q[X(cur.id).i]), 2); },
    grade: b => pickGrade(+b.dataset.g), toGr: () => $('#grades').closest('section').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }),
    wipe: b => { if (!sure(b, 'اضغط مرة ثانية للتأكيد')) return; b.textContent = 'تم المسح'; S = { ...blank(), snd: S.snd, rd: S.rd, gr: S.gr }; save(); drawHome(); }
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && A[b.dataset.act]) { if (b.dataset.act !== 'snd') sfx.tap(); A[b.dataset.act](b); } });
  $('#nm').addEventListener('input', e => { S.name = e.target.value; save(); });
  addEventListener('visibilitychange', () => { if (document.hidden) { hush(); } else last = Date.now(); });

  $('#heroArt').innerHTML = hero(); $('#guide').innerHTML = mascot('hi'); $('.hero p').textContent = ar($('.hero p').textContent); $$('.band>.in>p').forEach(p => { p.textContent = ar(p.textContent); }); $('.foot p').textContent = ar($('.foot p').textContent);
  $('#credit').innerHTML = `${othio}<span>© Othio · جميع الحقوق محفوظة</span>`;
  drawHome();
  if (location.hostname === '127.0.0.1') window.__q = { S: () => S, keysOf, spoken, ocr, grade, right, explain, exam, result, lesson, station, byId, steps, fresh, state }; // للفحص
}
