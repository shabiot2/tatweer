/* قطار توت بدون نت: كل الملفات تنحفظ من أول فتحة. عند أي تحديث غيّر الرقم */
const V = 'toot-v1', FILES = ['./', 'index.html', 'content.js', 'pics.js', 'art.js', 'scan.js', 'games.js', 'app.js', 'voice.json', 'voice.mp3', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/readex-ar.woff2', 'fonts/readex-en.woff2', 'fonts/baloo-ar.woff2', 'fonts/baloo-en.woff2'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('toot-') && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url), root = new URL('./', self.location).pathname;
  if (q.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(root)) return;
  e.respondWith(caches.open(V).then((c) => c.match(q.mode === 'navigate' ? './' : q, { ignoreSearch: true }).then((hit) => hit || fetch(q).then((r) => { if (r.ok) c.put(q, r.clone()); return r; }))));
});
