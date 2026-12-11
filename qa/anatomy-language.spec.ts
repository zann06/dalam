import { expect, test } from '@playwright/test'

test('the anatomical heart, labels and lesson stay usable across languages', async ({ page }) => {
  test.setTimeout(65000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/explore/heart/')
  await expect(page.locator('.viewport')).toHaveAttribute('data-status', 'ready', { timeout: 25000 })
  const canvas = page.locator('.viewer-canvas')
  await canvas.evaluate((element) => Reflect.set(window, 'dalamHeartCanvas', element))

  await page.getByRole('button', { name: 'Interior view' }).click()
  await expect(page.getByRole('heading', { name: 'Mitral valve' })).toBeVisible()
  await expect(page.getByRole('slider', { name: 'Explode' })).toHaveValue('62')
  await expect(page.locator('.model-labels')).toContainText('Mitral valve')

  await page.getByRole('button', { name: 'Bahasa Indonesia' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'id')
  await expect(page.getByRole('heading', { name: 'Jantung Manusia' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Katup mitral' })).toBeVisible()
  await expect(page.locator('.model-labels')).toContainText('Katup mitral')
  await expect(page.getByRole('slider', { name: 'Pisahkan' })).toHaveValue('62')
  expect(await canvas.evaluate((element) => Reflect.get(window, 'dalamHeartCanvas') === element)).toBe(true)

  await page.getByRole('link', { name: 'Belajar', exact: true }).click()
  await expect(page).toHaveURL(/learn\/heart\/$/)
  await page.getByText('Ikuti aliran darah', { exact: true }).click()
  await page.getByRole('button', { name: 'Paru-paru → atrium kiri' }).click()
  await expect(page.getByRole('heading', { name: 'Kembali dari paru-paru' })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Kembali dari paru-paru' })).toBeVisible()
  await page.getByRole('button', { name: 'English', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { name: 'Return from the lungs' })).toBeVisible()
})

test('mobile language toggle is visible and preserves the quiz answer', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = (() => null) as typeof HTMLCanvasElement.prototype.getContext
  })
  await page.goto('/challenge/heart/')
  await expect(page.getByRole('button', { name: 'Bahasa Indonesia' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await page.getByRole('button', { name: 'Full', exact: true }).click()
  await page.getByRole('button', { name: 'Start challenge' }).click()
  await page.getByRole('button', { name: 'Right atrium', exact: true }).click()
  await expect(page.getByText(/^Correct\./)).toBeVisible()
  await page.getByRole('button', { name: 'Bahasa Indonesia' }).click()
  await expect(page.getByRole('heading', { name: 'Pertanyaan 1 / 8' })).toBeVisible()
  await expect(page.getByText(/^Benar\./)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Atrium kanan' })).toHaveAttribute('aria-pressed', 'true')
})
