# China in Numbers — National Statistics Atlas

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Hoshine-yosa/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Hoshine-yosa/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A working national statistics site for China, built from static files with no build step and no network requests. Open `app/index.html` in a browser (or run `node serve.ts` and visit http://localhost:8080).

## What it shows

- **Dashboard** — 15 key indicators for 2024 (GDP, population, CPI, income, unemployment, trade, …), each with its year and source, plus a live search box and a 2015–2024 GDP bar/line chart.
- **Economy** — GDP, prices, investment, industry, with a ten-year data table.
- **People** — population, income, jobs, urbanisation, with a population trend chart and table.
- **Trade** — exports, imports and the 2024 trade balance.
- **Regions** — the ten largest provincial economies, sortable by GDP, population or name.
- **About & sources** — every figure's publisher and the methods used.

All figures are from the National Bureau of Statistics of China (annual statistical communiqués 2015–2024), the General Administration of Customs, and provincial bureaus of statistics. The site is an independent atlas, not affiliated with any government body.

## How it is built

- `app/index.html` + `app/style.css` — page shell and styling (responsive, phone layout included).
- `app/data.js` — all figures, series and province data, each with year and source.
- `app/charts.js` — dependency-free SVG bar/line charts.
- `app/views.js` — one render function per hash route.
- `app/main.js` — hash router, search, chart switching.
- `main.ts` — entry point: copies `app/` and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` via `vendor/makefun-frontend.ts`.

## Run the entrypoint test

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are real renders of the site in Chromium (see `shots.json` for the views).
