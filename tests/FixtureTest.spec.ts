import {expect,chromium,Locator} from '@playwright/test'
import PoManager from '../pageObjects/PoManager';
import {testBase} from '../tests/BaseTest/fixtureTestBase'

testBase('Select product',async ({testDataforOrder})=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    // const expectedProduct = 'ADIDAS ORIGINAL';
    // const email = 'sandosh@mail.com'
    // const password = 'Password@1';

    await page.goto('client/#/auth/login');
    await page.waitForLoadState();


    const poManager = new PoManager(page);


    const loginPage = poManager.getLoginPage();
    await loginPage.enterCredAndLogin(testDataforOrder.email,testDataforOrder.password);

    const dashboardPage = poManager.getDashBoardPage();
    await dashboardPage.addProductToCart(testDataforOrder.expectedProduct);
    await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.checkOutAndVerifyPresence(testDataforOrder.expectedProduct);
    await cartPage.enterDetailsAndProceed(testDataforOrder.email);

    const historyPage = poManager.getHistoryPage();

    historyPage.navigateToOrderHisAndVerify();
})