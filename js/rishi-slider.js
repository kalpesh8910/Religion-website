/* Home page: the seven sages change by themselves every 2 seconds.
   Swipe to move by hand; the button pauses and resumes. */
(function () {
  "use strict";
  var EVERY = 2000;

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.getElementById("rishi-slider");
    if (!root) return;
    var slides = Array.prototype.slice.call(root.querySelectorAll(".rishi-slide"));
    var dotsBox = root.querySelector(".rishi-dots");
    var button = root.querySelector(".rishi-pause");
    var view = root.querySelector(".rishi-slider-view");
    var at = 0, timer = null, paused = false, startX = null;

    var dots = slides.map(function (s, i) {
      var d = document.createElement("span");
      if (i === 0) d.className = "is-active";
      dotsBox.appendChild(d);
      return d;
    });

    function show(i) {
      at = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) {
        s.classList.toggle("is-active", k === at);
        if (k === at) s.removeAttribute("aria-hidden");
        else s.setAttribute("aria-hidden", "true");
        dots[k].classList.toggle("is-active", k === at);
      });
    }
    function run() {
      clearInterval(timer);
      timer = paused || document.hidden ? null : setInterval(function () { show(at + 1); }, EVERY);
    }

    button.addEventListener("click", function () {
      paused = !paused;
      button.setAttribute("aria-pressed", String(paused));
      run();
    });
    view.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    view.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) < 35) return;
      show(at + (dx < 0 ? 1 : -1));
      run();
    }, { passive: true });
    document.addEventListener("visibilitychange", run);
    run();
  });
})();
