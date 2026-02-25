import {test,expect,chromium} from '@playwright/test'

test('Frames Test', async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('AutomationPractice/');
    await page.waitForLoadState();

    page.on('dialog',dialog => dialog.accept());
    await page.getByRole("button",{name: 'Alert'}).click();

    await page.locator('#mousehover').hover();
    await page.getByText('Top').click();

    const framePage = page.frameLocator('#courses-iframe');
    await framePage.locator('a[href="learning-path"]:visible').click();
    expect (await framePage.locator('.page-title').innerText()).toContain('LEARNING PATHS');
})