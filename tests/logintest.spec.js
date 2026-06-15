 import{test,expext} from '@playwright/test'
 test("login",async({page})=>{
     await page.goto('https://cvcorp.instacks.co/')
     await page.pause()
 })

 import { test, expect } from '@playwright/test';

 test('test', async ({ page }) => {
   await page.goto('https://cvcorp.instacks.co/')
  
   await page.pause()
    await page.locator('//*[@id="topnav"]/div/div/div[1]/a/img[2]').click();
    await page.getByText('Login').click();
    await page.getByRole('textbox', { name: 'Email or Hallticket number' }).click();
    await page.getByRole('textbox', { name: 'Email or Hallticket number' }).click();
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).click();
 });


 import { test, expect } from '@playwright/test';

 test('test', async ({ page }) => {
   await page.goto("https://cvcorp.instacks.co/")
   await page.pause()

 });


 import { test, expect } from '@playwright/test';

 test('test', async ({ page }) => {
   await page.goto ("https://cvcorp.instacks.co/")
   await page.pause()
   await page.getByRole('link', { name: 'Courses', exact: true }).click();
   await page.getByRole('link', { name: 'Code' }).click();
   await page.getByRole('link', { name: 'Practice' }).click();
   await page.getByRole('link', { name: 'Code' }).click();
   await page.getByRole('combobox').selectOption('1002');
   await page.locator('.ace_content').first().click();
   await page.getByRole('textbox').first().fill('print("hello world\n\n');
   await page.getByRole('button', { name: ' Run Code' }).click();
   await page.getByRole('link', { name: 'Practice' }).click();
   await page.getByRole('link', { name: 'LSRW' }).click();
   await page.getByRole('link', { name: 'Blogs' }).click();
   await page.getByRole('link', { name: 'Assessments', exact: true }).click();
   await page.getByText('Login').click();
   await page.getByRole('textbox', { name: 'Email or Hallticket number' }).fill("rajubegari108@gmail.com");
   await page.getByRole('textbox', { name: 'Password' }).fill("Welcome@1234");
   await page.getByText('Show Password').click();
 await page.getByRole('button', { name: 'Sign in' }).click();
 });