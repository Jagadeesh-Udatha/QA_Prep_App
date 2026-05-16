// data/automation.ts

export const AUTOMATION_PREREQS = {
  title: "Automation Testing — Prerequisites",
  intro: "Automation requires the most setup. Get these in place before you write your first test.",
  items: [
    {
      h: "Java basics",
      d: "Variables, loops, if/else, classes, methods, exception handling. You don't need to be a Java pro — just comfortable. We have Java Refresher callouts inside Selenium cards."
    },
    {
      h: "JDK 17 (or 11) installed",
      d: "Download from oracle.com or use OpenJDK. Verify with `java -version` in terminal."
    },
    {
      h: "IntelliJ IDEA Community",
      d: "Free, the most-used IDE for Selenium in India. Eclipse also works but feels older."
    },
    {
      h: "Maven (built into IntelliJ)",
      d: "The dependency & build manager. Comes built-in with IntelliJ. Know `mvn clean test`."
    },
    {
      h: "Browser drivers",
      d: "Selenium 4.6+ has built-in driver management. No more manual ChromeDriver downloads. Still good to know what they are."
    },
    {
      h: "Git basics",
      d: "Clone, commit, push, pull. Every team uses Git. GitHub or GitLab account."
    },
    {
      h: "Manual + API testing knowledge",
      d: "You can't automate what you don't understand. Strong manual + API foundations first."
    },
    {
      h: "Patience for debugging",
      d: "Selenium tests fail in mysterious ways (timing, locators, page changes). Debugging is half the job."
    }
  ]
};

export const AUTOMATION = [
  // ===================== FOUNDATION CARDS — multi-level =====================
  {
    id: "auto_found_first",
    foundation: true,
    freq: "hot",
    q: "FOUNDATION 1: How do I write my FIRST Selenium + Java test? (Beginner style)",
    analogy: "[Selenium WebDriver](glossary:Selenium WebDriver) is your trained golden retriever — you write commands, it runs them in a real browser. Your first task as a fresher is just to write the commands clearly.",
    plain: "A Selenium test in Java is just a method that opens a browser, does something, checks a result, closes the browser. Every test follows this 4-step rhythm — even at senior level.",
    technicalStructured: {
      heading: "Every Selenium test has 4 phases:",
      blocks: [
        { h: "1. Open the browser (Arrange)", b: "Create a WebDriver instance. ChromeDriver, FirefoxDriver, etc." },
        { h: "2. Navigate & Interact (Act)", b: "`driver.get(url)`, `.findElement(...).sendKeys(...)`, `.click()`. This is what a real user does." },
        { h: "3. Verify (Assert)", b: "Compare actual vs expected using `Assert.assertEquals` or `Assert.assertTrue`. No assert = no test." },
        { h: "4. Close the browser (Cleanup)", b: "`driver.quit()`. Even if the test fails. Use `@AfterMethod`." }
      ],
      rules: [
        "Always declare the driver as `WebDriver` (interface), not `ChromeDriver` (class) — easier to swap browsers later.",
        "Always use `.quit()` not `.close()` — close() only closes the current tab.",
        "Always assert SOMETHING — otherwise it's just a script, not a test."
      ]
    },
    realworld: "Your first interview-grade test: open a known practice site, log in, and verify the success message. The code below uses **the-internet.herokuapp.com** — a free site purpose-built for Selenium practice. Locators never change, the site is always up. Just unzip and Run.",
    image: { src: "selenium-architecture", alt: "Selenium architecture diagram", caption: "How your Java code talks to a real Chrome browser" },
    code: `// File: src/test/java/com/barkbridgebinge/HerokuLoginTest.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * Your first Selenium + TestNG test.
 *
 *   Site:        https://the-internet.herokuapp.com/login
 *   Username:    tomsmith
 *   Password:    SuperSecretPassword!
 *
 * This site is purpose-built for Selenium practice — locators are stable
 * and documented. The test simply logs in and asserts the success banner.
 */
public class HerokuLoginTest {

    WebDriver driver;  // shared so all 3 methods can use it

    @BeforeMethod  // runs BEFORE every @Test
    public void setUp() {
        // STEP 1 \u2014 Open the browser (Arrange)
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
    }

    @Test
    public void loginSucceeds() {
        // STEP 2 \u2014 Navigate & interact (Act)
        driver.get("https://the-internet.herokuapp.com/login");

        driver.findElement(By.id("username")).sendKeys("tomsmith");
        driver.findElement(By.id("password")).sendKeys("SuperSecretPassword!");
        driver.findElement(By.cssSelector("button[type='submit']")).click();

        // STEP 3 \u2014 Verify (Assert)
        WebElement flash = driver.findElement(By.id("flash"));
        Assert.assertTrue(
            flash.getText().contains("You logged into a secure area!"),
            "Expected success banner but got: " + flash.getText()
        );
    }

    @AfterMethod  // runs AFTER every @Test, even on failure
    public void tearDown() {
        // STEP 4 \u2014 Cleanup
        if (driver != null) driver.quit();
    }
}`,
    javaRefresher: "**Why this Java setup is standard everywhere.** `WebDriver driver` is the *interface* \u2014 we declare the variable as the interface, assign a specific class. Tomorrow we can swap ChromeDriver \u2192 FirefoxDriver in ONE line. That's [polymorphism](glossary:Polymorphism). The `@Test`, `@BeforeMethod`, `@AfterMethod` annotations are [TestNG](glossary:TestNG)'s way of telling the framework what each method is \u2014 read via [Java reflection](glossary:Reflection) at runtime.",
    flowchart: {
      title: "Every Selenium test follows this rhythm",
      nodes: ["Setup @BeforeMethod", "Act (interact)", "Assert (verify)", "Teardown @AfterMethod"]
    },
    followups: ["What's the difference between driver.close() and driver.quit()?", "What is the role of ChromeDriver?", "Why declare as WebDriver instead of ChromeDriver?"]
  },
  {
    id: "auto_found_pom",
    foundation: true,
    freq: "hot",
    q: "FOUNDATION 2: How do I refactor that beginner test into the [POM](glossary:POM) pattern?",
    analogy: "Without POM, every test writes its own version of 'how to log in'. With POM, every test calls `loginPage.loginAs(user, pwd)` — one source of truth.",
    plain: "Page Object Model = each page in your app is a Java class. Locators are private fields. User actions are public methods. Tests interact with methods, not with `By.id(...)`.",
    technicalStructured: {
      heading: "Why every team uses POM:",
      blocks: [
        { h: "Maintainability", b: "When the UI changes, you update ONE page class — not 50 tests." },
        { h: "Readability", b: "Tests read like English: `loginPage.loginAs(user)`." },
        { h: "Reusability", b: "Multiple tests use the same page class." },
        { h: "Separation of concerns", b: "Page = HOW. Test = WHAT we're verifying." }
      ],
      rules: [
        "ONE page = ONE class.",
        "Locators are private final fields.",
        "Methods return the next page object (for chaining).",
        "Assertions live in tests, NOT in page classes."
      ]
    },
    realworld: "A framework at Accenture for an Aviva insurance portal has 70+ page classes. When the design team renamed all 'btn-' classes to 'button-' app-wide, ONLY page classes were updated \u2014 300 tests passed unchanged.",
    code: `// File: src/test/java/com/barkbridgebinge/SauceDemoPomTest.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * A complete POM example you can RUN as-is.
 *
 *   Site:  https://www.saucedemo.com   (free Selenium practice site)
 *   User:  standard_user
 *   Pass:  secret_sauce
 *
 * Both the LoginPage and InventoryPage classes are inside this same file
 * (package-private) so the example is one file you can unzip + Run. In a
 * real framework, each page would live in its own .java file.
 */
public class SauceDemoPomTest {

    WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
        driver.get("https://www.saucedemo.com");
    }

    @Test
    public void loginShowsInventory() {
        // Test reads like English \u2014 no Selenium clutter here
        InventoryPage inv = new LoginPage(driver).loginAs("standard_user", "secret_sauce");
        Assert.assertTrue(inv.isLoaded(), "Inventory page should load after login");
        Assert.assertTrue(inv.itemCount() > 0, "Should have at least one product");
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) driver.quit();
    }
}

/* ============================================================
 * Page Object 1 \u2014 LoginPage
 * ============================================================ */
class LoginPage {
    private final WebDriver driver;

    // Locators are PRIVATE \u2014 only this class knows the HTML structure
    private final By userField = By.id("user-name");
    private final By passField = By.id("password");
    private final By loginBtn  = By.id("login-button");

    LoginPage(WebDriver driver) { this.driver = driver; }

    /** Returns the NEXT page object \u2014 enables fluent chaining in tests. */
    InventoryPage loginAs(String user, String pass) {
        driver.findElement(userField).sendKeys(user);
        driver.findElement(passField).sendKeys(pass);
        driver.findElement(loginBtn).click();
        return new InventoryPage(driver);
    }
}

/* ============================================================
 * Page Object 2 \u2014 InventoryPage
 * ============================================================ */
class InventoryPage {
    private final WebDriver driver;
    private final By inventoryContainer = By.id("inventory_container");
    private final By items              = By.cssSelector(".inventory_item");

    InventoryPage(WebDriver driver) { this.driver = driver; }

    boolean isLoaded() {
        WebElement el = driver.findElement(inventoryContainer);
        return el.isDisplayed();
    }

    int itemCount() {
        return driver.findElements(items).size();
    }
}`,
    javaRefresher: "Notice `private final WebDriver driver;` \u2014 [final](glossary:Encapsulation) means the reference can't be reassigned after the constructor. The constructor uses *dependency injection* \u2014 the test passes in the driver, the page doesn't create its own. This makes the page testable and lets multiple pages share one driver.",
    flowchart: {
      title: "POM architecture",
      nodes: ["Tests (TestNG)", "Page Objects", "WebDriver Layer", "Browser"]
    },
    followups: ["What is PageFactory? Is it still recommended?", "Should assertions live in page classes?", "How do you handle dynamic locators in POM?"]
  },
  {
    id: "auto_found_framework",
    foundation: true,
    freq: "hot",
    q: "FOUNDATION 3: How does a complete Selenium framework look? (Production structure)",
    analogy: "A production framework is like a film studio — directors (tests), scripts (page objects), camera crew (utilities), lighting (drivers), editing room (reports), and a producer (CI pipeline).",
    plain: "A complete framework adds layers around POM: a BaseTest, utilities, config, parallel execution, reporting, and CI integration.",
    technicalStructured: {
      heading: "Standard folder structure in Maven:",
      blocks: [
        { h: "src/test/java/tests/", b: "Test classes — LoginTest, CartTest, CheckoutTest." },
        { h: "src/main/java/pages/", b: "Page Object classes — LoginPage, HomePage, CartPage." },
        { h: "src/main/java/base/", b: "BaseTest, BaseListener — shared setup logic." },
        { h: "src/main/java/utils/", b: "DriverFactory, ConfigReader, ExcelUtil, ScreenshotUtil, LoggerUtil." },
        { h: "src/test/resources/", b: "testng.xml, config.properties, schema files, test data." },
        { h: "pom.xml", b: "Maven dependencies — selenium-java, testng, log4j, [extent-reports](glossary:Extent Reports), [apache-poi](glossary:Apache POI)." }
      ],
      rules: [
        "ThreadLocal&lt;WebDriver&gt; — essential for parallel tests.",
        "DriverFactory — creates the right driver based on config.",
        "BaseTest — handles setUp/tearDown so individual tests don't repeat code.",
        "Reports + screenshots on failure — non-negotiable."
      ]
    },
    realworld: "Standard at Indian service companies: Maven + TestNG + POM + Extent Reports + Log4j + Apache POI + Jenkins + GitHub. Onboarding a new tester takes 1 day because every project looks the same.",
    code: `// File: src/test/java/com/barkbridgebinge/FrameworkDemoTest.java
package com.barkbridgebinge;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * A mini-framework in ONE file so you can RUN it.
 *
 *   Site:  https://the-internet.herokuapp.com
 *
 * In a real project these classes live in:
 *   - utils/DriverFactory.java      (browser \u2192 WebDriver)
 *   - base/BaseTest.java            (@Before/@After hooks + ThreadLocal)
 *   - utils/ConfigReader.java       (reads config.properties)
 *   - tests/*.java                  (actual tests extend BaseTest)
 *
 * We've inlined them here so the example unzips + runs in one click.
 */
public class FrameworkDemoTest extends BaseTest {

    @Test
    public void homepageLoads() {
        driver.get("https://the-internet.herokuapp.com");
        String title = driver.getTitle();
        Assert.assertTrue(title.contains("The Internet"),
            "Expected 'The Internet' in title but got: " + title);
    }
}

/* ============================================================
 * BaseTest \u2014 shared setUp/tearDown for all test classes
 * ============================================================ */
class BaseTest {

    // ThreadLocal so each parallel thread gets its OWN driver instance
    private static final ThreadLocal<WebDriver> TL = new ThreadLocal<>();

    protected WebDriver driver;

    @BeforeMethod
    public void setUp() {
        // Browser configurable via -Dbrowser=firefox; defaults to chrome
        String browser = System.getProperty("browser", "chrome");
        driver = DriverFactory.create(browser);
        TL.set(driver);
        driver.manage().window().maximize();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) {
            driver.quit();
            TL.remove();
        }
    }

    /** Called by Listeners that don't have direct access to 'driver'. */
    public static WebDriver getDriver() { return TL.get(); }
}

/* ============================================================
 * DriverFactory \u2014 one place to add new browsers
 * ============================================================ */
class DriverFactory {
    static WebDriver create(String browser) {
        switch (browser.toLowerCase()) {
            case "chrome": {
                ChromeOptions opts = new ChromeOptions();
                // Headless in CI; show window locally
                if (System.getenv("CI") != null) {
                    opts.addArguments("--headless=new", "--no-sandbox",
                                      "--disable-dev-shm-usage", "--window-size=1920,1080");
                }
                return new ChromeDriver(opts);
            }
            case "firefox":
                return new FirefoxDriver();
            default:
                throw new IllegalArgumentException("Unsupported browser: " + browser);
        }
    }
}`,
    javaRefresher: "[ThreadLocal](glossary:ThreadLocal)`<WebDriver>` is critical for parallel tests. Without it, two threads would share one driver and fight over the browser. With ThreadLocal, each thread has its own private copy. The `System.getProperty(\"browser\", \"chrome\")` reads `-Dbrowser=firefox` from the Maven command line, so the same code runs on multiple browsers without recompilation.",
    flowchart: {
      title: "Complete framework architecture",
      nodes: ["testng.xml", "BaseTest (setUp)", "Test Classes", "Page Objects", "DriverFactory", "Reports + Screenshots"]
    },
    followups: ["Why ThreadLocal for WebDriver?", "How is your framework integrated with Jenkins?", "How do you handle test data in your framework?"]
  },

  // ===================== HIGH-FREQUENCY QUESTIONS =====================
  {
    id: "auto_webdriver",
    freq: "hot",
    q: "What is Selenium WebDriver? What problem does it solve?",
    analogy: "WebDriver is your trained dog running around your website at 3 AM doing exactly what you told it — click, type, scroll, fetch — without complaining.",
    plain: "A library that lets you automate a real browser using code. Click buttons, type into fields, read text, take screenshots — all programmatically.",
    technicalStructured: {
      heading: "Key facts:",
      blocks: [
        { h: "W3C standard", b: "Selenium 4 is W3C-compliant — the same protocol across all browsers." },
        { h: "Multi-language", b: "Java, Python, JS, C#, Ruby." },
        { h: "Browser-specific drivers", b: "[ChromeDriver](glossary:ChromeDriver), GeckoDriver (Firefox), EdgeDriver." },
        { h: "Replaces Selenium RC", b: "RC was the old client-server model — dead since Selenium 3." }
      ]
    },
    realworld: "At Infosys, the regression suite for an HDFC web banking portal runs 1,200+ Selenium tests on Jenkins each night across Chrome and Edge.",
    code: `// File: src/test/java/com/barkbridgebinge/WebDriverSmokeTest.java
package com.barkbridgebinge;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

/**
 * Bare-minimum WebDriver smoke test.
 *   Site: https://www.google.com  (always up, no DOM changes that matter)
 */
public class WebDriverSmokeTest {

    @Test
    public void openGoogleAndCheckTitle() {
        WebDriver driver = new ChromeDriver();     // 1. open browser
        try {
            driver.get("https://www.google.com"); // 2. navigate
            String title = driver.getTitle();      // 3. read state
            Assert.assertTrue(title.toLowerCase().contains("google"),
                "Expected page title to contain 'google' but got: " + title);
        } finally {
            driver.quit();                         // 4. ALWAYS quit
        }
    }
}`,
    explain: "`new ChromeDriver()` — Selenium 4 auto-finds the chromedriver binary on PATH or downloads it via Selenium Manager. No WebDriverManager needed since 4.6.\n`driver.get(url)` — navigates and BLOCKS until the page's onload event fires.\n`getTitle()` returns the <title> tag content — used here as a quick assertion the right page loaded.\nThe try/finally guarantees `driver.quit()` runs even if the assertion fails. Use .quit() (not .close()) — .close() shuts only the current window; .quit() also kills the chromedriver process. Forgetting it leaks browser instances on CI.",
    javaRefresher: "`WebDriver` is an *interface*; `ChromeDriver` is a class that implements it. We program to the interface, not the implementation — so swapping to FirefoxDriver later changes only one line.",
    followups: ["What's the difference between Selenium IDE, RC, and WebDriver?", "What is the role of ChromeDriver?", "Why is WebDriver W3C-compliant in Selenium 4?"]
  },
  {
    id: "auto_locators",
    freq: "hot",
    q: "What are Locators in Selenium? Which is the best?",
    analogy: "Locators are how you point to a person in a crowd. ID = passport number. CSS = 'the woman in red near the bridge'. XPath = 'daughter of Marco, 3rd from the gondola'. The more unique and stable, the better.",
    plain: "Strategies to FIND an HTML element on a page so Selenium can interact with it.",
    technicalStructured: {
      heading: "The 8 locator types (preference order):",
      blocks: [
        { h: "Most preferred", b: "**id** > **name** > **cssSelector** > **xpath** — by speed and stability." },
        { h: "Class & tag", b: "**className**, **tagName** — useful but rarely unique enough alone." },
        { h: "Link-specific", b: "**linkText**, **partialLinkText** — only for `<a>` tags." }
      ],
      rules: [
        "ID is fastest (unique, native browser lookup).",
        "CSS is faster than XPath because browsers have native CSS engines.",
        "XPath is the most flexible but slowest — use only when you need traversal or text matching."
      ]
    },
    realworld: "Testing Razorpay checkout, the 'Pay' button has no ID — only a class shared with other buttons. We use `button.btn-pay[data-state='ready']` — combines class + data attribute, stable across releases.",
    code: `// File: src/test/java/com/barkbridgebinge/LocatorsDemoTest.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * Demonstrates every locator type on a stable practice site.
 *   Site: https://the-internet.herokuapp.com/login
 */
public class LocatorsDemoTest {

    WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
        driver.get("https://the-internet.herokuapp.com/login");
    }

    @Test
    public void allLocatorTypes() {
        // By.id — FASTEST (native getElementById)
        driver.findElement(By.id("username")).sendKeys("tomsmith");

        // By.name — matches the HTML 'name' attribute
        driver.findElement(By.name("password")).sendKeys("SuperSecretPassword!");

        // By.cssSelector — fast, flexible, browser-native
        driver.findElement(By.cssSelector("button[type='submit']")).click();

        // By.xpath with contains() — most flexible, slowest
        String banner = driver.findElement(
            By.xpath("//div[contains(@class,'flash') and contains(@class,'success')]")
        ).getText();
        Assert.assertTrue(banner.contains("You logged into a secure area!"));
    }

    @AfterMethod
    public void tearDown() { if (driver != null) driver.quit(); }
}`,
    explain: "By.id is the FASTEST locator — the browser uses a native getElementById call. findElement returns the WebElement; .sendKeys() types text character-by-character (triggers JS keydown/keyup).\nBy.name matches the HTML 'name' attribute (common on form fields).\nBy.cssSelector — `button[type='submit']` matches by tag + attribute. Faster than XPath because browsers have a native CSS engine.\nBy.xpath with contains() — matches a div whose 'class' attribute contains both 'flash' and 'success'. Useful when class lists are composed of multiple tokens.",
    javaRefresher: "`By` is an abstract class with static factory methods (`By.id`, `By.xpath`) returning subclasses. `findElement` returns a `WebElement` — another interface — so `.click()` and `.sendKeys()` are methods defined on the WebElement contract.",
    followups: ["Why is XPath slower than CSS?", "What happens if findElement doesn't find the element?", "What's the difference between findElement and findElements?"]
  },
  {
    id: "auto_xpath",
    freq: "hot",
    q: "Explain XPath. Difference between absolute and relative XPath.",
    analogy: "Absolute XPath = full directions from St. Mark's Square down every alley. Break ONE step, the route fails. Relative XPath = 'the red house near Rialto bridge' — much more resilient.",
    plain: "XPath is a query language for navigating HTML structure. Absolute starts from the root; relative starts from anywhere using attributes/text.",
    technicalStructured: {
      heading: "Absolute vs Relative:",
      blocks: [
        { h: "Absolute", b: "Starts with `/`. Full path from root. Fragile — breaks on any DOM change." },
        { h: "Relative", b: "Starts with `//`. Starts from anywhere. Preferred for stability." },
        { h: "Useful functions", b: "`contains(text(),'X')`, `starts-with(@id,'btn-')`, `normalize-space()`" },
        { h: "Axes", b: "`parent::`, `child::`, `following-sibling::`, `ancestor::`, `descendant::`" }
      ]
    },
    realworld: "Amazon 'Buy Now' has dynamic IDs like `buy-btn-12931`. Use `//span[contains(text(),'Buy Now')]/parent::button` — text-anchored, survives ID changes between deployments.",
    code: `// File: src/test/java/com/barkbridgebinge/XPathDemoTest.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * Three flavours of XPath against the same form.
 *   Site: https://the-internet.herokuapp.com/login
 */
public class XPathDemoTest {

    WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
        driver.get("https://the-internet.herokuapp.com/login");
    }

    @Test
    public void xpathStyles() {
        // 1. Relative XPath with attribute  (PREFERRED — short + stable)
        driver.findElement(By.xpath("//input[@id='username']")).sendKeys("tomsmith");

        // 2. Axes — 'find the input that follows the <label> with text Password'
        driver.findElement(
            By.xpath("//label[normalize-space()='Password']/following-sibling::input")
        ).sendKeys("SuperSecretPassword!");

        // 3. contains() on visible text — robust to class/id changes
        driver.findElement(By.xpath("//button[contains(.,'Login')]")).click();

        Assert.assertTrue(
            driver.findElement(By.id("flash")).getText().contains("secure area")
        );
    }

    @AfterMethod
    public void tearDown() { if (driver != null) driver.quit(); }
}`,
    explain: "1. Relative XPath with @id — starts with '//' meaning 'anywhere in the document', filters by id attribute. Short and stable.\n2. Axes example — start at the <label> whose normalized text is 'Password', then jump to its NEXT sibling that is an <input>. Powerful when the input has no useful attributes of its own.\n3. contains() on visible text — matches a <button> whose visible text contains 'Login'. Survives id/class renames because the label rarely changes.\nThe absolute form (`/html/body/div[3]/...`) is NOT shown here because it's fragile and breaks on any DOM change — avoid in production.",
    followups: ["Write XPath for the 3rd row of a table.", "What's the difference between // and / in XPath?", "When would you use following-sibling?"]
  },
  {
    id: "auto_waits",
    freq: "hot",
    q: "Implicit vs Explicit vs Fluent Wait — when do you use each?",
    analogy: "Implicit = 'always wait up to 10s for everything'. Explicit = 'wait specifically for this ball to be thrown'. Fluent = 'check every 2s, ignore squirrels, max 30s'.",
    plain: "Waits handle the time gap between page load / AJAX call and elements actually being ready.",
    technicalStructured: {
      heading: "Three wait strategies:",
      blocks: [
        { h: "Implicit Wait", b: "Global. Set once. Applies to ALL findElement calls until found or timeout." },
        { h: "Explicit Wait", b: "Per-element. Waits for a SPECIFIC condition. Most reliable for AJAX. Uses [ExpectedConditions](glossary:ExpectedConditions)." },
        { h: "Fluent Wait", b: "Like explicit but with custom polling interval and ignored exceptions." }
      ],
      rules: [
        "AVOID mixing implicit + explicit — causes unpredictable timing.",
        "NEVER use Thread.sleep() — it's fixed and blind.",
        "Always prefer explicit waits for AJAX-heavy apps."
      ]
    },
    realworld: "PhonePe payment confirmation takes 1–8 seconds depending on bank. Explicit wait with `textToBePresentInElementLocated(By.id('status'), 'SUCCESS')` is far more reliable than `Thread.sleep(8000)`.",
    code: `// File: src/test/java/com/barkbridgebinge/WaitsDemoTest.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.NoSuchElementException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.FluentWait;
import org.openqa.selenium.support.ui.Wait;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * Implicit / Explicit / Fluent waits on the Dynamic Loading practice page.
 *   Site: https://the-internet.herokuapp.com/dynamic_loading/2
 *   The page hides 'Hello World!' until you click Start, then reveals it after ~5s.
 */
public class WaitsDemoTest {

    WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();

        // 1. Implicit wait — applies to ALL findElement calls
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(5));

        driver.get("https://the-internet.herokuapp.com/dynamic_loading/2");
    }

    @Test
    public void waitsInAction() {
        driver.findElement(By.cssSelector("#start button")).click();

        // 2. Explicit wait — wait for ONE specific condition
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));
        WebElement hello = wait.until(
            ExpectedConditions.visibilityOfElementLocated(By.cssSelector("#finish h4"))
        );
        Assert.assertEquals(hello.getText(), "Hello World!");

        // 3. Fluent wait — custom polling + swallow specific exceptions
        Wait<WebDriver> fwait = new FluentWait<>(driver)
            .withTimeout(Duration.ofSeconds(10))
            .pollingEvery(Duration.ofMillis(500))
            .ignoring(NoSuchElementException.class);
        WebElement again = fwait.until(d -> d.findElement(By.cssSelector("#finish h4")));
        Assert.assertTrue(again.isDisplayed());
    }

    @AfterMethod
    public void tearDown() { if (driver != null) driver.quit(); }
}`,
    explain: "Implicit wait (set ONCE per driver): every subsequent findElement waits up to 5s before throwing NoSuchElementException. Easy but BLIND — it can't wait for 'visible' or 'clickable'.\nExplicit wait: WebDriverWait + ExpectedConditions.visibilityOfElementLocated polls every 500ms until the element is BOTH present AND has non-zero size. Returns the WebElement so we use it immediately.\nFluent wait: like WebDriverWait but you tune polling frequency AND swallow specific exceptions while polling. The lambda 'd -> d.findElement(...)' is called every 500ms; once it returns non-null, .until() returns that element.\nNEVER mix implicit + explicit waits for the SAME element — timeouts multiply unpredictably.",
    javaRefresher: "`Duration.ofSeconds(15)` is from `java.time` (Java 8+). It replaced int-seconds in Selenium 4 because it's type-safe — you can't accidentally pass milliseconds.",
    followups: ["Why is Thread.sleep() a bad practice?", "What is StaleElementReferenceException? How do you handle it?", "What ExpectedConditions do you use most?"]
  },
  {
    id: "auto_testng",
    freq: "hot",
    q: "What is TestNG? Why use it over JUnit?",
    analogy: "JUnit is a solo musician — fine for small gigs. TestNG is the full Bollywood orchestra — parallel execution, dependencies, data-driven tests, listeners. For 1000+ tests, you want the orchestra.",
    plain: "A Java testing framework with rich features for test orchestration. The go-to choice for Selenium automation in industry.",
    technicalStructured: {
      heading: "What TestNG offers beyond JUnit:",
      blocks: [
        { h: "Hooks", b: "@BeforeSuite, @BeforeClass, @BeforeMethod and their After counterparts." },
        { h: "Dependencies", b: "`dependsOnMethods` — skip dependent tests if parent fails." },
        { h: "Data-driven", b: "@[DataProvider](glossary:DataProvider) supplies multiple data sets to one test." },
        { h: "Parallel execution", b: "Configured via testng.xml." },
        { h: "[Listeners](glossary:Listeners)", b: "React to test events — screenshots on failure, retry, logging." },
        { h: "Soft Assertions", b: "Multiple asserts that don't stop on first failure." }
      ]
    },
    realworld: "Wipro runs nightly suites with `<suite parallel=\"methods\" thread-count=\"5\">` — 1200 tests finish in 25 minutes across 5 Chrome instances on the grid.",
    code: `// File: src/test/java/com/barkbridgebinge/TestNgFeaturesTest.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * Demonstrates priority, dependsOnMethods, groups, and @DataProvider.
 *   Site: https://the-internet.herokuapp.com/login
 */
public class TestNgFeaturesTest {

    WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
    }

    @Test(priority = 1, groups = "smoke")
    public void openLoginPage() {
        driver.get("https://the-internet.herokuapp.com/login");
        Assert.assertTrue(driver.getTitle().contains("Internet"));
    }

    @Test(priority = 2, dependsOnMethods = "openLoginPage")
    public void pageHasUsernameField() {
        Assert.assertTrue(driver.findElement(By.id("username")).isDisplayed());
    }

    @DataProvider(name = "creds")
    public Object[][] credentials() {
        return new Object[][] {
            { "tomsmith",   "SuperSecretPassword!", true  },
            { "wrong-user", "wrong-pass",            false }
        };
    }

    @Test(dataProvider = "creds")
    public void loginWith(String user, String pass, boolean expectSuccess) {
        driver.get("https://the-internet.herokuapp.com/login");
        driver.findElement(By.id("username")).sendKeys(user);
        driver.findElement(By.id("password")).sendKeys(pass);
        driver.findElement(By.cssSelector("button[type='submit']")).click();

        boolean success = driver.findElement(By.id("flash")).getText().contains("secure area");
        Assert.assertEquals(success, expectSuccess);
    }

    @AfterMethod
    public void tearDown() { if (driver != null) driver.quit(); }
}`,
    explain: "@BeforeMethod opens a fresh browser before EVERY @Test so tests don't share state.\n@Test(priority=1, groups='smoke') — lower priority number runs first; the groups attribute lets testng.xml filter to only smoke tests in CI.\ndependsOnMethods='openLoginPage' — if openLoginPage failed, pageHasUsernameField is SKIPPED (not failed) — keeps reports clean.\n@DataProvider returns Object[][] — each row is one invocation of the @Test method. loginWith runs THREE times — once per row — with the row's columns mapped to method parameters.\n@AfterMethod runs after every @Test even on failure — driver.quit() prevents browser leaks.",
    javaRefresher: "`Object[][]` is a 2D array — each inner array is one test invocation's parameters. Annotations like `@Test` are Java interfaces processed at runtime via reflection — that's how TestNG knows which methods to run.",
    followups: ["What is @DataProvider used for?", "How do you run tests in parallel in TestNG?", "What is the use of testng.xml?"]
  },
  {
    id: "auto_data_driven",
    freq: "hot",
    q: "How do you do data-driven testing?",
    analogy: "Instead of training the dog with one biscuit, you train it with 100 biscuits and 100 commands. Same trick, 100 datasets.",
    plain: "Run the SAME test with MANY data inputs from an external source (Excel, CSV, JSON, DB).",
    technicalStructured: {
      heading: "Common data sources:",
      blocks: [
        { h: "TestNG @DataProvider", b: "In-code data. Quick for small datasets." },
        { h: "[Apache POI](glossary:Apache POI)", b: "Read .xlsx Excel files. Industry standard." },
        { h: "OpenCSV", b: "Read .csv files. Lighter than POI." },
        { h: "Jackson / Gson", b: "Read JSON files. Good for nested data." }
      ]
    },
    realworld: "An insurance quote test at TCS runs against 200 customer profiles from Excel — different ages, vehicles, locations. Same Selenium test, 200 invocations, validates premium calculation logic. One failure = one rule broken.",
    code: `// File: src/test/java/com/barkbridgebinge/DataDrivenLoginTest.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * Data-driven login — in-code DataProvider (no external file needed).
 *   Site: https://the-internet.herokuapp.com/login
 *
 * In a real project the same DataProvider would read from Excel (Apache POI),
 * CSV (OpenCSV), or JSON (Jackson). The TEST CODE stays IDENTICAL — only
 * the DataProvider body changes. That's the whole point of @DataProvider.
 *
 * Example POI snippet (NOT run here — it would need an .xlsx file and the
 * apache-poi dependency):
 *
 *   try (FileInputStream fis = new FileInputStream("users.xlsx");
 *        Workbook wb = new XSSFWorkbook(fis)) {
 *       Sheet s = wb.getSheet("Login");
 *       int rows = s.getLastRowNum();
 *       Object[][] data = new Object[rows][2];
 *       for (int i = 1; i <= rows; i++) {
 *           data[i-1][0] = s.getRow(i).getCell(0).getStringCellValue();
 *           data[i-1][1] = s.getRow(i).getCell(1).getStringCellValue();
 *       }
 *       return data;
 *   }
 */
public class DataDrivenLoginTest {

    WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
    }

    @DataProvider(name = "loginRows")
    public Object[][] loginRows() {
        // In a real project this would read from users.xlsx via Apache POI.
        return new Object[][] {
            { "tomsmith",   "SuperSecretPassword!", "secure area"        },
            { "tomsmith",   "wrong-password",       "Your password is invalid" },
            { "unknown",    "SuperSecretPassword!", "Your username is invalid" }
        };
    }

    @Test(dataProvider = "loginRows")
    public void loginWith(String user, String pass, String expectedTextSnippet) {
        driver.get("https://the-internet.herokuapp.com/login");
        driver.findElement(By.id("username")).sendKeys(user);
        driver.findElement(By.id("password")).sendKeys(pass);
        driver.findElement(By.cssSelector("button[type='submit']")).click();

        String flash = driver.findElement(By.id("flash")).getText();
        Assert.assertTrue(flash.contains(expectedTextSnippet),
            "Expected flash to contain '" + expectedTextSnippet + "' but got: " + flash);
    }

    @AfterMethod
    public void tearDown() { if (driver != null) driver.quit(); }
}`,
    explain: "@DataProvider returns Object[][]. Each ROW becomes ONE invocation of the @Test method, with columns mapped to parameters. Here we run loginWith 3 times — valid creds, wrong password, wrong user.\nFor Excel (Apache POI), the body of loginRows() would open users.xlsx with try-with-resources, read each row, and build the same Object[][] — the test code itself doesn't change. That's the whole point of @DataProvider: swap the data source without touching the test.\nThe expectedTextSnippet column lets ONE test handle both positive AND negative cases — we assert the flash message contains the expected snippet for that row.",
    javaRefresher: "The `try-with-resources` block (Java 7+) automatically closes anything declared in the parentheses that implements `AutoCloseable`. No need for manual `wb.close()` in a finally block.",
    followups: ["Apache POI vs OpenCSV — when to use?", "How do you handle large datasets (10k rows)?", "Can you parameterize via testng.xml instead?"]
  },
  {
    id: "auto_alerts_frames",
    freq: "star",
    q: "How do you handle alerts, frames, and windows?",
    analogy: "Alerts = K-drama popup confessions you must respond to first. Frames = a TV inside a TV. Windows = parallel sub-plots, switch channels.",
    plain: "These are 'contexts' the browser is in. WebDriver must switch to the right context before interacting.",
    technicalStructured: {
      heading: "Three context switches:",
      blocks: [
        { h: "Alerts", b: "`driver.switchTo().alert()` → `.accept()`, `.dismiss()`, `.getText()`, `.sendKeys()`" },
        { h: "[Frames](glossary:iframe)", b: "`driver.switchTo().frame(index/name/element)`. Return with `.defaultContent()` or `.parentFrame()`." },
        { h: "Windows", b: "Store handles, switch by handle: `driver.switchTo().window(handle)`." }
      ]
    },
    realworld: "Razorpay payment popups open in iframes. Without `switchTo().frame(\"razorpay-checkout\")`, locators silently fail with NoSuchElementException — element is visible on screen but in a different context.",
    code: `// File: src/test/java/com/barkbridgebinge/AlertsFramesWindowsTest.java
package com.barkbridgebinge;

import org.openqa.selenium.Alert;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * switchTo() demos against the-internet practice pages.
 *   Alerts: https://the-internet.herokuapp.com/javascript_alerts
 *   Frames: https://the-internet.herokuapp.com/iframe
 *   Windows: https://the-internet.herokuapp.com/windows
 */
public class AlertsFramesWindowsTest {

    WebDriver driver;
    WebDriverWait wait;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    @Test
    public void handleJavaScriptAlert() {
        driver.get("https://the-internet.herokuapp.com/javascript_alerts");
        driver.findElement(By.cssSelector("button[onclick='jsAlert()']")).click();

        Alert a = wait.until(ExpectedConditions.alertIsPresent());
        Assert.assertEquals(a.getText(), "I am a JS Alert");
        a.accept();

        String result = driver.findElement(By.id("result")).getText();
        Assert.assertEquals(result, "You successfully clicked an alert");
    }

    @Test
    public void switchToIframe() {
        driver.get("https://the-internet.herokuapp.com/iframe");
        driver.switchTo().frame("mce_0_ifr");      // by name
        driver.findElement(By.id("tinymce")).clear();
        driver.findElement(By.id("tinymce")).sendKeys("Hello from inside the iframe");
        String text = driver.findElement(By.id("tinymce")).getText();
        Assert.assertEquals(text, "Hello from inside the iframe");
        driver.switchTo().defaultContent();        // jump back out
    }

    @Test
    public void switchBetweenWindows() {
        driver.get("https://the-internet.herokuapp.com/windows");
        String parent = driver.getWindowHandle();
        driver.findElement(By.linkText("Click Here")).click();

        // wait until the second window opens
        wait.until(d -> d.getWindowHandles().size() == 2);
        for (String h : driver.getWindowHandles()) {
            if (!h.equals(parent)) { driver.switchTo().window(h); break; }
        }
        Assert.assertTrue(driver.getPageSource().contains("New Window"));

        driver.close();                             // close child window
        driver.switchTo().window(parent);           // back to parent
        Assert.assertTrue(driver.getPageSource().contains("Opening a new window"));
    }

    @AfterMethod
    public void tearDown() { if (driver != null) driver.quit(); }
}`,
    followups: ["How do you handle a hidden iframe?", "Difference between defaultContent() and parentFrame()?", "Can you handle browser-level confirm dialogs vs JS alerts?"]
  },
  {
    id: "auto_actions",
    freq: "star",
    q: "Explain the Actions class.",
    analogy: "Click is a simple bark. [Actions](glossary:Actions class) is the dog doing tricks: drag-drop, double click, right click, hover, key combos.",
    plain: "A class for complex user interactions that simple `.click()` can't perform.",
    technicalStructured: {
      heading: "What Actions can do:",
      blocks: [
        { h: "Mouse moves", b: "`moveToElement` (hover), `dragAndDrop`, `clickAndHold`, `release`" },
        { h: "Click variants", b: "`doubleClick`, `contextClick` (right-click)" },
        { h: "Keyboard", b: "`keyDown`, `keyUp`, `sendKeys` with modifiers" }
      ],
      rules: [
        "Builder pattern — chain methods, then call `.perform()` at the end.",
        "Nothing happens until `.perform()` — common bug for beginners."
      ]
    },
    realworld: "Zomato menu navigation requires hovering over a cuisine category to reveal sub-cuisines. `.click()` doesn't trigger hover effects; `Actions.moveToElement` does.",
    code: `// File: src/test/java/com/barkbridgebinge/ActionsDemoTest.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.interactions.Actions;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * Hover, right-click, and keyboard combos via the Actions builder.
 *   Hovers:       https://the-internet.herokuapp.com/hovers
 *   Right-click:  https://the-internet.herokuapp.com/context_menu
 *   Key input:    https://the-internet.herokuapp.com/key_presses
 */
public class ActionsDemoTest {

    WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
    }

    @Test
    public void hoverRevealsName() {
        driver.get("https://the-internet.herokuapp.com/hovers");
        WebElement firstAvatar = driver.findElements(By.cssSelector(".figure")).get(0);
        new Actions(driver).moveToElement(firstAvatar).perform();
        String name = driver.findElement(By.cssSelector(".figure:nth-child(3) h5")).getText();
        Assert.assertEquals(name, "name: user1");
    }

    @Test
    public void rightClickShowsContextMenu() {
        driver.get("https://the-internet.herokuapp.com/context_menu");
        WebElement hotspot = driver.findElement(By.id("hot-spot"));
        new Actions(driver).contextClick(hotspot).perform();
        // the site triggers a native JS alert
        String txt = driver.switchTo().alert().getText();
        Assert.assertEquals(txt, "You selected a context menu");
        driver.switchTo().alert().accept();
    }

    @Test
    public void keyboardCombo() {
        driver.get("https://the-internet.herokuapp.com/key_presses");
        new Actions(driver).sendKeys(Keys.ENTER).perform();
        String result = driver.findElement(By.id("result")).getText();
        Assert.assertTrue(result.contains("ENTER"));
    }

    @AfterMethod
    public void tearDown() { if (driver != null) driver.quit(); }
}`,
    javaRefresher: "Actions is a classic *Builder pattern* example — each method returns the same Actions instance, letting you chain calls. The actual execution happens only on `.perform()`.",
    followups: ["When does .perform() get called?", "Difference between Actions and Robot class?", "How do you scroll using Actions?"]
  },
  {
    id: "auto_jsexecutor",
    freq: "star",
    q: "What is JavascriptExecutor? When is it useful?",
    analogy: "Sometimes a Venice gate is jammed. Instead of fixing the latch, you climb over. [JavascriptExecutor](glossary:JavascriptExecutor) is the climb-over.",
    plain: "An interface to run JavaScript inside the browser from your Selenium code.",
    technicalStructured: {
      heading: "When to use it:",
      blocks: [
        { h: "Scroll", b: "Scroll a page or scroll to a specific element." },
        { h: "Force click", b: "Click hidden or overlay-covered elements." },
        { h: "Disabled fields", b: "Set value on a disabled input." },
        { h: "Debugging", b: "Highlight elements with a red border." },
        { h: "Read state", b: "Get document.title, page-ready state, performance metrics." }
      ],
      rules: [
        "JS click bypasses real-user clicks — use it ONLY when native click fails.",
        "Overuse hides real bugs — tests should reflect real users."
      ]
    },
    realworld: "Amazon checkout has a sticky 'Place Order' button that occasionally gets covered by a coupon banner on mobile widths. Native `.click()` throws ElementClickInterceptedException. JS click bypasses the overlay.",
    code: `// File: src/test/java/com/barkbridgebinge/JsExecutorDemoTest.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * Runs JS inside the browser — scroll, force-click, read state.
 *   Site: https://the-internet.herokuapp.com/large  (very tall page — great for scroll)
 */
public class JsExecutorDemoTest {

    WebDriver driver;
    JavascriptExecutor js;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
        js = (JavascriptExecutor) driver;
        driver.get("https://the-internet.herokuapp.com/large");
    }

    @Test
    public void scrollAndReadState() {
        // 1. Scroll a specific element into view (last table cell)
        WebElement lastCell = driver.findElements(By.cssSelector("#large-table td"))
            .get(driver.findElements(By.cssSelector("#large-table td")).size() - 1);
        js.executeScript("arguments[0].scrollIntoView(true);", lastCell);
        Assert.assertTrue(lastCell.isDisplayed());

        // 2. Highlight for debugging (red border for 1 frame)
        js.executeScript("arguments[0].style.border='3px solid red'", lastCell);

        // 3. Read state — document.title
        String title = (String) js.executeScript("return document.title;");
        Assert.assertTrue(title.contains("Internet"));

        // 4. Scroll back to the top
        js.executeScript("window.scrollTo(0, 0);");
    }

    @AfterMethod
    public void tearDown() { if (driver != null) driver.quit(); }
}`,
    javaRefresher: "`(JavascriptExecutor) driver` is *interface casting*. WebDriver actually points to a ChromeDriver object that implements multiple interfaces including JavascriptExecutor.",
    followups: ["Is using JS click a good practice?", "How do you scroll to bottom of page with JS?", "What are the risks of using JavascriptExecutor too much?"]
  },
  {
    id: "auto_screenshot",
    freq: "star",
    q: "How do you take a screenshot on test failure?",
    analogy: "When a K-drama scene goes wrong, the director shouts 'photo of the boom mic in the frame!' Screenshots = evidence for QA reports.",
    plain: "Capture the browser screen at a specific moment — usually on test failure — for debugging.",
    technicalStructured: {
      heading: "Two approaches:",
      blocks: [
        { h: "Manual in test code", b: "Cast driver to `TakesScreenshot`, call `getScreenshotAs(OutputType.FILE)`." },
        { h: "Automatic via Listener", b: "Implement TestNG `ITestListener.onTestFailure()` — captures on every failure without code in each test." }
      ]
    },
    realworld: "Every failure in the Capgemini framework auto-captures: full-page screenshot + URL + browser console logs. Attached to the Extent Report with a single click to view.",
    code: `// File: src/test/java/com/barkbridgebinge/ScreenshotOnFailureTest.java
package com.barkbridgebinge;

import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.ITestResult;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

/**
 * Captures a screenshot ON FAILURE — saves to ./screenshots/.
 *   Site: https://the-internet.herokuapp.com
 *
 * The screenshot logic lives in @AfterMethod so it runs even when the
 * test fails (no need for try/catch inside every test).
 */
public class ScreenshotOnFailureTest {

    WebDriver driver;

    @BeforeMethod
    public void setUp() { driver = new ChromeDriver(); }

    @Test
    public void titleShouldMatch() {
        driver.get("https://the-internet.herokuapp.com");
        // intentionally NOT failing — flip to assertFalse to see a screenshot
        Assert.assertTrue(driver.getTitle().contains("Internet"));
    }

    @AfterMethod
    public void tearDown(ITestResult result) throws Exception {
        if (result.getStatus() == ITestResult.FAILURE && driver != null) {
            File src = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
            Path outDir = Paths.get("screenshots");
            Files.createDirectories(outDir);
            Path dest = outDir.resolve(
                result.getName() + "_" + System.currentTimeMillis() + ".png");
            Files.copy(src.toPath(), dest, StandardCopyOption.REPLACE_EXISTING);
            System.out.println("Screenshot saved: " + dest.toAbsolutePath());
        }
        if (driver != null) driver.quit();
    }
}`,
    followups: ["How do you capture only an element (not full page)?", "How do you attach screenshots to Extent Reports?", "Can you take screenshots in headless mode?"]
  },
  {
    id: "auto_findelement_findelements",
    freq: "star",
    q: "Difference between findElement and findElements?",
    analogy: "findElement = 'fetch the ball' (returns ONE). findElements = 'fetch ALL balls in the garden' (returns a list, even empty).",
    plain: "Two methods that look similar but behave very differently when no match is found.",
    technicalStructured: {
      heading: "Behavior side-by-side:",
      blocks: [
        { h: "findElement", b: "Returns ONE WebElement. Throws NoSuchElementException if not found." },
        { h: "findElements", b: "Returns `List<WebElement>`. Empty list if not found — no exception." }
      ],
      rules: [
        "Use findElements for counts, presence checks, iterating over items.",
        "Use findElement when you expect exactly one element."
      ]
    },
    realworld: "Swiggy search: after submitting 'biryani', loop through findElements to verify each restaurant card has price + delivery time. Empty list = test data issue, not a code crash.",
    code: `// File: src/test/java/com/barkbridgebinge/FindElementsDemoTest.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.time.Duration;
import java.util.List;

/**
 * findElement vs findElements behaviour on a real table page.
 *   Site: https://the-internet.herokuapp.com/tables
 */
public class FindElementsDemoTest {

    WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
        driver.get("https://the-internet.herokuapp.com/tables");
    }

    @Test
    public void countAndIterate() {
        // findElements — returns List, EMPTY if no match (no exception)
        List<WebElement> rows = driver.findElements(By.cssSelector("#table1 tbody tr"));
        Assert.assertEquals(rows.size(), 4, "Table1 should have 4 rows");

        // Presence check WITHOUT try/catch
        boolean hasGhostElement = !driver.findElements(By.id("definitely-not-here")).isEmpty();
        Assert.assertFalse(hasGhostElement);

        // Iterate and assert per-row
        for (WebElement row : rows) {
            Assert.assertTrue(row.getText().contains("@"),
                "Each row should contain an email address");
        }
    }

    @Test
    public void findElementFindsFirstOnly() {
        // findElement — returns the FIRST match, throws NoSuchElementException if zero
        WebElement firstRow = driver.findElement(By.cssSelector("#table1 tbody tr"));
        Assert.assertTrue(firstRow.isDisplayed());
    }

    @AfterMethod
    public void tearDown() { if (driver != null) driver.quit(); }
}`,
    javaRefresher: "`List<WebElement>` uses [generics](glossary:Generics) — `<WebElement>` means 'a List that holds WebElement objects'. Compile-time type safety, no casting needed.",
    followups: ["How do you handle NoSuchElementException?", "What is StaleElementReferenceException?", "How to assert an element is not present?"]
  },
  {
    id: "auto_exceptions",
    freq: "star",
    q: "What are common Selenium exceptions and how do you handle them?",
    analogy: "Exceptions are the K-drama plot twists. Try-catch is the umbrella you keep ready.",
    plain: "A Java mechanism to handle runtime errors gracefully without crashing the program.",
    technicalStructured: {
      heading: "Most common Selenium exceptions:",
      blocks: [
        { h: "NoSuchElementException", b: "Locator didn't match. Fix: better locator OR explicit wait." },
        { h: "TimeoutException", b: "Wait expired before condition met. Fix: increase wait OR check if app is actually rendering." },
        { h: "StaleElementReferenceException", b: "Element was found, but DOM changed. Fix: re-find the element." },
        { h: "ElementClickInterceptedException", b: "Another element is in front. Fix: scroll into view OR JS click." },
        { h: "ElementNotInteractableException", b: "Element is there but disabled/hidden. Fix: wait for it to become interactable." }
      ]
    },
    realworld: "PhonePe checkout sometimes shows a 'Pro tip' coupon overlay over the Pay button. The framework catches ElementClickInterceptedException and falls back to JS click — test passes without manual intervention.",
    code: `// File: src/test/java/com/barkbridgebinge/ExceptionsDemoTest.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.NoSuchElementException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * Catches common Selenium exceptions deliberately.
 *   Site: https://the-internet.herokuapp.com/login
 */
public class ExceptionsDemoTest {

    WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(3));
        driver.get("https://the-internet.herokuapp.com/login");
    }

    @Test
    public void noSuchElementIsCaught() {
        boolean caught = false;
        try {
            driver.findElement(By.id("this-id-does-not-exist"));
        } catch (NoSuchElementException e) {
            caught = true;
            System.out.println("Caught expected NoSuchElementException: " + e.getMessage().split("\n")[0]);
        }
        Assert.assertTrue(caught, "Should have thrown NoSuchElementException");
    }

    @Test
    public void jsClickFallback() {
        // Real users would just click — we deliberately use JS click to show the fallback pattern
        WebElement submit = driver.findElement(By.cssSelector("button[type='submit']"));
        try {
            submit.click();
        } catch (Exception e) {
            System.out.println("Native click failed, falling back to JS click");
            ((JavascriptExecutor) driver).executeScript("arguments[0].click();", submit);
        }
        // We didn't fill creds — expect the invalid-username flash
        String flash = driver.findElement(By.id("flash")).getText();
        Assert.assertTrue(flash.contains("username is invalid"));
    }

    @AfterMethod
    public void tearDown() { if (driver != null) driver.quit(); }
}`,
    followups: ["Checked vs unchecked exceptions?", "What is StaleElementReferenceException?", "When would you catch a generic Exception vs specific?"]
  },
  {
    id: "auto_java_collections",
    freq: "hot",
    q: "Java for-each loops and Collections (you'll use these constantly)",
    isJavaRefresher: true,
    analogy: "A for-each loop is the dog walking through every gondola in a row to sniff each — no counting, just 'for each gondola, sniff it'.",
    plain: "Loops to iterate over collections without an index. Collections hold groups of objects.",
    technicalStructured: {
      heading: "Quick reference:",
      blocks: [
        { h: "for-each syntax", b: "`for (Type item : collection) { ... }`. Works on any Iterable." },
        { h: "ArrayList", b: "Ordered, indexed. Use for lists of WebElements." },
        { h: "HashMap", b: "Key-value pairs. Use for config, headers." },
        { h: "HashSet", b: "Unique values. Use for de-duplication." }
      ]
    },
    realworld: "Iterate over all visible Amazon products, click each, verify the product detail page title matches the card title. for-each + assertion = a one-test multi-product validation.",
    code: `// File: src/test/java/com/barkbridgebinge/CollectionsDemoTest.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.time.Duration;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Iterates over WebElements with for-each + uses HashMap for config.
 *   Site: https://the-internet.herokuapp.com/tables
 */
public class CollectionsDemoTest {

    WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
        driver.get("https://the-internet.herokuapp.com/tables");
    }

    @Test
    public void forEachOverWebElements() {
        List<WebElement> rows = driver.findElements(By.cssSelector("#table1 tbody tr"));
        int count = 0;
        for (WebElement row : rows) {
            Assert.assertTrue(row.getText().contains("@"));
            count++;
        }
        Assert.assertEquals(count, 4);
    }

    @Test
    public void hashMapForConfig() {
        Map<String, String> config = new HashMap<>();
        config.put("browser", "chrome");
        config.put("env", "qa");
        config.put("baseUrl", "https://the-internet.herokuapp.com");

        for (Map.Entry<String, String> e : config.entrySet()) {
            System.out.println(e.getKey() + " = " + e.getValue());
        }
        Assert.assertEquals(config.get("browser"), "chrome");
        Assert.assertEquals(config.size(), 3);
    }

    @AfterMethod
    public void tearDown() { if (driver != null) driver.quit(); }
}`,
    followups: ["Difference between ArrayList and LinkedList?", "When to use HashMap vs TreeMap?", "Can you modify a list while iterating?"]
  },
  {
    id: "auto_cucumber",
    freq: "pin",
    q: "What is Cucumber / BDD?",
    analogy: "BDD is writing the K-drama in plain English so producers, writers, and viewers all understand. Then the actors (code) follow the script.",
    plain: "[BDD](glossary:BDD) = Behavior-Driven Development. Write tests in plain-English Given/When/Then format, bind to code.",
    technicalStructured: {
      heading: "BDD workflow:",
      blocks: [
        { h: "Write feature file", b: "In [Gherkin](glossary:Gherkin) — Given/When/Then steps." },
        { h: "Map to step definitions", b: "Each Gherkin step matches a Java method." },
        { h: "Run with [Cucumber](glossary:Cucumber)", b: "Cucumber framework reads features and runs corresponding steps." }
      ]
    },
    realworld: "Razorpay product team writes acceptance criteria in Gherkin. QA uses the SAME file as the test. Devs, QA, PM share one source of truth.",
    code: `// =====================================================================
// REFERENCE ONLY — NOT RUNNABLE AS A SINGLE .JAVA FILE
// ---------------------------------------------------------------------
// Cucumber needs a SEPARATE project layout:
//   src/test/resources/features/<file>.feature   ← Gherkin
//   src/test/java/.../StepDefinitions.java       ← Java glue
// plus the cucumber-java + cucumber-testng Maven dependencies.
// The download zip ships Selenium + TestNG only — add Cucumber yourself
// in pom.xml if you want to run this end-to-end. See cucumber.io/docs.
// =====================================================================

// ----- src/test/resources/features/login.feature -----
Feature: Login

  Scenario: Successful login
    Given I am on the practice login page
    When I enter "tomsmith" as username
    And I enter "SuperSecretPassword!" as password
    And I click the login button
    Then I should see the secure area banner

// ----- src/test/java/.../StepDefinitions.java -----
import io.cucumber.java.en.*;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;

public class StepDefinitions {

    WebDriver driver = new ChromeDriver();

    @Given("I am on the practice login page")
    public void openLogin() {
        driver.get("https://the-internet.herokuapp.com/login");
    }

    @When("I enter {string} as username")
    public void enterUsername(String user) {
        driver.findElement(By.id("username")).sendKeys(user);
    }

    @When("I enter {string} as password")
    public void enterPassword(String pass) {
        driver.findElement(By.id("password")).sendKeys(pass);
    }

    @When("I click the login button")
    public void clickLogin() {
        driver.findElement(By.cssSelector("button[type='submit']")).click();
    }

    @Then("I should see the secure area banner")
    public void verify() {
        String flash = driver.findElement(By.id("flash")).getText();
        Assert.assertTrue(flash.contains("secure area"));
        driver.quit();
    }
}`,
    followups: ["BDD vs TDD?", "Pros and cons of Cucumber?", "Who writes feature files?"]
  },
  {
    id: "auto_ci_jenkins",
    freq: "star",
    q: "How is your automation framework integrated with Jenkins?",
    analogy: "Jenkins is the producer who calls 'roll camera' at 2 AM every night to film all the K-drama scenes again — without anyone in the studio.",
    plain: "Jenkins is a server that runs your tests on a schedule or trigger — usually on every code push or nightly.",
    technicalStructured: {
      heading: "Standard CI flow:",
      blocks: [
        { h: "1. Code lives in Git", b: "Tests + framework + page objects." },
        { h: "2. Jenkins job watches Git", b: "On push, clone the repo." },
        { h: "3. Build with Maven", b: "`mvn clean test -DsuiteXmlFile=regression.xml`." },
        { h: "4. Publish reports", b: "Extent / Allure report posted as HTML artifact." },
        { h: "5. Notify team", b: "Slack / Email on failure." }
      ]
    },
    realworld: "TCS Banking team Jenkins pipeline: 1200 tests run on every PR. Slack channel #qa-banking gets a green/red emoji every morning. Reports linked for one-click access.",
    code: `// =====================================================================
// REFERENCE ONLY — this is a Jenkinsfile (Groovy), NOT Java.
// Save it as 'Jenkinsfile' at the ROOT of your repo, then point a
// Jenkins "Pipeline" job at the repo. Requires Jenkins + plugins:
//   git, htmlpublisher, slack (optional).
// =====================================================================

pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps { git 'https://github.com/myorg/qa-automation.git' }
        }
        stage('Test') {
            steps {
                sh 'mvn clean test -DsuiteXmlFile=src/test/resources/regression.xml'
            }
        }
        stage('Publish Report') {
            steps {
                publishHTML([
                    reportDir: 'target/extent-reports',
                    reportFiles: 'index.html',
                    reportName: 'Extent Report'
                ])
            }
        }
    }

    post {
        failure {
            slackSend channel: '#qa-alerts',
                      message: "Tests failed on \${env.JOB_NAME}"
        }
    }
}`,
    followups: ["What is a Jenkinsfile?", "What's the difference between freestyle and pipeline jobs?", "How do you run tests in parallel on Jenkins?"]
  },
  {
    id: "auto_grid",
    freq: "pin",
    q: "What is Selenium Grid?",
    analogy: "Selenium Grid is the K-drama production company filming on 10 sets at once — each set is a different browser/OS combo.",
    plain: "A way to run Selenium tests in parallel across multiple machines, browsers, and OSes from one entry point.",
    technicalStructured: {
      heading: "How it works:",
      blocks: [
        { h: "Hub", b: "Central server that distributes tests to nodes." },
        { h: "Nodes", b: "Worker machines with browsers installed." },
        { h: "Selenium 4 Grid", b: "Modes — standalone, hub+node, distributed. Rebuilt entirely from Grid 3." }
      ]
    },
    realworld: "Most teams now use cloud grids (BrowserStack, Sauce Labs, LambdaTest) instead of self-hosted. Same code, easier maintenance, 100+ browser/OS combos available instantly.",
    code: `// File: src/test/java/com/barkbridgebinge/GridDemoTest.java
package com.barkbridgebinge;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.remote.RemoteWebDriver;
import org.testng.Assert;
import org.testng.SkipException;
import org.testng.annotations.Test;

import java.net.URL;

/**
 * REQUIRES a running Selenium 4 Grid hub.
 * Start one locally with:
 *   java -jar selenium-server-4.20.0.jar standalone --port 4444
 * Then export GRID_URL=http://localhost:4444  before running this test.
 *
 * Without the env var the test SKIPS cleanly (no failure noise).
 */
public class GridDemoTest {

    @Test
    public void runOnGrid() throws Exception {
        String hub = System.getenv("GRID_URL");
        if (hub == null || hub.isBlank()) {
            throw new SkipException("Set GRID_URL env var to your Selenium hub to run this test.");
        }

        ChromeOptions opts = new ChromeOptions();
        opts.setBrowserVersion("");          // any
        opts.setPlatformName("any");

        WebDriver driver = new RemoteWebDriver(new URL(hub), opts);
        try {
            driver.get("https://the-internet.herokuapp.com");
            Assert.assertTrue(driver.getTitle().contains("Internet"));
        } finally {
            driver.quit();
        }
    }
}`,
    followups: ["Selenium Grid 3 vs 4?", "What is a cloud Selenium grid?", "How do you decide grid vs local execution?"]
  },
  {
    id: "auto_reports",
    freq: "pin",
    q: "How do you generate reports? Extent vs Allure?",
    analogy: "Without reports, your tests are like a movie no one watched — they happened, but no one knows the result.",
    plain: "Reports turn test results into readable HTML — pass/fail counts, screenshots, logs, durations.",
    technicalStructured: {
      heading: "Two popular options:",
      blocks: [
        { h: "[Extent Reports](glossary:Extent Reports)", b: "Standalone library. Beautiful HTML reports. Easier to integrate." },
        { h: "[Allure](glossary:Allure)", b: "Framework-agnostic. Rich dashboards. Trends across runs." }
      ]
    },
    realworld: "Capgemini uses Extent + auto-screenshots on failure. TCS uses Allure for executive dashboards showing pass rates over time.",
    code: `// =====================================================================
// REFERENCE ONLY — Extent Reports needs its own Maven dependency:
//   <dependency>
//     <groupId>com.aventstack</groupId>
//     <artifactId>extentreports</artifactId>
//     <version>5.1.1</version>
//   </dependency>
// Add that to pom.xml of the generated project before running.
// =====================================================================

import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.reporter.ExtentSparkReporter;
import org.testng.ITestResult;
import org.testng.annotations.*;

import java.lang.reflect.Method;

public class ExtentReportDemo {

    static ExtentReports extent;
    ExtentTest test;

    @BeforeSuite
    public void initReport() {
        extent = new ExtentReports();
        extent.attachReporter(
            new ExtentSparkReporter("target/extent-reports/index.html"));
    }

    @BeforeMethod
    public void startTest(Method method) {
        test = extent.createTest(method.getName());
    }

    @AfterMethod
    public void endTest(ITestResult result) {
        if (result.getStatus() == ITestResult.FAILURE) {
            test.fail(result.getThrowable());
        } else if (result.getStatus() == ITestResult.SUCCESS) {
            test.pass("Test passed");
        } else {
            test.skip("Test skipped");
        }
    }

    @AfterSuite
    public void flushReport() {
        extent.flush();
    }

    @Test
    public void sampleTest() {
        org.testng.Assert.assertTrue(true);
    }
}`,
    followups: ["How do you attach screenshots to a report?", "Can you customize Extent themes?", "What metrics do you show in a report?"]
  },
  {
    id: "auto_appium",
    freq: "pin",
    q: "Have you used Appium? How is it different from Selenium?",
    analogy: "If Selenium is the dog trained for browser tricks, Appium is the dog trained for phone tricks.",
    plain: "Appium = Selenium for mobile apps. Same WebDriver protocol, different drivers for iOS and Android.",
    technicalStructured: {
      heading: "Quick comparison:",
      blocks: [
        { h: "Same", b: "WebDriver protocol, locators (id, xpath), waits." },
        { h: "Different", b: "Drivers (UIAutomator2, XCUITest), capabilities (deviceName, app path), gestures (swipe, tap, pinch)." },
        { h: "App types", b: "Native apps, hybrid apps, mobile web." }
      ]
    },
    realworld: "Swiggy QA runs Appium tests on a device farm — 30 Android models + 10 iOS models. Tests run nightly. Bugs found before release.",
    code: `// =====================================================================
// REFERENCE ONLY — needs Appium server + real APK + Maven deps:
//   <dependency>
//     <groupId>io.appium</groupId>
//     <artifactId>java-client</artifactId>
//     <version>9.2.2</version>
//   </dependency>
// Plus Appium 2.x running locally (npm install -g appium) and an
// Android emulator or USB-debug device. Then point APP_PATH at a real
// .apk on your disk before running.
// =====================================================================

import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.options.UiAutomator2Options;
import org.openqa.selenium.By;

import java.net.URL;

public class AppiumDemo {

    public static void main(String[] args) throws Exception {
        String appPath = System.getenv("APP_PATH");      // e.g. /Users/you/app.apk
        if (appPath == null) {
            System.out.println("Set APP_PATH env var to a real .apk to run this demo.");
            return;
        }

        UiAutomator2Options opts = new UiAutomator2Options()
            .setDeviceName("Pixel 6")
            .setApp(appPath);

        AndroidDriver driver = new AndroidDriver(
            new URL("http://localhost:4723/"), opts);
        try {
            driver.findElement(By.id("com.example:id/search")).sendKeys("hello");
        } finally {
            driver.quit();
        }
    }
}`,
    followups: ["What is XCUITest?", "How do you test gestures in Appium?", "Real device vs emulator — which is better for testing?"]
  },
  {
    id: "auto_headless",
    freq: "pin",
    q: "What is headless browser testing?",
    analogy: "A headless browser is a ninja — it does everything a normal browser does, but invisibly. Perfect for servers that have no display.",
    plain: "Running tests in a browser that doesn't render a visible UI. Faster, lighter, perfect for CI.",
    technicalStructured: {
      heading: "When to use headless:",
      blocks: [
        { h: "CI/CD", b: "Servers don't have monitors — headless is required." },
        { h: "Faster execution", b: "No rendering overhead." },
        { h: "Resource-constrained environments", b: "Less memory, less CPU." }
      ],
      rules: ["For local debugging, run with UI. For CI, run headless.", "Some bugs only manifest with rendering — keep a few headed runs."]
    },
    realworld: "GitHub Actions running Selenium tests — all headless. Local developer runs same tests in headed mode to watch them execute.",
    code: `// File: src/test/java/com/barkbridgebinge/HeadlessDemoTest.java
package com.barkbridgebinge;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.testng.Assert;
import org.testng.annotations.Test;

/**
 * Runs Chrome with no visible window — ideal for CI.
 *   Site: https://the-internet.herokuapp.com
 */
public class HeadlessDemoTest {

    @Test
    public void runHeadless() {
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless=new",          // invisible window
                             "--no-sandbox",            // Docker on Linux
                             "--disable-dev-shm-usage", // Docker /dev/shm fix
                             "--window-size=1920,1080");// fake desktop size

        WebDriver driver = new ChromeDriver(options);
        try {
            driver.get("https://the-internet.herokuapp.com");
            Assert.assertTrue(driver.getTitle().contains("Internet"));
        } finally {
            driver.quit();
        }
    }
}`,
    explain: "Line 1: ChromeOptions is a 'settings bag' for Chrome. We make a new empty bag.\nLine 2: '--headless=new' tells Chrome to run WITHOUT opening a window — perfect for CI servers.\nLine 3: '--no-sandbox' disables Chrome's sandbox (needed on Linux Docker containers).\nLine 4: '--disable-dev-shm-usage' avoids /dev/shm crashes inside Docker (small shared memory).\nLine 5: '--window-size=1920,1080' fakes a desktop resolution so responsive CSS renders correctly.\nLast line: pass the options bag while creating the driver — Chrome now starts invisibly.",
    followups: ["Difference between --headless and --headless=new?", "Can headless tests take screenshots?", "What are the disadvantages of headless testing?"]
  },

  // ===================== NEWLY ADDED — high-frequency interview gaps + beginner code =====================
  {
    id: "auto_page_factory",
    freq: "hot",
    q: "What is Page Factory and the @FindBy annotation in Selenium?",
    analogy: "Plain POM = you fetch your tools from the toolbox EVERY time you need one. Page Factory = the toolbox auto-hands you the right tool when you reach out.",
    plain: "Page Factory is Selenium's built-in helper that AUTO-INITIALIZES `WebElement` fields using @FindBy annotations — less boilerplate than plain POM.",
    technicalStructured: {
      heading: "Key APIs:",
      blocks: [
        { h: "@FindBy", b: "Annotation on a WebElement field — `@FindBy(id=\"email\") WebElement email;`" },
        { h: "PageFactory.initElements(driver, this)", b: "Call in constructor. Wires every annotated field to a lazy proxy." },
        { h: "Lazy initialization", b: "Element is NOT located until you call .click() / .sendKeys() on it." },
        { h: "@FindBys / @FindAll", b: "Combine multiple locators (AND / OR)." }
      ],
      rules: [
        "Each method call re-locates the element under the hood → fewer StaleElement errors.",
        "Don't use Page Factory inside SPAs that re-render frequently — caching can backfire."
      ]
    },
    realworld: "Most enterprise frameworks at Capgemini/Infosys still use Page Factory because it cuts page-object code by ~40% and reads like a contract.",
    code: `// File: LoginPagePFTest.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

/**
 * Page Factory pattern on a real form.
 *   Site: https://the-internet.herokuapp.com/login
 *   Creds: tomsmith / SuperSecretPassword!
 */
public class LoginPagePFTest {

    // ---------- Page Object (inner class for a single-file demo) ----------
    public static class LoginPagePF {
        WebDriver driver;

        @FindBy(id = "username")        WebElement userField;
        @FindBy(id = "password")        WebElement passField;
        @FindBy(css = "button[type='submit']") WebElement loginBtn;

        public LoginPagePF(WebDriver driver) {
            this.driver = driver;
            PageFactory.initElements(driver, this);   // wires @FindBy proxies
        }

        public void login(String user, String pwd) {
            userField.sendKeys(user);
            passField.sendKeys(pwd);
            loginBtn.click();
        }
    }

    // ---------- Test ----------
    WebDriver driver;

    @BeforeMethod public void setUp() {
        driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/login");
    }

    @Test public void loginSucceeds() {
        new LoginPagePF(driver).login("tomsmith", "SuperSecretPassword!");
        String flash = driver.findElement(By.id("flash")).getText();
        Assert.assertTrue(flash.contains("secure area"));
    }

    @AfterMethod public void tearDown() {
        if (driver != null) driver.quit();
    }
}`,
    explain: "@FindBy fields are EMPTY PROXIES until the first time you call .sendKeys()/.click() — that's when Selenium runs driver.findElement(By.id(\"username\")). This is called lazy initialization.\nPageFactory.initElements wires every annotated field to its proxy. Without this call the fields stay null.\nThe page object exposes ONE business method `login()` — the test reads like English with zero Selenium clutter.\nWe nest LoginPagePF inside the test class only so the whole demo lives in a single .java file. In real projects each page is its own class.",
    followups: ["What is the difference between POM and Page Factory?", "What is AjaxElementLocatorFactory?", "When does Page Factory cause StaleElement issues?"]
  },
  {
    id: "auto_chromeoptions_deep",
    freq: "hot",
    q: "ChromeOptions deep-dive — the most useful flags every QA must know",
    analogy: "ChromeOptions = the settings menu of your browser, but set BEFORE launch. Like booking a hotel room with 'no smoking, sea view, late check-out' before you arrive.",
    plain: "A configuration object passed to ChromeDriver to control browser behaviour — flags, prefs, mobile emulation, extensions, downloads.",
    technicalStructured: {
      heading: "Top flags asked in interviews:",
      blocks: [
        { h: "--headless=new", b: "Modern headless mode (Selenium 4 / Chrome 109+)." },
        { h: "--incognito", b: "Private browsing — no history/cache between tests." },
        { h: "--start-maximized", b: "Window starts maximized." },
        { h: "--disable-notifications", b: "Auto-blocks browser notification popups." },
        { h: "--remote-allow-origins=*", b: "Fix for CDP/origin errors in Selenium 4." },
        { h: "prefs map", b: "Set download folder, disable PDF viewer, accept cookies." },
        { h: "Mobile emulation", b: "Simulate iPhone/Android via setExperimentalOption(\"mobileEmulation\", ...)." }
      ]
    },
    realworld: "Every real CI setup uses 6–8 flags together: headless + no-sandbox + disable-dev-shm + window-size + incognito + remote-allow-origins + disable-notifications + custom download folder.",
    code: `// File: ChromeOptionsDemo.java
package com.barkbridgebinge;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.testng.annotations.Test;

import java.util.HashMap;
import java.util.Map;

public class ChromeOptionsDemo {

    @Test
    public void launchWithAllOptions() {
        ChromeOptions options = new ChromeOptions();

        // --- Arguments (command-line flags) ---
        options.addArguments("--start-maximized");
        options.addArguments("--incognito");
        options.addArguments("--disable-notifications");
        options.addArguments("--remote-allow-origins=*");

        // --- Preferences (key-value settings) ---
        Map<String, Object> prefs = new HashMap<>();
        prefs.put("download.default_directory", "/Users/qa/Downloads");
        prefs.put("plugins.always_open_pdf_externally", true);  // download PDFs instead of preview
        options.setExperimentalOption("prefs", prefs);

        // --- Mobile emulation (optional) ---
        Map<String, String> mobile = new HashMap<>();
        mobile.put("deviceName", "iPhone 12 Pro");
        options.setExperimentalOption("mobileEmulation", mobile);

        WebDriver driver = new ChromeDriver(options);
        driver.get("https://the-internet.herokuapp.com");
        driver.quit();
    }
}`,
    explain: "Lines 1–10: standard imports + HashMap for the prefs map.\nLines 15–22: arguments are CLI flags Chrome reads at startup. addArguments accepts as many as you pass.\nLines 25–28: 'prefs' are deeper settings (like Chrome's Settings page). We set the download folder + force PDFs to download instead of opening in the browser preview.\nLines 31–33: mobile emulation — Selenium pretends to be an iPhone. Useful for responsive tests without Appium.\nLine 35: pass the fully-configured options bag while creating ChromeDriver.\nLast line: driver.quit() always — never leak browser instances.",
    followups: ["Difference between addArguments and setExperimentalOption?", "How do you suppress 'Chrome is being controlled by automated software'?", "Can you load a Chrome extension via options?"]
  },
  {
    id: "auto_cookies_selenium",
    freq: "star",
    q: "How do you handle Cookies in Selenium? (save, add, delete)",
    analogy: "Cookies = the bracelet at a wristband-entry concert. Selenium can read it, copy it onto a fresh person, or rip it off — saving you the queue (login) every time.",
    plain: "Selenium exposes driver.manage() APIs to GET, ADD, and DELETE cookies — useful for skipping login in tests.",
    technicalStructured: {
      heading: "Key APIs:",
      blocks: [
        { h: "getCookies()", b: "Returns Set<Cookie> for the current domain." },
        { h: "getCookieNamed(name)", b: "Get a specific cookie by name." },
        { h: "addCookie(cookie)", b: "Add a cookie — useful to fake login." },
        { h: "deleteCookieNamed / deleteAllCookies", b: "Remove cookies." }
      ],
      rules: [
        "You can only add cookies for the CURRENT domain — load the site FIRST, then add.",
        "Use cookie-based login to make test suites 10× faster."
      ]
    },
    realworld: "Swiggy automation suite: login ONCE in @BeforeSuite, save cookies to a file. Every test in @BeforeMethod loads the file → injects cookies → user is 'logged in' without the slow UI flow. ~7 min saved per 100-test run.",
    code: `// File: CookieDemo.java
package com.barkbridgebinge;

import org.openqa.selenium.Cookie;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

import java.util.Set;

/**
 * Cookie APIs against a real site that actually sets cookies.
 *   Site: https://the-internet.herokuapp.com
 */
public class CookieDemo {

    @Test
    public void cookieFlow() {
        WebDriver driver = new ChromeDriver();
        try {
            driver.get("https://the-internet.herokuapp.com");

            // 1. Read all cookies the site has set so far
            Set<Cookie> cookies = driver.manage().getCookies();
            System.out.println("Total cookies: " + cookies.size());
            for (Cookie c : cookies) {
                System.out.println(c.getName() + " = " + c.getValue());
            }

            // 2. Add a custom cookie (in real life: a session token to fake login)
            Cookie sessionCookie = new Cookie("session_id", "abc123xyz");
            driver.manage().addCookie(sessionCookie);

            // 3. Read a specific cookie
            Cookie s = driver.manage().getCookieNamed("session_id");
            Assert.assertEquals(s.getValue(), "abc123xyz");

            // 4. Delete just one cookie
            driver.manage().deleteCookieNamed("session_id");
            Assert.assertNull(driver.manage().getCookieNamed("session_id"));

            // 5. Nuke everything
            driver.manage().deleteAllCookies();
            Assert.assertEquals(driver.manage().getCookies().size(), 0);
        } finally {
            driver.quit();
        }
    }
}`,
    explain: "driver.get FIRST — cookies live per-domain, so you can't add them on an empty page.\ngetCookies returns every cookie the site has set. We loop and print name + value.\nBuild a new Cookie object and add it. After this, the browser will send 'session_id=abc123xyz' on every request to the same domain.\ngetCookieNamed fetches one specific cookie — useful to inspect or assert.\ndeleteCookieNamed removes one; deleteAllCookies clears everything — great for a clean state between tests.",
    followups: ["How to share cookies across browser sessions?", "Can you set httpOnly cookies via Selenium?", "How to handle the EU cookie consent banner?"]
  },
  {
    id: "auto_selenium4_relative_locators",
    freq: "star",
    q: "Selenium 4 Relative Locators — above / below / near / toLeftOf / toRightOf",
    analogy: "Like giving directions in an Indian colony — 'the chai stall to the LEFT of the temple, BELOW the banyan tree'. You don't need the exact GPS — you find it relative to landmarks.",
    plain: "Selenium 4 added 5 relative locators that find an element based on its POSITION relative to another element — useful when the target has no good ID/class.",
    technicalStructured: {
      heading: "The 5 directions:",
      blocks: [
        { h: "above(elementOrLocator)", b: "Find element positioned above the anchor." },
        { h: "below(elementOrLocator)", b: "Find element positioned below the anchor." },
        { h: "toLeftOf(elementOrLocator)", b: "Find element to the LEFT of the anchor." },
        { h: "toRightOf(elementOrLocator)", b: "Find element to the RIGHT of the anchor." },
        { h: "near(elementOrLocator, atMostDistanceInPixels)", b: "Find element within X pixels of anchor (default 50)." }
      ],
      rules: ["Chainable: with(tagName(\"input\")).below(label).toRightOf(icon).", "Slower than CSS/XPath — only use when classic locators don't exist."]
    },
    realworld: "Login form where the password input has no id — but its <label>Password</label> does. Use: `RelativeLocator.with(tagName(\"input\")).below(passwordLabel)`. Cleaner than fragile XPath siblings.",
    code: `// File: RelativeLocatorsDemo.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

import static org.openqa.selenium.support.locators.RelativeLocator.with;

/**
 * Selenium 4 relative locators against a real login form.
 *   Site: https://the-internet.herokuapp.com/login
 *
 * The form has stable <label> elements above the inputs:
 *    <label>Username</label> <input id="username" ...>
 *    <label>Password</label> <input id="password" ...>
 * We deliberately ignore the ids and find each input BELOW its label.
 */
public class RelativeLocatorsDemo {

    @Test
    public void findUsingRelative() {
        WebDriver driver = new ChromeDriver();
        try {
            driver.get("https://the-internet.herokuapp.com/login");

            // Stable anchors: the label texts
            WebElement userLabel = driver.findElement(
                By.xpath("//label[normalize-space()='Username']"));
            WebElement passLabel = driver.findElement(
                By.xpath("//label[normalize-space()='Password']"));

            // Find the INPUT directly BELOW each label — no id needed
            WebElement userInput = driver.findElement(
                with(By.tagName("input")).below(userLabel));
            WebElement passInput = driver.findElement(
                with(By.tagName("input")).below(passLabel));

            userInput.sendKeys("tomsmith");
            passInput.sendKeys("SuperSecretPassword!");

            // The submit BUTTON is BELOW the password input
            driver.findElement(with(By.tagName("button")).below(passInput)).click();

            Assert.assertTrue(
                driver.findElement(By.id("flash")).getText().contains("secure area"));
        } finally {
            driver.quit();
        }
    }
}`,
    explain: "Static import of RelativeLocator.with — lets us write 'with(...)' instead of the fully-qualified name.\nFirst we find a STABLE anchor (the <label> text rarely changes).\nThen we ask Selenium: find an <input> tag positioned BELOW that label. Returns the input even though we never referenced its id.\nThe same trick finds the submit button BELOW the password input — we don't need a CSS selector for it.\nRelative locators are slower than CSS because Selenium runs JavaScript to compute element rectangles — use only when normal locators don't exist.",
    followups: ["Why are relative locators slower than CSS?", "How does 'near' calculate distance?", "Can relative locators be combined with XPath?"]
  },
  {
    id: "auto_soft_hard_assertions",
    freq: "hot",
    q: "Hard Assertion vs Soft Assertion in TestNG — when to use which?",
    analogy: "Hard assertion = a strict teacher who throws you out at the FIRST wrong answer. Soft assertion = a patient teacher who lets you finish the exam, then tells you ALL your mistakes at the end.",
    plain: "Hard (Assert) stops the test on first failure. Soft (SoftAssert) collects all failures and reports them when you call assertAll().",
    technicalStructured: {
      heading: "Comparison:",
      blocks: [
        { h: "Assert (hard)", b: "Throws AssertionError immediately. Rest of test method does NOT execute." },
        { h: "SoftAssert (soft)", b: "Records the failure. Test continues. assertAll() at the end throws ONE combined error listing all failures." },
        { h: "When to use hard", b: "Pre-conditions — if login fails, no point checking dashboard." },
        { h: "When to use soft", b: "Validating MANY independent fields on one page (10 fields of a profile)." }
      ],
      rules: [
        "ALWAYS call softAssert.assertAll() at the end — else failures are silently swallowed.",
        "Don't overuse soft — if 2 fields fail, the test should fail with all 2 reported, not stop at the first."
      ]
    },
    realworld: "Order-summary page — soft assert that 12 fields (id, items, total, address, tax, …) are correct. Without soft, you'd fix 12 bugs across 12 runs. With soft, you see all 12 in ONE run.",
    code: `// File: SoftAssertDemo.java
package com.barkbridgebinge;

import org.testng.Assert;
import org.testng.asserts.SoftAssert;
import org.testng.annotations.Test;

public class SoftAssertDemo {

    @Test
    public void hardAssertExample() {
        Assert.assertEquals(2 + 2, 4);    // passes
        Assert.assertEquals(2 + 2, 5);    // FAILS — next line never runs
        Assert.assertEquals(2 + 2, 4);    // skipped
    }

    @Test
    public void softAssertExample() {
        SoftAssert sa = new SoftAssert();

        sa.assertEquals(2 + 2, 4, "math basic");      // pass
        sa.assertEquals("hello".length(), 6, "len");  // FAIL — recorded
        sa.assertTrue(false, "boolean check");        // FAIL — recorded
        sa.assertEquals(10 / 2, 5, "division");        // pass

        sa.assertAll();   // throws one combined error listing all failures
    }
}`,
    explain: "Lines 11–14: hard assertion demo. The second line fails → AssertionError → test stops. Line 14 is never executed.\nLine 19: create a SoftAssert object — this is your 'failure collector'.\nLines 21–24: each sa.assertX call CHECKS but does NOT throw. Failures are stored inside sa.\nLine 26: assertAll() inspects the collector. If empty → test passes. If any failures → throws ONE error containing all of them.\nRule of thumb: FORGET assertAll() = silent green test even when assertions failed. Always end soft-assert tests with assertAll().",
    followups: ["What happens if you don't call assertAll()?", "Can you mix Assert and SoftAssert in one test?", "What is the equivalent of SoftAssert in JUnit 5?"]
  },
  {
    id: "auto_retry_analyzer",
    freq: "star",
    q: "How do you implement Test Retry in TestNG (IRetryAnalyzer)?",
    analogy: "Like an exam re-attempt — if a student fails due to a power cut (flaky issue), give them 2 more chances before marking 'Failed'.",
    plain: "Flaky tests can be RETRIED automatically using TestNG's IRetryAnalyzer interface — without modifying the test itself.",
    technicalStructured: {
      heading: "Three pieces required:",
      blocks: [
        { h: "1. RetryAnalyzer class", b: "Implements IRetryAnalyzer. retry(result) returns true while count < maxRetries." },
        { h: "2. Attach to test", b: "Annotation: @Test(retryAnalyzer = MyRetry.class)" },
        { h: "3. Or auto-attach", b: "An IAnnotationTransformer Listener can set retryAnalyzer on EVERY test globally." }
      ],
      rules: [
        "Use sparingly — retrying hides real bugs.",
        "Always log WHY a retry happened, not silently."
      ]
    },
    realworld: "Swiggy's UI suite has 800 tests. ~30 are flaky due to animations. Retry analyzer with maxRetries=2 cut nightly false-fail rate from 12% to 1.5%. Long-term they fix the flaky ones one by one.",
    code: `// File: RetryDemo.java
package com.barkbridgebinge;

import org.testng.IRetryAnalyzer;
import org.testng.ITestResult;
import org.testng.Assert;
import org.testng.annotations.Test;

public class RetryDemo {

    /** Retry analyzer — retries a failed test up to 2 times. */
    public static class MyRetry implements IRetryAnalyzer {
        int count = 0;
        int maxRetries = 2;

        @Override
        public boolean retry(ITestResult result) {
            if (count < maxRetries) {
                count++;
                System.out.println(">>> Retrying " + result.getName() + " attempt " + count);
                return true;   // YES, run again
            }
            return false;      // give up, mark failed
        }
    }

    /** A flaky test that fails 60% of the time. */
    @Test(retryAnalyzer = MyRetry.class)
    public void flakyTest() {
        double r = Math.random();
        System.out.println("Random = " + r);
        Assert.assertTrue(r > 0.6, "Random was too low");
    }
}`,
    explain: "Lines 12–14: counter and max — keep them as instance fields so they persist across retry calls within one test.\nLines 16–22: retry() is called by TestNG WHEN a test fails. If we return true → TestNG re-runs the test. We cap at 2 retries to avoid infinite loops.\nLine 27: the @Test annotation has retryAnalyzer = MyRetry.class — TestNG knows which retry policy to apply.\nLines 28–31: a deliberately flaky test using Math.random. On a typical run you'll see the test fail, retry once, retry twice, then pass or finally fail.\nTo apply this to ALL tests automatically, write an IAnnotationTransformer listener and register it in testng.xml — no need to annotate every @Test.",
    followups: ["What is IAnnotationTransformer?", "How do you mark a retried-but-finally-failing test?", "Is auto-retry a good or bad practice?"]
  },
  {
    id: "auto_testng_xml_structure",
    freq: "hot",
    q: "Explain the structure of a testng.xml file (with example)",
    analogy: "testng.xml = the wedding planner's master sheet — which events (suites), at which venues (tests), with which guest lists (classes), in which order, on which day, in parallel halls or one after another.",
    plain: "An XML file that controls WHICH tests run, in WHAT ORDER, WITH WHAT PARAMETERS, in PARALLEL or sequentially. The entry point for TestNG.",
    technicalStructured: {
      heading: "Anatomy:",
      blocks: [
        { h: "<suite>", b: "Top tag. Attributes: name, parallel (none/methods/tests/classes/instances), thread-count." },
        { h: "<parameter>", b: "Key-value pairs injected into @Parameters methods." },
        { h: "<test>", b: "A test bucket inside the suite. Has its own classes/groups." },
        { h: "<groups>", b: "Include / exclude groups by name (smoke, regression, P1)." },
        { h: "<classes>", b: "List of test classes to run." },
        { h: "<listeners>", b: "Register listener classes (reports, retries)." }
      ]
    },
    realworld: "Typical pattern: one testng-smoke.xml for the 30 quick tests CI runs on every PR, one testng-regression.xml for the 800 nightly tests. Same code, different XMLs.",
    code: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">

<suite name="SwiggyRegression" parallel="tests" thread-count="3">

    <parameter name="browser" value="chrome"/>
    <parameter name="env" value="staging"/>

    <listeners>
        <listener class-name="com.barkbridgebinge.MyReportListener"/>
    </listeners>

    <test name="Login Tests">
        <groups>
            <run>
                <include name="smoke"/>
                <exclude name="broken"/>
            </run>
        </groups>
        <classes>
            <class name="com.barkbridgebinge.LoginTest"/>
            <class name="com.barkbridgebinge.LogoutTest"/>
        </classes>
    </test>

    <test name="Cart Tests">
        <classes>
            <class name="com.barkbridgebinge.CartTest"/>
            <class name="com.barkbridgebinge.CheckoutTest"/>
        </classes>
    </test>

</suite>`,
    explain: "Line 1–2: XML declaration + TestNG DTD (downloaded once, lets IDEs auto-complete tags).\nLine 4: <suite> is the root. parallel=\"tests\" means the two <test> blocks below run on SEPARATE threads. thread-count=3 caps concurrency.\nLines 6–7: parameters readable inside test code via @Parameters({\"browser\",\"env\"}).\nLines 9–11: register a custom listener (your reporter / retry transformer).\nLines 13–24: 'Login Tests' bucket — filters to GROUPS named 'smoke', excludes 'broken'. Then lists 2 classes to run.\nLines 26–31: 'Cart Tests' bucket — no group filter, runs both classes.\nAt runtime TestNG fires 'Login Tests' and 'Cart Tests' in parallel; classes inside each test run sequentially unless you change parallel attribute.",
    followups: ["Difference between parallel='methods' and parallel='classes'?", "Can you run a single test from a class via XML?", "What is <suite-files>?"]
  },
  {
    id: "auto_listeners_deep",
    freq: "star",
    q: "TestNG Listeners — ITestListener, IAnnotationTransformer (deep dive)",
    analogy: "Listeners = the security cameras at a mall — they don't change what shoppers do, but they RECORD and REACT (alarm on theft, log entries on entry).",
    plain: "Interfaces TestNG calls at well-defined lifecycle points (test start, test fail, suite end) so you can run extra code — reporting, screenshots, retries — without modifying tests.",
    technicalStructured: {
      heading: "Most useful listener interfaces:",
      blocks: [
        { h: "ITestListener", b: "onTestStart, onTestSuccess, onTestFailure, onTestSkipped, onStart, onFinish." },
        { h: "ISuiteListener", b: "onStart, onFinish of the whole suite." },
        { h: "IAnnotationTransformer", b: "Modify @Test annotations at runtime (e.g., attach RetryAnalyzer globally)." },
        { h: "IInvokedMethodListener", b: "beforeInvocation / afterInvocation — finer than ITestListener; includes config methods." },
        { h: "IReporter", b: "Generate custom HTML reports after suite finishes." }
      ],
      rules: ["Register listeners via @Listeners on a class OR in testng.xml OR via ServiceLoader meta-inf."]
    },
    realworld: "Capgemini's standard framework uses ONE listener that: takes a screenshot on every fail, logs to Log4j, retries flaky tests, attaches the screenshot to Extent Report. ~250 lines of code reused across 200 projects.",
    code: `// File: MyReportListener.java
package com.barkbridgebinge;

import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.testng.ITestContext;
import org.testng.ITestListener;
import org.testng.ITestResult;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Paths;

public class MyReportListener implements ITestListener {

    @Override
    public void onTestStart(ITestResult result) {
        System.out.println("▶ START: " + result.getName());
    }

    @Override
    public void onTestSuccess(ITestResult result) {
        System.out.println("✅ PASS:  " + result.getName());
    }

    @Override
    public void onTestFailure(ITestResult result) {
        System.out.println("❌ FAIL:  " + result.getName());
        // attempt screenshot — assumes test class has a 'driver' field
        try {
            Object inst = result.getInstance();
            WebDriver driver = (WebDriver) inst.getClass().getField("driver").get(inst);
            File src = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
            Files.copy(src.toPath(),
                       Paths.get("screenshots/" + result.getName() + ".png"));
        } catch (Exception ignored) { /* test class had no driver — skip */ }
    }

    @Override
    public void onTestSkipped(ITestResult result) {
        System.out.println("⚠️  SKIP: " + result.getName());
    }

    @Override
    public void onFinish(ITestContext ctx) {
        System.out.println("Suite done. Passed: " + ctx.getPassedTests().size()
                         + ", Failed: " + ctx.getFailedTests().size());
    }
}`,
    explain: "Line 15: implement ITestListener — TestNG will discover and call our methods automatically.\nLines 17–20: onTestStart fires before every @Test method. Great place to log or open a browser.\nLines 22–25: onTestSuccess for green tests.\nLines 27–37: onTestFailure — TestNG passes ITestResult containing the test name, throwable, instance, etc. We reflect to grab the test instance's 'driver' field and snap a screenshot. The try/catch keeps the listener safe even for non-UI tests.\nLines 39–42: onTestSkipped covers @Test(dependsOnMethods=…) skips.\nLines 44–48: onFinish runs once after the entire test context — perfect for summary lines or sending a Slack message.\nRegister this listener in testng.xml under <listeners> and every test in the suite gets the behaviour for free.",
    followups: ["Difference between ITestListener and IInvokedMethodListener?", "Can listeners modify test data?", "What is the order of listener execution?"]
  },
  {
    id: "auto_log4j",
    freq: "star",
    q: "How do you add Log4j2 logging to a Selenium framework?",
    analogy: "System.out.println is like writing a note on a napkin. Log4j is a leather-bound journal with chapters (DEBUG/INFO/WARN/ERROR), date-stamps, and copies (file + console).",
    plain: "Log4j2 is the industry standard logging library — configurable levels, multiple appenders (console, file, rolling file, mail), no recompile needed.",
    technicalStructured: {
      heading: "Setup in 3 steps:",
      blocks: [
        { h: "1. Add dependency", b: "log4j-api + log4j-core in pom.xml." },
        { h: "2. Add log4j2.xml under src/main/resources", b: "Define appenders (console, file) + root logger level." },
        { h: "3. Use in code", b: "Logger log = LogManager.getLogger(MyClass.class); log.info(\"...\");" }
      ],
      rules: [
        "Levels: TRACE < DEBUG < INFO < WARN < ERROR < FATAL.",
        "Change level in XML to silence DEBUG in production runs."
      ]
    },
    realworld: "Most QA frameworks pipe Log4j output to: console (live feed) + rolling file (history) + ELK/Splunk (search across runs). One config change rotates from 'log everything' to 'log only errors' on production runs.",
    code: `<!-- File: src/main/resources/log4j2.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<Configuration status="WARN">
    <Appenders>
        <Console name="Console" target="SYSTEM_OUT">
            <PatternLayout pattern="%d{HH:mm:ss} [%t] %-5level %logger{36} - %msg%n"/>
        </Console>
        <RollingFile name="File" fileName="logs/test.log"
                     filePattern="logs/test-%d{yyyy-MM-dd}-%i.log.gz">
            <PatternLayout pattern="%d %-5level [%t] %c - %msg%n"/>
            <Policies>
                <SizeBasedTriggeringPolicy size="10 MB"/>
            </Policies>
        </RollingFile>
    </Appenders>
    <Loggers>
        <Root level="info">
            <AppenderRef ref="Console"/>
            <AppenderRef ref="File"/>
        </Root>
    </Loggers>
</Configuration>

/* === File: LogDemo.java === */
package com.barkbridgebinge;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.testng.annotations.Test;

public class LogDemo {
    private static final Logger log = LogManager.getLogger(LogDemo.class);

    @Test
    public void logExample() {
        log.info("Test started");
        log.debug("Calculating sum...");
        int sum = 2 + 3;
        log.info("Sum = {}", sum);
        log.warn("Watch out — value is suspiciously small");
        try { throw new RuntimeException("kaboom"); }
        catch (Exception e) { log.error("Caught error", e); }
    }
}`,
    explain: "XML lines 4–7: Console appender — writes pretty-formatted log lines to standard out.\nLines 8–14: RollingFile appender — writes to logs/test.log, but starts a NEW gzipped file every 10 MB or every day.\nLines 16–21: Root logger at INFO level → DEBUG is suppressed by default. Both appenders receive log messages.\nJava lines 30: one Logger per class (convention). LogManager.getLogger reads log4j2.xml on first call.\nLines 33–40: log.info / debug / warn / error are level-tagged. {} is a placeholder — Log4j2 substitutes the next arg (lazy, faster than string concat). log.error with the exception prints the full stacktrace.\nTo see DEBUG messages: change <Root level=\"info\"> to <Root level=\"debug\"> — no recompile needed.",
    followups: ["Difference between Log4j and Log4j2?", "What is a rolling file appender?", "How do you log Selenium driver actions automatically?"]
  },
  {
    id: "auto_pom_xml_explained",
    freq: "hot",
    q: "Explain a Maven pom.xml for a Selenium + TestNG project (line by line)",
    analogy: "pom.xml = the recipe card — lists ingredients (dependencies), oven settings (Java version), and serving instructions (build steps).",
    plain: "pom.xml is Maven's master configuration file — coordinates of your project, its dependencies, the Java version, and how to build/test it.",
    technicalStructured: {
      heading: "Top sections of a pom.xml:",
      blocks: [
        { h: "<modelVersion>", b: "Always 4.0.0 (Maven's POM model version)." },
        { h: "groupId / artifactId / version", b: "The unique 'address' of this project. com.barkbridgebinge / selenium-tests / 1.0.0." },
        { h: "<properties>", b: "Reusable values — Java version, encoding, plugin versions." },
        { h: "<dependencies>", b: "Libraries Maven downloads from Maven Central." },
        { h: "<build><plugins>", b: "Build-time plugins — compiler, surefire (runs tests), jar packaging." }
      ]
    },
    realworld: "Every Selenium project at every Indian service company has this exact shape. Knowing what each line does = instant credibility in interviews.",
    code: `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0">

    <modelVersion>4.0.0</modelVersion>

    <!-- Project coordinates -->
    <groupId>com.barkbridgebinge</groupId>
    <artifactId>selenium-tests</artifactId>
    <version>1.0.0</version>

    <!-- Common values -->
    <properties>
        <maven.compiler.source>17</maven.compiler.source>
        <maven.compiler.target>17</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
        <selenium.version>4.20.0</selenium.version>
        <testng.version>7.10.2</testng.version>
    </properties>

    <dependencies>
        <!-- Selenium Java -->
        <dependency>
            <groupId>org.seleniumhq.selenium</groupId>
            <artifactId>selenium-java</artifactId>
            <version>\${selenium.version}</version>
        </dependency>

        <!-- TestNG -->
        <dependency>
            <groupId>org.testng</groupId>
            <artifactId>testng</artifactId>
            <version>\${testng.version}</version>
            <scope>test</scope>
        </dependency>

        <!-- Log4j2 -->
        <dependency>
            <groupId>org.apache.logging.log4j</groupId>
            <artifactId>log4j-core</artifactId>
            <version>2.23.1</version>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <!-- Compile Java to bytecode -->
            <plugin>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.13.0</version>
            </plugin>

            <!-- Run TestNG suites from testng.xml -->
            <plugin>
                <artifactId>maven-surefire-plugin</artifactId>
                <version>3.2.5</version>
                <configuration>
                    <suiteXmlFiles>
                        <suiteXmlFile>testng.xml</suiteXmlFile>
                    </suiteXmlFiles>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>`,
    explain: "Lines 4: modelVersion is ALWAYS 4.0.0 — never change.\nLines 7–9: this project's unique coordinates. If someone else wants to use you as a library, they'd reference these exact three lines.\nLines 12–18: <properties> stores reusable values. We use \\${selenium.version} below — change once, propagate everywhere.\nLines 21–25: Selenium dependency. Maven downloads selenium-java + all its sub-modules from Maven Central.\nLines 28–33: TestNG with scope=test — meaning it's only on the classpath while running tests, not bundled into your shipping JAR.\nLines 36–40: Log4j2 core.\nLines 46–49: maven-compiler-plugin tells Maven HOW to compile (Java 17 here).\nLines 52–61: maven-surefire-plugin is the test runner — its suiteXmlFiles points to testng.xml. Running `mvn test` reads this file and executes the suite.\nTry: `mvn clean test` from the project root — Maven downloads everything, compiles, runs tests, produces target/surefire-reports/.",
    followups: ["What is the difference between compile and test scope?", "What is dependency mediation in Maven?", "How do you exclude a transitive dependency?"]
  },
  {
    id: "auto_db_verification",
    freq: "star",
    q: "How do you verify database data from a Selenium test? (JDBC basics)",
    analogy: "UI tests verify the front of house. DB verification = peeking into the kitchen to confirm the cook actually wrote your order on the ticket.",
    plain: "After a UI action (e.g., placing an order), open a JDBC connection to the DB and assert that the corresponding row was inserted/updated correctly.",
    technicalStructured: {
      heading: "5 standard JDBC steps:",
      blocks: [
        { h: "1. Add driver dependency", b: "MySQL: mysql-connector-j. PostgreSQL: postgresql." },
        { h: "2. Open connection", b: "DriverManager.getConnection(url, user, pwd)" },
        { h: "3. Create statement", b: "PreparedStatement ps = conn.prepareStatement(\"SELECT … WHERE id=?\");" },
        { h: "4. Execute and read", b: "ResultSet rs = ps.executeQuery(); rs.next(); rs.getString(\"col\");" },
        { h: "5. Close everything", b: "Use try-with-resources to auto-close." }
      ],
      rules: [
        "NEVER concatenate user input into SQL — use PreparedStatement (SQL injection!).",
        "Always close ResultSet → Statement → Connection (or use try-with-resources)."
      ]
    },
    realworld: "Test: 'Place ₹500 order via UI, then verify orders table has status=PENDING, amount=500, payment_id=not null'. Catches bugs where UI shows success but DB rollback failed silently.",
    code: `// File: DBVerifyDemo.java
package com.barkbridgebinge;

import org.testng.Assert;
import org.testng.SkipException;
import org.testng.annotations.Test;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

/**
 * REQUIRES a local MySQL with the schema below + the mysql driver in pom.xml:
 *   <dependency>
 *     <groupId>com.mysql</groupId>
 *     <artifactId>mysql-connector-j</artifactId>
 *     <version>8.4.0</version>
 *   </dependency>
 *
 *   CREATE DATABASE qa_demo;
 *   CREATE TABLE qa_demo.orders (
 *     order_id VARCHAR(20) PRIMARY KEY,
 *     status   VARCHAR(20),
 *     amount   INT
 *   );
 *   INSERT INTO qa_demo.orders VALUES ('9012','PENDING',500);
 *
 * Without DB_URL/DB_USER/DB_PASS env vars the test SKIPS cleanly.
 */
public class DBVerifyDemo {

    @Test
    public void verifyOrderInsertedInDb() throws Exception {
        String url  = System.getenv("DB_URL");   // jdbc:mysql://localhost:3306/qa_demo
        String user = System.getenv("DB_USER");
        String pass = System.getenv("DB_PASS");
        if (url == null || user == null || pass == null) {
            throw new SkipException("Set DB_URL/DB_USER/DB_PASS env vars to run this test.");
        }

        String orderId = "9012";

        try (Connection conn = DriverManager.getConnection(url, user, pass);
             PreparedStatement ps = conn.prepareStatement(
                 "SELECT status, amount FROM orders WHERE order_id = ?")) {

            ps.setString(1, orderId);

            try (ResultSet rs = ps.executeQuery()) {
                Assert.assertTrue(rs.next(), "No row found for order " + orderId);
                Assert.assertEquals(rs.getString("status"), "PENDING");
                Assert.assertEquals(rs.getInt("amount"), 500);
            }
        }
    }
}`,
    explain: "Read credentials from env vars — NEVER hardcode them in real projects. If any is missing we throw SkipException so TestNG marks the test SKIPPED (not FAILED).\ntry-with-resources wraps Connection + PreparedStatement — both auto-closed when block exits.\n'?' is a placeholder. We bind '9012' with ps.setString — safe from SQL injection.\nNested try-with-resources for ResultSet — also auto-closed.\nrs.next() advances to the first row. If no row, returns false — we fail with a clear message.\nThis pattern (UI action → DB verify) is a HUGE confidence boost compared to UI-only tests.",
    followups: ["Why is PreparedStatement safer than Statement?", "How do you read multiple rows?", "What is connection pooling?"]
  },
  {
    id: "auto_browserstack",
    freq: "star",
    q: "How do you run Selenium tests on BrowserStack? (cloud Selenium)",
    analogy: "Selenium Grid in your office = your own car. BrowserStack = Uber — pay-per-ride access to 3000+ real devices/browsers without owning any.",
    plain: "BrowserStack is a cloud service that exposes a Selenium Grid hub. You point your driver at their URL with capabilities, and they spin up the requested device.",
    technicalStructured: {
      heading: "What changes vs local:",
      blocks: [
        { h: "URL", b: "Instead of localhost, use https://USER:KEY@hub-cloud.browserstack.com/wd/hub." },
        { h: "Capabilities", b: "Pass MutableCapabilities with browser, OS, device, BrowserStack-specific options." },
        { h: "RemoteWebDriver", b: "Instead of ChromeDriver, use new RemoteWebDriver(url, caps)." },
        { h: "BrowserStack Local", b: "Tunneling agent to test private/staging URLs." }
      ],
      rules: [
        "NEVER commit USER/KEY to git — use environment variables.",
        "Parallel test count = your BrowserStack plan limit. Going over → queued."
      ]
    },
    realworld: "Indian startups skip Selenium Grid entirely — too much DevOps. BrowserStack at ~$150/month gives 5 parallel sessions across 3000 device combos. Saves a dedicated infra engineer.",
    code: `// File: BrowserStackDemo.java
package com.barkbridgebinge;

import org.openqa.selenium.MutableCapabilities;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.remote.RemoteWebDriver;
import org.testng.Assert;
import org.testng.SkipException;
import org.testng.annotations.Test;

import java.net.URL;
import java.util.HashMap;
import java.util.Map;

/**
 * REQUIRES BROWSERSTACK_USER + BROWSERSTACK_KEY env vars.
 * Sign up at https://www.browserstack.com (free trial) — they appear on the
 * 'Automate' dashboard under 'Username' / 'Access Key'.
 *
 * Without the env vars this test SKIPS cleanly — no noisy failure.
 */
public class BrowserStackDemo {

    @Test
    public void runOnBrowserStack() throws Exception {
        String user = System.getenv("BROWSERSTACK_USER");
        String key  = System.getenv("BROWSERSTACK_KEY");
        if (user == null || key == null) {
            throw new SkipException("Set BROWSERSTACK_USER/BROWSERSTACK_KEY env vars to run this test.");
        }

        Map<String, Object> bstackOptions = new HashMap<>();
        bstackOptions.put("os", "Windows");
        bstackOptions.put("osVersion", "11");
        bstackOptions.put("buildName", "bark-bridge-binge-demo");
        bstackOptions.put("sessionName", "Smoke test");

        MutableCapabilities caps = new MutableCapabilities();
        caps.setCapability("browserName", "Chrome");
        caps.setCapability("browserVersion", "latest");
        caps.setCapability("bstack:options", bstackOptions);

        String hubUrl = "https://" + user + ":" + key + "@hub-cloud.browserstack.com/wd/hub";
        WebDriver driver = new RemoteWebDriver(new URL(hubUrl), caps);
        try {
            driver.get("https://the-internet.herokuapp.com");
            Assert.assertTrue(driver.getTitle().contains("Internet"));
        } finally {
            driver.quit();
        }
    }
}`,
    explain: "Read credentials from environment variables — set them in your shell or CI secrets. SkipException keeps the test SKIPPED (not FAILED) when credentials are absent.\nBrowserStack expects its own options under the 'bstack:options' key. We pick OS, version, and add buildName/sessionName so the BrowserStack dashboard groups results nicely.\nStandard W3C capabilities — browserName + browserVersion go OUTSIDE bstack:options.\nBuild the hub URL with embedded user:key — this is the only auth BrowserStack needs.\nRemoteWebDriver looks identical to ChromeDriver in usage, but it actually talks to BrowserStack's grid over HTTPS.\nThe rest is just normal Selenium — BrowserStack handles spinning up the OS/browser, recording video, taking screenshots.",
    followups: ["What is BrowserStack Local?", "How do you mark a test PASSED/FAILED in BrowserStack?", "Cost trade-off: BrowserStack vs in-house Grid?"]
  },
  {
    id: "auto_stale_element",
    freq: "hot",
    q: "StaleElementReferenceException — deep dive + fixing patterns",
    analogy: "Stale element = phoning the contact saved as 'Mom' but Mom changed her number. The contact exists, the number doesn't. Selenium sees the OLD reference in a freshly re-rendered page.",
    plain: "Thrown when Selenium tries to interact with a WebElement whose underlying DOM node was REPLACED or REMOVED after you located it (often by JS re-render).",
    technicalStructured: {
      heading: "Why it happens + how to fix:",
      blocks: [
        { h: "Root cause", b: "WebElement holds a REFERENCE to a DOM node. JS re-renders → old node detached → reference is now 'stale'." },
        { h: "Fix 1: Re-find on demand", b: "Locate the element FRESHLY just before each action — don't cache." },
        { h: "Fix 2: Retry pattern", b: "Catch StaleElementReferenceException → re-locate → retry up to N times." },
        { h: "Fix 3: ExpectedConditions.refreshed()", b: "wait.until(refreshed(elementToBeClickable(by)));" },
        { h: "Fix 4: Page Factory @CacheLookup ANTI-pattern", b: "@CacheLookup CAUSES stale errors on dynamic pages. Don't use." }
      ],
      rules: [
        "On SPAs (React/Angular) ALWAYS re-find or use refreshed().",
        "If you see stale errors only sometimes → flaky → add explicit wait + re-find."
      ]
    },
    realworld: "Common bug in Razorpay dashboard — clicking 'Refresh' re-renders the entire table. Tests that cached WebElements to the rows broke 30% of the time. Switching to re-find pattern dropped it to 0%.",
    code: `// File: StaleElementDemo.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.StaleElementReferenceException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * Reproduces StaleElementReferenceException and fixes it two ways.
 *   Site: https://the-internet.herokuapp.com/dynamic_controls
 *
 * The page has a checkbox + a Remove/Add button. Clicking Remove DETACHES
 * the checkbox from the DOM — any cached WebElement reference goes stale.
 * Clicking Add re-attaches a fresh one.
 */
public class StaleElementDemo {

    @Test
    public void handleStaleElement() {
        WebDriver driver = new ChromeDriver();
        try {
            driver.get("https://the-internet.herokuapp.com/dynamic_controls");

            By checkboxLocator = By.cssSelector("#checkbox input");
            By removeBtn       = By.cssSelector("#checkbox-example button");

            WebElement checkbox = driver.findElement(checkboxLocator);  // we cache it
            Assert.assertTrue(checkbox.isDisplayed());

            // Click Remove — checkbox gets detached after a short async delay
            driver.findElement(removeBtn).click();

            WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
            wait.until(ExpectedConditions.invisibilityOfElementLocated(checkboxLocator));

            // PATTERN 1 — catch + manual retry with a FRESH lookup
            boolean caught = false;
            try {
                checkbox.isDisplayed();    // touching the cached ref → stale!
            } catch (StaleElementReferenceException e) {
                caught = true;
                System.out.println("Caught stale ref — will re-locate on demand.");
            }
            Assert.assertTrue(caught, "Expected a StaleElementReferenceException");

            // Click Add — page re-attaches the checkbox
            driver.findElement(removeBtn).click();

            // PATTERN 2 — ExpectedConditions.refreshed() auto-re-locates
            WebElement freshCheckbox = wait.until(ExpectedConditions.refreshed(
                ExpectedConditions.visibilityOfElementLocated(checkboxLocator)));
            Assert.assertTrue(freshCheckbox.isDisplayed());
        } finally {
            driver.quit();
        }
    }
}`,
    explain: "We deliberately CACHE the checkbox WebElement, then click Remove. When the page re-renders, the cached reference points at a node that no longer exists — touching it throws StaleElementReferenceException.\nFix pattern 1: catch the exception and do a FRESH driver.findElement(locator). Locators (By objects) never go stale — only WebElements do.\nFix pattern 2: ExpectedConditions.refreshed() wraps another condition and auto-re-locates the element if it goes stale during the wait. Cleaner if you're already using WebDriverWait.\nKey lesson: PREFER returning By locators from page objects rather than long-lived WebElements when the page re-renders.",
    followups: ["What is @CacheLookup in Page Factory?", "Does ExpectedConditions.refreshed work with custom conditions?", "Can JS-only changes cause stale elements?"]
  },
  {
    id: "auto_synchronization",
    freq: "hot",
    q: "Synchronization in Selenium — Implicit, Explicit, Fluent + best practices",
    analogy: "Synchronization = traffic signals between you and the webpage. Without them, your test races ahead before the page is ready and crashes.",
    plain: "Strategies to make Selenium WAIT for the right page state before interacting — the #1 cause of flaky tests when done wrong.",
    technicalStructured: {
      heading: "Three wait types + golden rules:",
      blocks: [
        { h: "Implicit wait", b: "driver.manage().timeouts().implicitlyWait(10s). Global — applies to EVERY findElement. Easy but coarse." },
        { h: "Explicit wait (WebDriverWait)", b: "Wait for a SPECIFIC condition: elementToBeClickable, visibilityOfElementLocated, textToBe, urlContains, …" },
        { h: "Fluent wait", b: "Explicit wait with custom polling interval + ignored exceptions. For tricky waits (slow AJAX)." },
        { h: "Thread.sleep", b: "Hard pause. ANTI-PATTERN. Use ONLY in last resort with a comment explaining why." }
      ],
      rules: [
        "NEVER mix implicit + explicit waits — Selenium docs warn it causes unpredictable timeouts.",
        "Prefer explicit waits — they're targeted and self-documenting.",
        "ExpectedConditions covers 90% of cases. Custom Function<WebDriver,Boolean> for the rest."
      ]
    },
    realworld: "Most flaky Selenium suites have ONE root cause: Thread.sleep(2000) scattered everywhere. Replacing with explicit waits typically cuts flake rate from 15% to <2%.",
    code: `// File: SyncDemo.java
package com.barkbridgebinge;

import org.openqa.selenium.By;
import org.openqa.selenium.NoSuchElementException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.FluentWait;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.Test;

import java.time.Duration;

/**
 * All 3 wait flavours against the Dynamic Loading practice page.
 *   Site: https://the-internet.herokuapp.com/dynamic_loading/2
 *   Clicking Start hides for ~5s, then reveals 'Hello World!'.
 */
public class SyncDemo {

    @Test
    public void syncExamples() {
        WebDriver driver = new ChromeDriver();
        try {
            // (1) Implicit wait — set ONCE per driver (do NOT mix with explicit on same element)
            driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(5));

            driver.get("https://the-internet.herokuapp.com/dynamic_loading/2");
            driver.findElement(By.cssSelector("#start button")).click();

            // (2) Explicit wait — wait for the result element to BECOME visible
            WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));
            WebElement hello = wait.until(
                ExpectedConditions.visibilityOfElementLocated(By.cssSelector("#finish h4")));
            Assert.assertEquals(hello.getText(), "Hello World!");

            // (3) Fluent wait — custom polling + swallow specific exceptions
            FluentWait<WebDriver> fluent = new FluentWait<>(driver)
                .withTimeout(Duration.ofSeconds(10))
                .pollingEvery(Duration.ofMillis(500))
                .ignoring(NoSuchElementException.class);

            WebElement same = fluent.until(d -> d.findElement(By.cssSelector("#finish h4")));
            Assert.assertTrue(same.isDisplayed());
        } finally {
            driver.quit();
        }
    }
}`,
    explain: "(1) Implicit wait: every subsequent findElement waits up to 5s before throwing NoSuchElementException. Set ONCE. Don't mix with explicit waits on the same element.\n(2) Explicit wait: WebDriverWait + visibilityOfElementLocated polls every 500ms until the element is present AND has non-zero size. Returns the WebElement so we use it immediately.\n(3) Fluent wait: like WebDriverWait but you tune the polling interval AND tell it which exceptions to swallow. Pass a lambda — Selenium calls it repeatedly until it returns non-null.\nGolden rule: when a test starts failing on slow machines / CI, the fix is almost always 'replace Thread.sleep with WebDriverWait + ExpectedConditions'.",
    followups: ["What's the default polling interval of WebDriverWait?", "Can FluentWait return a String or Boolean?", "Why is mixing implicit + explicit waits bad?"]
  }
];
