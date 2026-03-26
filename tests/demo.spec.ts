import  {test,expect} from '@playwright/test';
import {LoginPOM} from '../Pages/login';

let loginpage:LoginPOM;

test.beforeEach(async({page})=>{
    await page.goto("https://www.saucedemo.com/");
     loginpage= new LoginPOM(page);
});


test.afterEach(async({page})=>{
    await page.close();
}
);

test.beforeAll(async()=>{
    console.log("This will execute before all the test cases");
});

test.afterAll(async()=>{
    console.log("This will execute after all the test cases");
}); 

test.afterEach(async()=>{
    console.log("This will execute after each test case");
});
test("To validate Login page with valid credentials",async({page})=>{   
    await loginpage.PerformLOginAction("standard_user","secret_sauce");
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

});


test("To validate Login page with invalid credentials",async({page})=>{
    await loginpage.PerformLOginAction("standard_user","secret_sauce123");
    await expect(page.locator("[data-test='error']")).toBeVisible();
    await expect(page.locator("[data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service");
});

/*
// annotations* @test {test} - This annotation is used to define a test case in Playwright. It allows you to specify the test name and the test function that contains the test logic.
* @expect {expect} - This annotation is used to make assertions in Playwright tests. It allows you to verify that certain conditions are met, such as checking if an element is visible or if a URL is correct.
* @beforeEach {test.beforeEach} - This annotation is used to define a function that will be executed before each test case. It is commonly used for setup tasks, such as navigating to a specific page or initializing variables.
* @afterEach {test.afterEach} - This annotation is used to define a function that will be executed after each test case. It is commonly used for cleanup tasks, such as closing the browser or resetting data.
* @beforeAll {test.beforeAll} - This annotation is used to define a function that will be executed once before all the test

*/
// test.only("To validate login page with perormace glitch user",async({page})=>{
//     await loginpage.PerformLOginAction("performance_glitch_user","secret_sauce");
//     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
// });

//test.only () - This annotation is used to specify that only a particular test case should be executed. When you use test.only(), only the test case marked with this annotation will run, while all other test cases will be skipped. This is useful for focusing on a specific test case during development or debugging.    
//test.skip() - This annotation is used to specify that a particular test case should be skipped and not executed. When you use test.skip(), the test case marked with this annotation will be ignored during test execution, and it will not run. This is useful for temporarily disabling a test case that may be causing issues or is not relevant at the moment.
//test.fail() - This annotation is used to specify that a particular test case is expected to fail. When you use test.fail(), the test case marked with this annotation will be executed, but it will be considered a failure if it does not throw an error or if it does not meet the expected conditions. This is useful for documenting known issues or for testing scenarios that are expected to fail. 
//test.fixme() - This annotation is used to mark a test case as "fixme," indicating that it is known to be broken or needs attention. When you use test.fixme(), the test case marked with this annotation will be executed, but it will be considered a failure if it does not throw an error or if it does not meet the expected conditions. This is useful for tracking and prioritizing issues that need to be addressed in the future. 
//test.describe() - This annotation is used to group related test cases together. It allows you to organize your tests into logical sections and provides a way to run specific groups of tests. When you use test.describe(), you can define a block of test cases that belong to the same category or functionality, making it easier to manage and execute tests based on specific criteria. 
//test.focus() - This annotation is used to specify that a particular test case should be focused on and executed exclusively. When you use test.focus(), only the test case marked with this annotation will run, while all other test cases will be skipped. This is useful for isolating and debugging a specific test case without running the entire test suite.
//test.slow() - This annotation is used to mark a test case as "slow," indicating that it may take longer to execute than other test cases. When you use test.slow(), the test case marked with this annotation will be executed, but it will be considered a failure if it takes longer than a specified timeout threshold. This is useful for identifying and managing tests that may have performance issues or require additional time to complete. 

test.skip("To validate login page with locked out user",async({page})=>{
    await loginpage.PerformLOginAction("locked_out_user","secret_sauce");
    await expect(page.locator("[data-test='error']")).toBeVisible();
    await expect(page.locator("[data-test='error']")).toHaveText("Epic sadface: Sorry, this user has been locked out.");
});

test.fail("To validate login page with problem user",async({page})=>{
    await loginpage.PerformLOginAction("problem_user","secret_sauce");
    await expect(page).toHaveURL("https://www.saucedemo.com");
});

test.fixme("To validate login page with performance glitch user",async({page})=>{
    await loginpage.PerformLOginAction("performance_glitch_user","secret_sauce");
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
});

test.describe("Login Page Test Suite",()=>{
    test("To validate login page with valid credentials",async({page})=>{   
        await loginpage.PerformLOginAction("standard_user","secret_sauce");
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    }); 
});

test("To validate login page with perform glitch user",async({page})=>{
    test.slow();
    await loginpage.PerformLOginAction("performance_glitch_user","secret_sauce");
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
});

