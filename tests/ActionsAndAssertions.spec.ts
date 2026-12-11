import {test, expect} from '@playwright/test';

test('Actions and Assertions practice', async({page}) => {

await page.goto('https://xqa.io/practice');

console.log(await page.title());

await expect(page).toHaveTitle('40+ Free Automation Testing Practice Exercises | Selenium, Cypress, Playwright | XQA');
await expect(page).toHaveURL('https://xqa.io/practice');

//await page.getByRole('link', { name: 'Elements', exact: true }).click();

await page.getByRole('heading', { name: 'Elements' }).click();
await expect(page.getByLabel('Full Name')).toBeVisible();

await page.getByLabel('Full Name').fill('Playwright User');

await page.locator('input#userName').fill('playwright user');

console.log(await page.locator('input#userName').inputValue());

await expect(page.locator('input#userName')).toHaveValue(/Playwright User/i);

await page.getByPlaceholder('name@example.com').fill('playwright@example.com');

await page.getByLabel('Current Address').fill('123 Main Street, Anytown, USA');

await page.getByLabel('Permanent Address').pressSequentially('456 Elm Street, Othertown, USA', {delay: 150});




//Keyboard actions

await page.getByLabel('Current Address').press('Control+A');
await page.getByLabel('Current Address').clear();



await page.getByLabel('Permanent Address').click({ clickCount: 3 });

//await page.getByLabel('Permanent Address').dblclick();
await page.getByLabel('Permanent Address').press('Backspace');

//validations

await expect(page.getByLabel('Current Address')).toBeEmpty();
await expect(page.getByLabel('Permanent Address')).toBeEmpty();

await page.getByLabel('Current Address').pressSequentially('Updated 123 Main Street, Anytown, USA');
await page.getByLabel('Permanent Address').fill('Updated 456 Elm Street, Othertown, USA');

await page.getByRole('button', { name: 'Submit' }).click();

// await page.getByRole('button', { name: 'Submit' }).hover();

// await page.getByLabel('Permanent Address').press('Tab');

// await page.getByRole('button', { name: 'Submit' }).press('Enter');


await page.waitForTimeout(5000);


//Locator chaining 


console.log(await page.locator('div#output').locator('p').count());

const nameText = await page.locator('div#output').locator('p').first().textContent();
console.log(nameText);

const emailText= await page.locator('div#output').locator('p').nth(1).textContent();

console.log(emailText);

const currentAddressText = await page.locator('div#output').locator('p').nth(2).textContent();
console.log(currentAddressText);

const permanentAddressText = await page.locator('div#output').locator('p').last().textContent();
console.log(permanentAddressText);



await expect(page.locator('div#output')
.filter({ hasText: 'Updated 123 Main Street, Anytown, USA' })).toBeVisible();



await expect(page.locator('div#output')
.getByText('Updated 456 Elm Street, Othertown, USA')).toBeVisible();



await page.locator('input#userName').scrollIntoViewIfNeeded(); 

// scroll the element into view if needed

await page.waitForTimeout(5000);


//Page navigation and URL validation

await page.goto('https://xqa.io/practice'); 
await page.goBack();

await expect(page).toHaveURL('https://xqa.io/practice/text-box');

await page.goForward();

await expect(page).toHaveURL('https://xqa.io/practice');

await page.reload();

await expect(page).toHaveURL('https://xqa.io/practice');

await page.waitForTimeout(5000);




// await expect(page.getByText(/please include an @/)).toBeVisible();

// Current Address-

// Address line 1: 123 Main Street, Anytown, USA

// Address line 2: 456 Elm Street, Othertown, USA  

// Address line 3: 123 Main Street, Anytown, USA


// Permanent Address

// Address line 1: 123 Main Street, Anytown, USA

// Address line 2: 456 Elm Street, Othertown, USA  

// Address line 3: 123 Main Street, Anytown, USA



});