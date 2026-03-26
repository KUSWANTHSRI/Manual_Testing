import {test,expect} from "@playwright/test";

test("To Validate the From input field ",async({page})=>{

    await page.goto("https://www.easemytrip.com/railways/");
    await page.getByPlaceholder("Choose Source station").fill("bvrm");
    await page.locator('//div[text()="Bhimavaram Jn(BVRM)"]').click();
    let actualvalue = await page.getByPlaceholder("Choose Source station").inputValue();
    await expect(actualvalue).toBe("Bhimavaram Jn (BVRM)");
})

test("To Validate the To input field ",async({page})=>{

    await page.goto("https://www.easemytrip.com/railways/");
    await page.getByPlaceholder("Choose destination station").fill("kjm");
    await page.locator('//div[text()="KR Puram Bangalore(KJM)"]').click();
    let actualvalue = await page.getByPlaceholder("Choose destination station").inputValue();
    await expect(actualvalue).toBe("KR Puram Bangalore (KJM)");
});

test("To validate the data selection ",async({page})=>{

    await page.goto("https://www.easemytrip.com/railways/");
    await page.locator('//span[@id="todayDayName"]').click();
    let actualvalue = await page.locator('//span[@id="todayDateName"]').textContent();
    console.log(actualvalue);
    let currentDate = (new Date().getDate()).toString();
    console.log(currentDate);
    await expect(actualvalue).toBe(currentDate);
});

test("To validte the tomorrow date selection ",async({page})=>{

    await page.goto("https://www.easemytrip.com/railways/");    
    await page.locator('//span[@id="NextDateName"]').click();
    let actualvalue = await page.locator('//span[@id="NextDateName"]').textContent();
    let tomorrowDate = (new Date().getDate() + 1).toString();
    console.log(actualvalue);
    console.log(tomorrowDate);
    await expect(actualvalue).toBe(tomorrowDate);
});

test("To validate the search without filling source and destination ",async({page})=>{

    await page.goto("https://www.easemytrip.com/railways/");    
    await page.getByRole('button', { name: 'Search' }).click();
    await page.waitForLoadState();
    let actualvalue = await page.locator('//span[text()="Filter By"]').isVisible();
    await expect(actualvalue).toBeFalsy();
});

test("To validate the search with out filling destination ",async({page})=>{

    await page.goto("https://www.easemytrip.com/railways/");    
    await page.getByPlaceholder("Choose Source station").fill("bvrm");
    await page.locator('//div[text()="Bhimavaram Jn(BVRM)"]').click();
    await page.getByRole('button', { name: 'Search' }).click();
    let actualvalue = await page.locator("//div[text()='Please choose destination station']").isVisible();
    await expect(actualvalue).toBeTruthy();

});

test("To validate the search with out filling source ",async({page})=>{

    await page.goto("https://www.easemytrip.com/railways/");    
    await page.getByPlaceholder("Choose destination station").fill("kjm");
    await page.locator('//div[text()="KR Puram Bangalore(KJM)"]').click();
    await page.getByRole('button', { name: 'Search' }).click();
    let actualvalue = await page.locator("//div[text()='Please choose source station']").isVisible();
    await expect(actualvalue).toBeTruthy();
});

test("To validate the search with filling source and destination ",async({page})=>{

    await page.goto("https://www.easemytrip.com/railways/");
    await page.getByPlaceholder("Choose Source station").fill("bvrm");
    await page.locator('//div[text()="Bhimavaram Jn(BVRM)"]').click();
    await page.getByPlaceholder("Choose destination station").fill("kjm");
    await page.locator('//div[text()="KR Puram Bangalore(KJM)"]').click();
    await page.locator('//span[@id="todayDayName"]').click();
    
    await page.getByRole('button', { name: 'Search' }).click();
    await page.waitForTimeout(5000);
    let actualvalue = await page.locator("//span[text()='Filter By']").isVisible();
    console.log(actualvalue);
    await expect(actualvalue).toBeTruthy();
});

test("To validate the search with filling source and destination and selection of one month after date ",async ({page})=>{
    await page.goto("https://www.easemytrip.com/railways/");
    await page.getByPlaceholder("Choose Source station").fill("bvrm");
    await page.locator("//div[text()='Bhimavaram Jn(BVRM)']").click();
    await page.getByPlaceholder("Choose destination station").fill("kjm");
    await page.locator("//div[text()='KR Puram Bangalore(KJM)']").click();
    // await page.locator("//input[@class='input_city inp_dte hasDatepicker']").click();
    await page.getByRole('textbox', { name: 'Departure Date' }).click();
    await page.locator("//td[@data-month='3' ]/a[text()='25']").click();
    await page.getByRole('button', { name: 'Search' }).click();
    await page.waitForTimeout(5000);
    let actualvalue = await page.locator("//span[text()='Filter By']").isVisible();
    console.log(actualvalue);
    await expect(actualvalue).toBeTruthy();
});




