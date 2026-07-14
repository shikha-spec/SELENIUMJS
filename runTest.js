const { Builder, By } = require('selenium-webdriver');
const { generateHTMLReport } = require('./report');

let report = [];

function addResult(testCase, status, remarks, executionTime = '-') {
  report.push({
    TestCase: testCase,
    Status: status,
    ExecutionTime: executionTime,
    Remarks: remarks,
  });
}

(async () => {
  let driver = await new Builder().forBrowser('chrome').build();

  try {
    await driver.manage().window().maximize();

  
    let t0 = Date.now();
    await driver.get('https://slapwoods.com/');
    await driver.sleep(3000);
    addResult('Homepage', 'PASS', 'Homepage loaded successfully', `${Date.now() - t0}ms`);

  
    try {
      t0 = Date.now();
      console.log('Opening category page');
      let viewall = await driver.findElement(
        By.xpath("//a[@class='cat-button-view m-auto']//img[@alt='slapwoods']")
      );
      await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", viewall);
      await driver.sleep(2000);
      await driver.executeScript('arguments[0].click();', viewall);
      await driver.sleep(5000);
      addResult('Open category page', 'PASS', 'Category page opened', `${Date.now() - t0}ms`);
    } catch (err) {
      addResult('Open category page', 'FAIL', err.message, `${Date.now() - t0}ms`);
      throw err;
    }

    
    try {
      t0 = Date.now();
      console.log('Opening products page');
      let viewall1 = await driver.findElement(
        By.xpath("//a[@class='cust-viewall-btn']//img[@class='img-fluid']")
      );
      await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", viewall1);
      await driver.sleep(2000);
      await driver.executeScript('arguments[0].click();', viewall1);
      await driver.sleep(5000);
      addResult('Open products page', 'PASS', 'Products page opened', `${Date.now() - t0}ms`);
    } catch (err) {
      addResult('Open products page', 'FAIL', err.message, `${Date.now() - t0}ms`);
      throw err;
    }

  
    console.log('Scrolling page');
    for (let i = 0; i < 3; i++) {
      await driver.executeScript('window.scrollBy(0, 300)');
      await driver.sleep(1000);
    }

    
    try {
      t0 = Date.now();
      console.log('Opening Jersey product');
      let jersey = await driver.findElement(By.xpath("//a[contains(@href,'authentic-team-jersey')]"));
      await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", jersey);
      await driver.sleep(2000);
      await driver.executeScript('arguments[0].click();', jersey);
      await driver.sleep(4000);
      addResult('Open Jersey product', 'PASS', 'Jersey product page opened', `${Date.now() - t0}ms`);
    } catch (err) {
      addResult('Open Jersey product', 'FAIL', err.message, `${Date.now() - t0}ms`);
      throw err;
    }

    console.log('Returning to products page');
    await driver.navigate().back();
    await driver.sleep(5000);

    
    try {
      t0 = Date.now();
      console.log('Opening Classic Booty Shorts');
      let shorts = await driver.findElement(By.xpath("//a[contains(@href,'classic-booty-shorts')]"));
      await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", shorts);
      await driver.sleep(2000);
      await driver.executeScript('arguments[0].click();', shorts);
      await driver.sleep(4000);
      addResult('Open Classic Booty Shorts', 'PASS', 'Product page opened', `${Date.now() - t0}ms`);
    } catch (err) {
      addResult('Open Classic Booty Shorts', 'FAIL', err.message, `${Date.now() - t0}ms`);
      throw err;
    }

    
    try {
      t0 = Date.now();
      console.log('Selecting Red color');
      let redColor = await driver.findElement(By.xpath("//li[@title='Red']"));
      await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", redColor);
      await driver.sleep(1000);
      await driver.executeScript('arguments[0].click();', redColor);

      console.log('Selecting size');
      let sizeL = await driver.findElement(By.xpath("//span[normalize-space()='L']"));
      await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", sizeL);
      await driver.sleep(1000);
      await driver.executeScript('arguments[0].click();', sizeL);

      console.log('Increasing quantity');
      let plusBtn = await driver.findElement(By.xpath("//button[normalize-space()='+']"));
      await driver.executeScript('arguments[0].click();', plusBtn);
      await driver.sleep(1000);

      console.log('Adding to cart');
      let addToCart = await driver.findElement(By.xpath("//button[@type='submit']"));
      await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", addToCart);
      await driver.sleep(1000);
      await driver.executeScript('arguments[0].click();', addToCart);
      await driver.sleep(5000);

      addResult('Select variant & add to cart', 'PASS', 'Red/L added to cart', `${Date.now() - t0}ms`);
    } catch (err) {
      addResult('Select variant & add to cart', 'FAIL', err.message, `${Date.now() - t0}ms`);
      throw err;
    }

    
    try {
      t0 = Date.now();
      await driver
        .findElement(
          By.xpath(
            "//p[@class='woocommerce-mini-cart__buttons buttons']//a[@class='button wc-forward'][normalize-space()='View cart']"
          )
        )
        .click();

      let proceedtocheckout = await driver.findElement(By.xpath("//div[@class='wc-proceed-to-checkout']//a[2]"));
      await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", proceedtocheckout);
      await driver.sleep(1000);
      await driver.executeScript('arguments[0].click();', proceedtocheckout);

      addResult('View cart & proceed to checkout', 'PASS', 'Reached checkout page', `${Date.now() - t0}ms`);
    } catch (err) {
      addResult('View cart & proceed to checkout', 'FAIL', err.message, `${Date.now() - t0}ms`);
      throw err;
    }

    
    try {
      t0 = Date.now();
      console.log('Logging in');
      await driver.findElement(By.xpath("//a[@class='showlogin']")).click();
      await driver.sleep(2000);
      await driver.findElement(By.xpath("//input[@id='username']")).sendKeys('gofuvemmaudo-3568@yopmail.com');
      await driver.sleep(1000);
      await driver.findElement(By.xpath("//input[@id='password']")).sendKeys('s@123456789101112V');
      await driver.sleep(1000);

      let login = await driver.findElement(By.xpath("//button[@name='login']"));
      await driver.executeScript("arguments[0].scrollIntoView({block:'center'});", login);
      await driver.sleep(1000);
      await driver.executeScript('arguments[0].click();', login);
      await driver.sleep(9000);

      addResult('Login', 'PASS', 'Logged in successfully', `${Date.now() - t0}ms`);
    } catch (err) {
      addResult('Login', 'FAIL', err.message, `${Date.now() - t0}ms`);
      throw err;
    }

    
    try {
      t0 = Date.now();
      console.log('Filling billing details');
      await driver.findElement(By.xpath("//input[@id='billing_first_name']")).sendKeys('Test');
      await driver.findElement(By.xpath("//input[@id='billing_phone']")).sendKeys('2025555555555');
      await driver.findElement(By.xpath("//input[@id='billing_email']")).sendKeys('testuser@example.com');
      await driver.findElement(By.xpath("//input[@id='billing_city']")).sendKeys('New York');
      await driver.findElement(By.xpath("//input[@id='billing_address_1']")).sendKeys('123 Main St');
      await driver.findElement(By.xpath("//span[@id='select2-billing_state-container']")).sendKeys('New York');
      await driver.findElement(By.xpath("//span[@id='select2-billing_country-container']")).sendKeys('United States');
      await driver.findElement(By.xpath("//input[@id='billing_postcode']")).sendKeys('10001');
      await driver.findElement(By.xpath("//input[@id='account_password']")).sendKeys('Test@123');
      await driver.sleep(7000);

      addResult('Fill billing details', 'PASS', 'Billing form completed', `${Date.now() - t0}ms`);
    } catch (err) {
      addResult('Fill billing details', 'FAIL', err.message, `${Date.now() - t0}ms`);
      throw err;
    }

  
    try {
      t0 = Date.now();
      console.log('Placing order');
      let placeorder = await driver.findElement(By.xpath("//button[@id='place_order']"));
      await driver.executeScript("arguments[0].scrollIntoView({block:'center'})", placeorder);
      await driver.executeScript('arguments[0].click()', placeorder);
      await driver.sleep(7000);

      addResult('Place order', 'PASS', 'Order placed successfully', `${Date.now() - t0}ms`);
      console.log('Test completed successfully.');
    } catch (err) {
      addResult('Place order', 'FAIL', err.message, `${Date.now() - t0}ms`);
      throw err;
    }
  } catch (error) {
    console.log('ERROR:', error.message);
  } finally {
    generateHTMLReport(report);
    await driver.quit();
  }
})();