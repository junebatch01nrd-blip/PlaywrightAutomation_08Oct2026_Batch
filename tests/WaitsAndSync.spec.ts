import {test , expect} from '@playwright/test';


//How to use waits in playwright


//Auto waiting - elementvisible, elment enabled, , attached, element stable, viewport
//Explicit wait - waitForSelector, waitForTimeout, waitForLoadState, waitForEvent
//page load state - load, domcontentloaded, networkidle

test('Waits and Synchronization', async ({page}) => {


await page.goto('https://www.automationexercise.com/');

await page.getByRole('link', {name: 'Products'}).click({timeout: 60000});

//Pages related
//Check HTML content loaded or not

await page.waitForLoadState('domcontentloaded');
await page.getByRole('link', {name: 'Products'}).click({force:true});

//load--- HTML content loaded + CSS, JS, Images, script]

await page.waitForLoadState('load');

//Network request

await page.waitForLoadState('networkidle');

await page.getByRole('link', {name: 'Products'}).click({timeout: 60000});

await page.waitForTimeout(5000);  //hard wait 



//elment states related

await page.getByRole('link', {name: 'Products'})
.waitFor({state:'attached', timeout : 60000});

await page.getByRole('link', {name: 'Products'})
.waitFor({state:'visible'});

await page.getByRole('link', {name: 'Products'})
.waitFor({state:'detached'});

await page.getByRole('link', {name: 'Products'})
.waitFor({state:'hidden'});

await page.getByRole('link', {name: 'Products'}).click({force:true});


//expect

await expect(page.locator('#cartModal')).toBeVisible();

await page.locator('#AddToCart').click();


//wait for event trigger

await page.waitForEvent('dialog');

await page.locator(".close").click();

//wait for url

await page.getByRole('link', {name: ' Test Cases'}).click();
await page.waitForURL('https://www.automationexercise.com/test_cases');


//Hard waits


await page.waitForTimeout(5000);  //hard wait 















});