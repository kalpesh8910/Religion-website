/* Mantra of the day on the home page. A new one each day, the same for everyone.
   Mantras for one certain ritual (tilak, offerings, seat) are left out. */
(function () {
  "use strict";

  var SKIP = ["masoor-dal-mantra", "bilva-patra-mantra", "ganesha-durva-mantra", "agni-pragatavvano-mantra",
    "shakti-tilak-mantra", "shakti-akshat-mantra", "aasana-shuddhi-mantra", "asan-gananayaka-mantra",
    "tilak-mantra-swasti-pavini", "mataji-shrifal-mantra", "dharma-ketava-mantra", "svayam-tilak-mantra",
    "brahma-mantra-avahana", "chandra-mantra-avahana", "tilak-mantra"];

  // Used on the first visit after an update, while the phone still holds the old translations
  var WORDS = {
    today_mantra: { gu: "આજનો મંત્ર", hi: "आज का मंत्र", en: "Mantra of the day" },
    today_read: { gu: "આખો મંત્ર વાંચો", hi: "पूरा मंत्र पढ़ें", en: "Open this mantra" }
  };
  function t(k) {
    var s = window.SITE_I18N.t(k);
    return s === k ? WORDS[k][window.SITE_I18N.getLang()] : s;
  }

  function pick() {
    var seen = {};
    var list = ((window.SITE_DATA && window.SITE_DATA.mantras) || []).filter(function (m) {
      if (!m.id || seen[m.id] || SKIP.indexOf(m.id) !== -1) return false;
      seen[m.id] = true;
      return true;
    });
    if (!list.length) return null;
    var d = new Date();
    return list[Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) % list.length];
  }

  function draw() {
    var box = document.getElementById("today-mantra");
    var m = pick();
    if (!box || !m) return;
    var gu = window.SITE_I18N.getLang() === "gu";
    box.querySelector(".today-label").textContent = t("today_mantra");
    box.querySelector(".today-title").textContent = (gu && m.title_gu) || m.title;
    var p = box.querySelector(".today-text");
    p.textContent = (gu && m.text_gu) || m.text || m.text_gu;
    p.lang = gu && m.text_gu ? "gu" : "sa";
    var a = box.querySelector(".today-link");
    a.textContent = t("today_read");
    a.href = "mantras.html#" + m.id;
    box.hidden = false;
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.SITE_I18N || !document.getElementById("today-mantra")) return;
    draw();
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    // An app left open overnight shows the new day's mantra
    document.addEventListener("visibilitychange", function () { if (!document.hidden) draw(); });
  });
})();
