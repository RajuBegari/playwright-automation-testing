// import { test, expect } from '@playwright/test';
// const { chromium } = require('playwright');

// test("name", async () => {
//   const browser = await chromium.launch({
//     headless: false
//   });
//   const context = await browser.newContext();
//   const page = await context.newPage();
//   await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3Ddummy%2Blogin%26oq%3Ddummy%2Blogin%2B%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOdIBCDMyMTBqMGoyqAIAsAIB%26sourceid%3Dchrome%26ie%3DUTF-8%26sei%3Dp8i-aZjrOuiRvr0PwYehYQ&q=EgRnrMrpGKiR-80GIjCrzDBkX-vDTQgBZqDcxmWuzDwkQshYHEH_PKBOoVBvDgpdzb_WrT5C0wzjOFEyA00yAVJaAUM');
//   await page.locator('iframe[name="a-1x8oj0egiy21"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
//   await page.locator('iframe[name="c-1x8oj0egiy21"]').contentFrame().locator('[id="1"]').click();
//   await page.locator('iframe[name="c-1x8oj0egiy21"]').contentFrame().locator('[id="1"]').click();
//   await page.locator('iframe[name="c-1x8oj0egiy21"]').contentFrame().getByRole('button', { name: 'Verify' }).click();
//   await page.locator('iframe[name="c-1x8oj0egiy21"]').contentFrame().locator('[id="6"]').click();
//   await page.locator('iframe[name="c-1x8oj0egiy21"]').contentFrame().locator('[id="1"]').click();
//   await page.locator('iframe[name="c-1x8oj0egiy21"]').contentFrame().getByRole('button', { name: 'Verify' }).click();
//   await page.locator('iframe[name="c-1x8oj0egiy21"]').contentFrame().locator('[id="5"]').click();
//   await page.locator('iframe[name="c-1x8oj0egiy21"]').contentFrame().getByRole('button', { name: 'Verify' }).click();
//   await page.getByRole('link', { name: 'Test Login Practice Test' }).click();
//   await page.getByRole('textbox', { name: 'Username' }).click();
//   await page.getByRole('textbox', { name: 'Username' }).fill('student ');
//   await page.getByRole('textbox', { name: 'Username' }).press('Tab');
//   await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
//   await page.getByRole('textbox', { name: 'Password' }).fill('P');
//   await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
//   await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
//   await page.getByRole('button', { name: 'Submit' }).click();

//   // ---------------------
//   await context.close();
//   await browser.close();
// });