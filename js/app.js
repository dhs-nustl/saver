// Bootstrap's JS (navbar collapse, dropdowns, tabs, etc.), with Popper bundled in
const bootstrap = require("bootstrap/dist/js/bootstrap.bundle.js");

function ready(fn) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
  else fn();
}

// ------------------------------------------------------------- Report pages
ready(() => {
  const tabBar = document.getElementById("report-tabs");
  if (!tabBar) return;

  function showPane(id) {
    const trigger = document.querySelector(`[data-bs-target="#${CSS.escape(id)}"]`);
    if (trigger) bootstrap.Tab.getOrCreateInstance(trigger).show();
    return Boolean(trigger);
  }

  // Score buttons, "Read the full assessment results" and "Tested →" open a product write-up
  document.addEventListener("click", (e) => {
    const goto = e.target.closest("[data-report-goto]");
    if (!goto) return;
    e.preventDefault();
    showPane("products");
    showPane(`product-${goto.dataset.reportGoto}`);
    tabBar.scrollIntoView({ behavior: "smooth" });
  });

  // Keep the open section in the URL (#scores, #market, …) so it can be linked to
  tabBar.addEventListener("shown.bs.tab", (e) => {
    const id = e.target.getAttribute("data-bs-target");
    history.replaceState(null, "", id);
  });
  if (location.hash) showPane(location.hash.slice(1));

  // Market table filter buttons
  const filters = document.querySelector("[data-market-filters]");
  const table = document.querySelector("[data-market-table]");
  if (filters && table) {
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-market-filter]");
      if (!btn) return;
      const value = btn.dataset.marketFilter;
      filters.querySelectorAll("[data-market-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      table.querySelectorAll("tbody tr").forEach((row) => {
        row.hidden = value !== "" && row.dataset.marketValue !== value;
      });
    });
  }
});
