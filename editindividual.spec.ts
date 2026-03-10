import test, { expect } from '@playwright/test'

test("create lead in salesforce", async({page})=>{
    await page.goto("https://login.salesforce.com/?locale=in")
    await page.getByLabel("Username").fill("dilipkumar.rajendran@testleaf.com" )
    await page.getByLabel("Password").fill("TestLeaf@2025")
    await page.getByRole('button',{name:'Log In'}).click()
    await page.getByText("App Launcher").click()
    await page.getByRole('button',{name:'View All Applications'}).click()
    await page.waitForTimeout(3000)
    await page.getByPlaceholder("Search apps or items...").click()
    await page.getByPlaceholder("Search apps or items...").fill('individuals')
    await page.locator("//mark[text()='Individuals']").first().click()
    await page.getByPlaceholder("Search this list...").click()
    await page.getByPlaceholder("Search this list...").fill('varadam')
    await page.getByPlaceholder("Search this list...").press('Enter')
    //await page.getByRole('button',{name:'Show 2 more actions', exact:true}).click()
    
await page.waitForTimeout(5000)
    await page.locator("//a[@title ='Show 2 more actions']").first().click()
    //await page.locator("//li[@class='oneActionsDropDown']").click()
    //await page.locator("//a[contains(@title,'more actions')]").click();
    //await page.locator("//a[@title='varadam']/ancestor::tr//a[contains(@title,'more actions')]").click();
    //await page.locator("[title='Show 2 more actions']").click();


    await page.locator("//a[@title='Edit']").click()
    await page.getByPlaceholder("Last Name").fill('Nikitha')
    await page.getByRole('button',{name:'Save', exact: true}).click()
}
)



