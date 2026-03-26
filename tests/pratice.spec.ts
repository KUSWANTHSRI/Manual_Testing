import {test,expect} from "@playwright/test"


test("gi this mic testing ", async({page})=>{

  await  page.goto("https://demo.automationtesting.in/Register.html")

  await page.locator('//input[@ng-model="FirstName"]').click()
  await page.locator('//input[@ng-model="FirstName"]').fill("kush ")

  




});

