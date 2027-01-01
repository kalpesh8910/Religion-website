/* Religion & Mantras — service worker (offline-capable app shell) */
var CACHE = "religion-v62";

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
  "aarti.html",
  "shubhechha.html",
  "calendar.html",
  "itihas.html",
  "religions.html",
  "offline.html",
  "css/style.css",
  "js/i18n.js",
  "js/site-data.js",
  "js/mantra-images.js",
  "js/mantra-audio.js",
  "js/aarti.js",
  "js/cards-data.js",
  "js/cards.js",
  "js/calendar-2027.js",
  "js/calendar.js",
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
  "images/gnan/ank_das.svg",
  "images/gnan/ank_nav.svg",
  "images/gnan/ank_sat.svg",
  "images/gnan/ashta_dhatu.svg",
  "images/gnan/ashta_siddhi.svg",
  "images/gnan/bavan_vir.svg",
  "images/gnan/be_itihas.svg",
  "images/gnan/char_ashram.svg",
  "images/gnan/char_avastha.svg",
  "images/gnan/char_balaa.svg",
  "images/gnan/char_bhakt.svg",
  "images/gnan/char_dham.svg",
  "images/gnan/char_dhuni.svg",
  "images/gnan/char_fal.svg",
  "images/gnan/char_jati.svg",
  "images/gnan/char_kumbh.svg",
  "images/gnan/char_math.svg",
  "images/gnan/char_pralay.svg",
  "images/gnan/char_puja_fal.svg",
  "images/gnan/char_sarovar.svg",
  "images/gnan/char_shatru.svg",
  "images/gnan/char_tap.svg",
  "images/gnan/char_varna.svg",
  "images/gnan/char_veda.svg",
  "images/gnan/char_yoni.svg",
  "images/gnan/char_yuga.svg",
  "images/gnan/char_yuga_details.svg",
  "images/gnan/chaud_ratna.svg",
  "images/gnan/das_mahadan.svg",
  "images/gnan/dasanami.svg",
  "images/gnan/dev_gay.svg",
  "images/gnan/eleven_rudras.svg",
  "images/gnan/main_20_yajnas.svg",
  "images/gnan/nakshatra28.svg",
  "images/gnan/nav_narayan.svg",
  "images/gnan/navnath.svg",
  "images/gnan/pancha_amrut.svg",
  "images/gnan/pancha_aveg.svg",
  "images/gnan/pancha_chetana.svg",
  "images/gnan/pancha_dev.svg",
  "images/gnan/pancha_jal.svg",
  "images/gnan/pancha_jnanendriya.svg",
  "images/gnan/pancha_karmendriya.svg",
  "images/gnan/pancha_mahabhuta.svg",
  "images/gnan/pancha_mukti.svg",
  "images/gnan/pancha_pratyaksha_dev.svg",
  "images/gnan/pancha_sati.svg",
  "images/gnan/pancha_tattva.svg",
  "images/gnan/pancha_tatva_body.svg",
  "images/gnan/pancha_vayu.svg",
  "images/gnan/pancha_vruksha.svg",
  "images/gnan/sapta_chiranjivi.svg",
  "images/gnan/sapta_lok.svg",
  "images/gnan/sapta_mokshapuri.svg",
  "images/gnan/sapta_sagar.svg",
  "images/gnan/sapta_sati.svg",
  "images/gnan/satyavadi_raja.svg",
  "images/gnan/shad_darshana.svg",
  "images/gnan/shad_karma.svg",
  "images/gnan/shad_shatru.svg",
  "images/gnan/shad_vedanga.svg",
  "images/gnan/shiv_ganas.svg",
  "images/gnan/siddha84.svg",
  "images/gnan/tirth84.svg",
  "images/gnan/trana_bhuvan.svg",
  "images/gnan/trana_dev.svg",
  "images/gnan/trana_dosha.svg",
  "images/gnan/trana_guna.svg",
  "images/gnan/trana_jiv.svg",
  "images/gnan/trana_vayu_quality.svg",
  "images/gnan/vishnu_24_avatars.svg",
  "images/gnan/yogini64.svg",
  "images/itihas/nagneshwari.svg",
  "images/itihas/harsiddhi.svg",
  "images/itihas/bhavani.svg",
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

/* Ask the site first, so every tab opens with the newest content. Offline, or
   when the site takes too long, use the saved copy (the new one is still saved). */
var WAIT = 3000;

function fresh(event, fallback) {
  var req = event.request;
  var network = fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then(function (res) {
    if (res && res.ok) {
      var copy = res.clone();
      event.waitUntil(caches.open(CACHE).then(function (c) { return c.put(req, copy); }).catch(function () {}));
    }
    return res;
  });
  event.waitUntil(network.catch(function () {}));
  var saved = function () { return caches.match(req, { cacheName: CACHE }); };
  var late = new Promise(function (resolve) {
    setTimeout(function () {
      saved().then(function (hit) { if (hit) resolve(hit); });
    }, WAIT);
  });
  return Promise.race([network, late]).catch(function () {
    return saved().then(function (hit) { return hit || (fallback ? fallback() : Response.error()); });
  });
}

/* The browser may reuse a script from its own memory for 10 minutes without
   asking this file. This header makes it ask each time a page opens. */
function askAgain(res) {
  if (!res || !res.ok) return res;
  var headers = new Headers(res.headers);
  headers.set("Cache-Control", "no-cache");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: headers });
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;

  var url = new URL(req.url);
  var sameOrigin = url.origin === self.location.origin;

  /* Pages, and the scripts and styles that hold the mantras and the design. */
  if (isHtmlRequest(req) && sameOrigin) {
    event.respondWith(fresh(event, function () {
      return caches.match("offline.html").then(function (hit) { return hit || caches.match("index.html"); });
    }));
    return;
  }
  if (sameOrigin && /\.(js|css|webmanifest)$/.test(url.pathname)) {
    event.respondWith(fresh(event).then(askAgain));
    return;
  }

  /* Pictures (same-origin) + fonts (cross-origin): saved copy first, and
     refresh it in the background (stale-while-revalidate). */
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
});
