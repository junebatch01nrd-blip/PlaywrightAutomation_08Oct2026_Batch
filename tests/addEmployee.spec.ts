import {test, expect} from "@playwright/test"
import { LoginPage } from "../pages/loginPage";
import { PimPage } from "../pages/PimPage";
import { PageManager } from "../pages/PageManager";
import { Helper } from "../utility/Helper";


test('should add new employee', async({page})=>{

// const loginPage = new LoginPage(page) 
// const pimPage =   new PimPage(page)
 const pm = new PageManager(page);
 const empData= Helper.generateData();

 await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

 await pm.loginPage.login("Admin", "admin123");
 await expect(pm.loginPage.dashboardHeading).toBeVisible();

 const employeedId = await pm.pimPage.addEmployee(empData.firstaName, empData.lastName);
 console.log(employeedId);

 await expect(pm.pimPage.successMessage).toBeVisible({timeout: 30000})

 const newEmployeeRow = await pm.pimPage.searchEmployeeById(employeedId);
 await expect(newEmployeeRow).toBeVisible();
















});