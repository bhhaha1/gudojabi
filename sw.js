// 처음 한 번 받아 두고, 다음부터는 인터넷 없이 연다. __로 감싼 값은 빌드가 채운다.
const CACHE = 'composition-cam-69a8a83c79', FILES = ["./","./assets/body-worker-CltmAddx.js","./assets/detect-BaFrwkrh.js","./assets/guard-page-CYjwHPyi.js","./assets/index-BAdjeaJD.js","./assets/index-eFSIsnGw.css","./assets/worker-CeLjxIl7.js","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./models/body.js","./models/face.js","./models/objects.js","./models/pose.js","./mp/vision_wasm_module_internal.js","./mp/vision_wasm_module_internal.wasm","./sample.jpg"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('composition-cam-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
