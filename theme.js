// theme.js
(function () {
  const EL = document.documentElement; // <html>
  const STORAGE_KEY = "wanderly-theme";
  const btnClass = "theme-toggle";
  const light = "light";
  const dark = "dark";

  // Set initial theme from storage or system preference
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === light || saved === dark) {
    EL.setAttribute("data-theme", saved);
  } else {
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    EL.setAttribute("data-theme", prefersLight ? light : dark);
  }

  function updateButtonIcon(btn) {
    const isLight = EL.getAttribute("data-theme") === light;
    btn.textContent = isLight ? "🌙" : "☀️";
    btn.setAttribute("aria-pressed", String(!isLight));
  }

  window.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector("." + btnClass);
    if (!btn) return;
    updateButtonIcon(btn);

    btn.addEventListener("click", () => {
      const current = EL.getAttribute("data-theme");
      const next = current === light ? dark : light;
      EL.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_KEY, next);
      updateButtonIcon(btn);
    });
  });
})();
