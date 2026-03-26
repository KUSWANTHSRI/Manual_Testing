import {test,expect} from "@playwright/test"

test("Testing alert box",async ({page})=>{

    await page.goto("https://demo.automationtesting.in/Alerts.html");
    await page.locator('//button[@onclick="alertbox()"]').click();

    page.on("dialog",async(dialog)=>{
        console.log("alert box message ",dialog.message());
        await dialog.accept();


    })
    await page.waitForTimeout(3000);
});



test("Testing confirm box with ok button",async ({page})=>{ 
    await page.goto("https://demo.automationtesting.in/Alerts.html");

    await page.locator('//a[@href="#CancelTab"]').click(); 
    await page.locator('//button[@class="btn btn-primary"]').click();
    page.on("dialog",async(dialog)=>{
        console.log("confirm box message ",dialog.message());
        await dialog.accept();
        console.log( page.locator("//p[@id='demo']").textContent());
    })
    await page.waitForTimeout(3000);

});

test("Testing confirm box with cancel button",async ({page})=>{
    await page.goto("https://demo.automationtesting.in/Alerts.html");   
    await page.locator('//a[@href="#CancelTab"]').click();
    await page.locator('//button[@class="btn btn-primary"]').click();
    page.on("dialog",async(dialog)=>{
        console.log("confirm box message ",dialog.message());
        await dialog.dismiss();
        console.log( page.locator("//p[@id='demo']").textContent());
    })
    await page.waitForTimeout(3000);
});

test("Testing prompt box with ok button",async ({page})=>{  
    await page.goto("https://demo.automationtesting.in/Alerts.html");
    await page.locator('//a[@href="#Textbox"]').click();
    await page.locator('//button[@class="btn btn-info"]').click();  
    page.on("dialog",async(dialog)=>{
        console.log("prompt box message ",dialog.message());
        await dialog.accept("Kuswanth");
        console.log( page.locator("//p[@id='demo1']").textContent());
    })
    await page.waitForTimeout(3000);
}
);  

test("Testing prompt box with cancel button",async ({page})=>{
    await page.goto("https://demo.automationtesting.in/Alerts.html");
    await page.locator('//a[@href="#Textbox"]').click();
    await page.locator('//button[@class="btn btn-info"]').click();
    page.on("dialog",async(dialog)=>{
        console.log("prompt box message ",dialog.message());
        await dialog.dismiss();
        console.log( page.locator("//p[@id='demo1']").textContent());
    })
    await page.waitForTimeout(3000);
});
