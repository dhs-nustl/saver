// Helpers for report pages: read CSV files that editors upload through the CMS
// and shape them for the templates in _includes/layouts/report.html.
//
// The CMS stores an upload as "/uploads/name.csv"; the file itself lives in
// _img/uploads/name.csv (see the passthrough copy in .eleventy.js).

const fs = require("fs");
const path = require("path");
const { parse } = require("csv-parse/sync");

const ROOT = path.join(__dirname, "..");
const cache = new Map();

// "Teledyne FLIR PackBot 525" -> "teledyne-flir-packbot-525"
function reportSlug(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function resolveUpload(publicPath) {
  const clean = String(publicPath).trim().replace(/^\/+/, "");
  if (clean.startsWith("uploads/")) {
    return path.join(ROOT, "_img", clean);
  }
  return path.join(ROOT, clean);
}

// Read a CSV into { columns: [...], rows: [{column: value}] }.
// Throws a readable error so a bad upload fails the build preview instead of
// silently publishing an empty table.
function readCsv(publicPath) {
  if (!publicPath) return null;
  const file = resolveUpload(publicPath);
  if (!fs.existsSync(file)) {
    throw new Error(`Report CSV not found: "${publicPath}" (looked for ${path.relative(ROOT, file)})`);
  }
  const mtime = fs.statSync(file).mtimeMs;
  const hit = cache.get(file);
  if (hit && hit.mtime === mtime) return hit.table;

  let columns = [];
  const rows = parse(fs.readFileSync(file), {
    bom: true, // Excel adds a byte-order mark to "CSV UTF-8" exports
    columns: (header) => (columns = header.map((h) => String(h).trim())),
    skip_empty_lines: true,
    relax_column_count: true,
    trim: true,
  }).filter((row) => Object.values(row).some((v) => v !== "" && v != null));

  const table = { columns, rows };
  cache.set(file, { mtime, table });
  return table;
}

function findColumn(columns, ...names) {
  const wanted = names.map((n) => n.toLowerCase());
  return columns.find((c) => wanted.includes(c.toLowerCase()));
}

function scoreLevel(value) {
  const v = parseFloat(value);
  if (Number.isNaN(v)) return 0;
  if (v >= 4.5) return 5;
  if (v >= 3.5) return 4;
  if (v >= 2.5) return 3;
  if (v >= 1.5) return 2;
  return 1;
}

function formatScore(value) {
  const v = parseFloat(value);
  return Number.isNaN(v) ? String(value || "") : v.toFixed(1);
}

// Scores CSV: Category, Criterion, Weight, then one column per product.
// Category can be filled on every row or only on the first row of each group.
function scorecard(publicPath) {
  const table = readCsv(publicPath);
  if (!table) return null;
  const { columns, rows } = table;
  const catCol = findColumn(columns, "category", "group");
  const critCol = findColumn(columns, "criterion", "criteria");
  const weightCol = findColumn(columns, "weight");
  if (!critCol) {
    throw new Error(`Scores CSV "${publicPath}" needs a "Criterion" column. Found: ${columns.join(", ")}`);
  }
  const products = columns.filter((c) => c && ![catCol, critCol, weightCol].includes(c));

  const groups = [];
  let current = null;
  for (const row of rows) {
    const cat = catCol ? row[catCol] : "";
    if (!current || (cat && cat !== current.name)) {
      current = { name: cat, criteria: [] };
      groups.push(current);
    }
    const weight = parseInt(weightCol ? row[weightCol] : "", 10);
    current.criteria.push({
      name: row[critCol],
      weight: Number.isNaN(weight) ? null : Math.max(0, Math.min(5, weight)),
      scores: products.map((p) => ({
        value: formatScore(row[p]),
        level: scoreLevel(row[p]),
      })),
    });
  }
  const count = groups.reduce((n, g) => n + g.criteria.length, 0);
  return { products, groups, count };
}

// Specs CSV: Product, Specification, Value, Evidence (Tested / Corroborated / Claimed).
// Returns the rows for one product, matched by name.
function specsFor(publicPath, productName) {
  const table = readCsv(publicPath);
  if (!table) return [];
  const { columns, rows } = table;
  const prodCol = findColumn(columns, "product");
  const specCol = findColumn(columns, "specification", "spec", "attribute");
  const valueCol = findColumn(columns, "value");
  const evCol = findColumn(columns, "evidence", "source");
  if (!prodCol || !specCol || !valueCol) {
    throw new Error(`Specs CSV "${publicPath}" needs Product, Specification and Value columns. Found: ${columns.join(", ")}`);
  }
  const want = reportSlug(productName);
  return rows
    .filter((r) => reportSlug(r[prodCol]) === want)
    .map((r) => ({ name: r[specCol], value: r[valueCol], evidence: evidence(evCol ? r[evCol] : "") }));
}

function evidence(value) {
  const v = String(value || "").trim().toLowerCase();
  if (v.startsWith("test")) return { label: "Tested", cls: "tested" };
  if (v.startsWith("corr")) return { label: "Corroborated", cls: "corroborated" };
  if (v.startsWith("claim") || v.startsWith("vendor")) return { label: "Claimed", cls: "claimed" };
  return null;
}

// Market CSV: any columns. Recognised ones:
//   Product, Manufacturer   shown together in the first column
//   Tested                  blank/No = untested; Yes or a tested product's name highlights the row
// Yes / No / Unknown cells are styled. `filterColumn` adds filter buttons.
function marketTable(publicPath, filterColumn, products) {
  const table = readCsv(publicPath);
  if (!table) return null;
  const { columns, rows } = table;
  const prodCol = findColumn(columns, "product", "model", "name");
  const makerCol = findColumn(columns, "manufacturer", "maker", "vendor", "company");
  const testedCol = findColumn(columns, "tested", "assessed");
  const filterCol = filterColumn ? findColumn(columns, filterColumn) : null;
  const shown = columns.filter((c) => c && ![prodCol, makerCol, testedCol].includes(c));
  const productIds = (products || []).map((p) => reportSlug(p.name));

  const out = rows.map((row) => {
    const testedRaw = testedCol ? String(row[testedCol] || "").trim() : "";
    const testedLower = testedRaw.toLowerCase();
    const tested = testedRaw !== "" && !["no", "n", "false", "0"].includes(testedLower);
    // Link to the product write-up when the Tested value or the product name matches one
    let testedId = null;
    if (tested) {
      const candidates = [testedRaw, row[prodCol], `${row[makerCol] || ""} ${row[prodCol] || ""}`].map(reportSlug);
      testedId = candidates.find((c) => productIds.includes(c)) || null;
    }
    return {
      product: prodCol ? row[prodCol] : "",
      maker: makerCol ? row[makerCol] : "",
      tested,
      testedId,
      filterValue: filterCol ? row[filterCol] : "",
      cells: shown.map((c) => {
        const v = row[c] == null ? "" : String(row[c]);
        const lower = v.toLowerCase();
        let cls = "";
        if (["yes", "y"].includes(lower)) cls = "yes";
        else if (["no", "n", "unknown", "n/a", "—", "-"].includes(lower) || v === "") cls = "no";
        return { value: v === "" ? "—" : v, cls, numeric: /^[$\d.,\s–-]+$|^\d/.test(v) };
      }),
    };
  });

  const filterValues = filterCol ? [...new Set(out.map((r) => r.filterValue).filter(Boolean))] : [];
  return { columns: shown, rows: out, filterColumn: filterCol, filterValues, count: out.length };
}

// Market summary for the Overview tab: counts and ranges worked out from the
// market CSV, so the overview never disagrees with the table. Columns are matched
// by how their name starts ("Weight (lb)", "Battery life (hr)", "MSRP" or "List price").
// `filterColumn` groups the rows into types (e.g. "Propulsion system").
function marketSummary(publicPath, filterColumn) {
  const table = readCsv(publicPath);
  if (!table) return null;
  const { columns, rows } = table;
  const starts = (...names) => columns.find((c) => names.some((n) => c.toLowerCase().startsWith(n)));
  const makerCol = findColumn(columns, "manufacturer", "maker", "vendor", "company");
  const testedCol = findColumn(columns, "tested", "assessed");
  const typeCol = filterColumn ? findColumn(columns, filterColumn) : null;
  const weightCol = starts("weight");
  const batteryCol = starts("battery", "runtime", "run time");
  const priceCol = starts("msrp", "list price", "price");

  const isTested = (r) => {
    const v = testedCol ? String(r[testedCol] || "").trim().toLowerCase() : "";
    return v !== "" && !["no", "n", "false", "0"].includes(v);
  };
  const nums = (v) => (String(v || "").match(/[\d,]*\.?\d+/g) || []).map((x) => parseFloat(x.replace(/,/g, ""))).filter((n) => !Number.isNaN(n));
  const money = (n) => `$${n.toLocaleString("en-US")}`;
  // "15 to 150 lb"; "Under 2 to 8 hours" when any value reads "Under …"
  function span(list, col, fmt = String, unit = "") {
    if (!col) return "";
    let all = [];
    let under = false;
    list.forEach((r) => {
      if (/^\s*(under|<)/i.test(r[col] || "")) under = true;
      all = all.concat(nums(r[col]));
    });
    if (!all.length) return "";
    const lo = Math.min(...all);
    const hi = Math.max(...all);
    return (lo === hi ? fmt(lo) : `${under ? "Under " : ""}${fmt(lo)} to ${fmt(hi)}`) + unit;
  }
  function summarise(list) {
    return {
      count: list.length,
      weight: span(list, weightCol, String, " lb"),
      battery: span(list, batteryCol, String, " hours"),
      price: span(list, priceCol, money),
    };
  }

  const types = {};
  if (typeCol) {
    for (const r of rows) {
      const t = r[typeCol];
      if (t) (types[t] = types[t] || []).push(r);
    }
    for (const t of Object.keys(types)) types[t] = summarise(types[t]);
  }
  const all = summarise(rows);
  return {
    ...all,
    makers: makerCol ? new Set(rows.map((r) => r[makerCol]).filter(Boolean)).size : 0,
    tested: rows.filter(isTested).length,
    priceLow: priceCol ? all.price.split(" to ")[0] : "",
    priceHigh: priceCol ? all.price.split(" to ").pop() : "",
    types,
  };
}

module.exports = {
  reportSlug,
  readCsv,
  scorecard,
  specsFor,
  marketTable,
  marketSummary,
  scoreLevel,
  formatScore,
};
