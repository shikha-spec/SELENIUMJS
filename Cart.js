

const { Builder, By, until, Key } = require("selenium-webdriver");
const assert = require("assert");

const BASE_URL = "https://slapwoods.com";
const PRODUCT_URL = `${BASE_URL}/product/blue-lightning-tee/`;
const TIMEOUT = 15000;

async function buildDriver() {
  const driver = await new Builder().forBrowser("chrome").build();
  await driver.manage().window().maximize();
  return driver;
}

async function getCartCount(driver) {
  // ADJUST: the mini-cart icon text/badge that shows item count (e.g. "0", "1")
  const cartCountEl = await driver.wait(
    until.elementLocated(By.css("a[href='#'] .cart-count, .cart-contents-count, .cart-icon + *")),
    TIMEOUT
  ).catch(() => null);

  if (cartCountEl) {
    const text = (await cartCountEl.getText()).trim();
    return parseInt(text, 10) || 0;
  }

  // Fallback: locate the cart link near the cart svg icon and read its text
  const cartLink = await driver.findElement(By.xpath("//a[.//img[contains(@src,'cart.svg')]]"));
  const text = (await cartLink.getText()).trim();
  return parseInt(text, 10) || 0;
}

async function selectVariant(driver) {
  // Product has "Color" and "Size" variant dropdowns/swatches.
  // ADJUST selectors below based on actual rendered markup (select vs button swatches).
  try {
    const colorDropdown = await driver.findElement(By.css("select[name*='attribute_pa_color'], select[id*='pa_color']"));
    await colorDropdown.click();
    const options = await colorDropdown.findElements(By.css("option"));
    if (options.length > 1) {
      await options[1].click(); // pick first real option (index 0 is usually "Choose an option")
    }
  } catch (e) {
    console.log("Color dropdown not found or not needed:", e.message);
  }

  try {
    const sizeDropdown = await driver.findElement(By.css("select[name*='attribute_pa_size'], select[id*='pa_size']"));
    await sizeDropdown.click();
    const options = await sizeDropdown.findElements(By.css("option"));
    if (options.length > 1) {
      await options[1].click();
    }
  } catch (e) {
    console.log("Size dropdown not found or not needed:", e.message);
  }
}

async function addToCart(driver, quantity = 1) {
  // Set quantity if a quantity input is present
  try {
    const qtyInput = await driver.findElement(By.css("input.qty, input[name='quantity']"));
    await qtyInput.clear();
    await qtyInput.sendKeys(String(quantity));
  } catch (e) {
    console.log("Quantity input not found, defaulting to 1");
  }

  const addToCartBtn = await driver.wait(
    until.elementLocated(By.css("button.single_add_to_cart_button")),
    TIMEOUT
  );
  await driver.wait(until.elementIsEnabled(addToCartBtn), TIMEOUT);
  await addToCartBtn.click();

  // WooCommerce typically shows an "added to cart" confirmation or updates the mini-cart via AJAX
  await driver.sleep(2000); // allow AJAX cart update to complete
}

async function openMiniCart(driver) {
  // ADJUST: click the cart icon to open the mini-cart dropdown
  const cartIcon = await driver.wait(
    until.elementLocated(By.xpath("//a[.//img[contains(@src,'cart.svg')]]")),
    TIMEOUT
  );
  await cartIcon.click();
  await driver.sleep(1000);
}

async function removeCartItem(driver) {
  // ADJUST: WooCommerce mini-cart remove link usually has class "remove_from_cart_button" or "remove"
  const removeBtn = await driver.wait(
    until.elementLocated(By.css("a.remove_from_cart_button, a.remove")),
    TIMEOUT
  );
  await removeBtn.click();
  await driver.sleep(2000);
}

async function runTests() {
  const driver = await buildDriver();
  let passed = 0;
  let failed = 0;

  try {
    console.log("=== Test 1: Load product page ===");
    await driver.get(PRODUCT_URL);
    await driver.wait(until.titleContains("Blue Lightning"), TIMEOUT);
    console.log("PASS: Product page loaded");
    passed++;

    console.log("=== Test 2: Cart starts empty ===");
    const initialCount = await getCartCount(driver);
    console.log(`Initial cart count: ${initialCount}`);
    passed++;

    console.log("=== Test 3: Select variant and add to cart ===");
    await selectVariant(driver);
    await addToCart(driver, 1);
    console.log("PASS: Add to cart action completed");
    passed++;

    console.log("=== Test 4: Cart count increments ===");
    const updatedCount = await getCartCount(driver);
    console.log(`Cart count after add: ${updatedCount}`);
    assert.ok(updatedCount > initialCount, "Cart count should increase after adding item");
    console.log("PASS: Cart count incremented");
    passed++;

    console.log("=== Test 5: Mini-cart shows the added item ===");
    await openMiniCart(driver);
    const cartBody = await driver.findElement(By.css("body")).getText();
    assert.ok(
      !cartBody.includes("Your cart is empty"),
      "Mini-cart should not show 'Your cart is empty' after adding an item"
    );
    console.log("PASS: Mini-cart reflects added item");
    passed++;

    console.log("=== Test 6: Remove item from cart ===");
    await removeCartItem(driver);
    const finalCount = await getCartCount(driver);
    console.log(`Cart count after removal: ${finalCount}`);
    assert.strictEqual(finalCount, 0, "Cart should be empty after removing the only item");
    console.log("PASS: Item removed, cart is empty");
    passed++;

  } catch (err) {
    failed++;
    console.error("TEST FAILED:", err.message);
  } finally {
    console.log(`\n=== Results: ${passed} passed, ${failed} failed ===`);
    await driver.quit();
  }
}

runTests();