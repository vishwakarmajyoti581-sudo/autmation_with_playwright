
import{expect,test}from'@playwright/test'
test('login orangehrm',async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.locator('[placeholder="Username"]').fill('Admin')
await page.locator('[placeholder="Password"]').fill('admin123')
await page.locator('[type="submit"]').click()
await page.waitForTimeout(6000)
})