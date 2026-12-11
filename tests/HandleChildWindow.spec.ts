import {test, expect} from '@playwright/test';

test("handle child window", async({page, context}) => {



    await page.goto("https://letcode.in/windows");

    console.log(await page.url());
    

 const [newPage] = await Promise.all([
    context.waitForEvent('page'),        //pending //fulfill//reject
    await page.getByRole("button", {name: "Open Home Page"}).click()

 ]); //pass

 await newPage.waitForLoadState();

  console.log(await newPage.url());

  await newPage.getByRole("link", {name: "Contact"}).click();

  await expect(newPage.getByRole("heading", {name: "Koushik Chatterjee"})).toBeVisible();

  await page.bringToFront();

  await newPage.bringToFront();

  await newPage.close();



  /* Example for multiple tab

  const [viewApplicationPage] = await Promise.all([

    context.waitForEvent('page'),   

    await page.getByRole("link", {name: "View Application"}).click()

  ]);


  await viewApplicationPage.waitForLoadState();

  console.log(await viewApplicationPage.url());


  Alternate way to handle child tab

  const newPagePromise = context.waitForEvent('page'); //pending

  await page.getByRole("button", {name: "Inbox"}).click();

  const inboxPage = await newPagePromise; //fulfill

  inboxPage.waitForLoadState();

  console.log(await inboxPage.url());

  await inboxPage.getByRole("link", {name: "View Application"}).click();

  await inboxPage.waitForLoadState();

*/



});