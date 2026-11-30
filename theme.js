// Light / dark theme. Loaded in <head> so the saved theme applies before the page paints (no flash).
(function () {
  var KEY = "bq_theme";
  var root = document.documentElement;
  if (localStorage.getItem(KEY) === "dark") root.setAttribute("data-theme", "dark");

  function updateButton(btn) {
    var dark = root.getAttribute("data-theme") === "dark";
    var label = dark ? "Switch to light mode" : "Switch to dark mode";
    btn.title = label;
    btn.setAttribute("aria-label", label);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("themeBtn");
    if (!btn) return;
    updateButton(btn);
    btn.addEventListener("click", function () {
      var dark = root.getAttribute("data-theme") !== "dark";
      if (dark) root.setAttribute("data-theme", "dark");
      else root.removeAttribute("data-theme");
      localStorage.setItem(KEY, dark ? "dark" : "light");
      updateButton(btn);
    });
  });
})();
