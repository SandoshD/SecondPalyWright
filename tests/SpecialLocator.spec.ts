import {test,expect,chromium} from '@playwright/test'

test.only('Special Locator Test',async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('angularpractice/');
    await page.waitForLoadState();

    await page.pause(); 

    await page.getByLabel('Check me out if you Love IceCreams!').check();
    await page.getByLabel('Employed').check();
    await page.getByLabel('Gender').selectOption('Female');

    await page.getByRole("button",{name:'Submit'}).click();
    await expect (page.getByText('Protractor Tutorial')).toBeVisible();

    await page.getByRole("link",{name: 'Shop'}).click();

    await page.locator('app-card').filter({hasText: 'Blackberry'})
        .getByRole("button").click();

    expect (await page.screenshot()).toMatchSnapshot("OneScreenTestShot.png")

})


test('Select product',async ()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    const expectedProduct = 'ADIDAS ORIGINAL';
    const email = 'sandosh@mail.com'

    await page.goto('client/#/auth/login');
    await page.waitForLoadState();

    await page.pause();

    const usernameField = page.getByPlaceholder('email@example.com');
    const passwordField = page.getByPlaceholder('enter your passsword');
    const loginButton = page.getByRole("button",{name: 'Login'});

    const productsLanding = page.getByText('Showing 3 results'); 
    const allProducts = page.locator('div.card-body');
    const cartNavigationButton = page.getByRole('listitem').getByRole("button",{name: 'Cart'});

    const checkOut = page.locator('text=Checkout')

    const countryField = page.getByPlaceholder('Select Country');
    const countryDropDown = page.locator('section.ta-results button');
    const emailPrefilled = page.locator('.user__name label[type="text"]');
    const proceed = page.locator('.action__submit');

    const confOrderHistory = page.locator('label[routerlink="/dashboard/myorders"]');
    const orderId = page.locator('label.ng-star-inserted');

    await usernameField.pressSequentially(email);
    await passwordField.pressSequentially('Password@1');
    await loginButton.click();
    await productsLanding.waitFor();

    await allProducts.first().waitFor();
    await allProducts.filter({hasText:expectedProduct}).getByRole("button",{name: 'Add To Cart'}).click();

    await cartNavigationButton.click();
    await page.waitForLoadState();


    await checkOut.click();
    expect (await emailPrefilled.textContent()).toContain(email);
    await countryField.pressSequentially('India',{ delay: 150 });

    await countryDropDown.first().waitFor();
    await countryDropDown.filter({hasText: 'India'}).nth(1).click();

    await proceed.click();
    await confOrderHistory.waitFor();

    await expect (orderId).toBeVisible();

})