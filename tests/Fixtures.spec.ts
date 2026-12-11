import { test } from '@playwright/test';


test('Basic test with page fixture',  async({page}) => {


await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

await page.getByRole('link', { name: 'OrangeHRM, Inc' }).click();


//Fixture- Inbuild playwright fixture
//page 
//context
//browser
//request -- api testing


// await username.click();
// await password.click();
// await loginButton.click();
// await expect(page).toHaveURL('https://example.com/dashboard');


});

 test('Basic test browser fixture',  async({browser}) => {


const context = await browser.newContext();
const context1 = await browser.newContext();
const page = await context.newPage();  
await page.goto('https://www.google.com/');
const page1 = await context1.newPage();
await page1.goto('https://www.bing.com/');



 });
