// Helpers for the SAVER Library dashboard (pages/reports.html).
// Categories are defined in _data/library.yaml as a flat list with optional `parent`;
// reports pick theirs in the `categories` front-matter list.

const DAY = 24 * 60 * 60 * 1000;

function categoriesOf(report) {
  const c = report.data && report.data.categories;
  return Array.isArray(c) ? c : c ? [c] : [];
}

// Names a category covers: itself plus every descendant.
function coveredNames(name, categories) {
  const out = [name];
  for (let i = 0; i < out.length; i += 1) {
    categories.filter((c) => c.parent === out[i]).forEach((c) => out.push(c.name));
  }
  return out;
}

function matches(report, names) {
  return categoriesOf(report).some((c) => names.includes(c));
}

// Sidebar tree with report counts: [{ name, keys: "A|B", count, children: [...] }]
function libraryTree(categories, reports) {
  const cats = categories || [];
  const list = reports || [];
  const node = (c) => {
    const names = coveredNames(c.name, cats);
    return {
      name: c.name,
      url: c.url || "",
      keys: names.join("|"),
      count: list.filter((r) => matches(r, names)).length,
      children: cats.filter((k) => k.parent === c.name).map(node),
    };
  };
  return cats.filter((c) => !c.parent || !cats.some((k) => k.name === c.parent)).map(node);
}

// Numbers for a stat card. With no category it counts every report.
// Trends are relative to the build date, so they refresh on every publish.
function libraryStat(reports, category, categories) {
  const list = reports || [];
  const names = category ? coveredNames(category, categories || []) : null;
  const pool = names ? list.filter((r) => matches(r, names)) : list;
  const now = Date.now();
  const lastMonth = pool.filter((r) => now - r.date.getTime() <= 30 * DAY).length;
  const lastYear = pool.filter((r) => now - r.date.getTime() <= 365 * DAY).length;
  const before = pool.length - lastYear;
  return {
    count: pool.length,
    keys: names ? names.join("|") : "",
    lastMonth,
    lastYear,
    yearPercent: before > 0 ? Math.round((lastYear / before) * 100) : null,
  };
}

// "|Fire|Thermal Imagers|" for client-side filtering
function categoryKeys(report) {
  return `|${categoriesOf(report).join("|")}|`;
}

module.exports = { libraryTree, libraryStat, categoryKeys };
