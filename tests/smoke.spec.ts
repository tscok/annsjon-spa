import { expect, Page, test } from '@playwright/test'
import { publicPages } from '../scripts/site.mjs'

type Locale = 'sv' | 'en'

const locales: Locale[] = ['sv', 'en']
const notFoundHeading: Record<Locale, string> = {
  sv: 'Sidan hittades inte',
  en: 'Page not found',
}

const localize = (path: string, locale: Locale) =>
  locale === 'sv' ? path : path === '/' ? '/en' : `/en${path}`

const pages = publicPages()

const assetTypes = ['image', 'script', 'stylesheet', 'font', 'media']

// Collects console errors, uncaught exceptions and failed requests, such as a
// missing image, for the page's whole lifetime.
function trackErrors(page: Page) {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`)
  })
  page.on('pageerror', (error) => errors.push(`exception: ${error.message}`))
  page.on('response', (response) => {
    const isAsset = assetTypes.includes(response.request().resourceType())
    const isHtml = response.headers()['content-type']?.startsWith('text/html')
    if (response.status() >= 400) {
      errors.push(`${response.status()}: ${response.url()}`)
    } else if (isAsset && isHtml) {
      // vite preview answers a missing file with index.html and a 200, unlike
      // the live server's 404.
      errors.push(`missing file (got index.html): ${response.url()}`)
    }
  })
  return errors
}

const languageToggle = (page: Page) =>
  page.getByRole('banner').getByRole('button', { name: 'change language' })

for (const locale of locales) {
  for (const path of pages) {
    const url = localize(path, locale)

    test(`${url} renders`, async ({ page }) => {
      const errors = trackErrors(page)
      await page.goto(url)

      await expect(page.locator('html')).toHaveAttribute('lang', locale)
      await expect(page.locator('main h2').first()).toBeVisible()
      await expect(
        page.getByRole('heading', { name: notFoundHeading[locale] })
      ).toHaveCount(0)
      await page.waitForLoadState('networkidle')
      expect(errors).toEqual([])
    })
  }

  test(`unknown page shows not-found in ${locale}`, async ({ page }) => {
    await page.goto(localize('/no-such-page', locale))
    await expect(
      page.getByRole('heading', { name: notFoundHeading[locale] })
    ).toBeVisible()
  })
}

test('language toggle keeps the page and query', async ({ page }) => {
  await page.goto('/projects/ringing?x=1#top')
  // A marker on the header survives only if the layout isn't remounted.
  await page.getByRole('banner').evaluate((el) => (el.dataset.marker = 'kept'))
  await languageToggle(page).click()
  await expect(page).toHaveURL('/en/projects/ringing?x=1#top')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')

  await languageToggle(page).click()
  await expect(page).toHaveURL('/projects/ringing?x=1#top')
  await expect(page.locator('html')).toHaveAttribute('lang', 'sv')
  await expect(page.getByRole('banner')).toHaveAttribute('data-marker', 'kept')
})

test('links on English pages stay under /en', async ({ page }) => {
  await page.goto('/en/projects')
  const hrefs = await page
    .locator('a[href^="/"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')))

  const internal = hrefs.filter(
    (href) => href && !/^\/(download|images|assets)\//.test(href)
  )
  expect(internal.length).toBeGreaterThan(10)
  for (const href of internal) {
    expect(href, `link ${href}`).toMatch(/^\/en(\/|$)/)
  }
})

test('returning English visitor is sent from / to /en', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('locale', 'en'))
  await page.goto('/')
  await expect(page).toHaveURL('/en')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

test('Great Snipe year reports still load by URL', async ({ page }) => {
  for (const year of [2004, 2009]) {
    await page.goto(`/projects/great-snipe/${year}`)
    await expect(
      page.getByRole('heading', { name: notFoundHeading.sv })
    ).toHaveCount(0)
    await expect(page.locator('main h2').first()).toBeVisible()
  }
})
