(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  var sel = ".sec-head, .case, .pain, .step, .pillar, .value, .region, .partner-band, form.demo, .glean-points, .chips, .sec-badges, .bezel, .stats-inline";
  var els = document.querySelectorAll(sel);
  var byParent = {};
  els.forEach(function (el) {
    var k = el.parentNode;
    byParent.has ? null : null;
    if (!k.__idx) k.__idx = 0;
    el.style.setProperty("--d", Math.min(k.__idx * 0.07, 0.35) + "s");
    k.__idx++;
    el.classList.add("reveal");
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -40px 0px" });
  els.forEach(function (el) { io.observe(el); });
})();
