import { test, expect } from '@playwright/test';
test('login orange hrm',async({page})=>{
// locators
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.locator('[placeholder="Username"]').fill('Admin')
await page.locator('[placeholder="Password"]').fill('admin123')
await page.locator('[type="submit"]').click()


await page.waitForTimeout(6000)


// assertions
await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
await expect(page.locator('[alt="client brand banner"]')).toBeVisible()
await expect(page.locator('.oxd-topbar-header-title')).toHaveText('Dashboard')
await expect(page.locator('.oxd-main-menu-item')).toHaveCount(12)




})