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
    realworld: "Your first interview-grade test: 'Open Swiggy, search for biryani, verify the results contain biryani.' Below is the complete working code:",
    image: { src: "selenium-architecture", alt: "Selenium architecture diagram", caption: "How your Java code talks to a real Chrome browser" },
    code: `// File: src/test/java/SwiggySearchTest.java
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;
import java.time.Duration;

public class SwiggySearchTest {

    WebDriver driver;  // declared so all 3 methods can use it

    @BeforeMethod  // runs BEFORE every @Test
    public void setUp() {
        // STEP 1 — Open browser
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
    }

    @Test
    public void searchForBiryani() {
        // STEP 2 — Act: go to site and search
        driver.get("https://www.swiggy.com");
        driver.findElement(By.id("search-input")).sendKeys("biryani");
        driver.findElement(By.id("search-btn")).click();

        // STEP 3 — Assert: verify result
        String pageText = driver.findElement(By.tagName("body")).getText();
        Assert.assertTrue(
            pageText.toLowerCase().contains("biryani"),
            "Search results should mention biryani but did not"
        );
    }

    @AfterMethod  // runs AFTER every @Test, even on failure
    public void tearDown() {
        // STEP 4 — Cleanup
        if (driver != null) driver.quit();
    }
}`,
    javaRefresher: "**Why this Java setup is standard everywhere.** `WebDriver driver` is the *interface* — we declare the variable as the interface, assign a specific class. Tomorrow we can swap ChromeDriver → FirefoxDriver in ONE line. That's [polymorphism](glossary:Polymorphism). The `@Test`, `@BeforeMethod`, `@AfterMethod` annotations are [TestNG](glossary:TestNG)'s way of telling the framework what each method is — read via [Java reflection](glossary:Reflection) at runtime.",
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
    realworld: "A framework at Accenture for an Aviva insurance portal has 70+ page classes. When the design team renamed all 'btn-' classes to 'button-' app-wide, ONLY page classes were updated — 300 tests passed unchanged.",
    code: `// ===== Page Class =====
// File: src/main/java/pages/LoginPage.java
package pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LoginPage {

    private final WebDriver driver;

    // Locators in ONE place
    private final By emailField = By.id("email");
    private final By passwordField = By.id("password");
    private final By loginButton = By.id("login-btn");
    private final By errorMessage = By.cssSelector(".error-msg");

    public LoginPage(WebDriver driver) {
        this.driver = driver;
    }

    // User actions as methods
    public HomePage loginAs(String email, String password) {
        driver.findElement(emailField).sendKeys(email);
        driver.findElement(passwordField).sendKeys(password);
        driver.findElement(loginButton).click();
        return new HomePage(driver);  // returns the next page
    }

    public String getErrorMessage() {
        return driver.findElement(errorMessage).getText();
    }
}

// ===== Test Class =====
// File: src/test/java/tests/LoginTest.java
package tests;

import org.testng.Assert;
import org.testng.annotations.Test;
import pages.LoginPage;
import pages.HomePage;

public class LoginTest extends BaseTest {

    @Test
    public void shouldLoginSuccessfully() {
        // Reads like English
        HomePage home = new LoginPage(driver)
            .loginAs("aman@cred.club", "Welcome@123");

        Assert.assertTrue(home.isLoaded(), "Home page should load after login");
    }

    @Test
    public void shouldShowErrorOnInvalidPassword() {
        LoginPage login = new LoginPage(driver);
        login.loginAs("aman@cred.club", "wrongpassword");

        Assert.assertEquals(
            login.getErrorMessage(),
            "Invalid credentials"
        );
    }
}`,
    javaRefresher: "Notice `private final WebDriver driver;` — [final](glossary:Encapsulation) means the reference can't be reassigned after the constructor. The constructor uses *dependency injection* — the test passes in the driver, the page doesn't create its own. This makes the page testable and lets multiple pages share one driver.",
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
    code: `// ===== DriverFactory =====
// File: src/main/java/utils/DriverFactory.java
package utils;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.firefox.FirefoxDriver;

public class DriverFactory {

    public static WebDriver create(String browser) {
        switch (browser.toLowerCase()) {
            case "chrome":
                WebDriverManager.chromedriver().setup();
                ChromeOptions opts = new ChromeOptions();
                if (System.getenv("CI") != null) opts.addArguments("--headless=new");
                return new ChromeDriver(opts);
            case "firefox":
                WebDriverManager.firefoxdriver().setup();
                return new FirefoxDriver();
            default:
                throw new IllegalArgumentException("Unsupported browser: " + browser);
        }
    }
}

// ===== BaseTest =====
// File: src/main/java/base/BaseTest.java
package base;

import org.openqa.selenium.WebDriver;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import utils.ConfigReader;
import utils.DriverFactory;

public class BaseTest {

    // ThreadLocal so each parallel test thread has its OWN driver
    private static final ThreadLocal<WebDriver> tlDriver = new ThreadLocal<>();

    protected WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = DriverFactory.create(ConfigReader.get("browser"));
        tlDriver.set(driver);
        driver.manage().window().maximize();
        driver.get(ConfigReader.get("baseUrl"));
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) {
            driver.quit();
            tlDriver.remove();
        }
    }

    public static WebDriver getDriver() {
        return tlDriver.get();
    }
}

// ===== Config Reader =====
// File: src/main/java/utils/ConfigReader.java
package utils;

import java.io.FileReader;
import java.util.Properties;

public class ConfigReader {

    private static final Properties props = new Properties();

    static {
        try {
            props.load(new FileReader("src/test/resources/config.properties"));
        } catch (Exception e) {
            throw new RuntimeException("Could not load config.properties", e);
        }
    }

    public static String get(String key) {
        return System.getProperty(key, props.getProperty(key));
    }
}`,
    javaRefresher: "[ThreadLocal](glossary:ThreadLocal)`<WebDriver>` is critical for parallel tests. Without it, two threads would share one driver and fight over the browser. With ThreadLocal, each thread has its own private copy. The `static {}` block in ConfigReader is a *static initializer* — runs once when the class is first loaded.",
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
    java: `WebDriver driver = new ChromeDriver();
driver.get("https://www.swiggy.com");
System.out.println(driver.getTitle());
driver.quit();`,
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
    code: `driver.findElement(By.id("login-btn")).click();
driver.findElement(By.name("email")).sendKeys("a@b.com");
driver.findElement(By.cssSelector("button.primary[type='submit']")).click();
driver.findElement(By.xpath("//button[contains(text(),'Sign In')]")).click();`,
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
    code: `// Absolute (AVOID)
driver.findElement(By.xpath("/html/body/div[3]/div/form/input"));

// Relative (PREFERRED)
driver.findElement(By.xpath("//input[@name='email']"));

// With contains for dynamic IDs
driver.findElement(By.xpath("//button[contains(@id,'submit-')]"));

// Using axes
driver.findElement(By.xpath("//label[text()='Email']/following-sibling::input"));`,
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
    code: `// Implicit (global)
driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));

// Explicit (per-element)
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));
WebElement payBtn = wait.until(
    ExpectedConditions.elementToBeClickable(By.id("pay"))
);
payBtn.click();

// Fluent (custom polling)
Wait<WebDriver> fwait = new FluentWait<>(driver)
    .withTimeout(Duration.ofSeconds(30))
    .pollingEvery(Duration.ofSeconds(2))
    .ignoring(NoSuchElementException.class);

WebElement el = fwait.until(d -> d.findElement(By.id("otp")));`,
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
    code: `@BeforeMethod
public void setUp() {
    driver = new ChromeDriver();
}

@Test(priority = 1, groups = "smoke")
public void openHomePage() { ... }

@Test(priority = 2, dependsOnMethods = "openHomePage")
public void login() { ... }

@DataProvider(name = "creds")
public Object[][] credentials() {
    return new Object[][] {
        {"a@b.com", "Welcome@1"},
        {"x@y.com", "Welcome@2"}
    };
}

@Test(dataProvider = "creds")
public void loginWith(String email, String pwd) { ... }

@AfterMethod
public void tearDown() {
    driver.quit();
}`,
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
    code: `@DataProvider(name = "users")
public Object[][] readExcel() throws IOException {
    try (FileInputStream fis = new FileInputStream("users.xlsx");
         Workbook wb = new XSSFWorkbook(fis)) {

        Sheet sheet = wb.getSheet("Login");
        int rows = sheet.getLastRowNum();
        Object[][] data = new Object[rows][2];

        for (int i = 1; i <= rows; i++) {
            data[i-1][0] = sheet.getRow(i).getCell(0).getStringCellValue();
            data[i-1][1] = sheet.getRow(i).getCell(1).getStringCellValue();
        }
        return data;
    }
}

@Test(dataProvider = "users")
public void loginTest(String email, String pwd) {
    loginPage.loginAs(email, pwd);
}`,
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
    code: `// Alert
Alert a = driver.switchTo().alert();
System.out.println(a.getText());
a.accept();

// Frame
driver.switchTo().frame("payment-frame");
driver.findElement(By.id("card")).sendKeys("4111...");
driver.switchTo().defaultContent();

// Window
String parent = driver.getWindowHandle();
driver.findElement(By.linkText("Terms")).click();
for (String h : driver.getWindowHandles()) {
    if (!h.equals(parent)) {
        driver.switchTo().window(h);
        break;
    }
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
    code: `Actions act = new Actions(driver);

// Hover
act.moveToElement(driver.findElement(By.id("menu"))).perform();

// Drag & drop
act.dragAndDrop(source, target).perform();

// Right-click
act.contextClick(driver.findElement(By.id("row1"))).perform();

// Ctrl + A
act.keyDown(Keys.CONTROL).sendKeys("a").keyUp(Keys.CONTROL).perform();`,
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
    code: `JavascriptExecutor js = (JavascriptExecutor) driver;

// Scroll to element
WebElement el = driver.findElement(By.id("footer"));
js.executeScript("arguments[0].scrollIntoView(true);", el);

// Force click on overlay-covered button
js.executeScript("arguments[0].click();", el);

// Get page title
String title = (String) js.executeScript("return document.title;");

// Highlight for debugging
js.executeScript("arguments[0].style.border='3px solid red'", el);`,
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
    code: `// Manual screenshot
File src = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
FileUtils.copyFile(src, new File("screenshots/login-fail.png"));

// TestNG Listener — automatic on failure
public class ScreenshotListener implements ITestListener {
    @Override
    public void onTestFailure(ITestResult result) {
        WebDriver driver = BaseTest.getDriver();
        File src = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
        String fileName = "screenshots/" + result.getName() + "_" + System.currentTimeMillis() + ".png";
        try {
            FileUtils.copyFile(src, new File(fileName));
            Reporter.log("Screenshot: " + fileName);
        } catch (IOException e) {
            e.printStackTrace();
        }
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
    code: `// Count search results without exception
List<WebElement> items = driver.findElements(By.cssSelector(".product-card"));
System.out.println("Products on page: " + items.size());

// Presence check without try/catch
boolean toastShown = !driver.findElements(By.id("toast-success")).isEmpty();

// Iterate
for (WebElement item : items) {
    Assert.assertTrue(item.getText().contains("₹"), "Price missing");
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
    code: `try {
    WebElement el = driver.findElement(By.id("submit"));
    el.click();
} catch (NoSuchElementException e) {
    log.error("Submit button not found, capturing screenshot.");
    takeScreenshot();
    throw e;
} catch (ElementClickInterceptedException e) {
    log.warn("Click intercepted, falling back to JS click.");
    ((JavascriptExecutor) driver).executeScript(
        "arguments[0].click();",
        driver.findElement(By.id("submit"))
    );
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
    code: `// for-each over WebElements
List<WebElement> rows = driver.findElements(By.cssSelector("table tr"));
for (WebElement row : rows) {
    System.out.println(row.getText());
}

// HashMap for config
Map<String, String> config = new HashMap<>();
config.put("browser", "chrome");
config.put("env", "qa");
for (Map.Entry<String, String> e : config.entrySet()) {
    System.out.println(e.getKey() + " = " + e.getValue());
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
    code: `# login.feature
Feature: Login

  Scenario: Successful login
    Given I am on the login page
    When I enter "aman@cred.club" as email
    And I enter "Welcome@123" as password
    And I click the login button
    Then I should be on the home page

# StepDefinitions.java
@Given("I am on the login page")
public void openLogin() {
    driver.get("https://cred.club/login");
}

@When("I enter {string} as email")
public void enterEmail(String email) {
    driver.findElement(By.id("email")).sendKeys(email);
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
    code: `// Jenkinsfile (Declarative Pipeline)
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
            slackSend channel: '#qa-alerts', message: "Tests failed on \${env.JOB_NAME}"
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
    code: `// Use RemoteWebDriver to connect to a grid hub
DesiredCapabilities caps = new DesiredCapabilities();
caps.setBrowserName("chrome");
caps.setPlatform(Platform.WINDOWS);

WebDriver driver = new RemoteWebDriver(
    new URL("http://grid-hub.company.com:4444/wd/hub"),
    caps
);

driver.get("https://swiggy.com");`,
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
    code: `// Extent Reports - in BaseTest or Listener
ExtentReports extent = new ExtentReports();
extent.attachReporter(new ExtentSparkReporter("target/extent-reports/index.html"));

@BeforeMethod
public void setUp(Method method) {
    test = extent.createTest(method.getName());
}

@AfterMethod
public void tearDown(ITestResult result) {
    if (result.getStatus() == ITestResult.FAILURE) {
        test.fail(result.getThrowable());
        test.addScreenCaptureFromPath(screenshotPath);
    } else {
        test.pass("Test passed");
    }
    driver.quit();
}

@AfterSuite
public void flushReport() {
    extent.flush();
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
    code: `DesiredCapabilities caps = new DesiredCapabilities();
caps.setCapability("platformName", "Android");
caps.setCapability("deviceName", "Pixel 6");
caps.setCapability("app", "/path/to/swiggy.apk");
caps.setCapability("automationName", "UiAutomator2");

AppiumDriver driver = new AndroidDriver(
    new URL("http://localhost:4723/wd/hub"), caps
);

driver.findElement(By.id("com.swiggy:id/search")).sendKeys("biryani");`,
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
    code: `ChromeOptions options = new ChromeOptions();
options.addArguments("--headless=new");
options.addArguments("--no-sandbox");
options.addArguments("--disable-dev-shm-usage");
options.addArguments("--window-size=1920,1080");

WebDriver driver = new ChromeDriver(options);`,
    followups: ["Difference between --headless and --headless=new?", "Can headless tests take screenshots?", "What are the disadvantages of headless testing?"]
  }
];
