import {test,expect,chromium,Locator} from '@playwright/test'

test('Select product',async ()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    const expectedProduct = 'ADIDAS ORIGINAL';
    const email = 'sandosh@mail.com'

    await page.goto('client/#/auth/login');
    await page.waitForLoadState();

    const usernameField = page.locator('#userEmail');
    const passwordField = page.locator('#userPassword');
    const loginButton = page.locator('#login');

    const productsLanding = page.locator('#products'); 
    const allProducts = page.locator('div.card-body');
    const cartNavigationButton = page.locator('[routerlink*=cart]');

    const cartContent = page.locator('div.cart');
    const itemInCart = page.locator("h3:has-text('"+expectedProduct+"')");
    const checkOut = page.locator('text=Checkout')

    const countryField = page.locator('[placeholder="Select Country"]');
    const countryDropDown = page.locator('section.ta-results button');
    const emailPrefilled = page.locator('.user__name label[type="text"]');
    const proceed = page.locator('.action__submit');

    const confOrderHistory = page.locator('label[routerlink="/dashboard/myorders"]');
    const orderId = page.locator('label.ng-star-inserted');

    const ordersList = page.locator('table tbody tr');

    const orderHis = page.locator('div.col-text');


    await usernameField.pressSequentially(email);
    await passwordField.pressSequentially('Password@1');
    await loginButton.click();
    await productsLanding.waitFor();

    await allProducts.first().waitFor();
    const allProductsLocators : Locator[] = await allProducts.all();

    for(const individualProduct of allProductsLocators){
        const productName :string|null = await individualProduct.locator('b').textContent();
        if(productName === expectedProduct){
            await individualProduct.locator('button i.fa-shopping-cart').click();
            break;
        }
    }


    await cartNavigationButton.click();
    await cartContent.waitFor();
    await page.waitForLoadState();


    expect (await itemInCart.isVisible()).toBeTruthy();    
    await checkOut.click();
    expect (await emailPrefilled.textContent()).toContain(email);
    await countryField.pressSequentially('India',{ delay: 150 });

    await countryDropDown.first().waitFor();
    const countryCount = await countryDropDown.count();
    for(let i=0; i < countryCount; i++){
        if(await countryDropDown.nth(i).textContent() === ' India'){
            await countryDropDown.nth(i).click();
            break;
        }
    }

    await proceed.click();
    await confOrderHistory.waitFor();

    await expect (orderId).toBeVisible();
    const aOrderId : string = (await orderId.innerText()).replace(/\|/g, '').trim();
    console.log(aOrderId);

    await page.pause();
    await confOrderHistory.click();

    await ordersList.first().waitFor();
    const ordersCount = await ordersList.count();

    for(let i=0; i< ordersCount; i++){
        if((await ordersList.nth(i).locator('th').innerText()).includes(aOrderId)){
            await ordersList.nth(i).locator("button:has-text('View')").click();
            break;
        }
    }

    await expect (orderHis).toHaveText(aOrderId)
})