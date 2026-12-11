import { expect, test } from '@playwright/test'

test('desktop homepage, wordmark, skip and replay', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('response', (response) => {
    if (!response.ok() && response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
  })
  page.on('console', (message) => {
    if (['warning', 'error'].includes(message.type())) errors.push(message.text())
  })
  await page.goto('/')
  const intro = page.getByRole('dialog', { name: 'DALAM introduction' })
  await expect(intro).toBeVisible()
  await expect(intro.locator('svg[data-wordmark]')).toHaveAttribute('width', '400')
  await page.keyboard.press('Escape')
  await expect(intro).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The world is more than what you see.')
  await page.getByRole('link', { name: 'How it works' }).last().click()
  await expect(page).toHaveURL(/#how-it-works$/)
  await page.reload()
  await expect(intro).toHaveCount(0)
  await page.getByRole('button', { name: 'Replay intro' }).click()
  await expect(intro).toBeVisible()
  await intro.getByRole('button', { name: 'Skip intro' }).click()
  await expect(intro).toHaveCount(0)
  await page.getByRole('link', { name: 'About', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'The DALAM identity' })).toBeVisible()
  expect(errors).toEqual([])
})

test('mobile layout, reduced motion and raster icon sizes', async ({ page, request }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
  const icon = await request.get('/favicon.ico')
  const buffer = await icon.body()
  expect([buffer.readUInt16LE(4), buffer[6], buffer[22], buffer[38]]).toEqual([3, 16, 32, 48])
  for (const url of ['/brand/dalam-mark.svg', '/brand/dalam-wordmark.svg', '/icon.svg', '/apple-touch-icon.png', '/og.png']) {
    expect((await request.get(url)).ok()).toBeTruthy()
  }
  const og = await (await request.get('/og.png')).body()
  expect([og.readUInt32BE(16), og.readUInt32BE(20)]).toEqual([1200, 630])
})

test('door opens before the figure crosses it on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const intro = page.getByRole('dialog', { name: 'DALAM introduction' })
  await expect(intro).toBeVisible()
  const frames = await intro.evaluate((element) => {
    const leaf = element.querySelector<SVGGraphicsElement>('.brand-leaf')!
    const person = element.querySelector<SVGGraphicsElement>('.brand-person')!
    const duration = Number.parseFloat(element.style.getPropertyValue('--intro-time'))
    const animations = element.getAnimations({ subtree: true })
    animations.forEach((animation) => animation.pause())

    return [.29, .54, .78].map((progress) => {
      animations.forEach((animation) => { animation.currentTime = duration * progress })
      return { leaf: leaf.getCTM()!.a, person: person.getCTM()!.e }
    })
  })
  expect(frames[0].leaf).toBeGreaterThan(frames[1].leaf)
  expect(frames[1].leaf).toBeCloseTo(frames[2].leaf)
  expect(frames[2].person).toBeGreaterThan(frames[1].person)
  await expect(intro).toHaveCount(0)
  await expect(page.locator('.home-logo svg')).toBeVisible()
})
