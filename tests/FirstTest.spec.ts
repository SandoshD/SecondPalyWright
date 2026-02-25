import {test,expect, Locator} from "@playwright/test";
import { debug, log } from "node:console";
import { link } from "node:fs";
import { chromium } from '@playwright/test';


test('First sample test', async function sampletest( {page}){
    await page.goto("loginpagePractise/");
    await page.waitForLoadState("networkidle");

    const pageTitle = await page.title();    
    expect(pageTitle).toEqual("LoginPage Practise | Rahul Shetty Academy");

    const userNameField = page.locator("#username");
    const passwordField = page.locator("#password");
    const submitButton  = page.locator("#signInBtn");
    const errorPrompt = page.locator('div.alert-danger');
    const primaryBar = page.locator('div#navbarResponsive');

    await userNameField.pressSequentially("rahulshettyacademy");
    await passwordField.pressSequentially("Learning@830$3mK21");
    await submitButton.click();

    const errorMessage = await errorPrompt.textContent();
    expect (errorMessage).toContain('Incorrect');
    await expect (errorPrompt).toContainText('Incorrect');

    await passwordField.clear();
    await passwordField.pressSequentially("Learning@830$3mK2");
    await submitButton.click();

    await expect (primaryBar).toBeVisible();
    await expect (page.getByRole('link', { name: 'iphone X'})).toBeVisible();


    console.log(await page.locator('h4.card-title a').first().textContent());
    const items: Locator[] = await page.locator('h4.card-title a').all();


   for (const item of items) {
    console.log(await item.textContent());
}
})


test('Second sample test', async function sampletest( {page,browser}){
    //browser.n
    await page.goto("loginpagePractise/");
    await page.waitForLoadState();

    const userNameField = page.locator('#username');
    const passwordField = page.locator('#password');
    const submitButton  = page.locator('#signInBtn');
    const dropdown = page.locator('select.form-control');
    const adminRadio = page.locator('#usertype').first();
    const userRadio = page.locator('#usertype').last();
    const popUpOkayButton = page.locator('#okayBtn');

    const termsCheckBox = page.locator('#terms');
    const blinkingText = page.locator('[href*=documents-request]');

    await userNameField.pressSequentially("rahulshettyacademy");
    await passwordField.pressSequentially("Learning@830$3mK2");
    await dropdown.selectOption('teach');

    await expect (adminRadio).toBeChecked();
    expect (await userRadio.isChecked()).toBeFalsy();
    await userRadio.check();
    await popUpOkayButton.click();
        await page.pause();

    await termsCheckBox.check();
    await termsCheckBox.uncheck();
    expect (await termsCheckBox.isChecked()).toBeFalsy();
    console.log(await blinkingText.textContent());
    await expect (blinkingText).toHaveAttribute('class','blinkingText');
})


test.only('Third sample test', async function sampletest( {}){

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("loginpagePractise/");
    await page.waitForLoadState();

    const userNameField = page.locator('#username');
    const passwordField = page.locator('#password');
    const blinkingText = page.locator('[href*=documents-request]');

    await page.pause();


    const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    blinkingText.click()])

    const mailText = newPage.locator('[href*=mailto]');
    const email:String|null = await mailText.textContent();
    const mail = email!.split("@");
    console.log(mail[1]);


    await userNameField.pressSequentially(mail[1]);
    await passwordField.pressSequentially("Learning@830$3mK2");

})
