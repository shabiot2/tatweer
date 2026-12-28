/* كاشف الزمن: يقرأ الإشارات وشكل الفعل ويرجّع الزمن مع السبب */
const scanSentence = (raw, C) => {
  const irr = C.irr.flatMap(g => g.l);
  const V3 = new Set([...irr.map(v => v[2]), 'been','sung','rung','worn','begun','taught','caught','thought','told','left','met','sent','spent','won','paid','said','heard','understood','held','brought','forgotten','hidden','chosen','driven','drawn','shown','stolen','thrown','woken','bitten','stood','become']);
  const V2 = new Set([...irr.map(v => v[1]).filter(x => !['cut','put','hurt','read'].includes(x)), 'sang','rang','wore','began','taught','caught','thought','told','left','met','sent','spent','won','paid','said','heard','understood','held','brought','forgot','hid','chose','drove','drew','showed','stole','threw','woke','bit','stood','became']);
  const adj = new Set(['tired','interested','excited','bored','scared','worried','married','crowded','surprised','endangered','need','seed','feed','bed','red','speed','weed','indeed','hundred']);
  const noun = new Set(['morning','evening','thing','something','nothing','anything','everything','king','ring','spring','string','wing','during','interesting','boring','amazing','exciting','building','ceiling','sibling','surprising']);
  const ed = (w) => /^[a-z]{2,}ed$/.test(w) && !adj.has(w), pp = (w) => V3.has(w) || ed(w), ing = (w) => /^[a-z]{2,}ing$/.test(w) && !noun.has(w);
  let s = ' ' + raw.toLowerCase().replace(/[’‘`]/g, "'").replace(/\bcan't\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will')
    .replace(/\b(he|she|it|who|what|where|that)'s (not )?(\w+)/g, (m, a, n, b) => `${a} ${ing(b) || !pp(b) ? 'is' : 'has'} ${n || ''}${b}`) + ' ';
  const blank = /_{2,}|\.{3,}|…|\(\s*\w+\s*\)/.test(raw);
  s = s.replace(/_{2,}|…|\.{3,}/g, ' ').replace(/[^a-z0-9' ]/g, ' ').replace(/ +/g, ' ');
  const w = s.trim().split(' '), has = (r) => (s.match(r) || [])[0], sig = [];
  const add = (r, t, src) => { const m = (src || s).match(r); if (m) sig.push({ w:m[0].trim(), t }); };
  const havePres = / (have|has) /.test(s), wasIng = / (was|were) /.test(s) && w.some(ing);
  add(/ every (?:single )?\w+/, 'ps'); add(/ (always|usually|often|sometimes|rarely|how often)\b/, 'ps'); add(/ on (sun|mon|tues|wednes|thurs|fri|satur)days/, 'ps'); add(/ (once|twice) a \w+/, 'ps');
  add(/ (right now|now|at the moment|at this moment)\b/, 'pc'); add(/\b(look|listen)\s*!/, 'pc', raw.toLowerCase());
  add(/ (just|already|yet|ever|recently)\b/, 'pp'); add(/ since (?:last )?\w+/, 'pp');
  add(/ for (?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|many|several|\d+) (?:second|minute|hour|day|week|month|year)s?/, 'pp'); add(/ never /, havePres ? 'pp' : 'ps');
  if (!/ since /.test(s)) { add(/ yesterday/, 'pas'); add(/ last (?:night|week|month|year|summer|winter|\w+day)/, 'pas'); add(/ in (?:19|20)\d\d/, 'pas'); }
  add(/ ago\b/, 'pas'); add(/ while /, 'pac'); if (/ when /.test(s) && wasIng) add(/ when /, 'pac');
  add(/ at \d+ (?:o'clock )?(?:last night|yesterday)/, 'pac'); add(/ (tomorrow|tonight|next \w+)\b/, 'fu');

  // شكل الفعل: المساعد وبعده كلمة تكمله
  const helper = (H, test) => { for (let i = 0; i < w.length; i++) if (H.includes(w[i])) for (let j = i + 1; j < Math.min(w.length, i + 5); j++) { if (['am','is','are','was','were','have','has','did','do','does','will','while','when','who','which','that'].includes(w[j])) break; if (/^(a|an)$/.test(w[j])) break; if (/^(the|my|your|his|her|our|their)$/.test(w[j]) && i > 1) break; if (test(w[j])) return w[i] + ' ' + w[j]; } return ''; };
  const BE = ['am','is','are'], f = {};
  if (/ (will|going to (?!school|bed|work|the|a )\w+)/.test(s)) f.fu = has(/ (will|going to)/).trim();
  f.pac = helper(['was','were'], ing); f.pc = helper(BE, ing); f.pp = helper(['have','has'], pp); f.pv = helper(BE, pp);
  if (/ did /.test(s)) f.pas = 'did'; else { const v = w.find(x => V2.has(x) || ed(x)); if (v) f.pas = v; else if (/ (was|were) /.test(s)) f.pas = has(/ (was|were) /).trim(); }
  if (/ (do|does) /.test(s)) f.ps = has(/ (do|does) /).trim();
  if (f.pv) add(/ by (?:the |a |an |my |many )?\w+/, 'pv');

  let t = ''; const form = f.fu ? 'fu' : f.pac ? 'pac' : f.pc ? 'pc' : f.pp ? 'pp' : f.pv ? 'pv' : f.pas ? 'pas' : f.ps ? 'ps' : '';
  const order = ['pac','pas','pp','pc','ps','fu'], bySig = order.find(k => sig.some(x => x.t === k)) || '';
  if (blank) {
    t = bySig;
    if (/ since /.test(s)) t = 'pp';
    if (f.pas && / when | while /.test(s) && t !== 'pp') t = 'pac';
  } else t = form || bySig || (w.length > 2 && w.some(x => irr.some(v => v[0] === x) || /[a-z]s$/.test(x)) ? 'ps' : '');
  if (!blank && !form && bySig === 'pc' && !/\bing\b/.test(s)) t = 'pc';
  let warn = '';
  if (!blank && form) {
    const bad = { pp:['pas'], ps:['pas','pc'], pc:['pas'], pv:['pas'] }[t] || [], x = sig.find(y => bad.includes(y.t));
    if (x) warn = x.w;
  }
  return { t, sig, form: blank ? '' : f[t] || '', warn, blank };
};
if (typeof module !== 'undefined') module.exports = scanSentence;
