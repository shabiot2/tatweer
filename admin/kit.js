/* أدوات التشفير المشتركة بين التطبيق ولوحة التحكم */
const KIT = (() => {
  const te = new TextEncoder(), td = new TextDecoder(), C = crypto.subtle;
  const b64 = a => { let s = ''; new Uint8Array(a).forEach(x => { s += String.fromCharCode(x); }); return btoa(s); }, un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const pb = async (pw, salt, it, n) => new Uint8Array(await C.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode(salt), iterations: it }, await C.importKey('raw', te.encode(pw), 'PBKDF2', false, ['deriveBits']), n * 8));
  const key = raw => C.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
  const seal = async (k, data, aad = '') => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await C.encrypt({ name: 'AES-GCM', iv, additionalData: te.encode(aad) }, k, data)), o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); return o; };
  const open = async (k, d, aad = '') => new Uint8Array(await C.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12), additionalData: te.encode(aad) }, k, d.slice(12)));
  /* رقم الجهاز ← اسم منشور لا يكشفه، ومفتاح خاص به */
  const device = async code => { const b = await pb(code, 'natoot-device', 250000, 48); return { id: [...b.slice(0, 12)].map(x => x.toString(16).padStart(2, '0')).join(''), k: await key(b.slice(16)) }; };
  const master = async pw => key(await pb(pw.trim(), 'natoot-master', 600000, 32));
  const code = () => { let s = ''; while (s.length < 12) { const x = crypto.getRandomValues(new Uint8Array(1))[0]; if (x < 250) s += x % 10; } return s; };
  const show = c => c.replace(/(\d{4})(?=\d)/g, '$1-'), clean = s => String(s || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '');
  const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]), day = (t = Date.now()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Riyadh', year: 'numeric', month: '2-digit', day: '2-digit' }).format(t);
  const nice = d => ar(new Intl.DateTimeFormat('ar', { calendar: 'gregory', numberingSystem: 'latn', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d + 'T12:00:00Z'))), left = (d, now) => Math.round((Date.parse(d) - Date.parse(day(now))) / 864e5);
  return { te, td, b64, un, key, seal, open, device, master, code, show, clean, ar, day, nice, left };
})();
