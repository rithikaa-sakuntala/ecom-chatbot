import java.time.Duration;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

/**
 * Browser smoke test for AC-1/AC-2/AC-3 (TC-STORE-001):
 * load the storefront, confirm support suggestions, and submit the shipping prompt.
 *
 * Requires Selenium Java 4.6+ and Chrome/Chromium. Start the app first; the URL can
 * be supplied as the first argument or through BASE_URL (default: http://localhost:3000).
 */
public final class SupportChatSmokeTest {
    private static final String DEFAULT_BASE_URL = "http://localhost:3000";
    private static final String SHIPPING_REPLY = "For this demo, orders ship in 1–2 business days and delivery usually takes 3–5 business days. Add your store’s actual shipping times before launch.";

    private SupportChatSmokeTest() {
    }

    public static void main(String[] args) {
        String baseUrl = args.length > 0
                ? args[0]
                : System.getenv().getOrDefault("BASE_URL", DEFAULT_BASE_URL);

        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless=new", "--no-sandbox", "--disable-dev-shm-usage", "--window-size=1440,1000");

        WebDriver driver = new ChromeDriver(options);
        try {
            driver.manage().timeouts().pageLoadTimeout(Duration.ofSeconds(20));
            driver.get(baseUrl);

            WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
            wait.until(ExpectedConditions.visibilityOfElementLocated(By.cssSelector("main .hero h1")));
            check(driver.getTitle().contains("Morrow House"), "Storefront title should identify Morrow House");

            WebElement supportPanel = wait.until(ExpectedConditions.visibilityOfElementLocated(
                    By.cssSelector("aside[aria-label='Morrow House customer support']")));
            check(supportPanel.getText().contains("What can I help with?"),
                    "The support panel should show its welcome message");

            By shippingPrompt = By.xpath("//div[contains(@class, 'prompt-list')]//button[contains(., 'Tell me about shipping')]");
            wait.until(ExpectedConditions.elementToBeClickable(shippingPrompt)).click();

            wait.until(d -> d.findElements(By.cssSelector(".message-row.user .message-bubble")).stream()
                    .anyMatch(message -> message.getText().equals("Tell me about shipping")));
            wait.until(d -> d.findElements(By.cssSelector(".message-row.assistant .message-bubble")).stream()
                    .anyMatch(message -> message.getText().equals(SHIPPING_REPLY)));

            System.out.println("PASS AC-1/AC-2/AC-3 TC-STORE-001: storefront and shipping support flow");
        } finally {
            driver.quit();
        }
    }

    private static void check(boolean condition, String message) {
        if (!condition) {
            throw new AssertionError(message);
        }
    }
}
