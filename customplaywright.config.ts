import { defineConfig, devices } from '@playwright/test';


const config = defineConfig({
  testDir: './tests',
  reporter: 'html',
  timeout: 40000,
  expect: {
    timeout: 5000
  },
  projects: [
    {
      name: 'chrome',
      use: {
        trace: 'on',
        browserName: 'chromium',
        baseURL: "https://rahulshettyacademy.com/",
        screenshot: 'on',
        //viewport: {width:1920,height:1080},
        ignoreHTTPSErrors:true,
        permissions: ['geolocation'],
        //...devices['Galaxy A55']
        video:'off'

      }
    },

    {
      name: 'safari',
      use: {
        trace: 'on',
        browserName: 'webkit',
        baseURL: "https://rahulshettyacademy.com/",
        screenshot: 'on',
      }
    }
  ],
});

export default config;
