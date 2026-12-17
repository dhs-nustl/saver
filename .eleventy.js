const { DateTime } = require("luxon");
const fs = require("fs");
const path = require("path");
const pluginRss = require("@11ty/eleventy-plugin-rss");
const pluginNavigation = require("@11ty/eleventy-navigation");
const markdownIt = require("markdown-it");
const { parse } = require("csv-parse/sync");
const markdownItNamedHeadings = require("markdown-it-named-headings");
const yaml = require("js-yaml");
const { imageShortcode, imageWithClassShortcode } = require("./config");
const reportData = require("./config/reportData");
const libraryData = require("./config/libraryData");
const { EleventyHtmlBasePlugin } = require("@11ty/eleventy");

module.exports = function (config) {
  // Set pathPrefix for site
  let pathPrefix = "/";

  // Copy the `admin` folders to the output
  config.addPassthroughCopy("admin");

  // Files uploaded through the CMS land in _img/uploads and are served at /uploads
  config.addPassthroughCopy({ "_img/uploads": "uploads" });

  // Add plugins
  config.addPlugin(pluginRss);
  config.addPlugin(pluginNavigation);
  config.addPlugin(EleventyHtmlBasePlugin);

  // Allow yaml and CSV to be used in the _data dir
  config.addDataExtension("yaml", contents => yaml.load(contents));

  const csvConfig = {
    columns: true,
    skip_empty_lines: true,
    relax_column_count: true,
    trim: true,
  }

  config.addDataExtension("csv", (contents) => {
    const records = parse(contents, csvConfig);
    return records;
  });

  // Report pages: tables built from CSVs uploaded in the CMS (see config/reportData.js)
  config.addFilter("reportSlug", reportData.reportSlug);
  config.addFilter("scorecard", reportData.scorecard);
  config.addFilter("specsFor", reportData.specsFor);
  config.addFilter("marketTable", reportData.marketTable);
  config.addFilter("marketSummary", reportData.marketSummary);
  config.addFilter("scoreLevel", reportData.scoreLevel);
  config.addFilter("formatScore", reportData.formatScore);
  config.addFilter("percentOf5", (v) => Math.max(0, Math.min(100, (parseFloat(v) || 0) * 20)));
  // SAVER Library dashboard (see config/libraryData.js)
  config.addFilter("libraryTree", libraryData.libraryTree);
  config.addFilter("libraryStat", libraryData.libraryStat);
  config.addFilter("categoryKeys", libraryData.categoryKeys);

  // Home page "Who do we support?" ring: n evenly spaced points (percent of the box), starting at the top
  config.addFilter("orbit", (n) => {
    const count = parseInt(n, 10) || 0;
    return Array.from({ length: count }, (_, i) => {
      const a = (i / count) * 2 * Math.PI - Math.PI / 2;
      return { x: +(50 + 42 * Math.cos(a)).toFixed(2), y: +(50 + 42 * Math.sin(a)).toFixed(2) };
    });
  });

  // Rebuild when an uploaded CSV changes during `npm run dev`
  config.addWatchTarget("./_img/uploads/");

  config.addFilter("readableDate", (dateObj) => {
    return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat(
      "dd LLL yyyy"
    );
  });

  // e.g. "November 27, 2026". UTC so front-matter dates don't shift a day in US time zones.
  config.addFilter("longDate", (dateObj) => {
    return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat("LLLL d, yyyy");
  });

  // https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-date-string
  config.addFilter("htmlDateString", (dateObj) => {
    return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat("yyyy-LL-dd");
  });

  // Get the first `n` elements of a collection.
  config.addFilter("head", (array, n) => {
    if (!Array.isArray(array) || array.length === 0) {
      return [];
    }
    if (n < 0) {
      return array.slice(n);
    }

    return array.slice(0, n);
  });

  // Return the smallest number argument
  config.addFilter("min", (...numbers) => {
    return Math.min.apply(null, numbers);
  });

  function filterTagList(tags) {
    return (tags || []).filter(
      (tag) => ["all", "nav", "post", "posts", "reports"].indexOf(tag) === -1
    );
  }

  config.addFilter("filterTagList", filterTagList);

  // Create an array of all tags
  config.addCollection("tagList", function (collection) {
    let tagSet = new Set();
    collection.getAll().forEach((item) => {
      (item.data.tags || []).forEach((tag) => tagSet.add(tag));
    });

    return filterTagList([...tagSet]);
  });

  // Customize Markdown library and settings:
  let markdownLibrary = markdownIt({
    html: true,
    breaks: true,
    linkify: true,
  }).use(markdownItNamedHeadings)
  config.setLibrary("md", markdownLibrary);

  // Render a Markdown string from data files (e.g. CMS-edited fields in _data/home.yaml)
  config.addFilter("markdown", (content) => markdownLibrary.render(content || ""));

  // Override Browsersync defaults (used only with --serve)
  config.setBrowserSyncConfig({
    callbacks: {
      ready: function (err, browserSync) {
        const content_404 = fs.readFileSync("_site/404/index.html");

        browserSync.addMiddleware("*", (req, res) => {
          // Provides the 404 content without redirect.
          res.writeHead(404, { "Content-Type": "text/html; charset=UTF-8" });
          res.write(content_404);
          res.end();
        });
      },
    },
    ui: false,
    ghostMode: false,
  });

  // Set image shortcodes
  config.addLiquidShortcode("image", imageShortcode);
  config.addLiquidShortcode("image_with_class", imageWithClassShortcode);

  // If BASEURL env variable exists, update pathPrefix to the BASEURL
  if (process.env.BASEURL) {
    pathPrefix = process.env.BASEURL
  }

  return {
    // Control which files Eleventy will process
    // e.g.: *.md, *.njk, *.html, *.liquid
    templateFormats: ["md", "njk", "html", "liquid"],

    // Pre-process *.md files with: (default: `liquid`)
    // Other template engines are available
    // See https://www.11ty.dev/docs/languages/ for other engines.
    markdownTemplateEngine: "liquid",

    // Pre-process *.html files with: (default: `liquid`)
    // Other template engines are available
    // See https://www.11ty.dev/docs/languages/ for other engines.
    htmlTemplateEngine: "liquid",

    // -----------------------------------------------------------------
    // If your site deploys to a subdirectory, change `pathPrefix`.
    // Don’t worry about leading and trailing slashes, we normalize these.

    // If you don’t have a subdirectory, use "" or "/" (they do the same thing)
    // This is only used for link URLs (it does not affect your file structure)
    // Best paired with the `url` filter: https://www.11ty.dev/docs/filters/url/

    // You can also pass this in on the command line using `--pathprefix`

    // Optional (default is shown)
    pathPrefix: pathPrefix,
    // -----------------------------------------------------------------

    // These are all optional (defaults are shown):
    dir: {
      input: ".",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
  };
};
