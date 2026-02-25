import { Page, expect } from '@playwright/test';

class HistoryPage {

    private readonly confOrderHistory;
    private readonly orderId;
    private readonly ordersList;
    private readonly orderHis;

    constructor(page: Page) {
        this.confOrderHistory = page.locator('label[routerlink="/dashboard/myorders"]');
        this.orderId = page.locator('label.ng-star-inserted');
        this.ordersList = page.locator('table tbody tr');
        this.orderHis = page.locator('div.col-text');
    }

    async navigateToOrderHisAndVerify() {
        await this.confOrderHistory.waitFor();

        await expect(this.orderId).toBeVisible();
        const aOrderId: string = (await this.orderId.innerText()).replace(/\|/g, '').trim();
        console.log(aOrderId);

        await this.confOrderHistory.click();

        await this.ordersList.first().waitFor();
        const ordersCount = await this.ordersList.count();

        for (let i = 0; i < ordersCount; i++) {
            if ((await this.ordersList.nth(i).locator('th').innerText()).includes(aOrderId)) {
                await this.ordersList.nth(i).locator("button:has-text('View')").click();
                break;
            }
        }

        await expect(this.orderHis).toHaveText(aOrderId)
    }
}

export default HistoryPage