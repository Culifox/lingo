var CACHE_NAME = 'lingo-v16';
var ASSETS = [
  './', './index.html', './styles.css', './app.js', './supabase.min.js',
  './murphy.js', './business.js', './lessons.js', './lessons2.js', './slang.js',
  './manifest.webmanifest', './dogs/dog-yikes.jpg', './dogs/dog-cool.jpg', './dogs/dog-no-way.jpg', './dogs/dog-welp.jpg', './dogs/dog-so-yeah.jpg', './dogs/dog-nerd.jpg', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE_NAME).then(function (cache) { return cache.addAll(ASSETS); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).then(function (res) {
      if (res && res.status === 200 && res.type === 'basic') {
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(event.request).then(function (cached) { return cached || caches.match('./index.html'); });
    })
  );
});
