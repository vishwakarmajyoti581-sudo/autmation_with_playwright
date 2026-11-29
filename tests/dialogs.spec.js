import{test,expect}from'@playwright/test'
test('dialogs handeling',async({page})=>{

await page.goto('https://the-internet.herokuapp.com/')
await page.locator('[href="/javascript_alerts"]').click()

page.on('dialog',async(dialog)=>{

 expect(dialog.message('I am a JS Alert'))
await dialog.accept()

expect(dialog.message('I am a JS prompt'))
await dialog.accept('hello')

expect(dialog.message('I am a JS Confirm'))
await dialog.accept()

})
await page.locator('[onclick="jsConfirm()"]').click()


})

await page.goto('')
const popuppromise = waitForEvent('')
await page.locator('').click()
const popup= await popuppromise