import {test,expect,chromium,Locator} from '@playwright/test'
import PoManager from '../pageObjects/PoManager';
import testData from '../E2EPageObjectTestData.json';
//const testData = JSON.parse(JSON.stringify(require('../E2EPageObjectTestData.json')))

test('Select product',async ()=>{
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
    await loginPage.enterCredAndLogin(testData.email,testData.password);

    const dashboardPage = poManager.getDashBoardPage();
    await dashboardPage.addProductToCart(testData.expectedProduct);
    await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.checkOutAndVerifyPresence(testData.expectedProduct);
    await cartPage.enterDetailsAndProceed(testData.email);

    const historyPage = poManager.getHistoryPage();

    historyPage.navigateToOrderHisAndVerify();
})