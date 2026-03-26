import {test,expect} from '@playwright/test'

test('Mouse Drag N Drop ',async ({page})=>{
    await page.goto("https://demo.automationtesting.in/Static.html")

    const slogo=await page.locator("//img[@id='angular']");
    const demologo=await page.locator("//img[@id='mongo']")
    const sellogo=await page.locator("//img[@id='node']")

    const destination =await page.locator('#droparea');

    await slogo.dragTo(destination)
    await page.waitForTimeout(3000)
    await demologo.dragTo(destination)
    await page.waitForTimeout(3000);
    await sellogo.dragTo(destination);
    await page.waitForTimeout(3000)

})