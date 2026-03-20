import { Builder, By, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js"; // <- note the .js extension

async function addBookTest() {
  const options = new chrome.Options();
  // options.addArguments("--headless"); // uncomment to run headless

  const driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(options)
    .build();

  try {
    await driver.get("http://localhost:3000/add");

    await driver.wait(until.elementLocated(By.css('[data-testid="bookName"]')), 10000);
    const bookNameInput = await driver.findElement(By.css('[data-testid="bookName"]'));
    await driver.wait(until.elementIsVisible(bookNameInput), 5000);

    await bookNameInput.sendKeys("Test Book");
    await driver.findElement(By.css('[data-testid="author"]')).sendKeys("Test Author");
    await driver.findElement(By.css('[data-testid="genre"]')).sendKeys("Fiction");
    await driver.findElement(By.css('[data-testid="price"]')).sendKeys("500");
    await driver.findElement(By.css('[data-testid="description"]')).sendKeys("Test description");
    await driver.findElement(By.css('[data-testid="coverImage"]')).sendKeys("https://example.com/cover.jpg");

    const submitButton = await driver.findElement(By.css('[data-testid="submitButton"]'));
    await driver.wait(until.elementIsVisible(submitButton), 5000);
    await submitButton.click();

    await driver.wait(until.urlContains("/library"), 20000);

    // Wait until the new book shows up in DOM
await driver.wait(
  until.elementLocated(By.xpath("//*[text()='Test Book']")),
  20000
);


    console.log("Add Book test passed");
  } catch (error) {
    console.error("Add Book test failed:", error);
  } finally {
    await driver.quit();
  }
}

addBookTest();
