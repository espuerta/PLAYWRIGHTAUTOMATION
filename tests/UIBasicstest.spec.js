const {test, expect} = require('@playwright/test');


test.only('Browser Context test', async ({browser}) =>
{
    //When you open chrome, automatically the chrome  has - plugins/ cookies infos
    
    //So This method will help you to open a browser fresh(no plugin/cookies infos) or we can call this as Fresh instance
    const context = await browser.newContext();
    //newPage method creates actual page for you to automate, on this page you will hit the url and start the automation
    const page = await context.newPage();
    //to go to a page, here's the method (below)
    await page.goto("http://www.rahulshettyacademy.com//loginpagePractise");
    console.log(await page.title());
    await page.locator('#username').fill('rahulshetty');
    await page.locator("[type='password']").fill('learning');
    await page.locator('#signInBtn').click();
    console.log(await page.locator("[style*='block']").textContent());  //textContent is a method that will simply extract the content text which is present on this locator
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

});







//if you want to wirte a normal automation test without assuming anything, then create a test annotation like this
test('Page Playwright test', async ({page}) =>
{
    await page.goto("https://google.com");
    // get title - assertion
    console.log(await page.title());
    await expect(page).toHaveTitle("Google")

}); 