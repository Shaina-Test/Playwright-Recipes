const {test} = require('@playwright/test');
test('Registration test', async ({page}) => 
    {
await page.goto('https://rahulshettyacademy.com/client');
await page.pause();
    });