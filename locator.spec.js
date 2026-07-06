//const {test, expect} = require ('playwright/test')
import { test, expect } from '@playwright/test'

test('locators', async ({page})=>{

await page.goto('https://www.myntra.com/boy-tshirts')

//find minimum price product on page 
await page.click('.product-discountedPrice')



})