const{ Builder , By } = require("selenium-webdriver");
(async function test() {
    let driver = await new Builder()
    .forBrowser("chrome")
    .build();
    await driver.get("https://slapwoods.com/");
    await driver.sleep(3000);
    await driver.findElement(By.xpath("//img[@src='https://slapwoods.com/wp-content/themes/slapwoods/assets/images/account.svg']")).click();
    let Register = await driver.findElement(By.xpath("//a[normalize-space()='Register Now']"));
    await driver.executeScript("arguments[0].scrollIntoView({block: 'center'})", Register);
    await driver.executeScript("arguments[0].click()", Register);
    //await driver.findElement(By.xpath("//a[normalize-space()='Register Now']")).click();
    await driver.sleep(4000);
    await driver.manage().wind
    
    ow().maximize();
    await driver.findElement(By.xpath("//input[@id='reg_fullname']"))
    .sendKeys("Test User");
    await driver.findElement(By.xpath("//input[@id='reg_email']"))
    .sendKeys("shikha@plaxonic.com");
    await driver.findElement(By.xpath("//input[@id='reg_password']"))
    .sendKeys("Test@123");
    await driver.findElement(By.xpath("//input[@id='reg_confirm_password']"))
    .sendKeys("Test@123");
    await driver.findElement(By.xpath("//button[@name='register']"))
    .click();
})();
