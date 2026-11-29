# TODO

Things to come back to, roughly most valuable first. Remove an item when it's done.

## Pages and SEO

- **Pre-render the pages to static HTML at build time.** Crawlers and slow phones get an empty `<div id="root">` until React, MUI and the MDX chunk have loaded. The route list can be taken from the MDX glob, and Vite has static-site generation options. This would also let unknown paths return a real 404 status, instead of the not-found page with a 200.
- **Give each page its own `<title>` and description.** Every page currently shares `annsjon.org` and the one bilingual description in `index.html`. One way: a `title` export in each MDX file, set from `MdxContent`. React 19's `<title>` support would make this simpler (see the upgrades below).
- **Decide whether to pick the language from browser settings.** First-time visitors to `/` always get Swedish. Using `navigator.language` would help English speakers, but Google's crawler would then be sent from `/` to `/en` and might not index the Swedish start page. If it's added, only do it for real visitors.
- **Consider removing the cookie banner.** Since #146, the URL decides the language, so the stored locale is only used to send a returning visitor from `/` to `/en`. If that redirect is dropped, nothing is stored and the banner, `enableCookies` and the cookies page could go. If it's kept, the current texts are still accurate.

## Build checks

- **Add a smoke test that runs the app in a browser.** There are no tests, and the typecheck doesn't cover MDX, so changes to routing, links or the language switch have to be clicked through by hand. A small Playwright script against `npm run preview` could visit every route in both languages, switch language on a deep page, and fail on console errors or the not-found page. This would also let Claude check its own changes.

## Dependencies

- **Upgrade React Router (6 → 7) first.** `npm audit` reports high-severity issues in `@remix-run/router`, which `react-router-dom` 6 depends on. In v7 the package is just `react-router`.
- **Other major upgrades, one branch each:** React 18 → 19 (and `@types/react*`), MUI 5 → 7 (including `@mui/x-date-pickers`; `Unstable_Grid2` is now `Grid`), Vite 5 → 7 (and `@vitejs/plugin-react`, `vite-plugin-svgr`).
- **Run `npm audit` again after the upgrades.** Most of the reported issues (babel, esbuild, nanoid, picomatch, js-yaml, mdast-util-to-hast) are in build-time packages and should go away with the upgrades. Fix any that are left over.

## Server

- **Check the new `.htaccess` after the first deploy.** It now lives in `public/.htaccess` and ships with the build. Check with `curl -I`: `/` and `/en/about` should return `Cache-Control: no-cache`, a file in `/assets/` should return `max-age=31536000, immutable`, and a missing `/assets/x.js` should return 404. Also check that `http://annsjon.org/about`, `https://www.annsjon.org/about` and `http://www.annsjon.org/about` each return a single 301 to `https://annsjon.org/about`. A 500 error means the host doesn't allow one of the directives (`<If>` needs Apache 2.4). A redirect loop means HTTPS is handled in front of Apache: remove the `%{HTTPS} off` rule and ask the host how to detect HTTPS.
- **Consider HSTS once the redirects are live.** `public/.htaccess` now sends `www.` and plain `http://` to `https://annsjon.org`. When that has worked for a while, `Header always set Strict-Transport-Security "max-age=31536000"` tells browsers to skip `http://` altogether. Only add it once HTTPS is known to be reliable: browsers then refuse plain HTTP for a year.

## Small fixes

- **Switching language can briefly show menu and button labels in the old language.** `I18nProvider` keeps the old dictionary until the new one has loaded. Preloading both dictionaries (they're small) or bundling them would fix it.
- **Switching language remounts the whole layout,** because `/` and `/en` are separate route trees in `app/router.tsx`. It's harmless now, but would matter if the layout ever holds state.
- **`Api.makeRequest` in `app/api/api.ts` doesn't check `response.ok`.** It only works because `.json()` throws on an HTML error page.
- **`VolunteerButton` in `app/ui/misc/volunteer-button.tsx` builds query `params` that are never used.** There's a TODO to pass the current project to the application form. Finish it or remove the dead code.
- **`useExpandedRoutes` lists `routes` as a `useCallback` dependency it doesn't use.**
