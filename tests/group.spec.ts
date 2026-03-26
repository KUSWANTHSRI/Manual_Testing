import {test,expect} from "@playwright/test";
import {LoginPOM} from "../Pages/login";

let loginpage:LoginPOM;

test.beforeEach(async({page})=>{
    await page.goto("https://www.saucedemo.com/");
     loginpage= new LoginPOM(page);
});


test.describe("Login Page Test Suite",()=>{
    test("To validate login page with valid credentials",async({page})=>{   
        await loginpage.PerformLOginAction("standard_user","secret_sauce");
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        console.log("This is the first test case");
    }); 
    test("To validate login page with invalid credentials",async({page})=>{
        await loginpage.PerformLOginAction("standard_user","secret_sauce123");
        await expect(page.locator("[data-test='error']")).toBeVisible();
        await expect(page.locator("[data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service");
        console.log("This is the second test case");
     });

     test("To validate login page with problem user",async({page})=>{
        await loginpage.PerformLOginAction("problem_user","secret_sauce");
        // await expect(page).toHaveURL("https://www.saucedemo.com");
        console.log("This is the third test case");
     });

     test("To validate login page with performance glitch user",async({page})=>{
        await loginpage.PerformLOginAction("performance_glitch_user","secret_sauce");
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        console.log("This is the fourth test case");
     });


});