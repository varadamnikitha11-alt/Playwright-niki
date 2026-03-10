import test from '@playwright/test'
test.only("prompt alert", async ({ page }) => {
    await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_prompt")

  page.on('dialog', alerttype => {
    const type = alerttype.type();
    console.log(type)

    const msg = alerttype.message();
    console.log(msg);
     alerttype.accept("Nikitha");
      });

  await page.frameLocator("#iframeResult")?.getByRole('button',{name:'Try it'}).click()
  await page.waitForTimeout(3000)
  
})