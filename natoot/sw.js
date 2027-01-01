/* قافلة الأرقام: الصفحة محفوظة على الجهاز، والاشتراك يُسأل عنه من الإنترنت دائمًا. عند أي تحديث غيّر الرقم */
const V = 'natoot-v3', A = 'natoot-audio', FILES = ['./', 'index.html', 'kit.js', 'lock.js', 'app.enc', 'scene.svg', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/lalezar-ar.woff2', 'fonts/lalezar-en.woff2', 'fonts/baloo-ar.woff2', 'fonts/baloo-en.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
/* الإصدار الأول كان مفتوحًا بلا اشتراك: نحذف نسخته من الجهاز ونعيد فتح صفحته */
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => { const old = ks.filter(k => k.startsWith('natoot-v') && k !== V); return Promise.all(old.map(k => caches.delete(k))).then(() => self.clients.claim()).then(() => old.length ? self.clients.matchAll({ type: 'window' }).then(cs => { cs.forEach(c => { if (c.navigate && !/\/admin\//.test(c.url)) c.navigate(c.url).catch(() => {}); }); }) : 0); })));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url), root = new URL('./', self.location).pathname, p = u.pathname.slice(root.length);
  if (q.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(root) || p === 'access.json' || p.startsWith('admin')) return;
  e.respondWith(caches.open(p.startsWith('v/') ? A : V).then(c => c.match(q.mode === 'navigate' ? './' : q, { ignoreSearch: true }).then(hit => hit || fetch(q).then(r => { if (r.status === 200) c.put(q, r.clone()); return r; }))));
});
