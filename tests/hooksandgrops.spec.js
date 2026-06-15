import { test, expect } from '@playwright/test'
test.afterAll(async({page})=>{
    await page.close()
})
test.beforeEach(async ({ page }) => {
    await page.goto('https://cvcorp.instacks.co/login')
    await page.getByRole('textbox', { name: 'Email or Hallticket number' }).click();
    await page.getByRole('textbox', { name: 'Email or Hallticket number' }).fill('rajubegari108@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Password' }).fill('W');
    await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Password' }).fill('Welcome@123');
    await page.getByText('Show Password').click();
    await page.getByRole('button', { name: 'Sign in' }).click();
})

test("home", async ({ page }) => {
    // await page.goto('https://cvcorp.instacks.co/login')
    // await page.getByRole('textbox', { name: 'Email or Hallticket number' }).click();
    // await page.getByRole('textbox', { name: 'Email or Hallticket number' }).fill('rajubegari108@gmail.com');
    // await page.getByRole('textbox', { name: 'Password' }).click();
    // await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
    // await page.getByRole('textbox', { name: 'Password' }).fill('W');
    // await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
    // await page.getByRole('textbox', { name: 'Password' }).fill('Welcome@123');
    // await page.getByText('Show Password').click();
    // await page.getByRole('button', { name: 'Sign in' }).click();
    await page.getByRole('link', { name: 'Open' }).first().click();
    await page.getByText('Attempt').first().click();
    await page.getByRole('button', { name: 'Start Assessment' }).click();
    await page.getByRole('checkbox', { name: ' I have read and understood' }).check();
    await page.getByRole('button', { name: 'Continue' }).click();
    
})