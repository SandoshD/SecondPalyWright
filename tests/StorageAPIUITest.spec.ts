import {test,expect, Locator,chromium,request} from "@playwright/test";
import { Route } from '@playwright/test';


let webContext: any;
let mockresponse = {data:[],message:"No Orders"};
test.beforeAll(async ()=>{

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    const email = 'sandosh@mail.com'

    await page.goto('client/#/auth/login');
    await page.waitForLoadState();

    const usernameField = page.locator('#userEmail');
    const passwordField = page.locator('#userPassword');
    const loginButton = page.locator('#login');
    const productsLanding = page.locator('#products'); 

    await page.screenshot({path: "FullScreenShot.png"});
    expect (await page.screenshot()).toMatchSnapshot("ScreenTestShot.png")
    await usernameField.screenshot({path: "ElementScreenShot.png"})
    
    await usernameField.pressSequentially(email);
    await passwordField.pressSequentially('Password@1');
    await loginButton.click();
    await productsLanding.waitFor();

    await context.storageState({path:'loginResponse.json'});
    webContext = await browser.newContext({storageState:'loginResponse.json'});
    
})

test('Select product',async ()=>{
    const page = await webContext.newPage({path:'loginResponse.json'});

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async (route:Route)=>{
            const response = await page.request.fetch(route.request());
            const body = JSON.stringify(mockresponse);

            await route.fulfill({
                response,
                body
            })
        }
    )


    await page.goto('client/#/dashboard/myorders');

    await page.waitForLoadState();
    await page.pause();

    const ordersList = page.locator('table tbody tr');
    const orderHis = page.locator('div.col-text');

    //await ordersList.first().waitFor();
    //const ordersCount = await ordersList.count();
})


test.only('Select invalid product',async ()=>{
    const page = await webContext.newPage({path:'loginResponse.json'});

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=699841561fe6115f6a98836e",
        async (route:Route) => route.continue({url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=699841561fe6115"})
    )


    await page.goto('client/#/dashboard/order-details/699841561fe6115f6a98836e');

    await page.waitForLoadState();
    await page.pause();
})