import {test , expect} from '@playwright/test'
import { LoginPage } from '../pages/loginPage'; 
import testData from '../testData/testData.json';
import { ExcelUtils } from '../utility/Excelutils';



test('valid login', async({page})=>{

  const loginPage = new LoginPage(page) 

  const userData = ExcelUtils.getData('.testData/credentials.xlsx', 'credentials', 0);
  
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
  await loginPage.login(userData.username , userData.password);

  await expect(loginPage.dashboardHeading).toBeVisible();


});


test('In-valid login', async({page})=>{

  const loginPage = new LoginPage(page) 
  
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
  await loginPage.login(testData.username, testData.password);

  await expect(loginPage.dashboardHeading).toBeVisible();


});