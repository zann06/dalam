import { expect, test } from '@playwright/test'

test('Watch WebGL, selection, explode and camera controls', async ({ page }) => {
  test.setTimeout(90000)
  await page.addInitScript(() => {
    const upload = WebGL2RenderingContext.prototype.uniformMatrix4fv
    Object.defineProperty(WebGL2RenderingContext.prototype, 'uniformMatrix4fv', {
      value: function (this: WebGL2RenderingContext, ...args: unknown[]) {
        Reflect.set(window, 'dalamQAMatrix', Array.from(args[2] as Float32Array).join(','))
        return Reflect.apply(upload, this, args)
      },
    })
  })
  const errors: string[] = []
  const driverWarnings = new Set<string>()
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'warning' && /^\[\.WebGL-.+\]GL Driver Message .*GPU stall due to ReadPixels/.test(message.text())) {
      driverWarnings.add(message.text())
      return
    }
    if (['error', 'warning'].includes(message.type())) errors.push(message.text())
  })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/universe/engineering/watch/')
  await page.getByRole('link', { name: 'Open explorer' }).click()
  const viewport = page.getByRole('region', { name: 'Model and controls' }).locator('.viewport')
  await expect(viewport).toHaveAttribute('data-status', 'ready', { timeout: 25000 })
  const canvas = page.getByLabel('3D model viewport')
  await expect(page.getByText('Prototype model', { exact: true })).toBeVisible()
  const bounds = (await canvas.boundingBox())!
  await canvas.click({ position: { x: bounds.width / 2, y: bounds.height / 2 } })
  await expect(page.locator('.part-list button[aria-selected="true"]')).toHaveCount(1)
  await page.getByRole('treeitem', { name: 'Gear train', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Gear train', exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Hide selected' }).click()
  await expect(page.getByRole('treeitem', { name: 'Gear train Hidden' })).toBeVisible()
  await page.getByRole('button', { name: 'Show selected' }).click()
  await page.getByRole('button', { name: 'Isolate' }).click()
  await expect(page.getByRole('treeitem', { name: 'Crystal Hidden' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Isolate' })).toHaveAttribute('aria-pressed', 'false')
  await page.getByRole('button', { name: 'Display', exact: true }).click()
  await expect(page.getByRole('treeitem', { name: 'Crystal Hidden' })).toBeVisible()
  await page.getByRole('button', { name: 'Display', exact: true }).click()
  await canvas.focus()
  await page.keyboard.press('x')
  await expect(page.getByRole('button', { name: 'X-Ray' })).toHaveAttribute('aria-pressed', 'true')
  await page.keyboard.press('l')
  await expect(page.getByRole('button', { name: 'Labels' })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('slider', { name: 'Explode' }).press('End')
  await expect(page.locator('.model-label:visible').first()).toBeVisible()
  await page.getByRole('button', { name: 'Reset model' }).click()
  await expect(page.locator('.model-label:visible')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'X-Ray' })).toHaveAttribute('aria-pressed', 'false')
  const firstPart = page.getByRole('treeitem', { name: 'Case back', exact: true })
  await firstPart.press('ArrowDown')
  await expect(page.getByRole('treeitem', { name: 'Case and bezel', exact: true })).toBeFocused()
  await page.getByRole('searchbox').fill('balance')
  await expect(page.locator('.part-list button')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('heading', { name: 'Inspect a component' })).toBeVisible()
  const slider = page.getByRole('slider', { name: 'Explode' })
  await slider.press('End')
  await expect(slider).toHaveValue('100')
  await expect(page.locator('output[for="explode"]')).toHaveText('100%')
  await page.getByRole('button', { name: 'Assemble', exact: true }).click()
  await expect(slider).toHaveValue('0')
  const readMatrix = () => page.evaluate(() => Reflect.get(window, 'dalamQAMatrix') as string)
  await expect.poll(readMatrix).toBeTruthy()
  const original = await readMatrix()
  await canvas.press('ArrowLeft')
  await canvas.press('d')
  await page.getByRole('button', { name: 'Zoom in' }).click()
  await expect.poll(readMatrix).not.toBe(original)
  await page.getByRole('button', { name: 'Reset camera' }).click()
  if (driverWarnings.size) console.info(`Edge emitted ${driverWarnings.size} graphics-driver readback diagnostics.`)
  expect(errors).toEqual([])
})

test('Watch component inspection remains readable with WebGL disabled', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function (this: HTMLCanvasElement, mode: string, options?: unknown) {
        return mode.startsWith('webgl') ? null : Reflect.apply(getContext, this, [mode, options])
      },
    })
  })
  await page.goto('/explore/watch/')
  await expect(page.getByText(/WebGL 2 is unavailable/)).toBeVisible()
  await page.getByRole('button', { name: 'Browse components' }).click()
  await page.getByRole('treeitem', { name: 'Crystal', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Crystal', exact: true })).toBeVisible()
  const sheet = page.getByRole('region', { name: 'Inspection panel' })
  await page.getByRole('button', { name: 'Half', exact: true }).click()
  await expect(sheet).toHaveAttribute('data-snap', 'half')
  await expect(sheet.getByText('The transparent cover above the hands.')).toBeVisible()
  await page.getByRole('button', { name: 'Full', exact: true }).click()
  await expect(sheet).toHaveAttribute('data-snap', 'full')
  await page.getByRole('button', { name: 'Compact', exact: true }).click()
  await expect(sheet).toHaveAttribute('data-snap', 'collapsed')
  await expect(page.getByRole('slider', { name: 'Explode' })).toBeDisabled()
})
