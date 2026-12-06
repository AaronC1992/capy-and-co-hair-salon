import { devices, expect, test } from '@playwright/test'

test.describe('mobile styling', () => {
  test.use({ viewport: devices['Pixel 7'].viewport, isMobile: true, hasTouch: true })

  test('snips a strand with touch and undoes the trim', async ({ page }) => {
    await page.goto('./')
    const undo = page.getByRole('button', { name: 'Undo last change' })
    await expect(undo).toBeDisabled()

    const snip = page.getByRole('button', { name: 'Snip', exact: true })
    await snip.tap()
    await expect(snip).toHaveAttribute('aria-pressed', 'true')

    const canvas = page.getByTestId('styling-canvas')
    await canvas.scrollIntoViewIfNeeded()
    const strand = canvas.locator('[data-strand="32"] > path[stroke-width="5.2"]')
    const { length, x, y } = await strand.evaluate((path: SVGPathElement) => {
      const length = path.getTotalLength()
      const middle = path.getPointAtLength(length / 2)
      const screen = middle.matrixTransform(path.getScreenCTM()!)
      return { length, x: screen.x, y: screen.y }
    })

    const strandLength = () => strand.evaluate((path: SVGPathElement) => path.getTotalLength())
    await page.touchscreen.tap(x, y)
    await expect.poll(strandLength).toBeLessThan(length)
    await expect(undo).toBeEnabled()
    await undo.tap()
    await expect.poll(strandLength).toBeCloseTo(length)
    await expect(undo).toBeDisabled()
  })
})

test('keeps a photo in the gallery after reloading', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'Style Biscuit' }).click()
  await page.getByRole('button', { name: 'Picture perfect!' }).click()
  const booth = page.getByRole('dialog', { name: 'Say capy!' })
  await expect(booth.getByRole('img', { name: 'Biscuit in the photo booth' })).toBeVisible()
  await booth.getByRole('button', { name: 'Snap!' }).click()

  const gallery = page.getByRole('dialog', { name: 'A gallery of good hair days.' })
  const savedPhoto = gallery.getByRole('img', { name: 'Saved picture of Biscuit' })
  await expect(savedPhoto).toBeVisible()

  await page.reload()
  await page.getByRole('button', { name: 'My gallery' }).click()
  await expect(savedPhoto).toBeVisible()
})

test('reopens offline and loads the photo booth from the cache', async ({ context, page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'Settings and install' }).click()
  const settings = page.getByRole('dialog', { name: 'Make yourself comfortable.' })
  await expect(settings.getByRole('status').filter({ hasText: 'Ready to play offline.' })).toBeVisible()

  await context.setOffline(true)
  await page.close()
  const reopened = await context.newPage()
  const response = await reopened.goto('./')
  expect(response?.fromServiceWorker()).toBe(true)
  await expect(reopened.getByTestId('styling-canvas')).toBeVisible()
  await reopened.getByRole('button', { name: 'Picture perfect!' }).click()
  await expect(reopened.getByRole('img', { name: 'Mochi in the photo booth' })).toBeVisible()
})
