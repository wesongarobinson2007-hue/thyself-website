/* Run: node app-shell-tests.js */
const fs = require("fs");
const vm = require("vm");
const assert = require("assert");

const elements = {};
function element(id) {
  if (!elements[id]) {
    elements[id] = {
      id, innerHTML: "", textContent: "",
      classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
      setAttribute() {}, addEventListener() {}, style: {}
    };
  }
  return elements[id];
}
const document = {
  getElementById(id) {
    return ["navigation", "sidebar", "menuToggle", "todayLabel", "year",
      "pageContent", "currentSection", "toast", "userWelcome"].includes(id)
      ? element(id) : null;
  },
  querySelectorAll() { return []; }
};
const window = {
  ThyselfAdaptive: {
    stats: () => ({ tracked: 4, completionRate: 75, completed: 3 }),
    insights: () => [{ kind: "steady", title: "Look for friction", body: "Review the plan." }]
  },
  ThyselfSmartTimetable: { render: () => "", bind() {} },
  addEventListener() {}
};
const context = {
  document, window, location: { hash: "" },
  localStorage: { getItem() { return null; }, setItem() {} },
  Date, Intl, Math, JSON, console, scrollTo() {}, setTimeout() {},
  CustomEvent() {}
};

vm.runInNewContext(fs.readFileSync(__dirname + "/app.js", "utf8"), context);
const html = elements.pageContent.innerHTML;
assert(html.includes("Make today count."), "dashboard is the default landing page");
assert(html.includes("Adaptive Intelligence"), "dashboard includes the intelligence panel");
assert(html.includes("Look for friction"), "dashboard renders an existing intelligence insight");
assert.strictEqual(elements.currentSection.textContent, "Dashboard", "header reflects the current section");
console.log("THYSELF Application Shell tests passed: 4 checks.");
