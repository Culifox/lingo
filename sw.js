var CACHE_NAME = 'lingo-v32';
var ASSETS = [
  './', './index.html', './styles.css', './app.js', './dict.js', './supabase.min.js',
  './murphy.js', './business.js', './lessons.js', './lessons2.js', './articles.js', './songs.js', './slang.js',
  './manifest.webmanifest',
  './img/hero-lessons.jpg', './img/hero-articles.jpg', './img/hero-words.jpg', './img/hero-progress.jpg', './img/hero-winter.jpg',
  './img/cover-last-christmas.jpg', './img/cover-shapeshift.jpg', './img/cover-flower-hurricane.jpg', './img/cover-die-on-this-hill.jpg',
  './dogs/dog-yikes.png', './dogs/dog-cool.png', './dogs/dog-no-way.png', './dogs/dog-welp.png', './dogs/dog-so-yeah.png', './dogs/dog-nerd.png', './dogs/dog-winter.png', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png'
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
  try {
    var url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;
  } catch (e) {}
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
