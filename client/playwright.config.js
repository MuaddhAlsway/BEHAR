import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './qa/instructor-overview',
  timeout: 45_000,
  expect: { timeout: 5_000 },
  fullyParallel: false,
  workers: 1,
  reporter: [['list'], ['html', { outputFolder: 'qa/instructor-overview-report', open: 'never' }]],
  outputDir: 'qa/instructor-overview-artifacts',
  use: {
    baseURL: 'http://127.0.0.1:5173',
    browserName: 'chromium',
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: false,
    timeout: 120_000,
  },
})
