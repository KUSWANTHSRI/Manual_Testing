import { test, expect } from '@playwright/test';

test('Railway search test', async ({ page }) => {
  await page.goto('https://www.easemytrip.com/railways/');

  // FROM
  await page.locator('//input[contains(@placeholder,"Source")]').click();
  await page.locator('//input[contains(@placeholder,"Source")]').fill('bvrm');
 
await page.locator('//div[text()="Bhimavaram Jn(BVRM)"]').click();
  // TO
  await page.locator('//input[contains(@placeholder,"Choose destination station")]').click();
  await page.locator('//input[contains(@placeholder,"Choose destination station")]').fill('kjm');

  await page.locator('//div[text()="KR Puram Bangalore(KJM)"]').waitFor({ state: 'visible' });
  await page.locator('//div[text()="KR Puram Bangalore(KJM)"]').click();

  // Date (optional if needed)
//   await page.locator('//input[@placeholder="Depart Date"]').click();
    // await page.locator('//input[@placeholder="Depart Date"]').fill('2024-07-01');

    await page.locator('//span[@id="todayDayName"]').click(); // Select today's date

  // Search
  await page.getByRole('button', { name: 'Search' }).click();


  await expect(page.locator('//span[text()="Filter By"]')).toBeVisible();

  await page.waitForTimeout(5000); // Wait for search results to load (adjust as needed)
});


test("Search train next date ", async({page})=>{

    await page.goto("https://www.easemytrip.com/railways/")

    // FROM
  await page.locator('//input[contains(@placeholder,"Source")]').click();
  await page.locator('//input[contains(@placeholder,"Source")]').fill('bvrm');
 
await page.locator('//div[text()="Bhimavaram Jn(BVRM)"]').click();
  // TO
  await page.locator('//input[contains(@placeholder,"Choose destination station")]').click();
  await page.locator('//input[contains(@placeholder,"Choose destination station")]').fill('kjm');

  await page.locator('//div[text()="KR Puram Bangalore(KJM)"]').waitFor({ state: 'visible' });
  await page.locator('//div[text()="KR Puram Bangalore(KJM)"]').click();

  // Date (optional if needed)
//   await page.locator('//input[@placeholder="Depart Date"]').click();
    // await page.locator('//input[@placeholder="Depart Date"]').fill('2024-07-01');

    await page.locator('//span[@id="NextDateName"]').click(); // Select today's date

  // Search
  await page.getByRole('button', { name: 'Search' }).click();


  await expect(page.locator('//span[text()="Filter By"]')).toBeVisible();


  await page.waitForTimeout(5000); // Wait for search results to load (adjust as needed)


  await page.locator("//div[text()='Departure Time from ']/parent::div/following-sibling::div/label/input[@data-fil='EarlyMorning']").click();

  await page.waitForTimeout(3000);
    
  await page.locator("//div[text()='Departure Time from ']/parent::div/following-sibling::div/label/input[@data-fil='Morning']").click();

  await page.waitForTimeout(3000);
    await page.locator("//div[text()='Departure Time from ']/parent::div/following-sibling::div/label/input[@data-fil='Afternoon']").click();
await page.waitForTimeout(3000);
   



});




test('Apply filter Using Arrival Time', async ({ page }) => {
  await page.goto('https://www.easemytrip.com/railways/');

  // FROM
  await page.locator('//input[contains(@placeholder,"Source")]').click();
  await page.locator('//input[contains(@placeholder,"Source")]').fill('bvrm');
 
await page.locator('//div[text()="Bhimavaram Jn(BVRM)"]').click();
  // TO
  await page.locator('//input[contains(@placeholder,"Choose destination station")]').click();
  await page.locator('//input[contains(@placeholder,"Choose destination station")]').fill('kjm');

  await page.locator('//div[text()="KR Puram Bangalore(KJM)"]').waitFor({ state: 'visible' });
  await page.locator('//div[text()="KR Puram Bangalore(KJM)"]').click();

  // Date (optional if needed)
//   await page.locator('//input[@placeholder="Depart Date"]').click();
    // await page.locator('//input[@placeholder="Depart Date"]').fill('2024-07-01');

    await page.locator('//span[@id="todayDayName"]').click(); // Select today's date

  // Search
  await page.getByRole('button', { name: 'Search' }).click();


  await page.locator("//div[@class='filtrsec dot-sec']/label/input[@value='12:00AM - 6:00AM']").click();

  await page.waitForTimeout(3000);
    
  await expect(page.locator('//span[text()="Filter By"]')).toBeVisible();

  await page.waitForTimeout(5000); // Wait for search results to load (adjust as needed)
});
