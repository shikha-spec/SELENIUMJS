const { Builder, By } = require('selenium-webdriver');

(async function test() {
    let driver = await new Builder()
        .forBrowser('chrome')
        .build();

    try {
        await driver.manage().window().maximize();
        await driver.get('https://slapwoods.com/');
        await driver.sleep(3000);

        console.log("Opening category page");

        let viewall = await driver.findElement(
            By.xpath("//a[@class='cat-button-view m-auto']//img[@alt='slapwoods']")
        );
        await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", viewall);
        await driver.sleep(2000);
        await driver.executeScript("arguments[0].click();", viewall);
        await driver.sleep(5000);

        console.log("Opening products page");

        let viewall1 = await driver.findElement(
            By.xpath("//a[@class='cust-viewall-btn']//img[@class='img-fluid']")
        );
        await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", viewall1);
        await driver.sleep(2000);
        await driver.executeScript("arguments[0].click();", viewall1);
        await driver.sleep(5000);

        console.log("Scrolling page");
        for (let i = 0; i < 3; i++) {
            await driver.executeScript("window.scrollBy(0, 300)");
            await driver.sleep(1000);
        }

        console.log("Opening Jersey product");

        let jersey = await driver.findElement(
            By.xpath("//a[contains(@href,'authentic-team-jersey')]")
        );
        await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", jersey);
        await driver.sleep(2000);
        await driver.executeScript("arguments[0].click();", jersey);
        await driver.sleep(4000);

        console.log("Returning to products page");
        await driver.navigate().back();
        await driver.sleep(5000);

        console.log("Opening Classic Booty Shorts");

        let shorts = await driver.findElement(
            By.xpath("//a[contains(@href,'classic-booty-shorts')]")
        );
        await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", shorts);
        await driver.sleep(2000);
        await driver.executeScript("arguments[0].click();", shorts);
        await driver.sleep(4000);

        console.log("Selecting Red color");

        let redColor = await driver.findElement(By.xpath("//li[@title='Red']"));
        await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", redColor);
        await driver.sleep(1000);
        await driver.executeScript("arguments[0].click();", redColor);

        console.log("Selecting size");

        let sizeL = await driver.findElement(By.xpath("//span[normalize-space()='L']"));
        await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", sizeL);
        await driver.sleep(1000);
        await driver.executeScript("arguments[0].click();", sizeL);

        console.log("Increasing quantity");

        let plusBtn = await driver.findElement(By.xpath("//button[normalize-space()='+']"));
        await driver.executeScript("arguments[0].click();", plusBtn);
        await driver.sleep(1000);

        console.log("Adding to cart");

        let addToCart = await driver.findElement(By.xpath("//button[@type='submit']"));
        await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", addToCart);
        await driver.sleep(1000);
        await driver.executeScript("arguments[0].click();", addToCart);
        await driver.sleep(5000);

        await driver.findElement(
            By.xpath("//p[@class='woocommerce-mini-cart__buttons buttons']//a[@class='button wc-forward'][normalize-space()='View cart']")
        ).click();

        let proceedtocheckout = await driver.findElement(
            By.xpath("//div[@class='wc-proceed-to-checkout']//a[2]")
        );
        await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", proceedtocheckout);
        await driver.sleep(1000);
        await driver.executeScript("arguments[0].click();", proceedtocheckout);

        console.log("Logging in");

        await driver.findElement(By.xpath("//a[@class='showlogin']")).click();
        await driver.sleep(2000);
        await driver.findElement(By.xpath("//input[@id='username']")).sendKeys("gofuvemmaudo-3568@yopmail.com");
        await driver.sleep(1000);
        await driver.findElement(By.xpath("//input[@id='password']")).sendKeys("s@123456789101112V");
        await driver.sleep(1000);

        let login = await driver.findElement(By.xpath("//button[@name='login']"));
        await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", login);
        await driver.sleep(1000);
        await driver.executeScript("arguments[0].click();", login);

        await driver.sleep(9000);

        console.log("Filling billing details");

        await driver.findElement(By.xpath("//input[@id='billing_first_name']")).sendKeys("Test");
        await driver.findElement(By.xpath("//input[@id='billing_phone']")).sendKeys("2025555555555");
        await driver.findElement(By.xpath("//input[@id='billing_email']")).sendKeys("testuser@example.com");
        await driver.findElement(By.xpath("//input[@id='billing_city']")).sendKeys("New York");
        await driver.findElement(By.xpath("//input[@id='billing_address_1']")).sendKeys("123 Main St");
        await driver.findElement(By.xpath("//span[@id='select2-billing_state-container']")).sendKeys("New York");
        await driver.findElement(By.xpath("//span[@id='select2-billing_country-container']")).sendKeys("United States");

        // Fixed: target the actual input, not its <label>
        await driver.findElement(By.xpath("//input[@id='billing_postcode']")).sendKeys("10001");
        await driver.findElement(By.xpath("//input[@id='account_password']")).sendKeys("Test@123");

        await driver.sleep(7000);

        console.log("Placing order");

        let placeorder = await driver.findElement(By.xpath("//button[@id='place_order']"));
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'})", placeorder);
        await driver.executeScript("arguments[0].click()", placeorder);

        await driver.sleep(7000);

        console.log("Test completed successfully.");

    } catch (error) {
        console.log("ERROR:", error);
    } finally {
        await driver.quit();
    }
})();