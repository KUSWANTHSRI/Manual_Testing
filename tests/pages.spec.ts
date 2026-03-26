import { BrowserContext,expect,test,Page } from "@playwright/test";


test("Handling windows and tabs",async ({browser})=>{

    const context:BrowserContext =await browser.newContext();
    const page: Page=await context.newPage();

    await page.goto("https://demo.automationtesting.in/Windows.html");
    const parentpage=page.url();
    console.log(parentpage);

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.click('button:has-text("click")')

    ]);

    await newPage.waitForLoadState();
    console.log(newPage.url())

    await newPage.locator("//a[@class='selenium-button selenium-webdriver text-uppercase fw-bold']").click()
    await page.waitForTimeout(3000) 
    await page.bringToFront();
    await page.locator('//a[@href="#Seperate"]').click();
    await page.waitForTimeout(3000)



})




test("Handling Multiple windows ",async ({browser})=>{

    const context:BrowserContext =await browser.newContext();
    const page: Page=await context.newPage();
    await page.goto("https://demo.automationtesting.in/Windows.html");
    await page.locator("//a[@href='#Multiple']").click();
    const parentpage=page.url();
    console.log(parentpage);
    const newpage:any[]=[];

    context.on("page",async(page)=>{
        newpage.push(page);
        await page.waitForLoadState();
        console.log("New page opened: "+page.url());
    });



    await page.click("//button[@onclick='multiwindow()']");

    await page.waitForTimeout(3000);
    const allpages=await context.pages();
    console.log("Total pages opened: "+allpages.length);

    let indexpage=page;
    for(let currentpage of allpages){
        console.log("current page title: "+await currentpage.title());
        if(await currentpage.title()==="Index"){
            indexpage=currentpage;
            break;
        }

    }

    await indexpage.bringToFront();
    await indexpage.locator("//input[@id='email']").fill("kuswanth@gmail.com");  
    await indexpage.waitForTimeout(3000);
    await indexpage.close();
    await page.bringToFront();
    await page.waitForTimeout(3000);
     

});
