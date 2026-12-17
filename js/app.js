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

  // Show a tab or sub-tab pane by id, opening any tab it sits inside first
  function showPane(id) {
    const pane = document.getElementById(id);
    const trigger = document.querySelector(`[data-bs-target="#${CSS.escape(id)}"]`);
    if (!pane || !trigger) return false;
    const parent = pane.parentElement.closest(".tab-pane");
    if (parent) showPane(parent.id);
    bootstrap.Tab.getOrCreateInstance(trigger).show();
    return true;
  }

  // Score buttons, "Read the full assessment results" and "Tested →" open a product write-up
  document.addEventListener("click", (e) => {
    // Overview "See all" buttons open the market table, filtered to one type ("" = all)
    const show = e.target.closest("[data-market-show]");
    if (show) {
      e.preventDefault();
      showPane("market");
      const btn = document.querySelector(`[data-market-filter="${CSS.escape(show.dataset.marketShow)}"]`);
      if (btn) btn.click();
      tabBar.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const goto = e.target.closest("[data-report-goto]");
    if (!goto) {
      // In-page links to a tab, e.g. [see the scores](#scores)
      const link = e.target.closest('a[href^="#"]');
      const id = link && link.getAttribute("href").slice(1);
      if (id && document.querySelector(`[data-bs-target="#${CSS.escape(id)}"]`)) {
        e.preventDefault();
        showPane(id);
        history.replaceState(null, "", `#${id}`);
        tabBar.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    e.preventDefault();
    showPane("products");
    showPane(`product-${goto.dataset.reportGoto}`);
    tabBar.scrollIntoView({ behavior: "smooth" });
  });

  // Keep the open section in the URL (#scores, #market, …) so it can be linked to
  document.addEventListener("shown.bs.tab", (e) => {
    const id = e.target.getAttribute("data-bs-target");
    // Top-level tabs go in the URL; product pills do not
    if (tabBar.contains(e.target)) history.replaceState(null, "", id);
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

// ------------------------------------------------------- SAVER Library page
ready(() => {
  const library = document.querySelector("[data-library]");
  if (!library) return;
  const search = library.querySelector("[data-library-search]");
  const items = [...library.querySelectorAll("[data-library-item]")];
  const status = library.querySelector("[data-library-status]");
  const empty = library.querySelector("[data-library-empty]");
  const active = library.querySelector("[data-library-active]");
  const activeLabel = library.querySelector("[data-library-active-label]");
  const results = document.getElementById("library-reports");
  const sidebar = document.getElementById("library-nav");
  // One filter at a time: a category (any of its names) or a report type
  let filter = { cats: null, type: null, label: "" };

  function apply() {
    const words = (search ? search.value : "").toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    items.forEach((item) => {
      const inCat = !filter.cats || filter.cats.some((c) => item.dataset.cats.includes(`|${c}|`));
      const inType = !filter.type || item.dataset.type === filter.type;
      const match = inCat && inType && words.every((w) => item.dataset.text.includes(w));
      item.hidden = !match;
      if (match) shown += 1;
    });
    if (status) status.textContent = `${shown} report${shown === 1 ? "" : "s"}`;
    if (empty) empty.hidden = shown > 0;
    if (active) active.hidden = !filter.label;
    if (activeLabel) activeLabel.textContent = filter.label;
  }

  function highlight(btn) {
    library.querySelectorAll(".library-link.is-active").forEach((b) => b.classList.remove("is-active"));
    library.querySelectorAll("[aria-current='true'].library-link").forEach((b) => b.removeAttribute("aria-current"));
    if (btn && btn.classList.contains("library-link")) {
      btn.classList.add("is-active");
      btn.setAttribute("aria-current", "true");
    }
  }

  library.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-library-cat], [data-library-type], [data-library-reset]");
    if (!btn) return;
    if (btn.hasAttribute("data-library-reset")) {
      filter = { cats: null, type: null, label: "" };
      highlight(library.querySelector(".library-link[data-library-reset]"));
    } else {
      filter = {
        cats: btn.dataset.libraryCat ? btn.dataset.libraryCat.split("|") : null,
        type: btn.dataset.libraryType || null,
        label: btn.dataset.libraryLabel || "",
      };
      highlight(library.querySelector(`.library-link[data-library-label="${CSS.escape(filter.label)}"]`) || btn);
    }
    apply();
    // Close the mobile menu and bring the results into view
    if (sidebar && sidebar.classList.contains("show")) bootstrap.Offcanvas.getOrCreateInstance(sidebar).hide();
    if (results && !btn.closest(".library-active")) results.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  if (search) {
    // Allow links like /reports/?q=thermal
    const q = new URLSearchParams(location.search).get("q");
    if (q) search.value = q;
    search.addEventListener("input", apply);
  }

  // Desktop: collapse the sidebar, remembered between visits
  const collapse = library.querySelector("[data-library-collapse]");
  const expand = library.querySelector("[data-library-expand]");
  function setCollapsed(on) {
    library.classList.toggle("library-collapsed", on);
    if (collapse) collapse.setAttribute("aria-expanded", String(!on));
    if (expand) expand.classList.toggle("d-lg-inline-block", on);
    try { localStorage.setItem("saver-library-collapsed", on ? "1" : ""); } catch (err) { /* private mode */ }
  }
  if (collapse) collapse.addEventListener("click", () => setCollapsed(true));
  if (expand) expand.addEventListener("click", () => setCollapsed(false));
  try { if (localStorage.getItem("saver-library-collapsed")) setCollapsed(true); } catch (err) { /* private mode */ }

  // "2 weeks ago" from each <time data-relative>
  if (window.Intl && Intl.RelativeTimeFormat) {
    const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
    const units = [["year", 365], ["month", 30], ["week", 7], ["day", 1]];
    library.querySelectorAll("time[data-relative]").forEach((t) => {
      const days = Math.round((new Date(t.getAttribute("datetime")) - Date.now()) / 86400000);
      const [unit, size] = units.find(([, n]) => Math.abs(days) >= n) || ["day", 1];
      t.title = t.textContent;
      t.textContent = rtf.format(Math.round(days / size), unit);
    });
  }

  apply();
});
