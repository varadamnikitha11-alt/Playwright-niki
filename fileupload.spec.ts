import test from '@playwright/test'
test ("file upload", async({page})=>{
    await page.goto("https://www.naukri.com/registration/createAccount")
    await page.locator("//h2[contains(text(),'experienced')]").click()
   // await page.locator('//h2[text()="I\'m experienced"]').click();
    await page.locator("//input[@type='file']").first().setInputFiles("Data/PW-W4-Alert-Frame.pdf")
    await page.waitForTimeout(3000)

})
test.only ("file uplaod by event listener", async({page})=>{

    await page.goto("https://www.naukri.com/registration/createAccount")

    //create promise
    const fileupload = page.waitForEvent('filechooser')
    //action
    await page.locator("//h2[contains(text(),'experienced')]").click()
    await page.getByText("Upload Resume").click()
    //await page.locator("//input[@type='file']").first().click()
    //resolve promsie
    const uploaddfile = await fileupload
    await uploaddfile.setFiles("Data/PW-W4-Alert-Frame.pdf")
    await page.waitForTimeout(3000)








})