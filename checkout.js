const { Builder, By } = require("selenium-webdriver");
(async function test() {
    let driver = await new Builder()
    .forBrowser("chrome")
    .build();
    try {
        await driver.get("https://slapwoods.com/");
        await driver.sleep(3000);
        let findstore = await driver.findElement(By.xpath("//a[@href='/find-a-store']"));
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'})", findstore);
        await driver.executeScript("arguments[0].click()", findstore);
        await driver.sleep(4000);
        
    }
})