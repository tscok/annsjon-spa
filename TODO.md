# TODO

Things to come back to, roughly most valuable first. Remove an item when it's done.

## Pages and SEO

- **Confirm the end-of-season dates.** `seasonEnd` in `app/data/events.ts` has placeholder dates for 2027 (18–19 September, the weekend after ringing ends); the real dates haven't been set.

- **Decide whether to pick the language from browser settings.** First-time visitors to `/` always get Swedish. Using `navigator.language` would help English speakers, but Google's crawler would then be sent from `/` to `/en` and might not index the Swedish start page. If it's added, only do it for real visitors.

## Dependencies

- **Move back to TypeScript 7 once typescript-eslint supports it.** TypeScript 7.0 has no JavaScript API, and typescript-eslint 8 only works with TypeScript up to 6.0 or with 7.1 (in beta as of December 2026), so the project stays on 6.0 for now and Dependabot ignores `typescript` 7. TypeScript 7 typechecks this code with no changes and about three times faster.

## Server

- **Consider HSTS once the redirects have run for a while.** `public/.htaccess` has sent `www.` and plain `http://` to `https://annsjon.org` since 29 November 2026 (checked live). When that has worked for a while, `Header always set Strict-Transport-Security "max-age=31536000"` tells browsers to skip `http://` altogether. Only add it once HTTPS is known to be reliable: browsers then refuse plain HTTP for a year.

## Misc

- **Navigation:** rename `app/data/routes.ts` to `menu.ts` (it holds the menu, not the router's routes), make `check-content` fail when an MDX page is neither in the menu nor on a short list of pages deliberately left out of it (`events/*`, `cookies`, the Great Snipe year reports, `not-found`), and make `useExpandedRoutes` match whole path segments like `getBreadcrumbs`.
- **More space between long list items.** `Li` in `app/ui/text/list.tsx` has a 0.25rem bottom margin, which suits short items (the packing list, `reports`) but makes items that wrap over several lines run together, as in the quoted observations on `projects/great-snipe/background`. One option is more space only in lists whose items wrap, or `Li` at the full body line height.
- **Proofread the content pages.** Fix typos (for example "Bbservatory" in `app/pages/iba-en.mdx`) and check that figures and dates agree between pages: the start year, ringing totals and species counts appear on `about`, `iba` and the start page.
- **Serve photos as AVIF.** The start page hero `hero_mikael-carlsson.jpg` is 328 KB as a JPEG and about 130 KB as AVIF at the same size. `BackgroundImage` sets a single `url()`, so it would need an `image-set()` with a JPEG fallback, and `Image` a `<picture>`.
- **Re-export the card photos.** The cards in `app/ui/misc/media-card.tsx` (projects and guides) are 200px tall and up to about 570px wide. The four 1920×1080 guide photos (92–136 KB each) are far larger than that, while the three 460×200 project photos are stretched on desktop and soft on phones and retina screens. Exporting all of them at about 1200×400 would fix both, but needs the originals. At the same time, `CardMedia` could become an `<img loading="lazy">` with `object-fit: cover` and `object-position` (from `media.position`), so photos further down a page load only when scrolled to.
- **Gather the date formatters.** `Intl.DateTimeFormat` is set up separately in several places. For display, in the page's language (`language.dateLocale`): `app/hooks/use-format-dates.ts` (with `formatRange`, used by the banner, the event cards and `CalendarDates`), the month names in `app/startpage/sections/events.tsx` and `app/ui/layout/site-footer.tsx`, each with its own options and `timeZone: 'UTC'`. For the Stockholm calendar day (`sv-SE`, `Europe/Stockholm`): `app/utils/dates.ts`, `vite.config.js` and `scripts/build.mjs`. A small set of helpers in `app/utils/dates.ts` (for example `formatDate`, `formatDateRange`, `stockholmDay`) would keep the options and time zones in one place.
- **`webmaster` in the `site` dictionary is unused.** The footer shows the webmaster's email address on its own, so `site.webmaster` ("Webbansvarig $1") in `app/i18n/dicts/{sv,en}.json` can go.
- **Say when the membership year starts.** `app/pages/about/membership-{sv,en}.mdx` call the fee annual but don't say whether it covers the calendar year or a year from payment. The treasurer was asked in December 2026. If it is the calendar year, add it to the fee section on both pages.
- **Add the cap price.** `app/pages/about/support-{sv,en}.mdx` say "fråga oss om pris" / "ask us for the price".
- **Gifts.** `/about/support` only has T-shirts and caps so far. The start page has a gift section (`app/startpage/sections/gift.tsx`): any amount by Swish 123-563 11 22 or plusgiro 85 45 51-9, marked "Gåva", with a QR code that locks the number and "Gåva" (`public/images/swish-qr-gift.png`) and, on phones, an "Öppna Swish" button with the same data. It only shows on the Swedish start page. The support page could reuse it. Swish and plusgiro don't work from abroad, so the English page would point visitors abroad to info@annsjon.org.
- **A Swish line in the footer.** The footer's bottom row could carry "Stöd oss: Swish 123-563 11 22", so the gift option is on every page without a whole section. Depends on the gifts item above.
- **Narrow the `SwishButton` API.** `app/ui/misc/swish-button.tsx` takes a full `sx` prop only so the gift section can set a top margin. Dropping `sx` and letting callers wrap the button (for example `<Box sx={{ mt: 1.5 }}>`) would leave it without styling props, like `VolunteerButton`. It would also keep callers from changing the white background, which the Swish icon needs under Swish's guidelines.
