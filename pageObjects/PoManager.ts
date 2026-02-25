import LoginPage from '../pageObjects/LoginPage';
import Dashboard from '../pageObjects/DashBoard';
import CartPage from '../pageObjects/CartPage';
import HistoryPage from '../pageObjects/HistoryPage';
import { Page } from '@playwright/test';

class PoManager{
    private readonly loginPage;
    private readonly dashboardPage
    private readonly cartPage;
    private readonly historyPage;

    constructor(page: Page){
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new Dashboard(page);
        this.cartPage = new CartPage(page);
        this.historyPage = new HistoryPage(page);
    }

    getLoginPage(){
        return this.loginPage;
    }

    getDashBoardPage(){
        return this.dashboardPage;
    }

    getCartPage(){
        return this.cartPage;
    }

    getHistoryPage(){
        return this.historyPage;
    }
}

export default PoManager