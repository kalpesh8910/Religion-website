/* Mantra of the day on the home page: each weekday has its own deity, and that
   day's mantras take turns week by week. The same for everyone. */
(function () {
  "use strict";

  // Sunday first. "rishi:" takes the mantra written in that Rishi Vansh entry.
  var WEEK = [
    ["surya-mantra", "gayatri-mantra"],
    ["shiv-no-mantra", "mahamrityunjaya-mantra", "namami-gange-mantra"],
    ["hanumanji", "ramchandra-bhagwan-mantra", "makardhwaj-gayatri-mantra"],
    ["krishna-vandan-mantra", "ganesh-mantra", "vishnu-puja-mantra", "swastik-mangalam-mantra"],
    ["guru-dattatreya-mantra", "vasishtha-pratarkshini-mantra", "kagbhushundi-mantra"],
    ["mahalakshmi-beej-mantra", "siddhidatri-mantra", "bhavani-dhyana-mantra", "saraswati-dhyana-mantra",
      "jogani-maa-mantra", "mahakalratri-dhyana-mantra", "manasa-devi-mantra", "tulsi-mantra-shiv-sakhi"],
    ["rishi:shani-maharaj", "kaal-bhairav-mantra", "batuk-bhairav-mantra"]
  ];
  var DAYS = {
    gu: ["રવિવાર", "સોમવાર", "મંગળવાર", "બુધવાર", "ગુરુવાર", "શુક્રવાર", "શનિવાર"],
    hi: ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"],
    en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  };

  // Used on the first visit after an update, while the phone still holds the old translations
  var WORDS = {
    today_mantra: { gu: "આજનો મંત્ર", hi: "आज का मंत्र", en: "Mantra of the day" },
    today_read: { gu: "આખો મંત્ર વાંચો", hi: "पूरा मंत्र पढ़ें", en: "Open this mantra" }
  };
  function t(k) {
    var s = window.SITE_I18N.t(k);
    return s === k ? WORDS[k][window.SITE_I18N.getLang()] : s;
  }

  function find(key) {
    var d = window.SITE_DATA || {};
    var rishi = key.indexOf("rishi:") === 0;
    var id = key.replace("rishi:", "");
    var x = ((rishi ? d.rishiVansh : d.mantras) || []).filter(function (m) { return m.id === id; })[0];
    if (!x) return null;
    return rishi
      ? { title: x.name, title_gu: x.name_gu, title_hi: x.name_hi, text: x.details, text_gu: x.details_gu, url: "rishi-vansh.html#" + id }
      : { title: x.title, title_gu: x.title_gu, title_hi: x.title_hi, text: x.text, text_gu: x.text_gu, url: "mantras.html#" + id };
  }

  function pick() {
    var d = new Date();
    var day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    var list = WEEK[d.getDay()].map(find).filter(Boolean);
    return list[Math.floor((day - d.getDay()) / 7) % list.length];
  }

  function draw() {
    var box = document.getElementById("today-mantra");
    var m = pick();
    if (!box || !m) return;
    var gu = window.SITE_I18N.getLang() === "gu";
    box.querySelector(".today-label").textContent = t("today_mantra") + " · " + DAYS[window.SITE_I18N.getLang()][new Date().getDay()];
    box.querySelector(".today-title").textContent = m["title_" + window.SITE_I18N.getLang()] || m.title;
    var p = box.querySelector(".today-text");
    p.textContent = (gu && m.text_gu) || m.text || m.text_gu;
    p.lang = gu && m.text_gu ? "gu" : "sa";
    var a = box.querySelector(".today-link");
    a.textContent = t("today_read");
    a.href = m.url;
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
