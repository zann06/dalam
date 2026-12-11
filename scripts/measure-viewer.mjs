import { existsSync } from 'node:fs'
import { chromium } from '@playwright/test'

const origin = process.argv[2] ?? 'http://127.0.0.1:3000'
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const browser = await chromium.launch({
  executablePath: process.env.DALAM_QA_BROWSER ?? (existsSync(edge) ? edge : undefined),
  args: ['--enable-unsafe-swiftshader'],
})

try {
  for (const [label, width, height, scale] of [['Desktop', 1440, 900, 1], ['Mobile viewport', 390, 844, 2]]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale })
    await page.addInitScript(() => {
      const clear = WebGL2RenderingContext.prototype.clear
      Object.defineProperty(WebGL2RenderingContext.prototype, 'clear', {
        value(mask) {
          if (mask & this.COLOR_BUFFER_BIT) window.dalamQADrawTimes?.push(performance.now())
          return clear.call(this, mask)
        },
      })
    })
    await page.goto(new URL('/explore/watch/', origin).href)
    await page.waitForSelector('.viewport[data-status="ready"]', { timeout: 25000 })
    const sample = await page.evaluate(async () => {
      const canvas = document.querySelector('.viewer-canvas')
      const bounds = canvas.getBoundingClientRect()
      await new Promise((done) => setTimeout(done, 500))
      window.dalamQADrawTimes = []
      const start = performance.now()
      await new Promise((done) => {
        const drive = (now) => {
          if (now - start >= 1800) { done(); return }
          canvas.dispatchEvent(new WheelEvent('wheel', {
            clientX: bounds.left + bounds.width / 2, clientY: bounds.top + bounds.height / 2,
            deltaY: Math.floor((now - start) / 160) % 2 ? 10 : -10, cancelable: true,
          }))
          requestAnimationFrame(drive)
        }
        requestAnimationFrame(drive)
      })
      const times = window.dalamQADrawTimes
      window.dalamQADrawTimes = undefined
      return { count: times.length, fps: 1000 * (times.length - 1) / (times.at(-1) - times[0]) }
    })
    console.log(`${label} ${width}×${height}, device DPR ${scale}: ${sample.count} WebGL frames, ${sample.fps.toFixed(1)} frames/s`)
    await page.close()
  }
} finally {
  await browser.close()
}
