# NUSTL SAVER website

## Why this project

The website for the System Assessment and Validation for Emergency Responders (SAVER) program at DHS S&T's National Urban Security Technology Laboratory (NUSTL). It is an [11ty](https://www.11ty.dev/) static site styled with [Bootstrap 5](https://getbootstrap.com/), edited through [Decap CMS](https://decapcms.org/) at `/admin/`, and published on Cloud.gov Pages.

To re-theme the site, change the Bootstrap variables at the top of `styles/styles.scss`.

This project strives to be compliant with requirements set by [21st Century IDEA Act](https://www.meritalk.com/articles/senate-passes-idea-act/). The standards require that a website or digital service:

- is accessible to individuals with disabilities;
- has a consistent appearance;
- does not duplicate any legacy websites (the legislation also requires agencies to ensure that legacy websites are regularly reviewed, removed, and consolidated);
- has a search function;
- uses an industry standard secure connection;
- “is designed around user needs with data-driven analysis influencing management and development decisions, using qualitative and quantitative data to determine user goals, needs, and behaviors, and continually test the website, web-based form, web-based application, or digital service to ensure that user needs are addressed;”
- allows for user customization; and
- is mobile-friendly.

## Key Functionality
This repository contains the following examples and functionality:

✅  Publish SAVER reports. Each report is a Markdown file in `reports/` (edited in the CMS under "Reports"). `pages/reports.html` lists them, newest first, `_includes/layouts/report.html` renders each one, and the home page shows the newest few via `_includes/home/latest-reports.html`.

✅ Publish single one-off pages. Instead of creating lots of folders throughout the root directory, you should put single pages in `pages` folder and change the `permalink` at the top of each page. Use sub-folders only when you really need to.

✅  Pages can show an in-page side menu: add `sidenav: true` and a list of `sidenav_items` to the page front matter (see `pages/policies.md`).

```
---
title: Document with Sidenav
layout: layout/page
sidenav: true
permalink: /document-with-sidenav
---
```

✅ [Search.gov](https://search.gov) integration - Once you have registered and configured Search.gov for your site by following [these instructions](https://federalist.18f.gov/documentation/search/), add your "affiliate" and "access key" to `_data/site.yaml`. Ex.

```
searchgov:

  # You should not change this.
  endpoint: https://search.usa.gov

  # replace this with your search.gov account
  affiliate: your-search-gov-site-handle

  # replace with your access key
  access_key: xX1gtb2RcnLbIYkHAcB6IaTRr4ZfN-p16ofcyUebeko=

  # this renders the results within the page instead of sending to user to search.gov
  inline: true
```

The logic for using Search.gov can be found in `_includes/searchgov/form.html` and supports displaying the results inline or sending the user to Search.gov the view the results. This setting defaults to "inline" but can be changed by setting
```
searchgov:
  inline: false
```
in `_data/site.yaml`.

✅ [Digital Analytics Program (DAP)](https://digital.gov/services/dap/) integration - Once you have registered your site with DAP add your "agency" and optionally, `subagency` to `_data/site.yaml` and uncomment the appropriate lines. Ex.

```
dap:
  # agency: your-agency

  # Optional
  # subagency: your-subagency
```

✅ [Google Analytics](https://analytics.google.com/analytics/web/) integration - If you have a Google Analytics account to use, add your "ua" to `_data/site.yaml` and uncomment the appropriate lines. Ex.

```
ga:
  # ua: your-ua
```

## Report pages

Every section of a report is optional. A report with only a body is a plain article. Once it has products, CSVs or a "How we tested" section, it gets tabs: **Overview**, **What we tested**, **Assessment scores**, **How we tested** and **Other products**. `reports/unmanned-ground-vehicles.md` is a full example.

The **Overview** tab follows a standard buying-guide template, so every project page has the same sections in the same order: a lead and quick take, who this is for, types, what to look for, grant rules, security, standards, what to look forward to, and how we researched it. Fill them in under "Overview" in the CMS; empty sections are skipped. Product counts, manufacturer counts, list-price ranges and the weight, battery and price ranges on each type card are worked out from the market CSV, grouped by the market filter column, so the overview always matches the table.

The tables come from CSV files uploaded in the CMS. Export them from Excel as "CSV UTF-8". Column names are not case-sensitive.

| CMS field | Columns | Notes |
| --- | --- | --- |
| Criteria scores (CSV) | `Category`, `Criterion`, `Weight`, then one column per product | Weight is 1 to 5. You can fill in Category on every row or only on the first row of each group. Product columns appear in the order given. |
| Product specifications (CSV) | `Product`, `Specification`, `Value`, `Evidence` | `Product` must match a product's name in the CMS. `Evidence` is `Tested`, `Corroborated` or `Claimed` and shows as a label. |
| Market table (CSV) | Any columns | `Product` and `Manufacturer` are combined into the first column. A `Tested` column (`Yes`, or the tested product's name) highlights the row and links to the write-up. Yes/No cells are styled. Set "Market table filter column" to a column name (e.g. `Propulsion system`) to add filter buttons. Columns starting `Weight`, `Battery` and `MSRP`/`Price` feed the Overview's figures. |

Uploads go to `_img/uploads/` and are served from `/uploads/`, so each table also offers a "Download (CSV)" link. If a CSV is missing or lacks a required column, the build fails and the error names the file. That way a broken upload shows up in the CMS preview instead of being published as an empty table. The parsing code is in `config/reportData.js`.

## SAVER Library dashboard

`/reports/` (`pages/reports.html`) is a dashboard: a category sidebar, stat cards, a featured-report carousel, recent activity and every report with search and filters. Its settings are in `_data/library.yaml` (CMS: "SAVER Library"). Categories form a tree through `parent`, and each report picks its categories in the CMS. Counts and "in the last 30 days" trends are worked out at build time (`config/libraryData.js`), so they refresh each time the site is published.

## Getting Started

### Installing Dependencies

`npm install`

TODO

### Running a Dev Instance

`npm run dev`

TODO

## Content management (Decap CMS)

Site admins can edit content without touching code at **`/admin/`**, powered by
[Decap CMS](https://decapcms.org/). Every save becomes a Git commit; with the editorial
workflow enabled, changes go through *Draft → In review → Ready* as pull requests and only
go live when published.

| CMS section | What it edits | File(s) |
| --- | --- | --- |
| Reports | SAVER reports listed on `/reports/` and on the home page | `reports/*.md` |
| About page | The About SAVER page | `about/index.md` |
| Home page | Hero, tagline, highlights and how many latest reports to show | `_data/home.yaml` |
| Other pages | Stand-alone pages (policies, …), URL, layout, side navigation | `pages/*.md` |
| Site settings | Title, contact, main and footer navigation, DAP, GA, Search.gov | `_data/site.yaml` |

Images and PDFs uploaded in the CMS are stored in `_img/uploads/` and served from `/uploads/`. Full-size source files (camera originals, logos as supplied) live in `_img/originals/`; they are not published. Resize or crop a copy into `_img/uploads/` to use it on the site.

### Config

The CMS is configured in [`/admin/config.yml`](./admin/config.yml). Set `backend.repo` to your
GitHub organization and repository. Editors sign in with GitHub through cloud.gov Pages and need
write access to the repository.

```yml
backend:
  name: github
  repo: <your-github-org>/<your-repository-name>
  branch: main
  base_url: https://pages.cloud.gov
  auth_endpoint: external/auth/github
```

To add something new to the CMS, add a collection (a folder of Markdown files) or a file entry
(a YAML data file) to `collections` in that file. Data files edited by the CMS must have an object
at the top level (e.g. `members:`), not a bare list.

### Running locally

`local_backend: true` is set in the config. Decap only uses it when the admin is opened on
`localhost`, so there is nothing to toggle before deploying.

1. `npm run dev` to build and serve the site.
2. In another terminal, `npm run dev:cms` to start the local Decap proxy server.
3. Open http://localhost:8080/admin/. Edits are written straight to your working copy (no commits).

## How To

### Adding Collections

TODO

### Adding Static Data

TODO

### Creating links

For preview links generated on the platform, we automatically set the `pathPrefix` in the [`.eleventy.js`](/.eleventy.js) file base on the `BASEURL` environment variable. We use the built-in 11ty filter for `url` to properly append the prefix path for the linked page.  When adding new links, use the following syntax:

```liquid
<a href="/myDir/">Link to My Dir</a>
```

See the [11ty docs](https://www.11ty.dev/docs/filters/url/)

### Referencing Images

All of your images will be stored in the `_img/` directory. To reference your images in your templates you can use the `shortcodes` built into the template.

For referencing an image without a style class, you will pass the template shortcode the image's source path and the alternative image name in that order. ie:

```
{% image "_img/my-image.png" "My PNG Image Alternative Name" %}
```

For referencing an image with a style class, you will pass the template shortcode the image's source path, class names, and the alternative image name in that order. ie:

```
{% image_with_class "_img/my-image.png" "img-class another-class" "My PNG Image Alternative Name" %}
```

### Expanding SCSS Styles

CSS and SASS can be added or imported into `styles/styles.scss`. Override [Bootstrap's Sass variables](https://getbootstrap.com/docs/5.3/customize/sass/) at the top of that file to change colors, fonts and spacing site-wide. This template uses [esbuild](https://esbuild.github.io/)and [autoprefixer](https://github.com/postcss/autoprefixer) to bundle your SASS/CSS and fingerprint the files in the site build.

### Adding custom Javascript

Javascript can be added to the admin UI or site UI by adding or importing code into the `js/admin.js` or `js/app.js` files respectively. This template uses [esbuild](https://esbuild.github.io/) to bundle your javascript and fingerprint the files in the site build.

### Customizing 11ty

TODO

## Contributing

See [CONTRIBUTING](CONTRIBUTING.md) for additional information.

## Public domain

This project is in the worldwide [public domain](LICENSE.md). As stated in [CONTRIBUTING](CONTRIBUTING.md):

> This project is in the public domain within the United States, and copyright and related rights in the work worldwide are waived through the [CC0 1.0 Universal public domain dedication](https://creativecommons.org/publicdomain/zero/1.0/).
>
> All contributions to this project will be released under the CC0 dedication. By submitting a pull request, you are agreeing to comply with this waiver of copyright interest.
