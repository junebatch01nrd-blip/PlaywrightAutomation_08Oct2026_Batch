import {test, expect} from '@playwright/test';

test('End-to-End OrangeHrm Test ', async ({ page }) => {
  // Navigate to the application
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await expect(page.getByRole('img', { name: 'OrangeHrm' })).toBeVisible();

  // Log in to the application

 await page.getByPlaceholder('Username').fill('Admin');
 await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
 await page.getByRole('button', { name: 'Login' }).click();

 await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

 await page.getByRole('link', { name: 'PIM' }).click();

 await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();

await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');


// 2- Add a new employee

await page.getByRole('button', { name: 'Add' }).click();

await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();

await expect(page.getByText('Employee Full Name')).toBeVisible();

await page.getByRole('textbox', { name: 'First Name' }).fill('Jitesh');
await page.getByPlaceholder('Last Name').fill('Verma');

const employeeId = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('.oxd-input.oxd-input--active');


const employeeIdValue = await employeeId.inputValue();

console.log('Employee ID:', employeeIdValue);

await page.getByRole('button', { name: 'Save' }).click();

//Save successfully to be validate as part ot assignemnt 

await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible({timeout:30000});


//Fill the employee details

await page.getByRole('link', { name: 'PIM' }).click();

await employeeId.fill(employeeIdValue);

await page.getByRole('button', { name: 'Search' }).click();

const newEmployeeRow = page.locator('.oxd-table-card').filter({ hasText: employeeIdValue })

await expect(newEmployeeRow).toBeVisible({timeout:30000});

await newEmployeeRow.click();

await page.locator('.oxd-input-group').filter({has:page.locator('label', { hasText: "Driver's License Number" })})
.locator('.oxd-input.oxd-input--active').fill('DL123456');

await page.locator('.oxd-input-group').filter({has:page.locator('label', { hasText: "License Expiry Date" })})
.getByPlaceholder('yyyy-dd-mm').fill('2026-05-12');

//alternate approach to selelct calendar


const calendar = page.locator('.oxd-input-group').filter({has:page.locator('label', { hasText: "Date of Birth" })})
.getByPlaceholder('yyyy-dd-mm')

await calendar.click();

const calendarDropdown = page.locator('.oxd-date-input-calendar');

await calendarDropdown.waitFor({ state: 'visible', timeout: 15000 });

await calendarDropdown.getByText('2026').click();

await calendarDropdown.getByText('1997').click();

await calendarDropdown.getByText('December').click();

await calendarDropdown.getByText('Jan').click();

await calendarDropdown.getByText('22').click();

await expect(calendar).toHaveValue("1997-22-01")



});