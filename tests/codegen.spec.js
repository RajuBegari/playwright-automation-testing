// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3Dapple%26oq%3Dapple%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOdIBCDE0MTZqMGoyqAIAsAIB%26sourceid%3Dchrome%26ie%3DUTF-8%26sei%3D2cK-acSDB9GGvr0PmNKekAo&q=EgRnrMrpGNmF-80GIjB_6ZOw5qG1HsaRO8QR2mmv3CJC3ZtPaMjEMlefmyd6Yk40t4JbVv68MVT4AzADwwwyAVJaAUM');
// //   await page.frameLocator('iframe[name="a-26whqs6q3xke"]') .getByRole('checkbox', { name: "I'm not a robot" }) .click(); =>>>>>>>>>>>>>>>> cloick erroe 
//   await page.locator('iframe[name="c-26whqs6q3xke"]').contentFrame().locator('[id="0"]').click();
//   await page.locator('iframe[name="c-26whqs6q3xke"]').contentFrame().locator('[id="1"]').click();
//   await page.locator('iframe[name="c-26whqs6q3xke"]').contentFrame().locator('[id="6"]').click();
//   await page.locator('iframe[name="c-26whqs6q3xke"]').contentFrame().getByRole('button', { name: 'Verify' }).click();
//   await page.getByRole('link', { name: 'Apple - Official Site Apple' }).click();
//   await page.getByLabel('Apple', { exact: true }).click();
//   await page.getByRole('link', { name: 'Learn more, iPhone' }).click();
//   await page.getByText('Explore the line-up. Compare').click();
//   await page.getByRole('button', { name: 'Read more about Ways to Buy' }).click();
//   await page.locator('#acmi-modal').getByText('Ways to Buy Payments made easy. No matter how you like to buy, we have an').click();
//   await page.getByRole('button', { name: 'Close ways to buy' }).click();
//   await page.goto('https://www.apple.com/in/store?afid=p240%7Cgo~cmp-11116556120~adg-109516736379~ad-799103666860_kwd-10778630~dev-c~ext-~prd-~mca-~nt-search&cid=aos-in-kwgo-txt-brand-brand--');
//   const page1Promise = page.waitForEvent('popup');
//   await page.getByRole('link', { name: 'Connect with a Specialist (' }).click();
//   const page1 = await page1Promise;
//   await page1.goto('https://contactretail.apple.com/Help');
// });

// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3Ddummy%2Blogin%2Bpage%26oq%3Ddummy%2Blogin%2Bpage%2B%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOdIBCDUwMTdqMGoyqAIAsAIB%26sourceid%3Dchrome%26ie%3DUTF-8%26sei%3DyMS-aarXBIL21e8P0LyboQ4&q=EgRnrMrpGMiJ-80GIjB0Y6fqaFg0w0feguiV5A4wu6l5k2Uri8qx2J6V7SnZsP4RHzld9UnHtq1QtocV56syAVJaAUM');
//   await page.locator('iframe[name="a-9zn38gf14clo"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
//   await page.locator('iframe[name="c-9zn38gf14clo"]').contentFrame().locator('[id="1"]').click();
//   await page.locator('iframe[name="c-9zn38gf14clo"]').contentFrame().locator('[id="8"]').click();
//   await page.locator('iframe[name="c-9zn38gf14clo"]').contentFrame().locator('[id="6"]').click();
//   await page.locator('iframe[name="c-9zn38gf14clo"]').contentFrame().getByRole('button', { name: 'Verify' }).click();
//   await page.getByRole('link', { name: 'Test Login Practice Test' }).click();
//   await page.getByRole('textbox', { name: 'Username' }).click();
//   await page.getByRole('textbox', { name: 'Username' }).fill('student');
//   await page.getByRole('textbox', { name: 'Username' }).press('Tab');
//   await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
//   await page.getByRole('textbox', { name: 'Password' }).fill('P');
//   await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
//   await page.getByRole('textbox', { name: 'Password' }).fill('Password');
//   await page.getByRole('button', { name: 'Submit' }).click();
// });