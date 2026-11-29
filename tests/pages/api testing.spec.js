
import { test, expect } from '@playwright/test';

test('api testing', async ({ request }) => {

const response= await request.post('https://automationexercise.com/api/productsList')
const responsebody=await response.json()
console.log (responsebody)
await expect(responsebody.responseCode).toBe(405)
await expect(responsebody.message).toBe('')

})


    