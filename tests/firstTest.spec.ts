import {test,expect} from "@playwright/test"
test("to validate the login functionallity with valid credentials",async({page})=>{
    await page.goto("https://www.saucedemo.com");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce")

    await page.getByRole("button",{name:"Login"}).click();



    let actualvalue =await page.getByText("Products").textContent();
    await expect(actualvalue).toBe("Products");



})

test("To validate the login funcionality with invalid credentails  ",async ({page})=>{
    await page.goto("https://www.saucedemo.com")
    await page.locator("#user-name").fill("locked_out_user");
    await page.locator("input[data-test='password']").fill("secret_sauce")
    await page.locator(".submit-button").click();
    await expect(page.locator("h3[data-test='error']")).toHaveText("Epic sadface: Sorry, this user has been locked out.");
} )

