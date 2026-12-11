import { expect, test } from '@playwright/test'

test('Watch mode switching preserves the WebGL canvas and resumes learning and assembly', async ({ page }) => {
  test.setTimeout(120000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/explore/watch/')
  await expect(page.locator('.viewport')).toHaveAttribute('data-status', 'ready', { timeout: 25000 })
  const canvas = page.getByLabel('3D model viewport')
  await canvas.evaluate((element) => Reflect.set(window, 'dalamQACanvas', element))
  const nav = page.getByRole('navigation', { name: 'Object modes' })
  await nav.getByRole('link', { name: 'learn', exact: true }).click()
  await expect(page).toHaveURL(/\/learn\/watch\/$/)
  await expect(page.getByRole('heading', { name: 'Wind the watch' })).toBeVisible()
  expect(await canvas.evaluate((element) => element === Reflect.get(window, 'dalamQACanvas'))).toBe(true)
  await page.getByRole('button', { name: 'Next', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Store energy in the spring' })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Store energy in the spring' })).toBeVisible()
  await page.getByRole('button', { name: 'Previous', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Wind the watch' })).toBeVisible()
  await nav.getByRole('link', { name: 'assembly', exact: true }).click()
  await expect(page).toHaveURL(/\/explore\/watch\/\?mode=assembly$/)
  const tray = page.getByRole('group', { name: 'Component tray' })
  await tray.getByRole('button', { name: 'Case back', exact: true }).click({ timeout: 25000 })
  await page.getByRole('button', { name: 'Hint', exact: true }).click()
  await expect(page.getByText(/Match Case back to the copper target/)).toBeVisible()
  await canvas.click({ position: { x: 8, y: 43 } })
  await expect(page.getByText(/outside its target/)).toBeVisible()
  await page.getByRole('button', { name: 'Retry placement' }).click()
  await page.getByRole('button', { name: 'Place at target' }).click()
  await expect(page.getByText('1 / 10 PLACED')).toBeVisible()
  await page.reload()
  await expect(page.getByText('1 / 10 PLACED')).toBeVisible()
  await page.getByRole('button', { name: 'Reset assembly' }).click({ timeout: 25000 })
  await expect(page.getByText('0 / 10 PLACED')).toBeVisible()
})

test('Watch challenge supports a text fallback, scoring, retry and a persisted best score', async ({ page }) => {
  test.setTimeout(60000)
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function (this: HTMLCanvasElement, ...args: unknown[]) {
        return String(args[0]).startsWith('webgl') ? null : Reflect.apply(original, this, args)
      },
    })
  })
  await page.goto('/challenge/watch/')
  await page.getByRole('button', { name: 'Start challenge' }).click()
  await expect(page.getByText('Which component performs this function?')).toBeVisible()
  const answers = [
    'Mainspring and barrel', 'Escape wheel and pallet fork', 'Balance wheel and hairspring', 'Crystal',
    'The mainspring unwinds', 'Pallet fork', 'Gears transmit rotation at different ratios', 'Balance wheel and hairspring',
  ]
  for (const [index, answer] of answers.entries()) {
    await page.getByRole('button', { name: answer, exact: true }).click()
    await expect(page.getByText(/^Correct\./)).toBeVisible()
    await page.getByRole('button', { name: index === answers.length - 1 ? 'See score' : 'Next question' }).click()
  }
  await expect(page.getByText('You scored 8 out of 8.')).toBeVisible()
  await page.getByRole('button', { name: 'Retry challenge' }).click()
  await expect(page.getByRole('heading', { name: 'Question 1 / 8' })).toBeVisible()
  await page.reload()
  await expect(page.getByText('BEST SCORE 8 / 8')).toBeVisible()
})
