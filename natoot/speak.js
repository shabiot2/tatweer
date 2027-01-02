/* قافلة الأرقام: تركيب كلام نطّوط. الجملة = أجزاء ثابتة مسجّلة + أعداد مسجّلة، فيقرأ أي سؤال بأرقامه مهما تغيّرت.
   clips(نص) يرجع قائمة [المفتاح، النص المسجّل]. الملف نفسه يُستعمل عند التسجيل وعند التشغيل */
const SPK = (() => {
  const M = ['صفر', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'], T = ['', '', 'عشر', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثمان', 'تسع'], H = ['', 'مئة', 'مئتان', 'ثلاثمئة', 'أربعمئة', 'خمسمئة', 'ستمئة', 'سبعمئة', 'ثمانمئة', 'تسعمئة'];
  const w = (n, o) => n <= 10 ? (n === 2 && o ? 'اثنين' : M[n]) : n === 11 ? 'أحد عشر' : n === 12 ? (o ? 'اثني عشر' : 'اثنا عشر') : n < 20 ? M[n - 10] + ' عشر' : (n % 10 ? w(n % 10, o) + ' و' : '') + T[Math.floor(n / 10)] + (o ? 'ين' : 'ون');
  const dual = (t, o) => o ? t.replace(/ان$/, 'ين') : t, cl = (t, v) => { const x = (v ? 'و' : '') + t; return ['#' + x, x]; };
  /* العدد ← مقاطع. o: مجرور أو منصوب، v: تسبقه واو */
  const int = (n, o, v) => {
    if (n < 100) return [cl(w(n, o), v)];
    if (n < 1000) return [cl(dual(H[Math.floor(n / 100)], o), v), ...(n % 100 ? int(n % 100, o, 1) : [])];
    for (const [U, one, two, few, many] of [[1e9, 'بليون', 'بليونان', 'بلايين', 'بليونًا'], [1e6, 'مليون', 'مليونان', 'ملايين', 'مليونًا'], [1e3, 'ألف', 'ألفان', 'آلاف', 'ألفًا']]) if (n >= U) { const q = Math.floor(n / U), r = n % U, h = q % 100; return [...(q === 1 ? [cl(one, v)] : q === 2 ? [cl(dual(two, o), v)] : [...int(q, o, v), cl(h > 2 && h < 11 ? few : h ? many : one)]), ...(r ? int(r, o, 1) : [])]; }
  };
  const NW = {}; for (let n = 999; n >= 0; n--) NW[int(n).map(x => x[1]).join(' ')] = n; // اسم العدد مكتوبًا ← العدد
  const num = (s, o, v) => { const [a, b] = String(s).split('.'); return [...int(+a, o, v), ...(b ? [cl('فاصلة'), ...(b.length === 1 || (b.length === 2 && !b.includes('0')) ? int(+b, o) : [...b].flatMap(c => int(+c, o)))] : [])]; };
  const OP = { '×': 'ضرب', '÷': 'تقسيم', '+': 'زائد', '−': 'ناقص', '=': 'يساوي', '≺': 'أصغر من', '≻': 'أكبر من', '□': 'فراغ' }, LT = { س: 'سين', ص: 'صاد', ن: 'نون', م: 'ميم', د: 'دال', ب: 'باء' };
  const OBL = new Set('على في من إلى عن عند بين مثل قبل بعد كل مع نأخذ نعطي ونعطي نضيف زدنا نطرح نقسم نكتب يصير العدد بقفزة فوق تحت وتحت وفوق نجمع نكوّن تكوين أن يكفي وصلنا صار ومعنا ومعها قلناه'.replace(/ (صار|ومعنا|ومعها|قلناه|العدد|بقفزة)\b/g, '').split(' '));
  const clean = t => String(t).replace(/\{[is]:[^}]*\}/g, ' ').replace(/\*\*|__/g, '').replace(/\n/g, '. ').replace(/=\s*؟/g, '= ؟ ').replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g, '$1').replace(/م\.م\.أ/g, 'المضاعف المشترك الأصغر').replace(/ق\.م\.أ/g, 'القاسم المشترك الأكبر').replace(/(كل|كم) ×(?= )/g, '$1 علامة').replace(/«و»/g, 'واو').replace(/(^|[\s،(])([سصنم])(?=[\s،.:؟)]|$)/g, (m, a, b) => a + LT[b]);
  const clips = t => {
    const s = clean(t).replace(/\[\[(.*?)\]\]/g, (m, e) => ' \u0001' + e + '\u0002 '), r = /\{(?:(\d+) )?(\d+)\/(\d+)\}|\{(\w+)\^(\w+)\}|\d+(?:\.\d+)?|[×÷+−=≺≻□]|[\u0001\u0002]/g, out = []; let i = 0, m, ex = 0, obl = 0, waw = 0, last = '';
    const say = (x, next) => { let c = x.replace(/[«»()…]/g, ' ').replace(/\.\.\./g, ' ').replace(/\s+/g, ' ').trim(); if (ex) { for (const l of c.match(/[\u0621-\u064a]|؟/g) || []) if (l === '؟') out.push(cl('كم؟')); else if (LT[l]) out.push(cl(LT[l])); obl = 0; return; } const only = /^[،,]$/.test(c); c = c.replace(/^[،.:؛!؟\s]+(?=.)/, '').trim(); if (only || /^[،.:]$/.test(c)) { if (out.length) out.push(['_', '']); return; } waw = 0; if (next && /(^|\s)و$/.test(c)) { waw = 1; c = c.replace(/(^|\s)و$/, '').trim(); if (!c) return; } if (!/[\u0621-\u064a]/.test(c)) { if (c === '؟' && last === '=') out.push(cl('كم؟')); return; } const z = NW[c.replace(/[.،:؟!]$/, '')]; if (z != null) { out.push(...int(z)); return; } const q = c.split(' ').pop().replace(/[^\u0621-\u0652]/g, ''); obl = OBL.has(q) ? 1 : 0; c += /[.،:؟!]$/.test(c) ? '' : next ? '،' : '.'; out.push(['~' + c, c]); };
    while ((m = r.exec(s))) {
      if (m.index > i) say(s.slice(i, m.index), 1); i = r.lastIndex; const k = m[0];
      if (k === '\u0001') ex = 1; else if (k === '\u0002') ex = 0;
      else if (k[0] === '{') { if (m[4]) out.push(...num(m[4], obl, waw), cl('أُسّ'), ...num(m[5], 1)); else { if (m[1]) out.push(...num(m[1], obl, waw)); out.push(...(m[2] === '1' && m[3] === '2' ? [cl('نصف', waw || m[1])] : [...num(m[2], obl, waw || m[1]), cl('على'), ...num(m[3], 1)])); } waw = 0; }
      else if (OP[k]) { out.push(cl(OP[k])); obl = 1; } else { out.push(...num(k, obl, waw)); waw = 0; }
      if (!'\u0001\u0002'.includes(k)) last = k;
    }
    if (i < s.length) say(s.slice(i), 0);
    while (out.length && out[out.length - 1][0] === '_') out.pop();
    return out;
  };
  return { clips };
})();
if (typeof module !== 'undefined') module.exports = SPK;
