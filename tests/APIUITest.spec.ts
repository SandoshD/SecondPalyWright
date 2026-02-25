import {test,expect, Locator,chromium,request} from "@playwright/test";
import ApiUtils from "./Utils/ApiUtils";
import { log } from "node:console";

const payload = {userEmail:"sandosh@mail.com",userPassword:"Password@1"};
const orderPayload = {orders:[{country:"India",productOrderedId:"6960eae1c941646b7a8b3ed3"}]};
let responseData : any;
test.beforeAll(async ()=>{
    const apiContext = await request.newContext();

    const apiUtils = new ApiUtils(apiContext,payload);
    responseData = await apiUtils.createOrder(orderPayload);
    console.log(responseData.token, responseData.orderId);
    
})

test.only('Select product',async ()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.addInitScript(value =>{
        window.localStorage.setItem("token",value)
    },responseData.token);

    await page.goto('client/#/dashboard/myorders');
    await page.waitForLoadState();

    const ordersList = page.locator('table tbody tr');
    const orderHis = page.locator('div.col-text');

    await ordersList.first().waitFor();
    const ordersCount = await ordersList.count();

    for(let i=0; i< ordersCount; i++){
        if((await ordersList.nth(i).locator('th').innerText()).includes(responseData.orderId)){
            await ordersList.nth(i).locator("button:has-text('View')").click();
            break;
        }
    }

    await expect (orderHis).toHaveText(responseData.orderId)

})