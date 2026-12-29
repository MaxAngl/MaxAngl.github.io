// Garde l'application entière dans le téléphone : elle s'ouvre ensuite sans réseau.
const V = 'duel-mots-fleches-e43ef71c12';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('duel-mots-fleches-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((e.request.mode === 'navigate' ? caches.match('./index.html') : caches.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
