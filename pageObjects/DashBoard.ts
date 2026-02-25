import { Page,Locator } from '@playwright/test';

class Dashboard {
    private readonly productsLanding;
    private readonly allProducts
    private readonly cartNavigationButton

    constructor(page: Page) {
        this.productsLanding = page.locator('#products');
        this.allProducts = page.locator('div.card-body');
        this.cartNavigationButton = page.locator('[routerlink*=cart]');
    }

    async addProductToCart(expectedProduct:string) {
        await this.productsLanding.waitFor();

        await this.allProducts.first().waitFor();
        const allProductsLocators: Locator[] = await this.allProducts.all();

        for (const individualProduct of allProductsLocators) {
            const productName: string | null = await individualProduct.locator('b').textContent();
            if (productName === expectedProduct) {
                await individualProduct.locator('button i.fa-shopping-cart').click();
                break;
            }
        }
    }

    async navigateToCart(){
        await this.cartNavigationButton.click();
    }
}

export default Dashboard;