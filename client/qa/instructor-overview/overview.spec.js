import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const viewports = [
  ['desktop-large', 1440, 900],
  ['desktop', 1024, 768],
  ['tablet', 768, 1024],
  ['mobile', 430, 932],
  ['small-mobile', 375, 812],
  ['narrow-mobile', 320, 700],
]

for (const [name, width, height] of viewports) {
  for (const language of ['en', 'ar']) {
    test(`${language} ${name} renders without overflow or runtime errors`, async ({ page }) => {
      const errors = []
      page.on('pageerror', (error) => errors.push(error.message))
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text())
      })

      await page.setViewportSize({ width, height })
      await page.goto(`/${language}/instructor`, { waitUntil: 'networkidle' })
      await expect(page.locator('.instructor-overview')).toBeVisible()

      expect(await page.locator('html').getAttribute('dir')).toBe(language === 'ar' ? 'rtl' : 'ltr')
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true)
      await expect(page.getByRole('heading', { name: /Good morning|Good afternoon|Good evening|صباح الخير|مساء الخير/i })).toBeVisible()
      await page.screenshot({ path: `qa/instructor-overview-artifacts/${language}-${name}.png`, fullPage: true })

      expect(errors, errors.join('\n')).toEqual([])
    })
  }
}

test('English overview interactions work', async ({ page }) => {
  await page.goto('/en/instructor', { waitUntil: 'networkidle' })

  await expect(page.getByRole('heading', { name: /Overview|Good morning|Good afternoon|Good evening/i }).first()).toBeVisible()

  const periodSelects = page.locator('select')
  const selectCount = await periodSelects.count()
  expect(selectCount).toBeGreaterThan(0)
  for (let index = 0; index < selectCount; index += 1) {
    const select = periodSelects.nth(index)
    const options = await select.locator('option').count()
    if (options > 1) await select.selectOption({ index: 1 })
  }

  const search = page.locator('input[type="search"], input[placeholder*="Search"]')
  if (await search.count()) {
    await search.first().fill('zzzz-no-match')
    await expect(page.getByText(/no matching courses|no courses|no results|nothing found/i).first()).toBeVisible()
    await search.first().fill('')
  }

  const activityFilter = page.locator('.instructor-recent-activity__filters button')
  if (await activityFilter.count() > 1) await activityFilter.nth(1).click()

  const taskFilter = page.locator('.instructor-tasks__filters button')
  if (await taskFilter.count() > 1) await taskFilter.nth(1).click()

  const taskCheckbox = page.locator('.instructor-task-row__checkbox').first()
  if (await taskCheckbox.count()) {
    await taskCheckbox.click()
    await expect(taskCheckbox).toHaveAttribute('aria-pressed', 'true')
  }

  await expect(page.getByText(/Create your first course|إنشاء دورتك الأولى/i)).toHaveCount(0)
})

test('disabled instructor header CTAs do not navigate to missing routes', async ({ page }) => {
  await page.goto('/en/instructor', { waitUntil: 'networkidle' })
  const disabled = page.locator('.instructor-overview-header__button[aria-disabled="true"]')
  await expect(disabled).toHaveCount(2)
  await expect(disabled.first()).not.toHaveAttribute('href')
})

test('overview has no serious automated accessibility violations', async ({ page }) => {
  await page.goto('/en/instructor', { waitUntil: 'networkidle' })
  const results = await new AxeBuilder({ page })
    .include('.instructor-overview')
    .analyze()

  const serious = results.violations.filter((violation) =>
    ['critical', 'serious'].includes(violation.impact)
  )
  expect(serious, JSON.stringify(serious, null, 2)).toEqual([])
})
