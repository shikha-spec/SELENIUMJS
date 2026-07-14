const { Builder, By } = require('selenium-webdriver');
(async function test() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        await driver.get('https://slapwoods.com/');
        await driver.sleep(2000);
        let parentWindow = await driver.getWindowHandle();
        let Findastore = await driver.findElement(By.xpath("//img[@alt='slapwoods stores']"));
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'})", Findastore);
        await driver.executeScript("arguments[0].click()", Findastore);
        await driver.sleep(5000);
        await driver.navigate().back();
        await driver.manage().window().maximize();
        await driver.sleep(2000);
        let viewall = await driver.findElement(By.xpath("//a[@class='cat-button-view m-auto']//img[@alt='slapwoods']"));
         await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", viewall);
         await driver.sleep(5000);
         await driver.executeScript("arguments[0].click();", viewall);
         await driver.sleep(2000);
         await driver.navigate().back();
         //await driver.refresh();
         await driver.manage().window().maximize();
        await driver.sleep(5000);
        let subscribe = await driver.findElement(By.xpath("//a[@type='button']//img[@class='img-fluid']"));
         await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", subscribe);
          await driver.executeScript("arguments[0].click();", subscribe);
         let emailfield = await driver.findElement(By.xpath("//input[@id='email']"));
         await emailfield.sendKeys("Test@gmail.com");
         await driver.sleep(5000);
        // await driver.findElement(By.xpath(""))

} finally {

        await driver.quit();
    }

})();


    
