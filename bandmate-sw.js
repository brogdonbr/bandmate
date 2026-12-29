// Keeps Bandmate working with no signal (school Wi-Fi, band room). Newest copy when online, saved copy when not.
const C = 'bandmate-1', PAGE = self.registration.scope;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll([PAGE, new URL('bandmate-icon.png', self.location).href]))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !(e.request.mode === 'navigate' || e.request.url.includes('bandmate-icon'))) return;
  const key = e.request.mode === 'navigate' ? PAGE : e.request.url.split('?')[0];
  const net = fetch(e.request).then(async r => { if (r.ok) await (await caches.open(C)).put(key, r.clone()); return r; });
  const slow = new Promise((_, no) => setTimeout(no, 3000));
  e.respondWith(Promise.race([net, slow]).catch(async () => (await caches.match(key)) || net));
  e.waitUntil(net.catch(() => {}));
});
