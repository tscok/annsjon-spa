# TODO

Things to come back to, roughly most valuable first. Remove an item when it's done.

## Pages and SEO

- **Pre-render the pages to static HTML at build time.** Crawlers and slow phones get an empty `<div id="root">` until React, MUI and the MDX chunk have loaded. The route list can be taken from the MDX glob, and Vite has static-site generation options. This would also let unknown paths return a real 404 status, instead of the not-found page with a 200.
- **Give each page its own `<title>` and description.** Every page currently shares `annsjon.org` and the one bilingual description in `index.html`. One way: a `title` export in each MDX file, set from `MdxContent`. React 19's `<title>` support would make this simpler (see the upgrades below).
- **Decide whether to pick the language from browser settings.** First-time visitors to `/` always get Swedish. Using `navigator.language` would help English speakers, but Google's crawler would then be sent from `/` to `/en` and might not index the Swedish start page. If it's added, only do it for real visitors.
- **Consider removing the cookie banner.** Since #146, the URL decides the language, so the stored locale is only used to send a returning visitor from `/` to `/en`. If that redirect is dropped, nothing is stored and the banner, `enableCookies` and the cookies page could go. If it's kept, the current texts are still accurate.

## Dependencies

- **Move back to TypeScript 7 once typescript-eslint supports it.** TypeScript 7.0 has no JavaScript API, and typescript-eslint 8 only works with TypeScript up to 6.0 or with 7.1 (in beta as of December 2026), so the project stays on 6.0 for now and Dependabot ignores `typescript` 7. TypeScript 7 typechecks this code with no changes and about three times faster.

## Server

- **Consider HSTS once the redirects have run for a while.** `public/.htaccess` has sent `www.` and plain `http://` to `https://annsjon.org` since 29 November 2026 (checked live). When that has worked for a while, `Header always set Strict-Transport-Security "max-age=31536000"` tells browsers to skip `http://` altogether. Only add it once HTTPS is known to be reliable: browsers then refuse plain HTTP for a year.

## Misc

- **Navigation:** rename `app/data/routes.ts` to `menu.ts` (it holds the menu, not the router's routes), make `check-content` fail when an MDX page is neither in the menu nor on a short list of pages deliberately left out of it (`events/*`, `cookies`, the Great Snipe year reports, `not-found`), and make `useExpandedRoutes` match whole path segments like `getBreadcrumbs`.
- **More space between long list items.** `Li` in `app/ui/text/list.tsx` has a 0.25rem bottom margin, which suits short items (the packing list, `reports`) but makes items that wrap over several lines run together, as in the quoted observations on `projects/great-snipe/background`. One option is more space only in lists whose items wrap, or `Li` at the full body line height.
- **Proofread the content pages.** Fix typos (for example "Bbservatory" in `app/pages/iba-en.mdx`) and check that figures and dates agree between pages: the start year, ringing totals and species counts appear on `about`, `iba` and the start page.
- **Serve photos as AVIF.** The start page hero `hero_mikael-carlsson.jpg` is 328 KB as a JPEG and about 130 KB as AVIF at the same size. `BackgroundImage` sets a single `url()`, so it would need an `image-set()` with a JPEG fallback, and `Image` a `<picture>`.
- **Fold `app/ui/text/span.tsx` into its one user.** `Span` is only used for the "mandatory fields" note in `app/volunteer-form/form.tsx`, always with `small`, and `app/ui/misc/calendar-dates.tsx` has its own local `Span` with the same name. A plain `Typography component="span" variant="body2"` in the form would do, and `app/ui/text/` would then hold only the MDX element components.
- **Replace the flag emoji on the language toggle.** Windows has no flag emoji, so Edge (and Chrome there) shows the letters "GB" or "SE" instead of the flag. The header's `IconButton` in `app/ui/layout/site-header.tsx` could become an outlined `Button` with `nextLanguage.name`, and the mobile menu in `app/ui/navigation/mobile-nav.tsx` could drop the icon, since it already shows the name. Then `app/ui/misc/emoji.tsx` and `emoji` in the `Language` type (`app/types.ts`, `app/i18n/language-provider.tsx`) can go.
- **Use a `Button` for the links in the start page programme.** The cards in `app/startpage/sections/events.tsx` end in a MUI `Link`, and a text `Button` would fit card actions better. It still renders an anchor: the `href` values in `app/data/events.ts` are internal, so use `component={LocaleLink} to={event.href}` rather than a plain `href`, which would skip the `/en` prefix and reload the page.
