const{ Builder , By } = require("selenium-webdriver");
(async function test() {
    let driver = await new Builder()
    .forBrowser("chrome")
    .build();
    await driver.get("https://slapwoods.com/");
    await driver.sleep(3000);
    await driver.findElement(By.xpath("//img[@src='https://slapwoods.com/wp-content/themes/slapwoods/assets/images/account.svg']")).click();
    await driver.sleep(3000);
    await driver.manage().window().maximize();
    await driver.findElement(By.xpath("//input[@id='username']"))
    .sendKeys("gofuvemmaudo-3568@yopmail.com");
    await driver.findElement(By.xpath("//input[@id='password']"))
    .sendKeys("s@123456789101112V");
    let loginbutton = await driver.findElement(
        By.xpath("//button[@name='login']")
    );
    await driver.executeScript(
        "arguments[0].scrollIntoView({block:'center'});",
        loginbutton
    );
    
    await driver.actions({ bridge: true })
        .move({ origin: loginbutton })
        .perform();

await driver.sleep(3000);
   // let Login = await driver.findElement(By.xpath("//button[@name='login']"));
       // await driver.executeScript("arguments[0].scrollIntoView({block: 'center'})", Login);

        //await driver.executeScript("arguments[0].click()", Login);
   // await driver.findElement(By.xpath("//button[@name='login']")).click();
   // await driver.sendKeys(By.xpath("//input[@id='password']"), "testpassword");
    await driver.sleep(6000);
    await driver.quit();

})();