import {test, expect} from '@playwright/test';

test('Checkbox and Radio practice', async({page}) => {


await page.goto('https://letcode.in/radio');

await page.locator('input#yes').check();

await expect(page.locator('input#yes')).toBeChecked();

const isChecked = await page.locator('input#yes').isChecked(); //false

console.log(await page.locator('input#yes').isChecked());



const isNoChecked = await page.locator('input#no').isChecked();
console.log(isNoChecked);


await page.locator('input#no').check();

const isNoCheckedAfter = await page.locator('input#no').isChecked();

console.log(isNoCheckedAfter);


console.log('Is the "No" radio button checked? ', isNoChecked);


await page.waitForTimeout(5000);

// if (isChecked) {
//     console.log('The "Yes" radio button is checked.');

// }else {
//     console.log('The "Yes" radio button is not checked.');
// }


});


test('verify checkbox selection', async({page}) => {

await page.goto('https://letcode.in/radio');

await page.getByLabel('Remember me').uncheck();

await expect(page.getByLabel('Remember me')).not.toBeChecked();

await page.getByLabel('I agree to the ').check();

await expect(page.getByLabel('I agree to the ')).toBeChecked();

console.log(await page.getByLabel('Maybe').isDisabled());

console.log(await page.getByLabel('Maybe').isEnabled());

});




