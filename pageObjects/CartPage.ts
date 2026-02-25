import { Page,expect } from '@playwright/test'

class CartPage {

    private readonly cartContent;
    private readonly checkOut;

    private readonly countryField;
    private readonly countryDropDown;
    private readonly emailPrefilled;
    private readonly proceed;
    private readonly page: Page;


    constructor(page: Page) {
        this.page = page;
        this.cartContent = page.locator('div.cart');
        this.checkOut = page.locator('text=Checkout')

        this.countryField = page.locator('[placeholder="Select Country"]');
        this.countryDropDown = page.locator('section.ta-results button');
        this.emailPrefilled = page.locator('.user__name label[type="text"]');
        this.proceed = page.locator('.action__submit');
    }

    async checkOutAndVerifyPresence(expectedProduct:string) {
        await this.cartContent.waitFor();

        const itemInCart = this.page.locator("h3:has-text('" + expectedProduct + "')");

        await itemInCart.waitFor();
        expect(await itemInCart.isVisible()).toBeTruthy();
    }

    async enterDetailsAndProceed(email:string){
            await this.checkOut.click();
            await this.emailPrefilled.waitFor();
            expect (await this.emailPrefilled.textContent()).toContain(email);
            await this.countryField.pressSequentially('India',{ delay: 150 });
        
            await this.countryDropDown.first().waitFor();
            const countryCount = await this.countryDropDown.count();
            for(let i=0; i < countryCount; i++){
                if(await this.countryDropDown.nth(i).textContent() === ' India'){
                    await this.countryDropDown.nth(i).click();
                    break;
                }
            }
        
            await this.proceed.click();
    }
}

export default CartPage;