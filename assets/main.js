(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealIO.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(function (el) {
    if (reduceMotion) {
      el.classList.add("in");
    } else {
      revealIO.observe(el);
    }
  });

  if (reduceMotion) return;

  var phones = document.querySelectorAll(".hero-shots .phone");
  if (!phones.length) return;

  window.addEventListener("scroll", function () {
    var offset = Math.min(window.scrollY, 180);
    phones.forEach(function (phone, index) {
      phone.style.animation = "none";
      var drift = (index - 1) * offset * 0.08;
      var lift = index === 1 ? offset * -0.04 : offset * 0.02;
      var tilt = index === 0 ? -6 : index === 2 ? 6 : 0;
      phone.style.transform = "translateY(" + (18 * (index === 1 ? 0 : 1) + lift) + "px) rotate(" + tilt + "deg) translateX(" + drift + "px)";
    });
  }, { passive: true });
})();
