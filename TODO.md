# TODO

Things to come back to, roughly most valuable first. Remove an item when it's done.

## Pages and SEO

- **Pre-render the pages to static HTML at build time.** Crawlers and slow phones get an empty `<div id="root">` until React, MUI and the MDX chunk have loaded. The route list can be taken from the MDX glob, and Vite has static-site generation options. This would also let unknown paths return a real 404 status, instead of the not-found page with a 200.
- **Give each page its own `<title>` and description.** Every page currently shares `annsjon.org` and the one bilingual description in `index.html`. One way: a `title` export in each MDX file, set from `MdxContent`. React 19's `<title>` support would make this simpler (see the upgrades below).
- **Decide whether to pick the language from browser settings.** First-time visitors to `/` always get Swedish. Using `navigator.language` would help English speakers, but Google's crawler would then be sent from `/` to `/en` and might not index the Swedish start page. If it's added, only do it for real visitors.
- **Consider removing the cookie banner.** Since #146, the URL decides the language, so the stored locale is only used to send a returning visitor from `/` to `/en`. If that redirect is dropped, nothing is stored and the banner, `enableCookies` and the cookies page could go. If it's kept, the current texts are still accurate.

## Dependencies

- **Move back to TypeScript 7 once typescript-eslint supports it.** TypeScript 7.0 has no JavaScript API, and typescript-eslint 8 only works with TypeScript up to 6.0 or with 7.1 (in beta as of December 2026), so the project stays on 6.0 for now and Dependabot ignores `typescript` 7. TypeScript 7 typechecks this code with no changes and about three times faster.
- **Upgrade React 18 → 19** (and `@types/react*`).
- **Make the typecheck notice dependency upgrades.** `tsc -b` keeps its results in `node_modules/.tmp/*.tsbuildinfo` and skips the check when no source file changed, so after the MUI 9 upgrade it reported no errors while `tsc -b --force` found 31. `npm run prod` runs the cached version. Using `--force` there, or clearing the cache after `npm install`, would close the gap.
- **Silence the `HydrateFallback` warning.** Since React Router 7, the dev console warns `No HydrateFallback element provided to render during initial hydration` on every page load, because the first matched routes are `lazy`. A `HydrateFallback` on the root route (or loading those routes eagerly) removes it.

## Server

- **Consider HSTS once the redirects have run for a while.** `public/.htaccess` has sent `www.` and plain `http://` to `https://annsjon.org` since 29 November 2026 (checked live). When that has worked for a while, `Header always set Strict-Transport-Security "max-age=31536000"` tells browsers to skip `http://` altogether. Only add it once HTTPS is known to be reliable: browsers then refuse plain HTTP for a year.
