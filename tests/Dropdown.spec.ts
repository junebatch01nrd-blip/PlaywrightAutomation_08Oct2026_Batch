import {test , expect} from '@playwright/test';

test('Handle static dropdown using select tag', async({page}) => {    


await page.goto('https://letcode.in/dropdowns');

await expect(page.getByRole('heading', { name: 'Dropdown' })).toBeVisible();
await page.locator('#fruits').selectOption({value: '0'});   //value

await expect(page.getByText('You have selected Apple')).toBeVisible();

//await expect(page.locator('#fruits').locator('option')).toHaveText("Apple"); 
await expect(page.locator('#fruits')).toContainText('Apple');

// " You have selected Apple is visible on the page"

await page.locator('#fruits').selectOption('Orange');  //text
await expect(page.getByText('You have selected Orange')).toBeVisible();

await page.locator('#fruits').selectOption({'label': 'Mango'});  //label

await expect(page.getByText('You have selected Mango')).toBeVisible();

await page.locator('#fruits').selectOption({index: 3});  //index
await expect(page.getByText('You have selected Orange')).toBeVisible();


});


test('Multi select dropdown', async({page}) => {

await page.goto('https://letcode.in/dropdowns');  

await expect(page.getByRole('heading', { name: 'Dropdown' })).toBeVisible();

await page.locator('#superheros').selectOption(['Aquaman','Batman','Captain America']);  //multiple selection

await expect(page.getByText('You have selected Aquaman, Batman, Captain America')).toBeVisible();

await page.waitForTimeout(5000);

});


test('Select the last programming language and print all the options', async({page}) => {

await page.goto('https://letcode.in/dropdowns');

const dropdown = page.locator('#lang');

const dropDownOptions = await dropdown.locator('option').allTextContents(); //TextContent

console.log(dropDownOptions);

const optionsCount = await dropdown.locator('option').count();  //Count

console.log(optionsCount);

await dropdown.selectOption({index: optionsCount-1});  //Select the last option

await expect(page.getByText('You have selected C#')).toBeVisible();

await page.waitForTimeout(5000);


});

test('Auto Suggestion select', async({page}) => {

await page.goto('https://www.wikipedia.org/');    

await page.getByLabel('Search Wikipedia').fill('India');

await page.locator('.suggestions-dropdown').waitFor({state: 'visible', timeout: 15000});

const suggestionLinks = page.locator('a.suggestion-link');

const suggestionCount = await suggestionLinks.count();

console.log('Total suggestions: ' + suggestionCount);

await suggestionLinks.filter({ hasText: 'Indian National Congress' }).click();

await expect(page.getByRole('heading', { name: 'Indian National Congress' })).toBeVisible();

await page.waitForTimeout(5000);


});


/*

for(let i=0; i<suggestionCount; i++){
    const suggestionText = await suggestionLinks.nth(i).textContent();
    console.log('Suggestion ' + (i+1) + ': ' + suggestionText);

    if(suggestionText?.includes('Indian National Congress')){
        await suggestionLinks.nth(i).click();
        break;
    }
}


*/


