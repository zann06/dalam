import { expect, test } from '@playwright/test'

const models = [
  ['engineering', 'watch', 'Mechanical Watch'],
  ['technology', 'smartphone', 'Smartphone'],
  ['human', 'heart', 'Human Heart'],
  ['nature', 'flower', 'Flower'],
] as const

test('every static HTML route and discovery file is served with route metadata', async ({ request }) => {
  const routes = ['/', '/about/', '/universe/', ...models.flatMap(([category, slug]) => [
    `/universe/${category}/`, `/universe/${category}/${slug}/`, `/explore/${slug}/`, `/learn/${slug}/`, `/challenge/${slug}/`,
  ])]
  for (const route of routes) {
    const response = await request.get(route)
    expect(response.status(), route).toBe(200)
    const html = await response.text()
    expect(html, route).toMatch(/<title>.+?<\/title>/)
    expect(html, route).toContain('name="description"')
    expect(html, route).toContain('property="og:title"')
    expect(html, route).toContain('name="twitter:card" content="summary_large_image"')
    expect(html, route).toContain('name="theme-color" content="#f8f8f7"')
  }
  const error = await request.get('/explore/missing/')
  expect(error.status()).toBe(404)
  expect(await error.text()).toContain('Page not found.')
  const sitemap = await (await request.get('/sitemap.xml')).text()
  for (const route of routes) expect(sitemap).toContain(`${route}</loc>`)
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap:')
  const manifest = await (await request.get('/manifest.webmanifest')).json()
  expect(manifest).toMatchObject({ name: 'DALAM', theme_color: '#f8f8f7' })
})

test('all new WebGL models render and support inspection', async ({ page }) => {
  test.setTimeout(100000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [, slug, title] of models.slice(1)) {
    await page.goto(`/explore/${slug}/`)
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible()
    await expect(page.locator('.viewport')).toHaveAttribute('data-status', 'ready', { timeout: 25000 })
    await expect(page.getByText(slug === 'heart' ? 'Anatomical reference' : 'Prototype model', { exact: true })).toBeVisible()
    const part = page.getByRole('treeitem').first()
    const name = await part.textContent()
    await part.click()
    await expect(page.getByRole('heading', { name: name!, exact: true })).toBeVisible()
    await page.getByRole('button', { name: 'Explode', exact: true }).click()
    await expect(page.getByRole('slider', { name: 'Explode' })).toHaveValue('100')
    await page.getByRole('button', { name: 'Assemble', exact: true }).click()
    await expect(page.getByRole('slider', { name: 'Explode' })).toHaveValue('0')
  }
})

test('viewer restores WebGL context and returns to object details', async ({ page }) => {
  test.setTimeout(70000)
  await page.goto('/universe/engineering/watch/')
  await page.getByRole('link', { name: 'Open explorer' }).click()
  const viewport = page.locator('.viewport')
  await expect(viewport).toHaveAttribute('data-status', 'ready', { timeout: 25000 })
  const canvas = page.getByLabel('3D model viewport')
  const extension = await canvas.evaluateHandle((el) => (el as HTMLCanvasElement).getContext('webgl2')?.getExtension('WEBGL_lose_context'))
  expect(await extension.evaluate((gl) => Boolean(gl))).toBeTruthy()
  await extension.evaluate((gl) => gl!.loseContext())
  await expect(viewport).toHaveAttribute('data-status', 'lost')
  await expect(page.getByText(/The graphics context was interrupted/)).toBeVisible()
  await extension.evaluate((gl) => gl!.restoreContext())
  await expect(viewport).toHaveAttribute('data-status', 'ready', { timeout: 25000 })
  await page.getByRole('slider', { name: 'Explode' }).press('End')
  await expect(page.getByRole('slider', { name: 'Explode' })).toHaveValue('100')
  await page.getByRole('link', { name: 'Object details' }).click()
  await expect(page.getByRole('heading', { name: 'Component layers' })).toBeVisible()
})

test('homepage intro keeps the existing hero scene through the flip', async ({ page }) => {
  test.setTimeout(60000)
  await page.goto('/')
  const intro = page.getByRole('dialog', { name: 'DALAM introduction' })
  const hero = page.locator('.hero-model')
  await expect(hero).toHaveAttribute('data-status', 'ready', { timeout: 25000 })
  const scene = hero.locator('canvas')
  await scene.evaluate((element) => Reflect.set(window, 'dalamQAHomeCanvas', element))
  if (await intro.count()) await intro.getByRole('button', { name: 'Skip intro' }).click()
  await expect(intro).toHaveCount(0)
  await page.getByRole('button', { name: 'Replay intro' }).click()
  await expect(intro).toBeVisible()
  await intro.getByRole('button', { name: 'Skip intro' }).click()
  await expect(intro).toHaveCount(0)
  expect(await scene.evaluate((element) => element === Reflect.get(window, 'dalamQAHomeCanvas'))).toBe(true)
  await expect(page.getByRole('link', { name: 'DALAM home' }).first().locator('svg')).toBeVisible()
})

test('logo paths scale from favicon to display size and settings degrade with blocked storage', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('Blocked storage') } })
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('.hero-model')).toHaveCount(0)
  await page.goto('/about/')
  const logos = page.locator('.brand-samples svg')
  expect(await logos.count()).toBe(3)
  const sizes = await logos.evaluateAll((items) => [16, 48, 96, 120, 250, 400].map((width) => {
    const logo = items[width <= 48 ? 2 : 0].cloneNode(true) as SVGSVGElement
    logo.style.width = width + 'px'
    logo.style.height = 'auto'
    document.body.append(logo)
    const valid = logo.querySelectorAll('path').length >= 2 && logo.querySelector('text') === null
    const measured = logo.getBoundingClientRect().width
    logo.remove()
    return valid ? measured : 0
  }))
  expect(sizes).toEqual([16, 48, 96, 120, 250, 400])
  await page.goto('/learn/watch/')
  await page.getByRole('button', { name: 'Half', exact: true }).click()
  await page.getByRole('button', { name: 'Next', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Store energy in the spring' })).toBeVisible()
})
