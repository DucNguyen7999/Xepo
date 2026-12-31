// Service worker của Xepo. Hai bản dùng chung tên miền nên mỗi bản chỉ đụng tới cache mang tiền tố của mình.
const TIEN = 'xepo-chinh:', KHO = TIEN + '1.0.0-db9ae59864', TEP = ["./","phong/barlow-vietnamese-400-normal.woff2","phong/barlow-latin-400-normal.woff2","phong/barlow-vietnamese-500-normal.woff2","phong/barlow-latin-500-normal.woff2","phong/barlow-vietnamese-600-normal.woff2","phong/barlow-latin-600-normal.woff2","phong/barlow-condensed-vietnamese-400-normal.woff2","phong/barlow-condensed-latin-400-normal.woff2","phong/barlow-condensed-vietnamese-500-normal.woff2","phong/barlow-condensed-latin-500-normal.woff2","phong/barlow-condensed-vietnamese-600-normal.woff2","phong/barlow-condensed-latin-600-normal.woff2","app.css","app.js","tho.js","en.js","icon-32.png","icon-180.png","icon-192.png","icon-512.png","xepo.svg","manifest.webmanifest","giay-phep.txt"];
const GOC = new URL('./', self.location).pathname;
self.addEventListener('install', e => e.waitUntil(caches.open(KHO).then(c => c.addAll(TEP.map(u => new Request(u, { cache: 'reload' }))))));
self.addEventListener('message', e => { if (e.data === 'dung-ngay') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ds => Promise.all(ds.filter(k => k.startsWith(TIEN) && k !== KHO).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // Bản chính nằm ở thư mục cha của bản beta: không được đụng tới /beta/
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(GOC) || u.pathname.startsWith(GOC + 'beta/')) return;
  const trang = e.request.mode === 'navigate' && (u.pathname === GOC || u.pathname === GOC + 'index.html');
  e.respondWith(caches.open(KHO).then(c => c.match(trang ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
