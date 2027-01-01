/* قطار توت بدون نت: كل الملفات تنحفظ من أول فتحة. عند أي تحديث غيّر الرقم */
const V = 'toot-v3', FILES = ['./', 'index.html', 'kit.js', 'gate.js', 'content.js', 'pics.js', 'art.js', 'scan.js', 'games.js', 'films.js', 'film.js', 'extras.js', 'app.js', 'voice.json', 'voice.mp3', 'talk.json', 'talk.mp3', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/readex-ar.woff2', 'fonts/readex-en.woff2', 'fonts/baloo-ar.woff2', 'fonts/baloo-en.woff2'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
/* الإصدار الأول ما كان يعرف يحدّث نفسه، فنعيد فتح صفحته مرة وحدة */
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => { const old = ks.filter((k) => k.startsWith('toot-') && k !== V); return Promise.all(old.map((k) => caches.delete(k))).then(() => self.clients.claim()).then(() => old.includes('toot-v1') ? self.clients.matchAll({ type: 'window' }).then((cs) => { cs.forEach((c) => { if (c.navigate) c.navigate(c.url).catch(() => {}); }); }) : 0); })));
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url), root = new URL('./', self.location).pathname;
  if (q.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(root)) return;
  if (u.pathname.endsWith('/access.json')) return; /* التفعيل دايم من النت */
  e.respondWith(caches.open(V).then((c) => c.match(q.mode === 'navigate' ? './' : q, { ignoreSearch: true }).then((hit) => hit || fetch(q).then((r) => { if (r.ok) c.put(q, r.clone()); return r; }))));
});
