import { defineConfig, devices } from '@playwright/test'
import { existsSync } from 'node:fs'

const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const browser = process.env.DALAM_QA_BROWSER ?? (existsSync(edge) ? edge : undefined)
const origin = 'http://127.0.0.1:4173'

export default defineConfig({
  testDir: './qa',
  workers: 2,
  outputDir: '.qa/playwright',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: origin,
    launchOptions: { executablePath: browser, args: ['--enable-unsafe-swiftshader'] },
  },
  webServer: {
    command: 'node node_modules/serve/build/main.js out -l tcp://127.0.0.1:4173 --no-clipboard',
    url: origin,
    reuseExistingServer: false,
  },
})
