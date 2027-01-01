/* Religion & Mantras — service worker (offline-capable app shell) */
var CACHE = "religion-v44";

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
  "js/mantra-images.js",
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
  "images/mantra/hanumanji.svg",
  "images/mantra/deep-jyoti-mantra.svg",
  "images/mantra/shiv-no-mantra.svg",
  "images/mantra/karadarshan-mantra.svg",
  "images/mantra/prithvi-vandan-mantra.svg",
  "images/mantra/snan-purva-nadi-mantra.svg",
  "images/mantra/surya-mantra.svg",
  "images/mantra/tulsi-mantra-shiv-sakhi.svg",
  "images/mantra/shayan-mantra.svg",
  "images/mantra/gayatri-mantra.svg",
  "images/mantra/manasa-devi-mantra.svg",
  "images/mantra/vasuki-nava-naga-stotram.svg",
  "images/mantra/ramchandra-bhagwan-mantra.svg",
  "images/mantra/guru-dattatreya-mantra.svg",
  "images/mantra/masoor-dal-mantra.svg",
  "images/mantra/mahalakshmi-beej-mantra.svg",
  "images/mantra/bilva-patra-mantra.svg",
  "images/mantra/ganesha-durva-mantra.svg",
  "images/mantra/bhojan-mantra.svg",
  "images/mantra/mahamrityunjaya-mantra.svg",
  "images/mantra/krishna-vandan-mantra.svg",
  "images/mantra/agni-pragatavvano-mantra.svg",
  "images/mantra/namami-gange-mantra.svg",
  "images/mantra/samudra-mantra.svg",
  "images/mantra/bhavani-dhyana-mantra.svg",
  "images/mantra/shakti-tilak-mantra.svg",
  "images/mantra/shakti-akshat-mantra.svg",
  "images/mantra/kaal-bhairav-mantra.svg",
  "images/mantra/siddhidatri-mantra.svg",
  "images/mantra/mahakalratri-dhyana-mantra.svg",
  "images/mantra/makardhwaj-gayatri-mantra.svg",
  "images/mantra/kagbhushundi-mantra.svg",
  "images/mantra/aasana-shuddhi-mantra.svg",
  "images/mantra/swastik-mangalam-mantra.svg",
  "images/mantra/asan-gananayaka-mantra.svg",
  "images/mantra/tilak-mantra-swasti-pavini.svg",
  "images/mantra/batuk-bhairav-mantra.svg",
  "images/mantra/mataji-shrifal-mantra.svg",
  "images/mantra/saraswati-dhyana-mantra.svg",
  "images/mantra/jogani-maa-mantra.svg",
  "images/mantra/dharma-ketava-mantra.svg",
  "images/mantra/vishnu-puja-mantra.svg",
  "images/mantra/svayam-tilak-mantra.svg",
  "images/mantra/brahma-mantra-avahana.svg",
  "images/mantra/chandra-mantra-avahana.svg",
  "images/mantra/savare-ratre-mantra.svg",
  "images/mantra/tilak-mantra.svg",
  "images/mantra/bhojan-mantra-48.svg",
  "images/mantra/ganesh-mantra.svg",
  "images/mantra/astik-rishi-mantra.svg",
  "images/rishi/durvasa-rishi.svg",
  "images/rishi/dadhichi-rishi.svg",
  "images/rishi/prahlad.svg",
  "images/rishi/uddalaka-rishi.svg",
  "images/rishi/ashtavakra-muni.svg",
  "images/rishi/kamadeva.svg",
  "images/rishi/bhakt-dhruvji.svg",
  "images/rishi/sant-tulsidas.svg",
  "images/rishi/shrutashrava-rishi.svg",
  "images/rishi/dattatreya-24-gurus.svg",
  "images/rishi/sant-kabir.svg",
  "images/rishi/shani-maharaj.svg",
  "images/rishi/bhishma-pitamah-kuru.svg",
  "images/rishi/arundhati.svg",
  "images/rishi/rishi-parashar.svg",
  "images/rishi/daksha-prajapati.svg",
  "images/rishi/kubera.svg",
  "images/rishi/nandi.svg",
  "images/rishi/rama-ancestors.svg",
  "images/rishi/ramayana-wives.svg",
  "images/rishi/sarayu-nadi.svg",
  "images/rishi/vishwakarma.svg",
  "images/rishi/shravan.svg",
  "images/rishi/markandeya-rishi.svg",
  "images/rishi/ramapir.svg",
  "images/rishi/navgrah-wives.svg",
  "images/rishi/veda-wives.svg",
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
