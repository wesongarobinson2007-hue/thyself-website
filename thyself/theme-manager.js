/* THYSELF Theme Manager
   Supports light, dark and system preferences while migrating the v3 key.
*/
(() => {
  "use strict";
  const STORAGE_KEY = "thyself-theme-preference";
  const LEGACY_KEY = "thyself-theme";
  const VALID = ["light", "dark", "system"];
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function readPreference() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (VALID.includes(saved)) return saved;
      const legacy = localStorage.getItem(LEGACY_KEY);
      if (legacy === "light" || legacy === "dark") {
        localStorage.setItem(STORAGE_KEY, legacy);
        localStorage.removeItem(LEGACY_KEY);
        return legacy;
      }
    } catch (_) {}
    return "system";
  }

  let preference = readPreference();
  function resolvedTheme() {
    return preference === "system" ? (media && media.matches ? "dark" : "light") : preference;
  }

  function applyTheme() {
    const theme = resolvedTheme();
    root.dataset.theme = theme;
    if (document.body) document.body.classList.toggle("dark", theme === "dark");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#101C18" : "#142B25");
    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      button.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} appearance`);
      button.setAttribute("aria-pressed", String(theme === "dark"));
      button.title = `Current appearance: ${theme}`;
    });
    window.dispatchEvent(new CustomEvent("thyself:themechange", { detail: { preference, theme } }));
  }

  function setPreference(next) {
    if (!VALID.includes(next)) return;
    preference = next;
    try {
      localStorage.setItem(STORAGE_KEY, preference);
      localStorage.removeItem(LEGACY_KEY);
    } catch (_) {}
    applyTheme();
  }

  function toggle() {
    setPreference(resolvedTheme() === "dark" ? "light" : "dark");
  }

  applyTheme();
  if (!document.body) {
    document.addEventListener("DOMContentLoaded", applyTheme, { once: true });
  }
  if (media) {
    const onSystemChange = () => { if (preference === "system") applyTheme(); };
    if (media.addEventListener) media.addEventListener("change", onSystemChange);
    else if (media.addListener) media.addListener(onSystemChange);
  }

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-theme-toggle]");
    if (button) toggle();
  });
  document.addEventListener("change", event => {
    if (event.target.matches("[data-theme-preference]")) setPreference(event.target.value);
  });

  window.ThyselfTheme = {
    getPreference: () => preference,
    getTheme: resolvedTheme,
    setPreference,
    toggle,
    apply: applyTheme
  };
})();
