import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('keyboard users can skip navigation', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
})

test('mobile menu supports Escape, navigation and viewport changes', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Open menu' })
  await toggle.click()
  await expect(page.getByRole('navigation', { name: 'Mobile' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await toggle.click()
  await page
    .getByRole('navigation', { name: 'Mobile' })
    .getByRole('link', { name: 'Platforms', exact: true })
    .click()
  await expect(page).toHaveURL(/#platforms$/)
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await toggle.click()
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
})

test('preserves SaaS destinations and all FOSS programs with PixelCraft first', async ({ page }) => {
  await page.goto('/')
  const saas = page.getByRole('region', { name: 'Astral Hive SaaS platforms' })
  const foss = page.getByRole('region', { name: 'Astral Hive FOSS contributions' })
  await expect(saas.getByRole('article')).toHaveCount(3)
  for (const [name, href] of [['QueueWing', 'https://queuewing.com/'], ['LifeBinder', 'https://stag.lifebinder.me/'], ['Doorak', 'https://doorak.astralhive.om/']]) {
    await expect(saas.getByRole('article').filter({ has: page.getByRole('heading', { name, exact: true }) }).locator('a').first()).toHaveAttribute('href', href)
  }
  const selectors = foss.getByRole('button', { name: /^Show / })
  await expect(selectors).toHaveCount(6)
  await expect(selectors.first()).toHaveAccessibleName('Show PixelCraft')
  const screenshot = foss.locator('figure img')
  const images = new Set<string>()
  for (const name of ['PixelCraft', 'LibraPix', 'TermCraft', 'MovieMaker.rs', 'NeoBrix', 'streamdock-n3']) {
    const selector = foss.getByRole('button', { name: `Show ${name}`, exact: true })
    await expect(selector.locator('img, svg')).toHaveCount(1)
    await selector.click()
    await expect(selector).toHaveAttribute('aria-pressed', 'true')
    await expect(foss.locator('button[aria-pressed="true"]')).toHaveCount(1)
    await expect(screenshot).toHaveAttribute('alt', new RegExp(name.replace('.', '\\.')))
    await expect(foss.getByRole('link', { name: /View on GitHub/ })).toHaveAttribute('href', `https://github.com/asad-albadi/${name}`)
    await expect(screenshot).toBeVisible()
    await expect.poll(() => screenshot.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
    images.add((await screenshot.getAttribute('src'))!)
  }
  expect(images.size).toBe(6)
  await foss.getByRole('button', { name: 'Show PixelCraft', exact: true }).click()
  await expect(foss.getByRole('link', { name: /Google Play/ })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=om.astralhive.pixelcraft')
  await foss.getByRole('button', { name: 'Show MovieMaker.rs', exact: true }).click()
  await expect(foss.locator('figcaption')).toContainText('Windows XP')
  for (const name of ['AstralCalc', 'BumpSync', 'GymLog']) {
    await expect(page.locator('#work').getByText(name, { exact: true })).toHaveCount(0)
  }
  for (const id of ['top', 'services', 'work', 'platforms', 'open-source', 'about', 'contact']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1)
  }
})

test('FOSS manual controls wrap and keep selection, caption and image synchronized', async ({ page }) => {
  await page.goto('/')
  const foss = page.locator('#open-source')
  await expect(foss.getByRole('button', { name: 'Show PixelCraft', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await foss.getByRole('button', { name: 'Previous project' }).click()
  await expect(foss.getByRole('button', { name: 'Show streamdock-n3', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await foss.getByRole('button', { name: 'Next project' }).click()
  await expect(foss.getByRole('button', { name: 'Show PixelCraft', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(foss.getByRole('button', { name: 'Resume slideshow' })).toBeVisible()
})

test('FOSS slideshow advances, pauses and resumes without moving keyboard focus', async ({ page }) => {
  await page.clock.install()
  await page.goto('/')
  const foss = page.locator('#open-source')
  await foss.scrollIntoViewIfNeeded()
  await page.mouse.move(0, 0)
  await page.clock.runFor(7500)
  await expect(foss.getByRole('button', { name: 'Show LibraPix', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await foss.getByRole('button', { name: 'Pause slideshow' }).click()
  await page.mouse.move(0, 0)
  await page.clock.runFor(15000)
  await expect(foss.getByRole('button', { name: 'Show LibraPix', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await foss.getByRole('button', { name: 'Resume slideshow' }).click()
  await page.mouse.move(0, 0)
  await page.clock.runFor(7500)
  await expect(foss.getByRole('button', { name: 'Show TermCraft', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(foss.getByRole('button', { name: 'Pause slideshow' })).toBeFocused()
})

test('FOSS rotation stops for keyboard interaction and reduced-motion preference changes', async ({ page }) => {
  await page.clock.install()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const foss = page.locator('#open-source')
  await foss.scrollIntoViewIfNeeded()
  await expect(foss.getByRole('button', { name: 'Resume slideshow' })).toBeVisible()
  await page.clock.runFor(15000)
  await expect(foss.getByRole('button', { name: 'Show PixelCraft', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await foss.getByRole('button', { name: 'Next project' }).click()
  await expect(foss.getByRole('button', { name: 'Show LibraPix', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await foss.getByRole('button', { name: 'Resume slideshow' }).click()
  await page.mouse.move(0, 0)
  await foss.getByRole('button', { name: 'Show TermCraft', exact: true }).focus()
  await page.clock.runFor(15000)
  await expect(foss.getByRole('button', { name: 'Show LibraPix', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await foss.getByRole('button', { name: 'Resume slideshow' }).click()
  await page.mouse.move(0, 0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(foss.getByRole('button', { name: 'Resume slideshow' })).toBeVisible()
  await page.clock.runFor(15000)
  await expect(foss.getByRole('button', { name: 'Show LibraPix', exact: true })).toHaveAttribute('aria-pressed', 'true')
})

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`accessible layout and loaded assets at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    for (const id of ['services', 'work', 'about', 'contact']) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded()
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true)
    }
    expect(
      await page
        .locator('img')
        .evaluateAll((images) =>
          images.every((image) => image.complete && image.naturalWidth > 0),
        ),
    ).toBe(true)
    expect(errors).toEqual([])
    const accessibility = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze()
    expect(accessibility.violations).toEqual([])
  })
}

test('mobile layout reflows with text enlarged to 200 percent', async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  }
})

test('landscape fits the continuous hero and FOSS screenshots are never cropped', async ({ page }) => {
  for (const width of [320, 390, 768, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    const landscape = page.locator('.hero__landscape')
    await expect(landscape).toBeVisible()
    const fits = await landscape.evaluate((image) => {
      const rect = image.getBoundingClientRect()
      const hero = image.closest('section')!.getBoundingClientRect()
      return rect.left >= hero.left - 1 && rect.right <= hero.right + 1 && rect.bottom <= hero.bottom + 1
    })
    expect(fits).toBe(true)
    await expect(page.locator('#open-source figure img')).toHaveCSS('object-fit', 'contain')
  }
})

test('FOSS selectors and controls reflow with 200 percent text', async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    await page.evaluate(() => document.documentElement.style.fontSize = '200%')
    await page.evaluate(() => document.fonts.ready)
    const foss = page.locator('#open-source')
    await foss.scrollIntoViewIfNeeded()
    await expect(foss.getByRole('button', { name: 'Show PixelCraft', exact: true })).toBeVisible()
    await foss.getByRole('button', { name: 'Show MovieMaker.rs', exact: true }).click()
    const overflow = await foss.locator('button, figure, figcaption').evaluateAll(elements => elements.filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.className))
    expect(overflow).toEqual([])
  }
})

test.describe('touch slideshow', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  test('touch Play resumes and screenshot controls keep the result visible', async ({ page }) => {
    await page.clock.install()
    await page.goto('/')
    const foss = page.locator('#open-source')
    await foss.scrollIntoViewIfNeeded()
    await foss.getByRole('button', { name: 'Next project' }).tap()
    await foss.getByRole('button', { name: 'Resume slideshow' }).tap()
    await page.clock.runFor(7500)
    await expect(foss.getByRole('button', { name: 'Show TermCraft', exact: true })).toHaveAttribute('aria-pressed', 'true')
    await foss.getByRole('button', { name: 'Next project' }).tap()
    expect(await foss.locator('.foss-showcase__image').evaluate(el => {
      const rect = el.getBoundingClientRect()
      return rect.bottom > 0 && rect.top < innerHeight
    })).toBe(true)
    await foss.getByRole('button', { name: 'Show streamdock-n3', exact: true }).tap()
    expect(await foss.locator('.foss-showcase__image').evaluate(el => {
      const rect = el.getBoundingClientRect()
      return rect.bottom > 0 && rect.top < innerHeight
    })).toBe(true)
  })
})
