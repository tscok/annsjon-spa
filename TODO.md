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

- **Add a honeypot field to the volunteer form.** `public/service.php` now rejects a missing email or empty "about" text, but bots can still fill in the form and mail volunteer@. A hidden field that `service.php` requires to be empty would stop most of them.
- **Consider HSTS once the redirects have run for a while.** `public/.htaccess` has sent `www.` and plain `http://` to `https://annsjon.org` since 29 November 2026 (checked live). When that has worked for a while, `Header always set Strict-Transport-Security "max-age=31536000"` tells browsers to skip `http://` altogether. Only add it once HTTPS is known to be reliable: browsers then refuse plain HTTP for a year.

## Misc

- Review date handling and helper functions
- Review pages and navigation
- CLAUDE.md says hooks live in app/utils which is incorrect, should be app/hooks
