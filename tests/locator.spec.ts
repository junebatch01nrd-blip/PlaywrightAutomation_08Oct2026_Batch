import {test, expect} from "@playwright/test";


test('Locator practice', async({page}) => {

    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');
    
    console.log("Hello World");

//GetByRole and GetByText are the locators in playwright
    // await expect(page.getByText('Swag Labs')).toBeVisible();
    // await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    // await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    // await page.getByRole('button', { name: 'Login' }).click();
    // await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    // await expect(page.getByText('Products')).toBeVisible();

//GetByPlaceholder and GetByTestId are the locators in playwright
// await page.getByPlaceholder('Username').fill('standard_user');
// await page.getByPlaceholder('Password').fill('secret_sauce');
// await page.getByTestId('login-button').click();


//By CSS locator

await page.locator('input#user-name').fill('standard_user');
await page.locator('[data-test="password"]').fill('secret_sauce');
await page.locator('input.submit-button').click();

await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

await expect(page.locator('.title')).toHaveText('Products');
await expect(page.locator('.title').filter({hasText: 'Products'})).toBeVisible();














});

