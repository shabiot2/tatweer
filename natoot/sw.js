/* قافلة الأرقام بدون إنترنت. عند أي تحديث للصفحة غيّر الرقم. حزم الصوت أسماؤها تتغيّر مع محتواها، فلها خزنة ثابتة */
const V = 'natoot-v1', A = 'natoot-audio', FILES = ['./', 'index.html', 'art.js', 'explain.js', 'voice.js', 'vox.js', 'data-a.js', 'data-b.js', 'app.js', 'off.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/lalezar-ar.woff2', 'fonts/lalezar-en.woff2', 'fonts/baloo-ar.woff2', 'fonts/baloo-en.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('natoot-v') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url), root = new URL('./', self.location).pathname;
  if (q.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(root)) return;
  const audio = u.pathname.startsWith(root + 'v/');
  e.respondWith(caches.open(audio ? A : V).then(c => c.match(q.mode === 'navigate' ? './' : q, { ignoreSearch: true }).then(hit => hit || fetch(q).then(r => { if (r.ok && r.status === 200) c.put(q, r.clone()); return r; }))));
});
