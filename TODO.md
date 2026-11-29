# TODO

Things to come back to, roughly most valuable first. Remove an item when it's done.

## Pages and SEO

- **Pre-render the pages to static HTML at build time.** Crawlers and slow phones get an empty `<div id="root">` until React, MUI and the MDX chunk have loaded. The route list can be taken from the MDX glob, and Vite has static-site generation options. This would also let unknown paths return a real 404 status, instead of the not-found page with a 200.
- **Give each page its own `<title>` and description.** Every page currently shares `annsjon.org` and the one bilingual description in `index.html`. One way: a `title` export in each MDX file, set from `MdxContent`. React 19's `<title>` support would make this simpler (see the upgrades below).
- **Decide whether to pick the language from browser settings.** First-time visitors to `/` always get Swedish. Using `navigator.language` would help English speakers, but Google's crawler would then be sent from `/` to `/en` and might not index the Swedish start page. If it's added, only do it for real visitors.
- **Consider removing the cookie banner.** Since #146, the URL decides the language, so the stored locale is only used to send a returning visitor from `/` to `/en`. If that redirect is dropped, nothing is stored and the banner, `enableCookies` and the cookies page could go. If it's kept, the current texts are still accurate.

## Dependencies

- **Upgrade React Router (6 → 7) first.** `npm audit` reports high-severity issues in `@remix-run/router`, which `react-router-dom` 6 depends on. In v7 the package is just `react-router`.
- **Other major upgrades, one branch each:** React 18 → 19 (and `@types/react*`), MUI 5 → 7 (including `@mui/x-date-pickers`; `Unstable_Grid2` is now `Grid`), Vite 5 → 7 (and `@vitejs/plugin-react`, `vite-plugin-svgr`).
- **Run `npm audit` again after the upgrades.** Most of the reported issues (babel, esbuild, nanoid, picomatch, js-yaml, mdast-util-to-hast) are in build-time packages and should go away with the upgrades. Fix any that are left over.

## Server

- **Consider HSTS once the redirects have run for a while.** `public/.htaccess` has sent `www.` and plain `http://` to `https://annsjon.org` since 29 November 2026 (checked live). When that has worked for a while, `Header always set Strict-Transport-Security "max-age=31536000"` tells browsers to skip `http://` altogether. Only add it once HTTPS is known to be reliable: browsers then refuse plain HTTP for a year.

## Small fixes

- **Navigation links share duplicate `aria-labelledby` ids.** In `app/ui/navigation/mobile-nav.tsx`, every submenu link has `aria-labelledby="mobile-nav-sub-route"` and the label it points to has that same `id`. Every main entry does the same with `mobile-nav-main-route`. Ids must be unique, so screen readers announce each link with the first match's text: every submenu link is read as "Great snipe". `side-nav.tsx` uses the same pattern. Dropping `aria-labelledby` would let each link take its name from its own text.
