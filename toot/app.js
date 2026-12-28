{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const en = (s) => `<bdi class="en" lang="en" dir="ltr">${esc(s)}</bdi>`;
/* النص العربي: أي كلمة إنجليزية داخله تنعزل باتجاهها */
const ar = (s) => String(s).split(/([A-Za-z][A-Za-z0-9'’?!.,+\/ _-]*[A-Za-z0-9'’?!]|[A-Za-z])/g).map((p, i) => i % 2 ? en(p) : esc(p)).join('');
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- الحفظ ---------- */
const KEY = 'toot.v1'; let S = { name:'', done:{}, wrong:{}, pos:null, b:0, own:['berry'], col:'berry', acc:'', pass:[], at:'', seen:{}, gift:'', strk:0 };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, keep = save;
const paintTrain = () => { const c = PAL[S.col] || PAL.berry, st = document.documentElement.style; ['--t1', '--t2', '--t3'].forEach((v, i) => st.setProperty(v, c[i + 1])); };

/* ---------- الرموز ---------- */
const sv = (b, v = 24) => `<svg viewBox="0 0 ${v} ${v}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
const I = { snd: sv('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.300a8 8 0 0 1 0 11.400"/>'), ok: sv('<path d="M5 13l5 5L20 7" stroke-width="3.6"/>'), no: sv('<path d="M6 6l12 12M18 6L6 18" stroke-width="3.6"/>'),
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.500l2.900 6.200 6.800.8-5 4.700 1.300 6.700L12 17.600l-6 3.300 1.300-6.700-5-4.700 6.800-.8z"/></svg>' };
const FACE = (t, sad) => TRAIN({ t:esc(t), m:sad ? 'sad' : 'joy', a:S.acc, cls:'big' });
/* التوت: العملة اللي تشتري من الكراج */
const berry = (n) => { S.b = (S.b || 0) + n; save(); $$('.bc .bn').forEach(x => { x.textContent = S.b; if (!RM) x.parentNode.animate([{ transform:'none' }, { transform:'scale(1.22)' }, { transform:'none' }], 320); }); };
const purse = () => `<span class="bc" aria-label="رصيد التوت">${BERRY}<b class="bn">${S.b || 0}</b></span>`;
const burst = (el, n = 26) => { if (RM || !el) return; const r = el.getBoundingClientRect(), c = ['#ffcf33', '#e8266d', '#2a8cf2', '#1bb47c', '#8a48e0', '#ff8a1f']; for (let i = 0; i < n; i++) { const d = document.createElement('i'), x = (Math.random() - .5) * Math.min(innerWidth, 520), y = -110 - Math.random() * 250; d.className = 'cf'; d.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + 10}px;background:${c[i % 6]};${i % 3 ? '' : 'border-radius:50%'}`; document.body.append(d); d.animate([{ transform:'none', opacity:1 }, { transform:`translate(${x * .7}px,${y}px) rotate(${Math.random() * 400}deg)`, opacity:1, offset:.4 }, { transform:`translate(${x}px,${y + 360}px) rotate(${Math.random() * 900}deg)`, opacity:0 }], { duration:1100 + Math.random() * 600, easing:'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => d.remove(); } };

/* ---------- الصوت ---------- */
const au = new Audio(), fx = new Audio(), urls = {}; let pack, idx = {}, last = '', slow = false, want = '';
document.documentElement.classList.add('ld');
const ready = Promise.all([fetch('voice.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }), fetch('voice.json').then(r => r.json())])
  .then(([a, b]) => { pack = a; idx = b; }).catch(() => { pack = null; }).finally(() => { document.documentElement.classList.remove('ld'); if (want) say(want, 1); want = ''; });
const len = (t) => idx[t] ? idx[t][1] : 0;
const clip = (t) => { const p = idx[t]; return p && pack ? urls[t] || (urls[t] = URL.createObjectURL(new Blob([pack.slice(p[0], p[0] + p[1])], { type:'audio/mpeg' }))) : ''; };
const play = (a, u, r) => { a.src = u; a.defaultPlaybackRate = a.playbackRate = r || 1; const p = a.play(); if (p) p.catch(() => mute()); };
const mute = () => $$('.au.pl').forEach(x => x.classList.remove('pl'));
function say(t, auto) {
  if (!t) return; slow = !auto && t === last && !slow; last = t; mute();
  const u = clip(t);
  if (u) { play(au, u, slow ? .65 : 1); $$('.au').forEach(x => x.dataset.v === t && x.classList.add('pl')); }
  else if (pack === undefined) want = t;
  else if (window.speechSynthesis) { speechSynthesis.cancel(); const s = new SpeechSynthesisUtterance(t); s.lang = 'en-US'; s.rate = slow ? .6 : .85; speechSynthesis.speak(s); }
}
const ding = (k) => { const u = clip('~' + k); if (u) play(fx, u); };
au.onended = mute;
const wake = () => { ['touchend', 'click', 'keydown'].forEach(v => removeEventListener(v, wake, true)); const b = new Uint8Array(844), v = new DataView(b.buffer), w = (o, s) => [...s].forEach((c, i) => b[o + i] = c.charCodeAt(0)); w(0, 'RIFF'); v.setUint32(4, 836, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, 800, true); const u = URL.createObjectURL(new Blob([b], { type:'audio/wav' })); play(au, u); play(fx, u); };
['touchend', 'click', 'keydown'].forEach(v => addEventListener(v, wake, true));
document.addEventListener('click', e => { const b = e.target.closest('.au'); if (b) { e.preventDefault(); say(b.dataset.v); } });
const aud = (t) => `<button class="au" type="button" data-v="${esc(t)}" aria-label="اسمعي، والمسة الثانية أبطأ">${I.snd}</button>`;
const ex = (e) => `<div class="ex">${aud(e[0])}<div><p class="en" lang="en">${esc(e[0])}</p><p>${ar(e[1])}</p></div></div>`;

/* ---------- عربات القطار ---------- */
const LAB = { sub:'فاعل', aux:'مساعد', verb:'فعل', obj:'تكملة', sig:'إشارة' };
const cars = (a, o = {}) => a.map(c => {
  let t = esc(c.t); if (c.n) t = t.replace(esc(c.n), `<u>${esc(c.n)}</u>`);
  if (o.s && c.k === 'v') t = t.replace(/(es|s)$/, '<mark>$1</mark>'); if (o.s && c.k === 'aux') t = t.replace(/^([Dd]oe)s/, '$1<mark>s</mark>');
  return `<span class="c ${c.r}" data-k="${c.k}">${o.lab ? `<small>${LAB[c.r]}</small>` : ''}${t}</span>`; }).join('');
function fit(el) { el.classList.remove('wr'); el.style.fontSize = '20px'; const W = el.clientWidth, n = [...el.children].reduce((a, x) => a + (x.offsetWidth || parseFloat(getComputedStyle(x).width) || 0) + 7, -7); if (n > W) { const f = 20 * W / n - .2; if (f >= 14.5) el.style.fontSize = f + 'px'; else { el.style.fontSize = '17px'; el.classList.add('wr'); } } }
function flip(sc, fn, z = 1) {
  const o = {}; $$('.c', sc).forEach(e => o[e.dataset.k] = e.getBoundingClientRect()); const had = Object.keys(o).length; fn(); $$('.tr', sc).forEach(fit); if (!had || RM) return;
  $$('.c', sc).forEach(e => { const a = o[e.dataset.k], n = e.getBoundingClientRect();
    if (!a) return e.animate([{ transform:'translateY(-60px)', opacity:0 }, { transform:'none', opacity:1 }], { duration:480, easing:'cubic-bezier(.2,1.2,.4,1)' });
    const x = (a.left - n.left) / z, y = (a.top - n.top) / z; if (Math.abs(x) + Math.abs(y) < 2) return;
    const h = e.classList.contains('aux') ? -52 : 0;
    e.animate([{ transform:`translate(${x}px,${y}px)` }, ...(h ? [{ transform:`translate(${x / 2}px,${y / 2 + h}px)` }] : []), { transform:'none' }], { duration:640, easing:'cubic-bezier(.3,.9,.3,1)' }); });
}
addEventListener('resize', () => $$('.tr').forEach(fit)); if (document.fonts) document.fonts.addEventListener('loadingdone', () => $$('.tr').forEach(fit));
const seg = (g, list, cur, c = '') => `<div class="seg ${c}" role="group">${list.map(([v, l]) => `<button type="button" data-g="${g}" data-v="${v}" aria-pressed="${v === cur}">${ar(l)}</button>`).join('')}</div>`;
const SUBJ = [['I', 'I أنا'], ['She', 'She هي'], ['They', 'They هم']], FORM = { a:'مثبت', n:'نفي', q:'سؤال' }, TN = ['ps', 'pc', 'pp', 'pas', 'pac', 'pv'];
const PV = [['honey', 'honey العسل'], ['stories', 'stories القصص'], ['fish', 'fish السمك']], VB = [['play', 'play'], ['eat', 'eat'], ['write', 'write'], ['study', 'study']];

/* المختبر: قطار واحد وأزرار تغيّر عرباته */
function bench(b, o) {
  let st = { tn:o.tn, sb:o.sb || 'She', vb:o.vb, f:'a' }, first = 1;
  b.innerHTML = (o.h ? `<h2>${ar(o.h)}</h2>` : '') + (o.p ? `<p>${ar(o.p)}</p>` : '') + `<div class="c0"></div><div class="stage"><div class="tr${o.lab ? ' lab' : ''}"></div><div class="say"></div></div><div class="c1" style="display:grid;gap:12px"></div>`;
  const draw = () => {
    const pv = st.tn === 'pv'; if (pv !== !!C.passive[st.vb]) st.vb = pv ? 'honey' : 'play';
    const a = C.make(st.tn, st.sb, st.vb, st.f), t = C.text(a);
    flip($('.stage', b), () => { $('.tr', b).innerHTML = LOCO + cars(a, { lab:o.lab, s:st.tn === 'ps' && st.sb === 'She' }); });
    $('.say', b).innerHTML = aud(t) + `<p>${ar(o.lab ? C.sum[st.tn].l || 'She is eating lunch now. يعني: هي تأكل الغداء الآن.' : C.why(st.tn, st.sb, st.vb, st.f))}</p>`;
    $('.c0', b).innerHTML = o.all ? seg('tn', TN.map(k => [k, C.lines[k].n]), st.tn) : '';
    $('.c1', b).innerHTML = o.lab ? '' : (o.m.length > 1 ? seg('f', [...o.m].map(k => [k, FORM[k]]), st.f, 'f') : '') + (pv ? seg('vb', PV, st.vb) : seg('sb', SUBJ, st.sb) + (o.all ? seg('vb', VB, st.vb) : ''));
    if (o.all) tint(st.tn); if (!first) say(t, 1); first = 0;
  };
  b.onclick = (e) => { const x = e.target.closest('[data-g]'); if (x) { st[x.dataset.g] = x.dataset.v; draw(); } };
  draw();
}

/* خط الزمن: يمين = الماضي ، يسار = المستقبل */
const tl = (k) => { const L = 'var(--l)', d = (x, r = 10, p = 0) => `<circle ${p ? `class="p" style="animation-delay:${p - .3}s"` : ''} cx="${x}" cy="56" r="${r}" fill="${L}"/>`;
  const m = { ps: [300, 257, 213, 170, 127, 83, 40].map((x, i) => d(x, 9, .3 + i * .25)).join(''),
    pc: `<circle cx="170" cy="56" r="25" fill="${L}" opacity=".22"/>${d(170, 14, .3)}`,
    pp: `${d(290, 11)}<path d="M286 40Q236-6 184 34" stroke="${L}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M200 30 183 35 187 18" stroke="${L}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="170" cy="56" r="11" fill="var(--bg)" stroke="${L}" stroke-width="6"/>`,
    pas: `<circle cx="280" cy="56" r="17" fill="${L}"/><path d="M272 56l6 7 11-13" stroke="var(--on)" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    pac: `<path d="M318 56H214" stroke="${L}" stroke-width="20" stroke-linecap="round"/><text x="286" y="34" text-anchor="middle">كنت نائمة</text><path class="p" d="M238 24 222 56H234L226 84 250 48H238L248 24Z" fill="#ffc92b" stroke="var(--ink)" stroke-width="2.500" stroke-linejoin="round"/><text x="214" y="22" text-anchor="middle">رنّ!</text>` };
  return m[k] ? `<svg class="tl" viewBox="0 0 340 112" role="img" aria-label="خط زمني يوضح ${C.lines[k].n}"><path d="M20 56H320" stroke="var(--ln)" stroke-width="8" stroke-linecap="round"/><path d="M170 40V74" stroke="var(--mut)" stroke-width="3"/>${m[k]}<text x="292" y="104" text-anchor="middle">الماضي</text><text x="170" y="104" text-anchor="middle">الآن</text><text x="48" y="104" text-anchor="middle">المستقبل</text></svg>` : ''; };

/* ---------- مشغّل المحطات ---------- */
let run = null; const bd = $('#bd'), go = $('#go'), fbx = $('#fb');
const cls = (k) => C.lines[k] && C.lines[k].word ? 'wd' : k; let bk = 1;
const dayOf = (k) => { const i = C.days.findIndex(d => d.l.includes(k)); return i < 0 ? 0 : i + 1; }, tint = (k, w) => { bk = w || dayOf(k) || bk; $('#scr').className = `${cls(k)} b${bk}`; };
const foot = (l, on, fn) => { go.textContent = l; go.disabled = !on; go.onclick = fn; };
const sent = (s, fill, hl) => s.split(/(\[[^\]]+\]|___)/).map(p => p === '___' ? `<span class="bl">${fill ? esc(fill) : '&nbsp;'}</span>` : p[0] === '[' ? (hl ? `<mark>${esc(p.slice(1, -1))}</mark>` : esc(p.slice(1, -1))) : esc(p)).join('');
const PRAISE = ['يا سلام!', 'ممتازة!', 'بالضبط!', 'بطلة!', 'صح عليك!']; let streak = 0;
const note = (ok, t, x) => { fbx.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${TRAIN({ m:ok ? 'joy' : 'sad', a:S.acc })}<div><b>${t}</b>${x}</div></div>`; };
function judge(ok, q, nt) {
  run.tot++; if (ok) { run.ok++; streak++; } else { run.miss.push(q); streak = 0; }
  if (q.id) { if (run.shop) { if (ok) { if (--S.wrong[q.id] <= 0) delete S.wrong[q.id]; } else S.wrong[q.id] = 2; } else if (!ok) S.wrong[q.id] = 2; save(); }
  const x = ok && streak % 3 === 0 ? 2 : 0; if (ok) { berry(1 + x); burst(go, x ? 46 : 22); }
  ding(ok ? x ? 'coin' : 'ok' : 'no'); if (q.full) setTimeout(() => run && say(q.full, 1), 420);
  const fl = !ok && filmOf(q.id);
  note(ok, ok ? x ? `${streak} صح ورا بعض! +3 توت` : PRAISE[Math.random() * PRAISE.length | 0] : nt || 'مو هذي، شوفي الصحيح', ar(q.why || '') + (fl ? `<button class="exb" type="button" data-film="${fl}">${PLAY}خلّي العم مسافر يشرح</button>` : ''));
  foot('التالي', 1, next); go.focus({ preventScroll:true });
}
const film = FILM({ $, $$, esc, ar, cars, flip, RM, burst, ding, clip, len, ready, mute, au, S, C, title:(id) => titleOf(id) }), seen = (id) => { if (S.seen[id]) return; S.seen = { ...S.seen, [id]:1 }; berry(3); };
ready.then(() => film.load());
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4.500v15l12-7.500z" fill="currentColor"/></svg>';
/* بعد الجواب الغلط: حلقة القاعدة تنفتح فوق السؤال وترجع له */
const filmOf = (q) => { const m = (q || '').match(/^x?([a-z]+)(\d?)\./); return !m ? '' : FILMS[m[1] + m[2]] ? m[1] + m[2] : FILMS[m[1] + 1] ? m[1] + 1 : ''; };
document.addEventListener('click', (e) => { const b = e.target.closest('[data-film]'); if (!b) return; const id = b.dataset.film, o = document.createElement('div'), off = () => { film.stop(); o.remove(); removeEventListener('keydown', key); go.focus({ preventScroll:true }); }, key = (v) => { if (v.key === 'Escape') off(); };
  o.className = `ovl ${cls(part(id).k)}`; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', titleOf(id)); o.innerHTML = '<div class="flm"><div class="fh"></div><button class="btn" type="button">فهمت، نرجع للسؤال</button></div>'; document.body.append(o); $('.btn', o).onclick = off; addEventListener('keydown', key); $('.btn', o).focus({ preventScroll:true }); film.play(id, $('.fh', o), () => seen(id)); });
const R = {
  film: (s, b) => { b.className = 'flm'; b.innerHTML = '<div class="fh"></div>'; foot('التالي', 1, next); go.classList.add('soft'); film.play(s.id, $('.fh', b), () => { seen(s.id); go.classList.remove('soft'); if (!RM) go.animate([0, 1, 0, 1, 0].map(v => ({ transform:`scale(${1 + v * .05})` })), 1200); }); },
  idea: (s, b) => { b.innerHTML = `<h2>${ar(s.h)}</h2><p>${ar(s.p)}</p>${tl(run.line)}${ex(s.ex)}`; say(s.ex[0], 1); },
  say: (s, b) => { b.innerHTML = `<h2>${ar(s.h)}</h2><p>${ar(s.p)}</p>${ex(s.ex)}`; say(s.ex[0], 1); },
  tip: (s, b) => { b.innerHTML = `<h2>${ar(s.h)}</h2><p>${ar(s.p)}</p><div class="bg">${s.bad ? `<p class="b">${I.no}<span lang="en">${esc(s.bad)}</span></p>` : ''}<p class="g">${s.bad ? I.ok : ''}<span lang="en" style="flex:1">${esc(s.good)}</span>${aud(s.good)}</p></div><p>${ar(s.why)}</p>`; },
  show: (s, b) => bench(b, { ...s, m:'' }), train: (s, b) => bench(b, s),
  signs: (s, b) => { b.innerHTML = `<h2>${ar(s.h)}</h2><p>${ar(s.p)}</p><div class="sgs">${s.l.map(x => `<button class="sg" type="button" data-w="${esc(x[0])}"><b lang="en" dir="ltr">${esc(x[0])}</b><span>${ar(x[1])}</span></button>`).join('')}</div>${s.trick ? `<div class="trick"><b>السر</b>${ar(s.trick)}</div>` : ''}`;
    b.onclick = (e) => { const x = e.target.closest('.sg'); if (x) { x.classList.add('on'); say(x.dataset.w); } }; },
  swap: (s, b) => { let v = 'fish', on = 0; b.innerHTML = `<h2>${ar(s.h)}</h2><p>${ar(s.p)}</p><div class="stage"><div class="tr"></div><div class="say"></div></div><div class="c1" style="display:grid;gap:12px"></div>`;
    const draw = (q) => { const P = C.passive[v], t = on ? `${P.s} ${P.x} ${P.v} ${P.r}.` : P.act.join(' ') + '.';
      flip($('.stage', b), () => { $('.tr', b).innerHTML = LOCO + cars(on ? [{ k:'o', r:'obj', t:P.s }, { k:'aux', r:'aux', t:P.x }, { k:'v', r:'verb', t:P.v }, { k:'d', r:'sub', t:P.r + '.' }] : [{ k:'d', r:'sub', t:P.act[0] }, { k:'v', r:'verb', t:P.act[1] }, { k:'o', r:'obj', t:P.act[2] + '.' }]); });
      $('.say', b).innerHTML = aud(t) + `<p>${ar(on ? `${P.ar}. جات العربة الصفراء ${P.x}، والفعل صار بالتصريف الثالث.` : 'جملة عادية: الفاعل قدام وهو اللي يسوي الفعل.')}</p>`;
      $('.c1', b).innerHTML = `<button class="btn" type="button" data-t="1">${on ? 'رجّعيها جملة عادية' : 'حوّلي إلى مبني للمجهول'}</button>` + seg('v', [['fish', 'fish السمك'], ['honey', 'honey العسل'], ['stories', 'stories القصص']], v); if (q) say(t, 1); };
    b.onclick = (e) => { if (e.target.closest('[data-t]')) on ^= 1; else { const x = e.target.closest('[data-g]'); if (!x) return; v = x.dataset.v; on = 0; } draw(1); }; draw(); },
  couple: (s, b) => { let n = 0, on = 0; b.innerHTML = `<h2>${ar(s.h)}</h2><p>${ar(s.p)}</p><div class="stage" style="display:grid;gap:14px"><div class="tr a"></div><div class="tr b"></div><div class="say"></div></div><div class="c1" style="display:grid;gap:12px"></div>`;
    const draw = (q) => { const P = C.couple[n], A = [{ k:'a0', r:'obj', t:P.a[0] }, { k:'a1', r:'sub', t:on ? P.a[1].replace('.', '') : P.a[1] }], B = { k:'b1', r:'obj', t:P.b[1] };
      flip($('.stage', b), () => { $('.a', b).innerHTML = LOCO + cars(on ? [...A, { k:'w', r:'cn', t:P.w }, B] : A); $('.b', b).hidden = on; $('.b', b).innerHTML = on ? '' : LOCO + cars([{ k:'b0', r:'aux', t:P.b[0] }, B]); });
      $('.say', b).innerHTML = (on ? aud(P.full) : '') + `<p>${ar(on ? P.why : 'جملتين منفصلتين، وبعض الكلام مكرر.')}</p>`;
      $('.c1', b).innerHTML = `<button class="btn" type="button" data-t="1">${on ? 'فكّي الوصلة' : 'اربطي'}</button>` + seg('n', [['0', 'doctor'], ['1', 'camera'], ['2', 'eagle']], '' + n); if (q && on) say(P.full, 1); };
    b.onclick = (e) => { if (e.target.closest('[data-t]')) on ^= 1; else { const x = e.target.closest('[data-g]'); if (!x) return; n = +x.dataset.v; on = 0; } draw(1); }; draw(); },
  card: (s, b) => { const w = s.w; b.innerHTML = `<div class="card">${PIC[w.pic]}<p class="wd1">${aud(w.en)}${en(w.en)}</p><h3>${ar(w.ar)}</h3></div>${ex([w.ex, w.exar])}`; say(w.en, 1); },
  pick: (s, b) => { const ord = shuffle(s.o.map((_, i) => i)); let done = 0;
    b.innerHTML = (s.read ? `<div class="read" lang="en">${aud(s.read)}${esc(s.read)}</div>` : '') + `<h3>${ar(s.ask || (s.s && s.s.includes('___') ? 'اختاري الكلمة الصحيحة' : 'اختاري الإجابة الصحيحة'))}</h3>` + (s.pic ? `<div class="card">${PIC[s.pic]}<h3>${ar(s.hint)}</h3></div>` : '') + (s.s ? `<div class="q" lang="en">${sent(s.s)}</div>` : '') + `<div class="op">${ord.map(i => `<button type="button" data-i="${i}">${s.arOpt ? ar(s.o[i]) : en(s.o[i])}</button>`).join('')}</div>`;
    foot('التالي', 0); if (s.auto) say(s.auto, 1);
    $('.op', b).onclick = (e) => { const x = e.target.closest('button'); if (!x || done) return; const i = +x.dataset.i;
      if (run.quiet) { $$('.op button', b).forEach(y => y.classList.toggle('sl', y === x)); run.ans[run.i] = i; return foot(run.i === run.steps.length - 1 ? 'تسليم الاختبار' : 'التالي', 1, next); }
      done = 1; $$('.op button', b).forEach(y => { const j = +y.dataset.i; if (j === s.a) { y.classList.add('ok'); y.insertAdjacentHTML('beforeend', I.ok); } else if (y === x) { y.classList.add('no'); y.insertAdjacentHTML('beforeend', I.no); } });
      if (s.s && s.s.includes('___')) $('.q', b).innerHTML = sent(s.s, s.o[s.a], 1); judge(i === s.a, s); }; },
  lis: (s, b) => { let done = 0; b.innerHTML = `<h3>اسمعي الكلمة واختاري صورتها</h3><div style="display:flex;justify-content:center">${aud(s.w.en).replace('class="au"', 'class="au xl"')}</div><div class="op pc4">${s.o.map((w, i) => `<button type="button" data-i="${i}" aria-label="صورة ${i + 1}">${PIC[w.pic]}</button>`).join('')}</div>`; foot('التالي', 0); say(s.w.en, 1);
    $('.op', b).onclick = (e) => { const x = e.target.closest('button'); if (!x || done) return; done = 1; $$('.op button', b).forEach((y, i) => s.o[i] === s.w ? y.classList.add('ok') : y === x && y.classList.add('no')); judge(s.o[+x.dataset.i] === s.w, { id:s.id, full:s.w.en, why:`${s.w.en} = ${s.w.ar}` }); }; },
  find: (s, b) => { let miss = 0, done = 0; const p = []; s.s.split(/(\[[^\]]+\])/).forEach(x => x[0] === '[' ? p.push({ t:x.slice(1, -1), y:1 }) : x.trim().split(' ').forEach(t => t && (/^[.?!,]+$/.test(t) && p.length ? p[p.length - 1].t += t : p.push({ t }))));
    b.innerHTML = `<h3>${run.line === 'go' ? 'المسي العربة الصفراء' : 'المسي الكلمة الدالة'}</h3><div class="q" lang="en">${p.map((x, i) => `<button type="button" data-i="${i}">${esc(x.t)}</button>`).join(' ')}</div>`; foot('التالي', 0);
    $('.q', b).onclick = (e) => { const x = e.target.closest('button'); if (!x || done) return; const y = p[+x.dataset.i].y;
      if (y || ++miss > 1) { done = 1; $$('.q button', b).forEach((z, i) => p[i].y && z.classList.add('ok')); if (!y) x.classList.add('no'); judge(!!y, s); }
      else { x.classList.add('no'); ding('no'); note(0, 'قريبة! جرّبي مرة ثانية', run.line === 'go' ? 'دوّري على المساعد.' : 'دوّري على كلمة تعطيك الوقت.'); } }; },
  build: (s, b) => { let miss = 0, done = 0, slot = [], pool; const n = s.w.length; do pool = shuffle(s.w.map((_, i) => i)); while (n > 2 && pool.every((x, i) => x === i));
    b.innerHTML = `<h3>${s.let ? 'ركّبي الكلمة حرف حرف' : 'رتّبي العربات'}</h3>` + (s.pic ? `<div class="card">${PIC[s.pic]}<h3>${ar(s.ar)}</h3></div>` : `<p>${ar(s.ar)}</p>`) + '<div class="stage"><div class="tr slot"></div></div><div class="pool"></div>'; foot('تأكيد', 0);
    const car = (i) => `<button type="button" class="c" data-k="${i}">${esc(s.w[i])}</button>`;
    const draw = () => { flip(b, () => { $('.slot', b).innerHTML = LOCO + slot.map(x => car(x)).join('') + (slot.length === n && s.end ? `<b style="align-self:center">${s.end}</b>` : ''); $('.pool', b).innerHTML = pool.map(x => car(x)).join(''); }); };
    const same = () => slot.findIndex((x, i) => s.w[x] !== s.w[i]);
    const check = () => { const k = same(); if (k < 0) { done = 1; return judge(!miss, s, 'ركبت صح!'); }
      if (miss++) { done = 1; slot = s.w.map((_, i) => i); pool = []; draw(); return judge(false, { ...s, why:s.let ? `الكتابة الصحيحة: ${s.full}` : `الترتيب الصحيح: ${s.full}` }); }
      ding('no'); pool = shuffle(slot.slice(k)); slot = slot.slice(0, k); draw(); note(0, 'قريبة! جرّبي مرة ثانية', k ? 'الصحيح بقى في القطار. كمّلي الباقي.' : 'ابدئي من أول عربة.'); foot('تأكيد', 0); };
    b.onclick = (e) => { const x = e.target.closest('button.c'); if (!x || done) return; const i = +x.dataset.k; if (slot.includes(i)) { slot = slot.filter(y => y !== i); pool.push(i); } else { pool = pool.filter(y => y !== i); slot.push(i); }
      draw(); foot('تأكيد', slot.length === n, check); }; draw(); }
};
function paint() {
  film.stop(); go.classList.remove('soft');
  const s = run.steps[run.i]; bd.className = ''; bd.innerHTML = ''; bd.onclick = null; fbx.innerHTML = ''; foot(run.i === run.steps.length - 1 ? 'وصلنا' : 'التالي', 1, next);
  const p = (run.i / run.steps.length * 100).toFixed(1); $('#rail').innerHTML = `<i style="width:calc(${p}% - 6px)"></i>${LOCO.replace(' class="loco"', ` style="right:${p}%"`)}`;
  R[s.k](s, bd, next); if (run.id) { S.pos = { h:run.id, i:run.i }; save(); }
  scrollTo(0, 0); bd.focus({ preventScroll:true });
}
const next = () => { run.i++; run.i >= run.steps.length ? run.end() : paint(); };
const open = (t, k, w) => { $('#home').hidden = true; $('#scr').hidden = false; $('#ttl').textContent = t; $('#ttl').className = t.length > 15 ? 'sm' : ''; $('#ttl').hidden = false; tint(k, w); $('#ft').hidden = false; $('#rail').hidden = false; $('#tabs').hidden = true; $('#x').hidden = false; $('#tb').innerHTML = purse(); };
const start = (o) => { $('#ttl').hidden = true; streak = 0; run = { i:0, ok:0, tot:0, miss:[], ans:[], ...o }; paint(); };
const stars = (n) => `<div class="stars" aria-label="${n} من 3 نجوم">${[1, 2, 3].map(i => I.star.replace('<svg', `<svg class="${i <= n ? 'y' : ''}"`)).join('')}</div>`;
function page(html, cl = '') { run = null; film.stop(); go.classList.remove('soft'); bd.className = cl; bd.onclick = null; bd.innerHTML = html; fbx.innerHTML = ''; $('#rail').hidden = true; $('#ttl').hidden = false; $('#ft').hidden = true; scrollTo(0, 0); bd.focus({ preventScroll:true }); }

/* ---------- الكلمات ---------- */
const W = (k) => C.words[k].l, find = (k, e) => W(k).find(w => w.en === e), others = (k, w, n) => shuffle(W(k).filter(x => x !== w)).slice(0, n);
function wq(k, w, t) { const id = `${k}~${w.en}~${t}`;
  if (t === 'lis') return { k:'lis', id, w, o:shuffle([w, ...others(k, w, 3)]) };
  if (t === 'mean') { const o = [w, ...others(k, w, 2)]; return { k:'pick', id, ask:'وش معنى الكلمة؟', s:w.en, auto:w.en, o:o.map(x => x.ar), a:0, arOpt:1, full:w.ex, why:`${w.en} = ${w.ar}` }; }
  if (t === 'let') return { k:'build', id, let:1, w:[...w.en], end:'', pic:w.pic, ar:w.ar, full:w.en, why:`${w.en} = ${w.ar}` };
  return { k:'pick', id, ask:'اختاري الكتابة الصحيحة', pic:w.pic, hint:w.ar, o:[w.en, ...w.bad], a:0, full:w.en, why:`الكتابة الصحيحة: ${w.en}` }; }
const spell = (k, w) => wq(k, w, w.en.length < 8 && !w.en.includes(' ') ? 'let' : 'sp');
const Q = {}; for (const k in C.lines) if (!C.lines[k].word) C.lines[k].s.forEach((_, i) => C.steps(k, i).forEach(q => q.id && (Q[q.id] = q))); for (const k in C.exam.g) C.block(C.exam.g[k], 'x' + k).forEach(q => Q[q.id] = q);
const getQ = (id) => { if (Q[id]) return Q[id]; const [k, e, t] = id.split('~'), w = C.words[k] && find(k, e); return w && wq(k, w, t); };

/* ---------- المحطات ---------- */
const order = C.days.flatMap(d => d.l).flatMap(k => C.lines[k].st.map((_, i) => k + (i + 1))), nextId = () => order.find(x => !S.done[x]);
const part = (id) => ({ k:id.slice(0, -1), i:+id.slice(-1) - 1 }), nameOf = (id) => { const { k, i } = part(id); return C.lines[k].st[i]; }, titleOf = (id) => `${/[A-Za-z]/.test(C.lines[part(id).k].n) ? 'الوصلات' : C.lines[part(id).k].n}: ${nameOf(id)}`;
function station(id) {
  const { k, i } = part(id), L = C.lines[k]; open(`${L.n}: ${L.st[i]}`, k);
  const steps = !L.word ? C.steps(k, i) : i === 0 ? W(k).map(w => ({ k:'card', w })) : i === 1 ? shuffle(W(k)).slice(0, 10).map((w, j) => wq(k, w, j % 2 ? 'mean' : 'lis')) : shuffle(W(k)).slice(0, 8).map(w => spell(k, w));
  if (FILMS[id]) steps.unshift({ k:'film', id });
  start({ id, line:k, steps:steps.filter(Boolean), i:!L.word && S.pos && S.pos.h === id && S.pos.i < steps.length && !S.done[id] ? S.pos.i : L.word && i === 0 && S.pos && S.pos.h === id && !S.done[id] ? Math.min(S.pos.i, steps.length - 1) : 0, end:() => {
    const r = run, g = r.tot ? r.ok / r.tot : 1, n = g >= .85 ? 3 : g >= .5 ? 2 : 1; S.done[id] = Math.max(S.done[id] || 0, n); S.pos = null; const full = L.st.every((_, j) => S.done[k + (j + 1)]) && !S.pass.includes(k); if (full) S.pass.push(k); berry(3 + (full ? 10 : 0)); const nx = order[order.indexOf(id) + 1], P = PASS[k];
    page(`${FACE('وصلنا')}<h2>${n === 3 ? 'وصلتي المحطة!' : 'وصلتي، وباقي شوي'}</h2>${stars(n)}<p>${r.tot ? `${r.ok} صح من ${r.tot}.` : ''} ${r.miss.length ? 'أخطاؤك تنتظرك في ورشة التصليح.' : ''}</p>${full ? `<div class="newp">${ART[P[0]]}<b>راكب جديد!</b><span>${P[1]} ركب القطار، ومعه 10 توتات</span></div>` : ''}<button class="btn" id="nx" type="button">${nx ? 'المحطة الجاية: ' + ar(part(nx).k === k ? nameOf(nx) : C.lines[part(nx).k].n) : 'إلى الاختبار الكبير'}</button><div class="lk">${r.miss.length ? '<button type="button" id="rp">أعيدي هذي المحطة</button>' : ''}<button type="button" id="hm">الخريطة</button></div>`, 'end');
    ding(full ? 'win' : 'toot'); burst($('.stars'), full ? 70 : 40); if (full) setTimeout(() => burst($('.newp'), 40), 700); if ($('#rp')) $('#rp').onclick = () => station(id); $('#nx').onclick = () => { S.at = nx || S.at; save(); location.hash = nx || 'exam'; }; $('#hm').onclick = () => { location.hash = ''; }; } });
}

/* ---------- الأدوات ---------- */
const F = { ps:'الفعل مثل ما هو، ومع he و she و it ياخذ s', pc:'am أو is أو are ، ثم الفعل مع ing', pp:'have أو has ، ثم التصريف الثالث', pas:'التصريف الثاني، أو ed في آخر الفعل', pac:'was أو were ، ثم الفعل مع ing', pv:'am أو is أو are ، ثم التصريف الثالث', fu:'will ، ثم الفعل مثل ما هو' };
const T = {
  lab: () => { open('قطار الجملة', 'ps', 1); page(''); bench(bd, { h:'ركّبي جملتك', p:'اختاري الزمن، ثم بدّلي بين المثبت والنفي والسؤال، وراقبي العربة الصفراء.', tn:'ps', vb:'play', m:'anq', all:1 }); },
  scan: () => { open('كاشف الزمن', 'ps', 1); const eg = ['Sara ___ to school every day.', 'Look! The boys ___ football.', 'He ___ here since 2020.', 'They ___ to Abha last week.', 'Honey is made by bees.'];
    page(`<h2>وش زمن الجملة؟</h2><p>اكتبي جملة من كتابك أو واجبك. إذا فيها فراغ، اكتبيه ___ والكاشف يدوّر على الإشارة.</p><label for="sc" hidden>الجملة</label><input class="big1" id="sc" placeholder="She ___ football every day." autocomplete="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done"><button class="btn" id="sb" type="button">اكشفي الزمن</button><div id="sr" aria-live="polite" style="display:grid;gap:14px"></div><h3>جرّبي مثال</h3><div class="sgs" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">${eg.map(x => `<button class="sg" type="button" data-e="${esc(x)}"><b lang="en" dir="ltr">${esc(x)}</b></button>`).join('')}</div>`);
    const doit = () => { const v = $('#sc').value.trim(); if (!v) return $('#sc').focus(); const r = scanSentence(v, C), sg = r.sig.filter(x => x.t === r.t || (r.t === 'pac' && x.t === 'pas')), k = r.t === 'fu' ? 'qk' : r.t; if (r.t) tint(k);
      let h = esc(v); r.sig.forEach(x => { h = h.replace(new RegExp(esc(x.w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+'), 'i'), m => `<mark>${m}</mark>`); });
      $('#sr').innerHTML = `<div class="q" lang="en">${h}</div>` + (r.t ? `<div class="sb ${k}"><header><h3>${r.t === 'fu' ? 'المستقبل' : C.lines[r.t].n}</h3><span class="en">${r.t === 'fu' ? 'Future' : C.lines[r.t].e}</span></header><div class="in"><p><strong>كيف عرفنا؟</strong> ${ar(sg.length ? `الإشارة ${sg.map(x => x.w).join(' و ')}${sg[0].t !== 'pv' && C.sum[r.t] ? '. ' + C.sum[r.t].q : ''}` : `شكل الفعل ${r.form || ''}`)}${sg.length && r.form ? ar(` ، وشكل الفعل ${r.form}`) : ''}</p><p><strong>كيف ينكتب الفعل؟</strong> ${ar(F[r.t])}</p>${r.warn ? `<p class="rv" style="background:var(--nob)">${ar(`انتبهي: ${r.warn} إشارة لزمن ثاني. راجعي الفعل في جملتك.`)}</p>` : ''}</div></div><p style="color:var(--mut);font-size:15px">الكاشف يعتمد على الكلمات الدالة وشكل الفعل، فراجعي معنى الجملة بعد.</p>` : '<div class="rv"><b>ما لقينا إشارة واضحة.</b> دوّري في الجملة على كلمة وقت، أو تأكدي من كتابة الكلمات.</div>'); };
    $('#sb').onclick = doit; $('#sc').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); doit(); } }; bd.onclick = (e) => { const x = e.target.closest('[data-e]'); if (x) { $('#sc').value = x.dataset.e; doit(); scrollTo(0, 0); } }; },
  sum: () => { open('ملخص ليلة الاختبار', 'rel', 3); const row = (l, t) => `<div class="r">${aud(t)}<span class="tag" dir="rtl">${l}</span><span lang="en">${esc(t)}</span></div>`;
    page(`<h2>كل القواعد في صفحة</h2><div class="trick" style="background:var(--sun);color:#2a0f1b"><b>القاعدة الذهبية</b>${ar('النفي: not تلصق بالعربة الصفراء. السؤال: الصفراء تروح قدام. وإذا ما فيه صفراء نطلب do أو does أو did، والفعل يرجع لأصله.')}</div>` +
      TN.map(k => `<section class="sb ${k}"><header><h3>${C.lines[k].n}</h3><span>${ar(C.sum[k].q)}</span></header><div class="in"><p><strong>الإشارات:</strong> ${en(C.sum[k].s)}</p><p><strong>الفعل:</strong> ${ar(F[k])}</p>${['a', 'n', 'q'].map(f => row(FORM[f], C.text(C.make(k, 'She', k === 'pv' ? 'honey' : 'write', f)))).join('')}</div></section>`).join('') +
      `<section class="sb rel"><header><h3>${ar(C.lines.rel.n)}</h3><span>الوصلات</span></header><div class="in">${row('للناس', 'The nurse who helped me was kind.')}${row('للأشياء', 'The book which I bought is funny.')}${row('للاثنين', 'The camel that won the race is mine.')}${row('للمكان', 'A library is a place where we read books.')}</div></section>
      <section class="sb qk"><header><h3>${ar('if و few و little')}</h3><span>محطات سريعة</span></header><div class="in">${row('حقيقة', 'If you heat ice, it melts.')}${row('مستقبل', 'If it rains, we will stay home.')}${row('الكمية', 'I have a few apples and a little milk.')}<p>${ar('few للي ينعد، و little للي ما ينعد.')}</p></div></section><button class="btn" type="button" id="ge">جاهزة للاختبار الكبير</button>`); $('#ge').onclick = () => { location.hash = 'exam'; }; },
  verbs: () => { open('دفتر الأفعال', 'pas', 2); page(`<h2>دفتر الأفعال</h2><p>${ar('الأول للمضارع، والثاني للماضي البسيط، والثالث للتام والمبني للمجهول. رتبناها حسب الشكل عشان يسهل حفظها.')}</p><button class="btn" id="vq" type="button">اختبريني في 10 أفعال</button>${C.irr.map(g => `<section><h3>${g.h}</h3>${g.l.map(v => `<div class="vb" lang="en">${aud(v.slice(0, 3).join(', '))}<b>${v[0]}</b><b>${v[1]}</b><b>${v[2]}</b><span dir="rtl" lang="ar">${v[3]}</span></div>`).join('')}</section>`).join('')}`);
    $('#vq').onclick = () => { const ed = (v) => /e$/.test(v) ? v + 'd' : v + 'ed', all = shuffle(C.irr.flatMap(g => g.l)).slice(0, 10); open('دفتر الأفعال', 'pas', 2);
      start({ line:'pas', steps:all.map(v => { const two = v[1] === v[2], x = two ? v[1] : v[2], o = [...new Set([x, ed(v[0]), two ? (v[0] === x ? v[0] + 's' : v[0]) : v[1]])]; if (o.length < 3) o.push(v[0] + 'ing'); return { k:'pick', ask:`كمّلي تصاريف الفعل: ${v[3]}`, s:two ? `${v[0]}, ___, ${v[2] === v[0] ? v[2] : '...'}` : `${v[0]}, ${v[1]}, ___`, o:o.slice(0, 3), a:0, full:v.slice(0, 3).join(', '), why:v.slice(0, 3).join(', ') }; }),
        end:() => { const r = run; page(`${FACE('وصلتي')}<h2>${r.ok} من ${r.tot}</h2><p>${r.miss.length ? ar('راجعي: ' + r.miss.map(q => q.full).join(' ، ')) : 'كل الأفعال صحيحة!'}</p><button class="btn" id="hm" type="button">ارجعي للدفتر</button>`, 'end'); $('#hm').onclick = T.verbs; } }); }; },
  shop: () => { open('ورشة التصليح', 'pac', 2); const ids = Object.keys(S.wrong).filter(getQ).slice(0, 10);
    if (!ids.length) { page(`${FACE('تمام')}<h2>الورشة فاضية</h2><p>أي سؤال تغلطين فيه يجي هنا عشان تصلحينه.</p><button class="btn" id="hm" type="button">الخريطة</button>`, 'end'); $('#hm').onclick = () => { location.hash = ''; }; return; }
    start({ shop:1, line:'', steps:ids.map(getQ), end:() => { const n = Object.keys(S.wrong).length, r = run; page(`${FACE('تصليح')}<h2>${r.ok} تصليحات من ${r.tot}</h2><p>${n ? `باقي ${n} في الورشة. كل سؤال يطلع بعد ما تجاوبينه صح مرتين.` : 'الورشة صارت فاضية!'}</p><button class="btn" id="ag" type="button">${n ? 'كمّلي التصليح' : 'الخريطة'}</button>`, 'end'); $('#ag').onclick = () => n ? T.shop() : location.hash = ''; } }); },
  exam: () => { open('الاختبار الكبير', 'pv', 3); const TP = { r:['القراءة', 'pc'], w:['الكلمات', 'wd'], s:['الإملاء', 'wd'] }; Object.keys(C.exam.g).forEach(k => TP[k] = [C.lines[k].n, k]);
    page(`${FACE('جاهزة')}<h2>الاختبار الكبير</h2><p>20 سؤال من كل الخطوط: قطعة قراءة، وقواعد، وكلمات، وإملاء. النتيجة والشرح في الآخر.</p><button class="btn" id="eg" type="button">ابدئي</button>`, 'end');
    $('#eg').onclick = () => { open('الاختبار الكبير', 'pv', 3); const P = C.exam.read[Math.random() * C.exam.read.length | 0], g = Object.keys(C.exam.g), tag = (q, tp) => ({ ...q, tp }), pickN = (k, n) => shuffle(C.block(C.exam.g[k], 'x' + k)).slice(0, n).map(q => tag(q, k));
      const two = shuffle(g).slice(0, 2), ws = shuffle(['w1', 'w2', 'w3', 'w4']);
      const steps = [...C.block(P.q, 'r').map(q => tag({ ...q, id:'', read:P.t }, 'r')), ...shuffle(g.flatMap(k => pickN(k, two.includes(k) ? 2 : 1))), ...ws.map(k => tag({ ...wq(k, shuffle(W(k))[0], 'mean'), auto:'' }, 'w')), ...ws.slice(0, 2).map(k => tag(wq(k, shuffle(W(k))[0], 'sp'), 's'))];
      start({ quiet:1, line:'', steps, end:() => { const r = run, by = {}, bad = []; let ok = 0; steps.forEach((q, i) => { const y = r.ans[i] === q.a, t = by[q.tp] = by[q.tp] || [0, 0]; t[1]++; if (y) { ok++; t[0]++; } else { bad.push([q, r.ans[i]]); if (q.id) S.wrong[q.id] = 2; } }); S.exam = Math.max(S.exam || 0, ok); const np = ok >= 16 && !S.pass.includes('exam'); if (np) S.pass.push('exam'); berry(ok);
        page(`${FACE(ok + '/20', ok < 10)}<h2>${ok} من 20</h2><p>${ok >= 18 ? 'جاهزة للاختبار!' : ok >= 12 ? 'ممتاز. راجعي الخطوط اللي تحت وأعيدي الاختبار.' : 'بداية طيبة. ارجعي للخطوط اللي تحت وحدة وحدة، وبيرتفع الرقم.'}</p>${np ? `<div class="newp">${ART.alien}<b>راكب جديد!</b><span>${PASS.exam[1]} ركب القطار</span></div>` : ''}${Object.keys(by).map(k => `<div class="bar ${TP[k][1]}"><b>${ar(TP[k][0])}</b><span>${by[k][0]} من ${by[k][1]}${by[k][0] < by[k][1] && C.lines[k] ? ` · <a href="#${k}1">راجعي</a>` : ''}</span><div><i style="width:${by[k][0] / by[k][1] * 100}%"></i></div></div>`).join('')}${bad.length ? `<h3 style="align-self:start">تصحيح الأخطاء</h3>${bad.map(([q, a]) => `<div class="rv" style="width:100%;text-align:start">${q.s ? `<span class="en" lang="en">${sent(q.s, q.o[q.a], 1)}</span>` : ''}<p><strong>الصحيح:</strong> ${ar(q.o[q.a])} ، <strong>جوابك:</strong> ${ar(q.o[a])}</p><p>${ar(q.why)}</p></div>`).join('')}` : ''}<button class="btn" id="ag" type="button">اختبار جديد</button>`, 'end'); bd.style.justifyContent = 'flex-start'; ding(ok >= 12 ? 'win' : 'toot'); burst($('#bd h2'), ok >= 12 ? 70 : 24); $('#ag').onclick = T.exam; } }); }; }
};

/* ---------- الصفحات الجانبية ---------- */
const HUB = [['', 'الخريطة', 'world-map'], ['cinema', 'السينما', 'popcorn'], ['play', 'الألعاب', 'video-game'], ['garage', 'الكراج', 'locomotive'], ['tools', 'الأدوات', 'toolbox']];
const tabs = (h) => { $('#tabs').hidden = false; $('#tabs div').innerHTML = HUB.map(([k, t, i]) => `<a href="#${k}" ${k === h ? 'aria-current="page"' : ''}>${ART[i]}<span>${t}</span></a>`).join(''); };
const poster = (id) => { let g = '', p = ''; FILMS[id].forEach(([, a]) => { g = g || (a.match(/\bbg (\w+)/) || [])[1] || ''; p = p || (a.match(/(?:^|[;\s])p \w+ ([\w-]+)/) || [])[1] || ''; }); return [g, p]; };
const hub = (h, t, w, html) => { open(t, 'rel', w); page(html, 'hub'); $('#x').hidden = true; tabs(h); };
const tile = (h, t, p, i, c, y = '') => `<a class="tile ${y}" href="#${h}" style="background:${c}">${ART[i]}<span><b>${t}</b>${p}</span></a>`;
const X = EXTRAS({ $, $$, esc, ar, shuffle, say, ding, berry, burst, open, page, bd, aud, S, save, order, RM, au });
Object.assign(T, GAMES({ $, $$, esc, en, ar, shuffle, say, ding, berry, burst, open, page, bd, S, RM, stars, tint, sent, Q }), { mimic:X.mimic, gift:X.gift, license:X.license,
  cinema: () => { const all = Object.keys(FILMS), n = all.filter(x => S.seen[x]).length; film.load(); hub('cinema', 'سينما العم مسافر', 2, `<div class="cinh"><div>${MUS}</div><p><b>${n ? `شفتي ${n} من ${all.length} حلقة` : 'كل قاعدة لها حلقة!'}</b>العم مسافر يشرح بالعربي، وتوت يقول الجمل بالإنجليزي.<small>الأصوات مولّدة بالحاسب</small></p></div>` + C.days.flatMap(d => d.l).filter(k => FILMS[k + 1]).map(k => `<section class="cin ${cls(k)}"><h3>${ar(C.lines[k].n)}</h3><div>${C.lines[k].st.map((t, i) => { const id = k + (i + 1); if (!FILMS[id]) return ''; const [g, p] = poster(id); return `<a href="#film-${id}" class="${S.seen[id] ? 'ok' : ''}"><i class="bg-${g}">${ART[p] || ART[icon(k, i)]}<em>${S.seen[id] ? I.ok : PLAY}</em></i><span>${ar(t)}</span></a>`; }).join('')}</div></section>`).join('')); },
  show: (id) => { const { k, i } = part(id), L = C.lines[k], all = Object.keys(FILMS), nx = all[all.indexOf(id) + 1]; open(titleOf(id), k); $('#rail').hidden = true; run = null; bd.className = 'flm'; bd.onclick = null; fbx.innerHTML = ''; bd.innerHTML = '<div class="fh"></div>'; go.classList.add('soft'); foot(nx ? 'الحلقة الجاية' : 'السينما', 1, () => { location.hash = nx ? 'film-' + nx : 'cinema'; }); scrollTo(0, 0); film.play(id, $('.fh', bd), () => { seen(id); go.classList.remove('soft'); }); },
  play: () => hub('play', 'مدينة الألعاب', 1, `<div class="tiles">${tile('pop', 'بالونات الإشارات', 'فقّعي الكلمات الدالة على الزمن', 'balloon', 'linear-gradient(#ff7fb0,#e8266d)')}${tile('mem', 'لعبة الذاكرة', 'طابقي الصورة مع كلمتها', 'puzzle-piece', 'linear-gradient(#a874f0,#7a37cf)')}${tile('race', 'سباق الجمل', 'جاوبي بسرعة وخلّي توت يفوز', 'two-hump-camel', 'linear-gradient(#ffd34d,#ffb11f)', 'y')}${tile('mimic', 'قلّدي توت', 'قولي الجملة، وتوت يعيدها بصوت مضحك', 'studio-microphone', 'linear-gradient(#2fb377,#0f7a49)')}${tile('lab', 'قطار الجملة', 'ركّبي جملة وبدّلي عرباتها', 'locomotive', 'linear-gradient(#53b4ff,#1c6bf0)')}</div>`),
  tools: () => { const w = Object.keys(S.wrong).filter(getQ).length; hub('tools', 'شنطة الأدوات', 2, `<div class="tiles">${tile('scan', 'كاشف الزمن', 'اكتبي جملة من كتابك ويطلع زمنها والسبب', 'magnifying-glass-tilted-left', 'linear-gradient(#53b4ff,#1c6bf0)')}${tile('sum', 'ملخص ليلة الاختبار', 'كل القواعد في صفحة وحدة', 'notebook', 'linear-gradient(#a874f0,#7a37cf)')}${tile('verbs', 'دفتر الأفعال', '32 فعل بتصاريفها الثلاثة وبالصوت', 'orange-book', 'linear-gradient(#e8804a,#bf4f0c)')}${tile('shop', 'ورشة التصليح', w ? `عندك ${w} للتصليح` : 'أي سؤال تغلطين فيه يجي هنا', 'wrench', 'linear-gradient(#2fb377,#0f7a49)')}${tile('exam', 'الاختبار الكبير', S.exam ? `أفضل نتيجة: ${S.exam} من 20` : '20 سؤال من كل الخطوط', 'rocket', 'linear-gradient(#ff7fb0,#e8266d)')}</div>`); },
  garage: () => { const price = (p, own) => own ? '' : `<span class="pr">${BERRY}${p}</span>`, B = ['#e8266d', '#2a8cf2', '#1bb47c', '#8a48e0', '#ff8a1f'];
    hub('garage', 'كراج توت', 1, `<div class="gar"><div class="prev">${TRAIN({ t:esc((S.name || 'توت').slice(0, 9)), a:S.acc, m:'joy' })}</div><p id="gm2" aria-live="polite" style="text-align:center;font-weight:600">اجمعي التوت من الأسئلة والألعاب، وزيّني قطارك.</p><a class="tile licb" href="#license">${ART['identification-card'] || BERRY}<span><b>رخصة القيادة</b>صورة باسمك وقطارك ورتبتك</span></a><h3>اللون</h3><div class="itm">${Object.keys(PAL).map(k => `<button type="button" data-c="${k}" aria-pressed="${S.col === k}"><i class="sw" style="background:${PAL[k][2]}"></i>${PAL[k][0]}${price(PAL[k][4], S.own.includes(k))}</button>`).join('')}</div><h3>الإكسسوار</h3><div class="itm"><button type="button" data-a="" aria-pressed="${!S.acc}"><i class="sw" style="background:#eef3f7"></i>بدون</button>${Object.keys(ACC).map(k => `<button type="button" data-a="${k}" aria-pressed="${S.acc === k}">${ART[k]}${ACC[k][0]}${price(ACC[k][1], S.own.includes(k))}</button>`).join('')}</div></div><h3 style="margin-top:6px">ركاب القطار: ${S.pass.length} من ${Object.keys(PASS).length}</h3><p>كل خط تكملينه يركب معه راكب جديد.</p><div class="strip" tabindex="0" aria-label="ركاب القطار">${LOCO}${Object.keys(PASS).map((k, i) => `<div class="pw" style="--b:${B[i % 5]}"><i>${S.pass.includes(k) ? ART[PASS[k][0]] : '؟'}</i><span dir="rtl">${S.pass.includes(k) ? PASS[k][1] : C.lines[k] ? ar(C.lines[k].n) : 'الاختبار'}</span></div>`).join('')}</div>`);
    bd.onclick = (e) => { const b = e.target.closest('[data-c],[data-a]'); if (!b) return; const col = b.dataset.c !== undefined, k = col ? b.dataset.c : b.dataset.a, p = !k ? 0 : col ? PAL[k][4] : ACC[k][1], y = scrollY;
      if (k && !S.own.includes(k)) { if ((S.b || 0) < p) { $('#gm2').textContent = `باقي لك ${p - (S.b || 0)} توتة. العبي أو كمّلي محطة وارجعي.`; ding('no'); return $('.prev').scrollIntoView({ block:'center', behavior:'smooth' }); } S.b -= p; S.own.push(k); ding('win'); burst(b, 36); } else ding('flip');
      if (col) S.col = k; else S.acc = k; save(); paintTrain(); T.garage(); scrollTo(0, y); }; }
});

/* ---------- الخريطة: ثلاثة عوالم وسكة وحدة ---------- */
const WN = [['وادي التوت', '#e6faff'], ['صحراء الديناصورات', '#8edc63'], ['مدينة النجوم', '#ffc56f']];
/* الزينة لكل صف: جهة السكة صغيرة، والجهة الفاضية كبيرة. الرقم 1 يعني تتحرك */
const DECO = [[[0, 'castle'], ['mushroom', 'deciduous-tree'], ['butterfly', 'rabbit-face', 1], ['tulip', 'evergreen-tree'], ['lady-beetle', 'deciduous-tree', 1]], [['cactus', 'sauropod', 0, 1], ['hibiscus', 'two-hump-camel'], ['cactus', 't-rex', 0, 1], ['palm-tree', 'volcano']], [['star', 'ringed-planet', 1, 1], ['satellite', 'cityscape', 1], ['glowing-star', 'flying-saucer', 1, 1], ['alien', 'ferris-wheel', 1]]];
const icon = (k, i) => ({ go:['locomotive', 'prohibited', 'red-question-mark'], rel:['link', 'bust-in-silhouette', 'package', 'handshake', 'trophy'], qk:['round-pushpin', 'snowflake', 'crystal-ball', 'red-apple', 'trophy'] }[k] || (C.lines[k].word ? ['card-file-box', 'ear', 'input-latin-letters'] : ['light-bulb', 'vertical-traffic-light', 'prohibited', 'red-question-mark', 'trophy']))[i];
let hy = 0, mapW = 0, P0 = {};
function drawMap() {
  const box = $('#map'), W = Math.min(box.clientWidth, 720), ROW = 222, HEAD = 176, TAIL = 26, mx = 54, nx = nextId(); mapW = box.clientWidth; P0 = {};
  let y = 0, d = '', side = 1, html = '', net = '', px = W - mx + 26, py = 26, first = 1;
  C.days.forEach((D, w) => { const ids = D.l.flatMap(k => C.lines[k].st.map((_, i) => k + (i + 1))), dn = ids.filter(x => S.done[x]).length, h = HEAD + D.l.length * ROW + TAIL + (w === 2 ? 330 : 0);
    html += `<section class="world w${w + 1}" style="height:${h}px"><svg class="edge" viewBox="0 0 1200 74" preserveAspectRatio="none" aria-hidden="true">${w ? `<path d="M0 0H1200V30Q1050 74 880 40T560 44T260 34T0 52Z" fill="${WN[w][1]}"/>` : ''}</svg><div class="wt"><small>${D.t}</small><h2>${WN[w][0]}</h2><div class="pg" role="img" aria-label="${dn} من ${ids.length}"><i style="width:${dn / ids.length * 100}%"></i></div></div>${DECO[w].map(([a, b, m, n], row) => { const sd = side * (row % 2 ? -1 : 1), e = `calc(50% - ${W / 2}px + `, t = HEAD + row * ROW; return (a ? `<span class="sp ${m ? 'mv' : ''}" style="top:${t + 22}px;width:35px;${sd > 0 ? 'right' : 'left'}:${e}54px)">${ART[a]}</span>` : '') + `<span class="sp ${n ? 'mv' : ''}" style="top:${t - 14}px;width:78px;${sd > 0 ? 'left' : 'right'}:${e}8px)">${ART[b]}</span>`; }).join('')}${W < box.clientWidth - 330 ? [['castle', 'evergreen-tree', 'deciduous-tree', 'sunflower'], ['national-park', 'palm-tree', 'sauropod', 'volcano'], ['ringed-planet', 'cityscape', 'full-moon-face', 'satellite']][w].map((a, i) => `<span class="sp" style="top:${HEAD + 40 + i * 240}px;width:${i % 2 ? 120 : 150}px;${i % 2 ? 'left' : 'right'}:calc(50% - ${W / 2 + 165}px)">${ART[a]}</span>`).join('') : ''}</section>`;
    D.l.forEach((k, r) => { const L = C.lines[k], n = L.st.length, top = y + HEAD + r * ROW, cy = top + 146; net += `<div class="sgn ${cls(k)}" style="top:${top}px"><b>${ar(L.n)}</b><span class="en">${L.e}</span></div>`;
      L.st.forEach((t, i) => { const id = k + (i + 1), x = side > 0 ? W - mx - i * (W - 2 * mx) / (n - 1) : mx + i * (W - 2 * mx) / (n - 1), yy = cy + (i % 2 ? -13 : 9), on = S.done[id];
        d += first ? `M${px} ${py}C${px} ${yy - 120} ${x + 40} ${yy} ${x} ${yy}` : i ? `C${(px + x) / 2} ${py} ${(px + x) / 2} ${yy} ${x} ${yy}` : `C${px + side * 44} ${py} ${x + side * 44} ${yy} ${x} ${yy}`; first = 0; px = x; py = yy; P0[id] = { x, y:yy, f:side < 0 };
        net += `<button type="button" class="sn ${cls(k)} ${on ? 'dn' : ''} ${id === nx ? 'nx' : ''}" style="left:${x}px;top:${yy}px" data-to="${id}" aria-label="${esc(L.n)}: ${esc(t)}${on ? `، ${on} نجوم` : ''}"><span class="disc">${ART[icon(k, i)]}</span>${on ? `<span class="st">${I.star.repeat(on)}</span>` : ''}<b>${ar(t)}</b></button>`; });
      side = -side; });
    y += h; });
  const ey = y - 150; d += `C${px + side * -44} ${py} ${W / 2} ${ey - 190} ${W / 2} ${ey}`; P0.exam = { x:W / 2, y:ey - 40, f:false };
  net += `<div class="pad" style="top:${ey - 176}px">${ART.rocket}<button class="btn" type="button" data-to="exam">الاختبار الكبير</button></div>`;
  const st = (c, w, da = '') => `<use href="#rp" stroke="${c}" stroke-width="${w}" ${da ? `stroke-dasharray="${da}"` : ''}/>`, DS = '7 11';
  box.innerHTML = html + `<div class="net" style="width:${W}px;height:${y}px"><svg width="${W}" height="${y}" fill="none" stroke-linecap="butt" aria-hidden="true"><defs><path id="rp" d="${d}"/></defs>${st('#00000024', 40)}${st('#d9a873', 34)}${st('#8a5a3c', 30, DS)}${st('#f6fafd', 20)}${st('#d9a873', 12)}${st('#8a5a3c', 12.5, DS)}</svg><svg class="tun" style="left:${W - mx - 26}px" viewBox="0 0 104 70" aria-hidden="true"><path d="M0 70C2 26 24 4 52 4S102 26 104 70Z" fill="#4fae3d"/><path d="M10 70C12 34 30 13 52 13S90 30 94 54" stroke="#7ed060" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M25 70V50Q25 26 52 26T79 50V70Z" fill="#d9a873"/><path d="M32 70V51Q32 34 52 34T72 51V70Z" fill="#35122b"/></svg>${net}<div class="mtr">${LOCO}</div></div>`;
  $('.net', box).onclick = (e) => { const b = e.target.closest('[data-to]'); if (b) location.hash = b.dataset.to; };
}
/* القطار يمشي على السكة من آخر محطة إلى الجاية */
function ride() {
  const to = nextId() || 'exam', from = P0[S.at] ? S.at : '', mt = $('.mtr'), put = (x, y, f) => { mt.style.left = x + 'px'; mt.style.top = y + 'px'; mt.classList.toggle('fl', !!f); }, end = P0[to]; if (!from || from === to || RM) { put(end.x, end.y, end.f); S.at = to; keep(); return !!from && from !== to; }
  const p = $('#rp'), L = p.getTotalLength(), near = (q, a) => { let b = 0, m = 1e9; for (let l = a; l <= L; l += 9) { const c = p.getPointAtLength(l), z = Math.hypot(c.x - q.x, c.y - q.y); if (z < m) { m = z; b = l; } else if (m < 12 && z > 60) break; } return b; };
  const a = near(P0[from], 0), b = near(end, 0), t0 = performance.now(), T0 = Math.min(3200, 900 + Math.abs(b - a) * 2.4); put(P0[from].x, P0[from].y, P0[from].f); ding('toot');
  const step = (t) => { if ($('#home').hidden || !mt.isConnected) return; const u = Math.min(1, (t - t0) / T0), e = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u), l = a + (b - a) * e, c = p.getPointAtLength(l), c2 = p.getPointAtLength(Math.min(L, l + 6)); put(c.x, c.y, Math.abs(c2.x - c.x) > .8 ? c2.x > c.x : mt.classList.contains('fl')); if (u < 1) requestAnimationFrame(step); else { put(end.x, end.y, end.f); burst($('.nx .disc'), 18); } };
  requestAnimationFrame(step); S.at = to; keep(); return true;
}
function sign() {
  const el = $('#sign');
  if (!S.name) { el.innerHTML = '<form id="nf"><label for="nm">وش اسمك يا سائقة القطار؟</label><input id="nm" maxlength="14" autocomplete="off" placeholder="اكتبي اسمك"><button class="btn" type="submit">انطلقي!</button></form>';
    $('#nf').onsubmit = (e) => { e.preventDefault(); S.name = $('#nm').value.trim() || 'بطلة'; save(); ding('toot'); location.hash = nextId() || 'exam'; }; return; }
  const id = nextId(), n = order.filter(x => S.done[x]).length;
  el.innerHTML = id ? `<small>${n ? `${n} من ${order.length} محطة. الجاية:` : `أهلاً ${esc(S.name)}! أول محطة:`}</small><h2>${ar(nameOf(id))}</h2><p>${ar(C.lines[part(id).k].n)}</p><button class="btn" type="button">اركبي القطار</button>` : `<small>خلصتي كل المحطات!</small><h2>الاختبار الكبير</h2><p>أفضل نتيجة: ${S.exam || 0} من 20</p><button class="btn" type="button">ابدئي</button>`;
  $('.btn', el).onclick = () => { location.hash = id || 'exam'; };
}
const hello = (m) => { $('#ht').innerHTML = TRAIN({ m, a:S.acc, t:S.name ? esc(S.name.slice(0, 9)) : '' }); };
function home(back) {
  run = null; film.stop(); au.pause(); $('#scr').hidden = true; $('#home').hidden = false; paintTrain(); hello('ok'); $('#hb').innerHTML = purse() + (S.name ? `<a class="gft${X.today() ? ' off' : ''}" href="#gift" aria-label="${X.today() ? 'أخذتي هدية اليوم' : 'افتحي هدية اليوم'}">${ART['wrapped-gift']}</a>` : ''); $('#sunny').innerHTML = ART['sun-with-face']; sign(); drawMap(); tabs('');
  const moved = ride(), q = P0[nextId() || 'exam']; if (moved && back) scrollTo(0, $('#map').offsetTop + q.y - innerHeight / 2); else scrollTo(0, hy);
}
$('#ht').onclick = () => { const m = ['joy', 'wow'][Math.random() * 2 | 0]; hello(m); ding('toot'); burst($('#ht'), 24); if (!RM) $('#ht').animate([{ transform:'none' }, { transform:'translateY(-26px) rotate(-5deg)' }, { transform:'translateY(0) rotate(4deg)' }, { transform:'none' }], 700); setTimeout(() => $('#home').hidden || hello('ok'), 1600); };
addEventListener('resize', () => { if (!$('#home').hidden && Math.abs($('#map').clientWidth - mapW) > 4) { drawMap(); const q = P0[S.at] || P0.exam, m = $('.mtr'); m.style.left = q.x + 'px'; m.style.top = q.y + 'px'; m.classList.toggle('fl', q.f); } });
$('#x').onclick = () => { location.hash = /^#(pop|mem|race|mimic|lab)$/.test(location.hash) ? 'play' : location.hash === '#license' ? 'garage' : location.hash.startsWith('#film-') ? 'cinema' : /^#(scan|sum|verbs|shop)$/.test(location.hash) ? 'tools' : ''; };
$('#rename').onclick = () => { S.name = ''; save(); hy = 0; home(); $('#nm').focus(); };
$('#reset').onclick = (e) => { const b = e.target; if (b.dataset.y) { S = Object.assign(S, { done:{}, wrong:{}, seen:{}, pos:null, b:0, own:['berry'], col:'berry', acc:'', pass:[], at:'', exam:0 }); save(); hy = 0; home(); } else { b.dataset.y = 1; b.textContent = 'متأكدة؟ المسي مرة ثانية لمسح التقدم'; } setTimeout(() => { delete b.dataset.y; b.textContent = 'البدء من جديد'; }, 5000); };
let was = '';
function route() { const h = location.hash.slice(1); bd.style.justifyContent = ''; if (!$('#home').hidden) hy = scrollY; if (window.speechSynthesis) speechSynthesis.cancel(); X.quit(); $$('.ovl').forEach(o => o.remove()); const back = order.includes(was); was = h;
  if (order.includes(h)) station(h); else if (h.startsWith('film-') && FILMS[h.slice(5)]) T.show(h.slice(5)); else if (T[h] && h !== 'show') T[h](); else home(back); }
addEventListener('hashchange', route);
addEventListener('keydown', (e) => { if (!run || /INPUT|BUTTON|A/.test(e.target.tagName) && e.key === 'Enter') return; if (e.key === 'Enter' && !go.disabled) { e.preventDefault(); go.click(); } const o = $$('.op button', bd)[+e.key - 1]; if (o) o.click(); });
route();
/* يشتغل بدون نت بعد أول فتحة، ويتحدّث لوحده لما ينزل إصدار جديد */
if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
  let had = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !$('#home').hidden) location.reload(); had = true; });
  navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => { if (!S.off) { S.off = 1; save(); const t = document.createElement('p'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = 'جاهز! صار يشتغل بدون نت'; document.body.append(t); setTimeout(() => t.remove(), 6000); } }).catch(() => {});
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  /* موقع «تطوير الشخصية» يحفظ آخر صفحة يفتحها تحته، فنحدّث نسخته حتى ما تختلط مع هذي الصفحة */
  if (window.caches) caches.has('tatweer-v2').then(h => h && setTimeout(() => fetch('../index.html').catch(() => {}), 2500)).catch(() => {});
}
}
