/* Run: node theme-manager-tests.js */
const fs = require("fs");
const vm = require("vm");
const assert = require("assert");

const values = new Map([["thyself-theme", "dark"]]);
const body = { classList: { dark: false, toggle(name, value) { if (name === "dark") this.dark = value; } } };
const root = { dataset: {} };
const toggle = { setAttribute(name, value) { this[name] = value; }, title: "" };
const document = {
  body,
  documentElement: root,
  querySelector() { return { setAttribute() {} }; },
  querySelectorAll() { return [toggle]; },
  addEventListener() {}
};
const media = { matches: false, addEventListener() {} };
const window = { matchMedia: () => media, dispatchEvent() {} };
const context = {
  document, window, CustomEvent: function CustomEvent() {},
  localStorage: {
    getItem: key => values.get(key) || null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key)
  }
};

vm.runInNewContext(fs.readFileSync(__dirname + "/theme-manager.js", "utf8"), context);
assert.strictEqual(root.dataset.theme, "dark", "migrates and applies the legacy dark preference");
assert.strictEqual(body.classList.dark, true, "synchronises the body theme class");
assert.strictEqual(values.get("thyself-theme-preference"), "dark", "persists the migrated preference");
assert.strictEqual(values.has("thyself-theme"), false, "removes the legacy preference key");

window.ThyselfTheme.setPreference("light");
assert.strictEqual(root.dataset.theme, "light", "applies light appearance");
window.ThyselfTheme.setPreference("system");
assert.strictEqual(window.ThyselfTheme.getPreference(), "system", "accepts system appearance");
console.log("THYSELF Theme Manager tests passed: 6 checks.");
