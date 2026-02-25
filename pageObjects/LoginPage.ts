import { Page } from '@playwright/test';

class LoginPage {

    private usernameField;
    private passwordField;
    private loginButton;

    constructor(page: Page) {
        this.usernameField = page.locator('#userEmail');
        this.passwordField = page.locator('#userPassword');
        this.loginButton = page.locator('#login');
    }

    async enterCredAndLogin(email:string,password:string) {
        await this.usernameField.pressSequentially(email);
        await this.passwordField.pressSequentially(password);
        await this.loginButton.click();
    }
}

export default LoginPage;