import {test, expect} from '@playwright/test';


//Hoe to handle file upload and Download in playwright
test('Handle file upload with input tag', async ({page}) => {

await page.goto('https://letcode.in/file');

await page.setInputFiles('input[type="file"]', "C:/Users/Admin/Downloads/sample.pdf");
//await page.locator('button:has-text("Upload")').setInputFiles('tests/UploadsAndDownloads.spec.ts');

await expect(page.getByText('sample.pdf')).toBeVisible();


});

test('Handle file upload without input tag', async ({page}) => {

await page.goto('https://trace.playwright.dev/');


const [fileChooser] = await Promise.all([

page.waitForEvent('filechooser'),
await page.getByRole('button', {name: 'Select file'}).click()

]);

await fileChooser.setFiles("C:/Users/Admin/Downloads/trace.zip");

await expect(page.getByText('HandleAlert.spec.ts:47 › Modern Alert')).toBeVisible();

await page.waitForTimeout(3000);


});


test('Upload multiple files', async ({page}) => {

await page.goto('https://letcode.in/file');

await page.setInputFiles('input[type="file"]', 
    ["C:/Users/Admin/Downloads/sample.pdf", 
    "C:/Users/Admin/Downloads/sample1.pdf",
    "C:/Users/Admin/Downloads/sample2.pdf"
]);

await expect(page.getByText('sample.pdf')).toBeVisible();


});


test.only('File Download', async ({page}) => {

await page.goto('https://letcode.in/file');


const [download] = await Promise.all([

page.waitForEvent('download'),   //pending//reject//fullfill
await page.getByRole('link', {name: 'Download Excel'}).click()

]);

await download.saveAs('.uploads/excel-download.xlsx');

await page.waitForTimeout(3000);

});







