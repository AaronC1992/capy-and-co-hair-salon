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

test('shows tool pictures and opens the illustrated guide on demand', async ({ page }) => {
  await page.goto('./')
  await expect(page.getByRole('tablist', { name: 'Tool categories' }).locator('svg')).toHaveCount(4)
  const guide = page.getByRole('dialog', { name: 'How to play' })
  await expect(guide).toBeHidden()

  await page.getByRole('button', { name: 'How to play' }).click()
  await expect(guide.getByRole('img')).toHaveCount(4)
  await expect(guide).toHaveText('How to play')
  await guide.getByRole('button', { name: 'Close dialog' }).click()
  await expect(page.getByRole('button', { name: 'How to play' })).toBeFocused()
})

test('starts with sound and high graphics, then remembers muting and low graphics', async ({ page }) => {
  await page.addInitScript(() => {
    const start = AudioScheduledSourceNode.prototype.start
    AudioScheduledSourceNode.prototype.start = function (when) {
      start.call(this, when)
      const dataset = document.documentElement.dataset
      dataset.soundsPlayed = String(Number(dataset.soundsPlayed ?? 0) + 1)
      dataset.audioState = this.context.state
    }
  })
  await page.goto('./')
  const game = page.locator('.game')
  const soundOn = page.getByRole('button', { name: 'Turn sound off' })
  const soundOff = page.getByRole('button', { name: 'Turn sound on' })
  await expect(game).toHaveAttribute('data-graphics', 'high')
  await expect(soundOn).toHaveAttribute('aria-pressed', 'true')

  const documentRoot = page.locator('html')
  await page.getByRole('button', { name: 'Style Biscuit' }).click()
  await expect(documentRoot).toHaveAttribute('data-audio-state', 'running')
  const soundsPlayed = await documentRoot.getAttribute('data-sounds-played')
  await soundOn.click()
  await page.getByRole('button', { name: 'Style Mochi' }).click()
  await expect(documentRoot).toHaveAttribute('data-sounds-played', soundsPlayed!)

  await page.getByRole('button', { name: 'Settings and install' }).click()
  const quality = page.getByLabel('Graphics quality')
  await expect(quality).toHaveValue('high')
  await quality.selectOption('low')
  await expect(game).toHaveAttribute('data-graphics', 'low')

  await page.reload()
  await expect(soundOff).toHaveAttribute('aria-pressed', 'false')
  await expect(game).toHaveAttribute('data-graphics', 'low')
})

test('reopens offline with reaction audio and the photo booth', async ({ context, page }) => {
  await context.addInitScript(() => {
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (when, offset, duration) {
      start.call(this, when, offset, duration)
      document.documentElement.dataset.sampleDuration = String(this.buffer?.duration ?? 0)
    }
  })
  await page.goto('./')
  await page.getByRole('button', { name: 'Settings and install' }).click()
  const settings = page.getByRole('dialog', { name: 'Make yourself comfortable.' })
  await expect(settings.getByRole('status').filter({ hasText: 'Ready to play offline.' })).toBeVisible()

  await context.setOffline(true)
  await page.close()
  const reopened = await context.newPage()
  const response = await reopened.goto('./')
  expect(response?.fromServiceWorker()).toBe(true)
  const canvas = reopened.getByTestId('styling-canvas')
  await expect(canvas).toBeVisible()
  const nose = await canvas.evaluate((svg: SVGSVGElement) => {
    const point = new DOMPoint(250, 292).matrixTransform(svg.getScreenCTM()!)
    return { x: point.x, y: point.y }
  })
  await reopened.mouse.click(nose.x, nose.y)
  await expect(canvas.locator('[data-reaction="sneeze"]')).toBeVisible()
  await expect(reopened.locator('html')).toHaveAttribute('data-sample-duration', /^1\.1/)
  await reopened.getByRole('button', { name: 'Picture perfect!' }).click()
  await expect(reopened.getByRole('img', { name: 'Mochi in the photo booth' })).toBeVisible()
})
