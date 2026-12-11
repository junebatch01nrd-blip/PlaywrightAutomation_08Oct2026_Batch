import {test , expect} from '@playwright/test';

//Handle Alerts-

/*What is Alerts

An alert is a popup  that displays a message to user

Types of Alerts--

1. Simple Alert: It displays a message and an OK button. 
    The user can only click the OK button to dismiss the alert.
2. Confirmation Alert: It displays a message with OK and Cancel buttons.
3. Prompt Alert: It displays a message with a text input field and OK and Cancel buttons. 
    The user can enter a value in the input field before clicking OK or Cancel.
4. modern alert: It is a custom alert that is created using HTML, CSS, and JavaScript.


Dialog Action--

dialog.accept() - Accepts the dialog (clicks the OK button).
dialog.dismiss() - Dismisses the dialog (clicks the Cancel button).
dialog.type()-     get the type of dialog box
dialog.message()--  Get the message text from the dialog box


*/


test('Handle simple Alerts', async ({page}) => {

await page.goto('https://letcode.in/alert');


 page.on('dialog', async dialog => {
    console.log(dialog.type());
    console.log(dialog.message());
    await dialog.accept();
});

await page.getByRole('button', {name: 'Simple Alert'}).click();

await page.waitForTimeout(3000);

// const dialog = await page.waitForEvent('dialog');
// await dialog.accept();


});

test('confirm alert', async ({page}) => {

    await page.goto('https://letcode.in/alert');    


 page.on('dialog', async dialog => {
    console.log(dialog.type());
    console.log(dialog.message());
    await dialog.dismiss();
});

await page.getByRole('button', {name: 'Confirm Alert'}).click();

});


test('prompt alert', async ({page}) => {

    await page.goto('https://letcode.in/alert');

 page.on('dialog', async dialog => {
    console.log(dialog.type());
    console.log(dialog.message());
    await dialog.accept('Playwright Alert');
});


// await page.locator("//[@id='prompt']/input/div/").click();

await page.locator("#prompt").click();

await page.waitForTimeout(3000);

});


test('modern alert', async ({page}) => {

    await page.goto('https://letcode.in/alert');


    await page.getByRole('button', {name: 'Modern Alert'}).click();

    console.log(await page.locator('.modal-content').textContent())

    await page.locator(".modal-close").click();

    await page.waitForTimeout(3000);



});





