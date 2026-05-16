// data/quizzes.ts

export const QUIZZES = {
  manual: [
    { q: "A bug that crashes the app only on iOS Safari with millions of users is...", o: ["High severity, High priority", "Low severity, Low priority", "High severity, Low priority", "Low severity, High priority"], a: 0, e: "Crashing = High Severity (impact). Millions of users = High Priority (urgency)." },
    { q: "Which testing verifies critical paths work before deeper testing?", o: ["Regression", "Smoke", "UAT", "Stress"], a: 1, e: "Smoke testing is shallow & wide — checks the build is stable enough for further testing." },
    { q: "Equivalence Partitioning is used to...", o: ["Test all possible inputs", "Group similar inputs and test one per group", "Test only the boundary values", "Skip testing entirely"], a: 1, e: "EP groups inputs that behave the same way, then picks one representative per group." },
    { q: "Who typically performs UAT?", o: ["QA team", "Developers", "Business users / end clients", "DevOps engineers"], a: 2, e: "UAT is performed by actual business users who validate the system meets their needs." },
    { q: "Which is NOT a phase of STLC?", o: ["Test Planning", "Test Case Design", "Test Execution", "Code Refactoring"], a: 3, e: "Code refactoring belongs to SDLC. STLC focuses purely on testing activities." },
    { q: "A test case status when it can't run due to a blocker is...", o: ["Failed", "Skipped", "Blocked", "Not Applicable"], a: 2, e: "Blocked = the test couldn't run at all, usually due to environment, data, or dependency issues." },
    { q: "Severity is set by ___; Priority is set by ___.", o: ["PM; Tester", "Tester; PM/Business", "Dev; QA", "Manager; Client"], a: 1, e: "Tester sets severity based on technical impact. PM/Business sets priority based on urgency." },
    { q: "Risk in risk-based testing is calculated as...", o: ["Just Probability", "Just Impact", "Probability × Impact", "Probability + Impact"], a: 2, e: "Risk = Probability of failure × Impact of failure. Score on 1-5 scale, multiply for total risk." },
    { q: "The test pyramid has the most tests at the ___ level.", o: ["UI / E2E", "API / Integration", "Unit", "Manual"], a: 2, e: "Unit tests form the broad base — fast, isolated, cheap. UI tests should be the narrow top." },
    { q: "Which is a NON-functional test?", o: ["Login with valid credentials", "Performance under 1000 users", "Cart total calculation", "Email validation"], a: 1, e: "Performance is non-functional — it's about HOW WELL the system performs, not WHAT it does." }
  ],
  api: [
    { q: "Which HTTP method is idempotent and replaces an entire resource?", o: ["POST", "PUT", "PATCH", "GET"], a: 1, e: "PUT replaces a resource entirely and is idempotent — same result no matter how many calls." },
    { q: "401 vs 403 — which is which?", o: ["401 = forbidden, 403 = not authenticated", "401 = not authenticated, 403 = forbidden", "Both mean the same thing", "Neither involves authentication"], a: 1, e: "401 means you didn't prove who you are. 403 means we know who you are, but you can't access this." },
    { q: "What does REST's 'stateless' principle mean?", o: ["The server stores client state", "Each request contains all info needed; server stores nothing", "Clients can't store state", "Tests must be stateless"], a: 1, e: "Statelessness means each request is self-contained — the server doesn't remember previous requests." },
    { q: "Which tool is Java-based and best for API automation in CI/CD?", o: ["Postman", "REST Assured", "SoapUI manual", "cURL"], a: 1, e: "REST Assured is a Java library, integrates with TestNG/JUnit, perfect for code-driven CI pipelines." },
    { q: "A 429 status code means...", o: ["Server error", "Resource not found", "Too many requests / rate limited", "Unauthorized"], a: 2, e: "429 Too Many Requests — the client has hit a rate limit." },
    { q: "In Postman, to use the output of one request in another, you...", o: ["Hardcode the value", "Use pm.environment.set() and reference with {{var}}", "Manually copy paste", "It can't be done"], a: 1, e: "Save to environment with pm.environment.set('token', value), use as {{token}} in the next request." },
    { q: "JWT has how many parts separated by dots?", o: ["2 parts", "3 parts", "4 parts", "1 part"], a: 1, e: "JWT = Header.Payload.Signature — three base64-encoded parts separated by dots." },
    { q: "201 status code means...", o: ["OK", "Created", "Accepted", "No Content"], a: 1, e: "201 Created — typically returned on successful POST when a new resource is created." },
    { q: "Path param vs Query param — which identifies a specific resource?", o: ["Query", "Path", "Body", "Header"], a: 1, e: "Path param identifies (/users/42). Query param filters or paginates (/users?role=admin)." },
    { q: "Which is NOT idempotent?", o: ["GET", "PUT", "DELETE", "POST"], a: 3, e: "POST creates new resources — calling twice creates two records. Use idempotency keys to make safe." }
  ],
  automation: [
    { q: "Which locator is fastest and most preferred when available?", o: ["XPath", "CSS Selector", "ID", "Class Name"], a: 2, e: "ID is unique and the fastest to look up. Always prefer it when available." },
    { q: "Implicit wait applies to...", o: ["Only one specific element", "All findElement calls globally", "Only AJAX requests", "Page load only"], a: 1, e: "Implicit wait sets a global timeout for all findElement calls." },
    { q: "Page Object Model's main benefit is...", o: ["Faster tests", "Better locators", "Maintainability — locators in one place", "Free Selenium license"], a: 2, e: "POM centralizes locators per page so UI changes require updating one class, not 100 tests." },
    { q: "findElements when no match exists returns...", o: ["null", "Throws NoSuchElementException", "An empty list", "Throws TimeoutException"], a: 2, e: "findElements returns an empty List (no exception). Useful for presence checks and counts." },
    { q: "Which class is used for hover, drag-drop, right-click?", o: ["WebDriverWait", "Actions", "JavascriptExecutor", "Robot"], a: 1, e: "The Actions class handles complex user interactions like hover, drag-drop, key combinations." },
    { q: "ThreadLocal<WebDriver> is used for...", o: ["Faster element lookup", "Per-thread driver isolation for parallel tests", "Database connections", "Screenshot storage"], a: 1, e: "ThreadLocal ensures each test thread has its own WebDriver — essential for safe parallel execution." },
    { q: "Difference between driver.close() and driver.quit()?", o: ["Same thing", "close() closes current tab, quit() ends entire WebDriver session", "quit() is faster", "close() takes a screenshot"], a: 1, e: "close() closes only the current window/tab. quit() closes ALL windows and ends the WebDriver session." },
    { q: "Which annotation runs ONCE before every test method in TestNG?", o: ["@BeforeClass", "@BeforeSuite", "@BeforeMethod", "@BeforeTest"], a: 2, e: "@BeforeMethod runs before each @Test. @BeforeClass runs once per class; @BeforeSuite once per suite." },
    { q: "When does .perform() execute in the Actions class?", o: ["After every chained method", "Only when explicitly called at the end", "Automatically after 5 seconds", "Never"], a: 1, e: "Actions uses the builder pattern — chained methods just build the sequence. Only .perform() executes it." },
    { q: "Which is a Java REFLECTION-based feature TestNG uses?", o: ["Constructors", "Annotations like @Test", "for loops", "If statements"], a: 1, e: "TestNG uses Java reflection at runtime to discover @Test methods, @BeforeMethod hooks, etc." }
  ]
};
