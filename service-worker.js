/* Religion & Mantras — service worker (offline-capable app shell) */
var CACHE = "religion-v42";

/* App shell: everything needed to open the app offline. */
var CORE = [
  "./",
  "index.html",
  "mantras.html",
  "rishi-vansh.html",
  "daily-karvanu.html",
  "asan-fulo.html",
  "upayo.html",
  "dharm-vahivato.html",
  "dharm-knowledge.html",
  "religions.html",
  "offline.html",
  "css/style.css",
  "js/i18n.js",
  "js/site-data.js",
  "js/main.js",
  "js/share.js",
  "js/today.js",
  "js/search.js",
  "js/rishi-slider.js",
  "js/pwa.js",
  "images/home-shiva-pungi.png",
  "images/home-waghanath-bapu.png",
  "images/rishi-1-vishwamitra.jpg",
  "images/rishi-2-vashishtha.jpg",
  "images/rishi-3-bharadwaja.jpg",
  "images/rishi-4-atri.jpg",
  "images/rishi-5-gautam.jpg",
  "images/rishi-6-kashyapa.jpg",
  "images/rishi-7-jamadagni.jpg",
  "images/lotus.svg",
  "images/lotus-back.svg",
  "images/lotus-front.svg",
  "images/hero-1.svg",
  "images/hero-2.svg",
  "images/hero-3.svg",
  "icon/icon-192.png",
  "icon/icon-512.png",
  "icon/apple-touch-icon.png",
  "manifest.webmanifest"
];

/* Precache the shell. Add each item individually so one missing file
   does not abort the whole install. */
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(
        CORE.map(function (url) {
          return cache.add(new Request(url, { cache: "reload" })).catch(function () {});
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

/* Drop old caches on activate. */
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (k) {
          if (k !== CACHE) return caches.delete(k);
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isHtmlRequest(req) {
  return req.mode === "navigate" ||
    (req.headers.get("accept") || "").indexOf("text/html") !== -1;
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;

  var url = new URL(req.url);
  var sameOrigin = url.origin === self.location.origin;

  /* Page navigations: network first (fresh content), fall back to the
     cached page, then to the offline page. */
  if (isHtmlRequest(req)) {
    event.respondWith(
      fetch(req)
        .then(function (res) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
          return res;
        })
        .catch(function () {
          return caches.match(req).then(function (hit) {
            return hit || caches.match("offline.html") || caches.match("index.html");
          });
        })
    );
    return;
  }

  /* Static assets (same-origin) + fonts (cross-origin): cache first,
     and refresh the cache in the background (stale-while-revalidate). */
  event.respondWith(
    caches.match(req).then(function (hit) {
      var network = fetch(req)
        .then(function (res) {
          if (res && (res.ok || res.type === "opaque")) {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copy); });
          }
          return res;
        })
        .catch(function () { return hit; });
      return hit || network;
    })
  );

  void sameOrigin;
});
