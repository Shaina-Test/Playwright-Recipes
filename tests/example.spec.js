const {test} = require('@playwright/test');
/*test('First Playwright Test', async ({browser}) => 
    {
const context = await browser.newContext(); //new instance of browser
const page = await context.newPage();
await page.goto('https://www.google.com/');
}
);*/

test('Page Playwright Test', async ({page}) => 
    {
await page.goto('https://www.sreenidhirajakrishnan.com/practice');
await page.pause();
await page.getByTestId('text-input').fill('Shaina');
await page.getByTestId('password-input').fill('Shaina@123');
await page.getByTestId('form-submit').click();
}
);

