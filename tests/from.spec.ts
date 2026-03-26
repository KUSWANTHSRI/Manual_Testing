import {test,expect} from "@playwright/test"

test("Test Register Page",async ({page})=>{
    await page.goto("https://demo.automationtesting.in/Register.html")

    await page.getByPlaceholder("First Name").fill("Robot")

    await page.getByPlaceholder("Last Name").fill("Automation")

    await page.locator("textarea[ng-model='Adress']").fill("123 Main Street");

    await page.locator("input[type='email']").fill("kuswanth@gmail.com")

    await page.locator("input[type='tel']").fill("1234567890");

    //await page.locator("input[value='Male']").check()   //static 

    const totalGenders= await page.locator("input[name='radiooptions']");
    console.log(totalGenders)
    console.log("Total  Genders "+await totalGenders.count());

    for(let i=0;i<await totalGenders.count();i++){
        const rowValue= totalGenders.nth(i);
        const genderValue=await rowValue.getAttribute("value");
        console.log(genderValue)
        console.log("Gender Value :"+genderValue);
        if(genderValue==="FeMale"){
            await rowValue.check();
            break;
        }
    }


    const totalhobbies = await page.locator("input[type='checkbox']");

    console.log("Total Hobbies: "+await totalhobbies.count());

    for(let  i=0;i<await totalhobbies.count(); i++){
        const rowValue=totalhobbies.nth(i);
        const hobbyvalue =await rowValue.getAttribute("value");
        console.log("Hobby Value "+hobbyvalue);
        if(hobbyvalue=="Cricket" || hobbyvalue ==="Hockey")
        {
            await rowValue.check();
            continue;
        }
    }




    await page.locator("#msdd").click();
    await page.locator(".ui-corner-all").nth(1).click();


    await page.locator("#msdd").click();
    const totalLanguages= await page.locator(".ui-corner-all").locator("a");
    for(let i=0;i<await totalLanguages.count();i++){
        const rowValue= totalLanguages.nth(i);
        if(await rowValue.textContent()==="English"){
            await rowValue.click();
            continue;
        }
    }


    await page.locator("span[role='combobox']").click();

const searchBox = page.locator("input[type='search']");
await searchBox.fill("India");

// Wait for dropdown option and click
const option = page.locator("li", { hasText: "India" }).first();
await option.waitFor({ state: "visible" });
await option.click();

    // const  fileupload= page.locator("#imagesrc");
    // await fileupload.setInputFiles("C:/Users/Administrator/Desktop/Playwright/Downloads/download (1).jpg");

    await page.waitForTimeout(5000);


})