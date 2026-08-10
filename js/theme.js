/* Theme toggle and scroll reveals. No dependencies. */
(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("ssn-theme"); } catch (e) { /* private mode */ }
  if (stored === "dark" || stored === "light") root.setAttribute("data-theme", stored);

  function currentTheme() {
    var explicit = root.getAttribute("data-theme");
    if (explicit) return explicit;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.querySelector(".theme-toggle");
    if (btn) {
      var syncIcon = function () {
        btn.textContent = currentTheme() === "dark" ? "☀" : "☾";
        btn.setAttribute("aria-label", currentTheme() === "dark" ? "Switch to light mode" : "Switch to dark mode");
      };
      syncIcon();
      btn.addEventListener("click", function () {
        var next = currentTheme() === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("ssn-theme", next); } catch (e) { /* ignore */ }
        syncIcon();
      });
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.08 });
      document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
      /* safety net: never leave content invisible if the observer misfires
         (printing, prerendering, exotic embedders) */
      setTimeout(function () {
        document.querySelectorAll(".reveal:not(.in)").forEach(function (el) { el.classList.add("in"); });
      }, 3000);
    } else {
      document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
    }
  });
})();
