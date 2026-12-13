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

// The start page's h1 is the site name in the header, other pages have their own.
const expectOnePageTitle = async (page: Page) => {
  const h1 = page.getByRole('heading', { level: 1 })
  await expect(h1).toBeVisible()
  await expect(h1).toHaveCount(1)
  await expect(h1.locator('*'), 'no markup in the h1').toHaveCount(0)
  await expect(page).toHaveTitle(/ · /)
}

// The h1 in the HTML is still the one on the page once the app has loaded:
// the page was pre-rendered and hydrated, not rendered again.
type MarkedWindow = Window & { firstHeading?: Element | null }

const markFirstHeading = () =>
  document.addEventListener('DOMContentLoaded', () => {
    ;(window as MarkedWindow).firstHeading = document.querySelector('h1')
  })

const isFirstHeading = () =>
  (window as MarkedWindow).firstHeading === document.querySelector('h1')

const languageToggle = (page: Page) =>
  page.getByRole('banner').getByRole('button', {
    name: /^(English|Svenska)$/,
  })

for (const locale of locales) {
  for (const path of pages) {
    const url = localize(path, locale)

    test(`${url} renders`, async ({ page }) => {
      const errors = trackErrors(page)
      await page.addInitScript(markFirstHeading)
      await page.goto(url)

      await expect(page.locator('html')).toHaveAttribute('lang', locale)
      await expectOnePageTitle(page)
      await expect(page.locator('meta[name="description"]')).toHaveCount(1)
      await expect(
        page.getByRole('heading', { name: notFoundHeading[locale] }),
      ).toHaveCount(0)
      await page.waitForLoadState('networkidle')
      expect(await page.evaluate(isFirstHeading), 'hydrated').toBe(true)
      expect(errors).toEqual([])
    })
  }

  test(`unknown page shows not-found in ${locale}`, async ({ page }) => {
    await page.goto(localize('/no-such-page', locale))
    await expect(
      page.getByRole('heading', { name: notFoundHeading[locale] }),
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
  await expectOnePageTitle(page)
  const hrefs = await page
    .locator('a[href^="/"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')))

  const internal = hrefs.filter(
    (href) => href && !/^\/(download|images|assets)\//.test(href),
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
  await expect(page.getByRole('dialog', { name: 'Cookie banner' })).toHaveCount(
    0,
  )
})

test('drafts, partials and index paths have no URL of their own', async ({
  page,
}) => {
  for (const path of [
    '/about/support',
    '/ringing-requirements',
    '/projects/index',
  ]) {
    await page.goto(path)
    await expect(
      page.getByRole('heading', { name: notFoundHeading.sv }),
    ).toBeVisible()
  }
})

// The covers load lazily, so the page's own requests don't cover them all.
test('every annual report has a cover', async ({ page, request }) => {
  await page.goto('/reports')
  const covers = page.locator('img[src^="/images/reports/"]')
  expect(await covers.count()).toBeGreaterThan(0)
  for (const src of await covers.evaluateAll((images) =>
    images.map((image) => image.getAttribute('src')),
  )) {
    const response = await request.get(src!)
    expect(response.headers()['content-type'], src!).toBe('image/jpeg')
  }
})

test('Great Snipe year reports still load by URL', async ({ page }) => {
  for (const year of [2004, 2009]) {
    await page.goto(`/projects/great-snipe/${year}`)
    await expect(
      page.getByRole('heading', { name: notFoundHeading.sv }),
    ).toHaveCount(0)
    await expectOnePageTitle(page)
  }
})

test.describe('volunteer application', () => {
  const outcomes = [
    { name: 'success', status: 200, body: { status: 200 }, sent: true },
    { name: 'HTTP error', status: 500, body: 'Internal error', sent: false },
    { name: 'error in body', status: 200, body: { status: 400 }, sent: false },
    { name: 'network failure', status: 0, body: null, sent: false },
  ]

  for (const outcome of outcomes) {
    test(`shows the right result on ${outcome.name}`, async ({ page }) => {
      let postData = ''
      await page.route('/service.php', (route) => {
        postData = route.request().postData() ?? ''
        return outcome.status === 0
          ? route.abort()
          : route.fulfill({
              status: outcome.status,
              json: typeof outcome.body === 'object' ? outcome.body : undefined,
              body: typeof outcome.body === 'string' ? outcome.body : undefined,
            })
      })

      await page.goto('/en/volunteer/application')
      await page.getByLabel('First name').fill('Ada')
      await page.getByLabel('Last name').fill('Lovelace')
      await page.getByRole('textbox', { name: 'Presentation' }).fill('Birds!')
      await page.getByLabel('Email').fill('ada@example.com')
      await page.getByLabel('Year of birth').fill('1985')
      await page.getByRole('button', { name: 'Send application' }).click()

      await expect(page).toHaveURL('/en/volunteer/application/sent')
      expect(postData, 'honeypot is posted empty').toMatch(
        /name="extra"\r\n\r\n\r\n/,
      )
      expect(postData, 'birth year is posted').toMatch(
        /name="birth"\r\n\r\n1985\r\n/,
      )
      const alert = page.getByRole('alert')
      if (outcome.sent) {
        await expect(alert).toContainText('Your application has been sent!')
      } else {
        await expect(alert).toContainText('could not be sent')
        await expect(
          page.getByRole('textbox', { name: 'Your details' }),
        ).toHaveValue(/Ada/)
      }
    })
  }
})

test.describe('mobile menu', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('keeps a section the visitor closed while the header re-renders', async ({
    page,
  }) => {
    await page.goto('/en/projects/ringing')
    await page.getByRole('button', { name: 'open navigation menu' }).click()

    const drawer = page.locator('.MuiDrawer-paper')
    const childLink = drawer.getByText('Great Snipe', { exact: true })
    await expect(childLink).toBeVisible()

    await drawer
      .getByRole('listitem')
      .filter({ hasText: 'Projects' })
      .getByRole('button')
      .click()
    await expect(childLink).toHaveCount(0)

    // Scrolling flips the header's scroll shadow, which re-renders it.
    await page.evaluate(() => {
      window.scrollTo(0, 300)
      window.dispatchEvent(new Event('scroll'))
    })
    await page.waitForTimeout(300)
    await expect(childLink).toHaveCount(0)
  })
})
