import{test,expect,chromium}from'@playwright/test'

test('multiple tabs handeling',async()=>{

const browser = await chromium.launch()
const context = await browser.newContext()
const page = await context.newPage()
const page2 = await context.newPage()

await Promise.all([

page.goto('https://the-internet.herokuapp.com/'),
page2.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'),

])



})