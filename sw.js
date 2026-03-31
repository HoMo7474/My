const CACHE_NAME = 'gym-pro-v1';
const ASSETS = ['/', '/index.html', 'https://unpkg.com/vant@4/lib/index.css', 'https://unpkg.com/vue@3/dist/vue.global.js', 'https://unpkg.com/vant@4/lib/vant.min.js'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS))); });
self.addEventListener('fetch', (e) => { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); });
