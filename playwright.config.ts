import { defineConfig, devices } from '@playwright/test';


const config = defineConfig({
  testDir: './tests',
  reporter: 'html',
  timeout: 40000,
  expect: {
    timeout: 5000
  },
  use: {
    trace: 'on',
    browserName: 'chromium',
    baseURL: "https://rahulshettyacademy.com/",
    screenshot: 'on',
  },
});

export default config;
