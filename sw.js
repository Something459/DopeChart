// Service worker for the Dope Chart Tool (GitHub Pages / any http(s) host).
// To force a refresh after an update you can bump CACHE_VERSION, but index.html, setups.csv and bullets.csv are
// checked network-first, so new versions are normally picked up automatically.
var CACHE_VERSION = 'v20';
var CACHE_NAME = 'dope-chart-' + CACHE_VERSION;

// Relative to the service worker's own location, so it works in a repo subfolder.
var PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './setups.csv',
  './bullets.csv',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE.map(function (p) { return new Request(p, { cache: 'reload' }); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf('dope-chart-') === 0 && k !== CACHE_NAME) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

// setups.csv (the built-in rifle setups) and bullets.csv (the bullet library) are also network-first, so edits uploaded to GitHub show up on the next open.
function isNetworkFirst(request, url) {
  return isPage(request, url) || url.pathname.endsWith('/setups.csv') || url.pathname.endsWith('/bullets.csv');
}

function isPage(request, url) {
  return request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (isNetworkFirst(request, url)) {
    // Network-first: get the latest index.html / setups.csv when online, fall back to the cached copy offline.
    var key = isPage(request, url) ? './index.html' : (url.pathname.endsWith('/bullets.csv') ? './bullets.csv' : './setups.csv');
    event.respondWith(
      fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(key, copy); });
        }
        return response;
      }).catch(function () {
        return caches.open(CACHE_NAME).then(function (cache) {
          return cache.match(key).then(function (hit) { return hit || (key === './index.html' ? cache.match('./') : undefined); });
        });
      })
    );
    return;
  }

  // Cache-first for the manifest, icons and anything else on this site.
  event.respondWith(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.match(request, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        return fetch(request).then(function (response) {
          if (response && response.ok) cache.put(request, response.clone());
          return response;
        });
      });
    })
  );
});
