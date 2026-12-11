# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Website for Lake Ånnsjön Bird Observatory (annsjon.org): a mostly static, text-heavy React SPA built with Vite, MDX, MUI (styled with Emotion) and TypeScript. The site is bilingual, Swedish (`sv`, the default) and English (`en`).

## Commands

- `npm run dev`: start the Vite dev server and open the browser
- `npm run prod`: content check, typecheck, production build to `dist/`, then `scripts/sitemap.mjs` writes `dist/sitemap.xml` (any failure stops the build)
- `npm run check`: content check only (`scripts/check-content.mjs`): every MDX page has both `-sv` and `-en` files, and internal links, `src` paths, menu entries and data `to`/`href` fields point to an existing page, route or file in `public/`
- `npm run preview`: serve the built `dist/`
- `npm test`: `prettier --check .`, then `eslint .`, then the unit tests (`vitest run`), then `npm run prod`, then the Playwright smoke test (`tests/smoke.spec.ts`) against `vite preview`. It visits every public page in both locales and fails on console errors, failed requests, missing files or the not-found page, and checks the language toggle, `/en` links and the `/` → `/en` redirect. The volunteer form tests stand in for `/service.php` with `page.route`, covering success, an HTTP error, `"status": 400` in the body and a network failure. `npx playwright test` reruns it without rebuilding. A new machine first needs `npx playwright install chromium`.
- `npx vitest`: unit tests in watch mode. They live next to the code they test as `app/**/*.test.ts` (for example `app/utils/parse-phone.test.ts`), use the `vite.config.js` setup including the `app/` alias, and are typechecked with the rest of `app/`.
- `npm run format`: format everything with Prettier (`.prettierrc`: no semicolons, single quotes). `.prettierignore` skips MDX files, because Prettier only parses MDX 1.
- `npm run lint`: ESLint (`eslint.config.js`): the recommended rules of ESLint, typescript-eslint and `eslint-plugin-react-hooks`, no style rules.
- `npx tsc -b`: typecheck (`strict`, `noUnusedLocals`, `noUnusedParameters`). It caches results in `node_modules/.tmp/*.tsbuildinfo` and doesn't notice dependency upgrades, so after `npm install` use `npx tsc -b --force` (which `npm run prod` always does). `tsconfig.json` only references two projects: `tsconfig.app.json` for `app/` (browser code, no Node types) and `tsconfig.node.json` for `playwright.config.ts`, `tests/` and `scripts/` (Node types).

To verify a change, run `npm test`. GitHub Actions (`.github/workflows/test.yml`) runs `npm test` on every pull request and push to `master`, on the Node version in `.nvmrc`. Dependabot (`.github/dependabot.yml`) opens grouped update PRs once a month: MUI, React and the build tools (including Vitest) each get one PR, all other minor and patch updates share one, and other major updates come one per package. The typecheck does not cover `.mdx` files, but the content check and the smoke test do.

Import from the app root with the `app/` alias (for example `import { H2 } from 'app/ui/text/heading'`). It is configured in both `vite.config.js` and `tsconfig.app.json`.

## Architecture

**Locale comes from the URL.** Swedish pages are unprefixed and English pages live under `/en` (`/about` and `/en/about`). `app/router.tsx` serves both from one route tree at `/en?` (an optional segment), under a root route that holds `LanguageProvider` → `I18nProvider` (`main.tsx` only has `ThemeProvider` → `Router`). Paths inside the app stay locale-free: links (`A`, MUI `component={LocaleLink}`), `app/data/routes.ts`, data `to`/`href` fields and MDX links are written without `/en`, and `LocaleLink` adds the prefix. Use `pathname` from `useLanguage()` (prefix stripped) instead of `useLocation().pathname`, and `localizePath()` for `navigate`/`<Navigate>`. The language toggle goes to the same page in the other locale. The stored locale (saved in localStorage only after the user accepts the cookie banner) is used only to redirect a returning visitor from `/` to `/en`. `hreflang` alternate links are kept in sync in the provider.

**Content pages are MDX resolved by URL.** `app/router.tsx` has explicit routes only for `/` (the start page) and the volunteer application form. Every other path hits the `*` catch-all, `app/pages/page.tsx`, which loads `app/pages/<pathname>/index-<locale>.mdx` if it exists, otherwise `app/pages/<pathname>-<locale>.mdx` (pathname without the `/en` prefix), through `import.meta.glob`. When no file matches, it falls back to `not-found-<locale>.mdx`. The file path is the URL, so `app/pages/` holds only pages:

- `/projects/ringing` and `/en/projects/ringing` are `app/pages/projects/ringing-sv.mdx` and `ringing-en.mdx`.
- A page with sub-pages is a folder with an `index` page: `/projects` is `app/pages/projects/index-sv.mdx`. `/projects/index` itself is not a page.
- Pages with an explicit route have their own folder outside `app/pages/`: `app/startpage/` for `/` (React sections) and `app/volunteer-form/` for `/volunteer/application`. `app/router.tsx` maps them to their URLs.
- MDX without a URL lives outside `app/pages/`: `app/partials/` holds MDX that pages import (for example `partials/ringing-requirements-sv.mdx`), and `app/drafts/` holds unpublished pages in folders that mirror their future URL (publish with `git mv app/drafts/about app/pages/about`). The content check still covers both, so they need both locale files and valid links.
- **Pages normally need both `-sv.mdx` and `-en.mdx` files.** A missing locale shows the not-found page in that language.
- MDX files import React components directly (`app/ui/image`, `app/ui/misc/*`, and so on). Markdown elements (h1–h4, p, a, hr, blockquote, ul, ol, li) are mapped to themed components in `app/libs/mdx/components.ts`. Each page starts with one `#` heading, its only h1, and the levels below it don't skip (the start page's h1 is the hero title in `app/startpage/sections/hero.tsx`). `H1` also renders the page's `<title>` (heading · site name), which React moves into `<head>`, and the hero sets the start page's. Each public page has a `<meta name="description" content="…" />` line just above its heading (the hero and the volunteer form set theirs from the dictionaries), and the smoke test fails a page without one. `main.tsx` removes the description in `index.html`, which is only for clients that don't run JavaScript. The heading components in `app/ui/text/` carry the spacing between content blocks, so the theme variants only set type. Component titles outside content (collapsibles and cards) use the `h5` variant, and their sizes don't follow the content scale. Content is rendered with `<MdxContent files={lazyMdx(import.meta.glob(...))} path=... />` from `app/libs/mdx`, which appends the locale, wraps in `Suspense` and applies those components.
- Some pages exist without a navigation entry (for example `events/*` and `cookies`) and are reached through links. The Great Snipe year reports (`projects/great-snipe/2004`–`2009`) are deliberately not linked from anywhere, because of the gap in reports since 2009, but are kept for anyone arriving by URL. Don't remove them.

**Navigation is separate from content.** Menu and breadcrumb entries are listed by hand in `app/data/routes.ts`, with `name` as a `pages` dictionary key (typed `I18nKey<'pages'>`, so a wrong key is a type error). `useRoutes()` in `app/hooks/` returns them translated. It builds a new array on every render, so code that only needs paths, like `useExpandedRoutes`, imports the static `routes` instead. Adding an MDX page does not add it to the menu.

**UI strings (i18n):** dictionaries are in `app/i18n/dicts/{en,sv}.json`, grouped into namespaces (`pages`, `startpage`, `form`, ...). The `Dictionary` type in `app/i18n/types.ts` is derived from `sv.json`, which is the source of truth for keys, and `en.json` is type-checked against it in `provider.tsx`. To add a string, add the key to both JSON files. A key missing from `en.json` or an unknown key passed to `t()` is a type error. Use it with `const t = useDictionary('namespace'); t('key')`, or with `<Translate namespace=... i18nKey=... />`. A missing translation renders the key itself.

**Start page** (`app/startpage/`): sections are composed in `startpage.tsx`. Every event in `app/data/events.ts` is part of the season programme (`sections/events.tsx`), sorted by date, with its title, text and link label as `startpage` dictionary keys. The banner under the hero (`sections/events-banner.tsx`) uses `getSeason` in `app/utils/dates.ts` to say whether the season is coming, under way or over, so it follows the dates without manual changes. `isOngoing` highlights the event under way.

**Static data** lives in `app/data/`: `events.ts`, `accommodators.ts`, `guides.ts`, `projects.ts` and `nationalities.ts`. These files hold plain data only. Hooks that translate or filter it, such as `useGuides` and `useProjects`, live in `app/hooks/`, and `app/utils/` holds plain helper functions. Text fields in guides, projects and events are `startpage` dictionary keys, not display text.

**Volunteer application form** (`app/volunteer-form/`): it uses a small custom form context (`app/form/`: provider, `use-form`) and plain MUI inputs (the birth year is a numeric `YearField`, not a date picker). It submits `FormData` by POST to `/service.php` (`app/api/form-client.ts`). That endpoint is `public/service.php`, which is deployed with the site and mails the application to volunteer@annsjon.org. It answers with `{"status": 200}` or `{"status": 400}` in the body. PHP doesn't run in local dev or under `vite preview`, so the smoke test stands in for it.

**Static assets:** images go in `public/images/`, downloadable files in `public/download/`. Reference them with absolute paths (`/images/...`). SVGs imported as components use the `?react` suffix (vite-plugin-svgr).

**Server config:** the site runs on Apache. `public/.htaccess` (copied into `dist/`) redirects `www.` and plain `http://` to `https://annsjon.org`, rewrites client-side routes, including `/en/...`, to `index.html`, keeps `index.html` uncached and caches the hashed files in `/assets/` for good. Missing files under `assets/`, `images/` and `download/` return 404, not the app. `public/robots.txt` allows crawling everything and points to the generated sitemap. The sitemap and the smoke test share one page list, `publicPages()` in `scripts/site.mjs`: every route and MDX page with both locale files, except the unlisted pages (not-found, the form confirmation, the Great Snipe year reports). Keep `/assets/` crawlable, because pages are rendered with JavaScript.

## Conventions

- **Comment only edge cases.** Don't add comments that restate the code or JSDoc on props and helpers. A short comment is right where the reason for the code isn't obvious and a reader would otherwise "fix" it and break something, for example `location.key === 'default'` only matching the initial page load. Build scripts with regex or heuristic logic, such as `scripts/check-content.mjs`, are an exception: a short header and comments on the patterns and skips help there. Explain design choices in the PR description instead.
- **Fix inside existing abstractions.** Keep the existing classes, files and layers and fix the problem in place, even when an abstraction has only one user (`app/api/api.ts` and `form-client.ts` stay, for example). If removing a layer seems worthwhile, suggest it separately instead of doing it as part of a fix.

## Recurring content updates

Event dates are changed each season in `app/data/events.ts` only. The start page and the event MDX pages (`<CalendarDates {...events.openHouse.date} />`) both read from it. Every event in it appears in the start page programme, and the season year is taken from the earliest date.

Always edit the `sv` and `en` versions of content together.

## Follow-ups

Open follow-ups and known issues are listed in `TODO.md`. When a change finishes an item, remove it from the list in the same change. Add anything newly found to be out of scope there.
