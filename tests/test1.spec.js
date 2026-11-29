import {test,expect} from '@playwright/test'
import { LoginClass } from '../pages/loginpage';


test('login with valid credentials', async ({ page }) => {

    const loginpage = new LoginClass(page);

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await loginpage.username.fill('Admin');
    await loginpage.password.fill('admin123');
    await loginpage.loginbutton.click();
});
