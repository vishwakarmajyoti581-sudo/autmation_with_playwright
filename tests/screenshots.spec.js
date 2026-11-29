import { test, expect } from '@playwright/test';


test('login orange hrm',async({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.waitForTimeout(6000)
await page.screenshot({path:'tests/screenshots/'+Date.now()+'file.png'})
})



test('login orange hrm',async({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.waitForTimeout(6000)
await page.screenshot({path:'tests/screenshots/'+Date.now()+'file.png',fullpage:true})
})

test('login orange hrm',async({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.waitForTimeout(6000)
await page.locator('.orangehrm-login-branding').screenshot({path:'tests/screenshots/'+Date.now()+'file.png'})
})


