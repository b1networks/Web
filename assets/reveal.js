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

(function () {
  document.querySelectorAll(".dd-btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var li = btn.parentNode;
      document.querySelectorAll(".dd.open").forEach(function (o) { if (o !== li) o.classList.remove("open"); });
      li.classList.toggle("open");
      btn.setAttribute("aria-expanded", li.classList.contains("open"));
    });
  });
  document.addEventListener("click", function () {
    document.querySelectorAll(".dd.open").forEach(function (o) { o.classList.remove("open"); });
  });
  var burger = document.querySelector(".burger");
  if (burger) {
    burger.addEventListener("click", function (e) {
      e.stopPropagation();
      var nav = document.querySelector("nav.main");
      nav.classList.toggle("open");
      burger.classList.toggle("x");
      burger.setAttribute("aria-expanded", nav.classList.contains("open"));
    });
  }
})();
