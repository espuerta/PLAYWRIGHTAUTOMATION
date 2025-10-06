const {test, expect} = require('@playwright/test');

//notes: When you open chrome, automatically the chrome  has - plugins/ cookies infos
// - Await is only required if you're performing actual action
// - YOU CAN STORE YOUR LOCATOR IN ONE VARIABLE (Look at line 11)


test.only('Browser Context test', async ({browser}) =>
{

 
    
    const context = await browser.newContext();     //So This method will help you to open a browser fresh(no plugin/cookies infos) or we can call this as Fresh instance
    const page = await context.newPage();     //newPage method creates actual page for you to automate, on this page you will hit the url and start the automation
   
    const userName = page.locator('#username') //this code here, I store the CSS locator to userName variable
    const signIn = page.locator('#signInBtn')
    const cardTitles = page.locator(".card-body a")


    await page.goto("http://www.rahulshettyacademy.com//loginpagePractise");  //to go to a page, here's the method 
    console.log(await page.title());

    await userName.fill('rahulshetty');
    await page.locator("[type='password']").fill('learning');
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());  //textContent is a method that will simply extract the content text which is present on this locator
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();
    
    console.log (await cardTitles.first().textContent());
    // console.log (await cardTitles.nth(1).textContent());
 
    const allTitles = await  await cardTitles.allTextContents();
    console.log(allTitles);





});







//if you want to wirte a normal automation test without assuming anything, then create a test annotation like this
test('Page Playwright test', async ({page}) =>
{
    await page.goto("https://google.com");
    // get title - assertion
    console.log(await page.title());
    await expect(page).toHaveTitle("Google")

}); 