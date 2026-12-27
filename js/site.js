(function () {
  var root = document.documentElement;

  // Theme toggle. Storage may be blocked, so every access is wrapped.
  function stored() { try { return localStorage.getItem("pf-theme"); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem("pf-theme", v); } catch (e) {} }
  var saved = stored();
  // Dark is the default. A visitor's own choice, once made, is remembered.
  root.setAttribute("data-theme", saved === "light" ? "light" : "dark");
  function current() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  var btn = document.querySelector("[data-theme-toggle]");
  if (btn) {
    var label = function () { btn.textContent = current() === "dark" ? "Light mode" : "Dark mode"; };
    label();
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next); store(next); label();
    });
  }

  // Sideways rails get Previous and Next buttons and arrow keys.
  document.querySelectorAll(".rail").forEach(function (rail) {
    var step = function (dir) {
      var kid = rail.firstElementChild;
      var w = kid ? kid.getBoundingClientRect().width + 16 : 220;
      rail.scrollBy({ left: dir * w * 2, behavior: "smooth" });
    };
    rail.setAttribute("tabindex", "0");
    rail.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    });
    if (rail.scrollWidth > rail.clientWidth + 8) {
      var bar = document.createElement("div");
      bar.className = "rbtns";
      [["Previous", -1], ["Next", 1]].forEach(function (p) {
        var b = document.createElement("button");
        b.type = "button"; b.textContent = p[0];
        b.addEventListener("click", function () { step(p[1]); });
        bar.appendChild(b);
      });
      rail.parentNode.appendChild(bar);
    }
  });

  // Contact email appears only if one is set in js/config.js. Shown as text and as a link.
  var email = (window.PORTFOLIO && window.PORTFOLIO.email) || "";
  document.querySelectorAll("[data-email]").forEach(function (el) {
    if (!email) { el.hidden = true; return; }
    el.hidden = false;
    var a = el.querySelector("a");
    if (a) { a.href = "mailto:" + email; a.textContent = email; }
  });
})();
