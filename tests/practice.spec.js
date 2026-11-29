import{test,expect,chromium}from '@playwright/test'
test('oramnge hrm login',async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.screenshot({path:'tests/screenshots'+ Date.now()+ 'HOmepage.png'})


})