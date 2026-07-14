const { Builder, By } = require("selenium-webdriver");

(async function test() {
    let driver = await new Builder()
        .forBrowser("chrome")
        .build();

    try {
        await driver.get("https://slapwoods.com/");
        await driver.sleep(3000);
        await driver.findElement(By.id("menu-header-menu")).click();
        await driver.sleep(4000);
        await driver.findElement(By.id("menu-header-menu")).click();
        await driver.sleep(3000);
        await driver.navigate().back();
        await driver.sleep(3000);
        await driver.findElement(By.id("menu-icon")).click();
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await driver.quit();
    }
})();