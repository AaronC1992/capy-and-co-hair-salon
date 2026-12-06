import { defineConfig } from '@playwright/test'

const host = '127.0.0.1'
const port = 4175
const basePath = '/capy-and-co-hair-salon/'
const baseURL = `http://${host}:${port}${basePath}`

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts',
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL,
    browserName: 'chromium',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `npm run build && npm run preview -- --host ${host} --port ${port} --strictPort --base ${basePath}`,
    url: baseURL,
  },
})
