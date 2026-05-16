// data/manual.ts

export const MANUAL_PREREQS = {
  title: "Manual Testing — Prerequisites",
  intro: "Before you start, here's everything you should already know (or learn alongside) to confidently call yourself a Manual Tester.",
  items: [
    {
      h: "Basic computer literacy",
      d: "Comfortable using Windows or macOS, opening apps, working with files, taking screenshots, using browsers."
    },
    {
      h: "Domain awareness",
      d: "A general sense of how the apps you'll test work — e-commerce (Amazon), fintech (PhonePe), food (Swiggy), banking. You'll test these or similar apps."
    },
    {
      h: "Software basics",
      d: "Understand what a browser, server, database, and API loosely are. You don't need to code — just know they exist."
    },
    {
      h: "Tools to install",
      d: "JIRA (for bug tracking — free tier), TestRail or Zephyr (test case management), Notepad++/VS Code (for notes), screen recorder (ShareX or Loom)."
    },
    {
      h: "Mindset",
      d: "Curiosity (\"what if I do this weird thing?\"), patience (test cases are repetitive), attention to detail (you spot what others miss)."
    },
    {
      h: "Soft skills",
      d: "Clear written English (bug reports), communication with devs, ability to disagree politely when a dev says 'works on my machine'."
    }
  ]
};

export const MANUAL = [
  // ===================== FOUNDATION CARDS =====================
  {
    id: "m_found_tc",
    foundation: true,
    freq: "hot",
    q: "FOUNDATION: How do I write a manual test case? (Format every Indian QA team uses)",
    analogy: "A test case is the recipe a chef in Venice follows. Skip 'soak the ladyfingers in espresso' and just write 'make tiramisu' — chaos. A good test case removes guesswork so a brand-new tester can execute it identically.",
    plain: "A test case is a documented set of inputs, conditions, and steps to verify if a specific feature works as expected. Companies use a standard table format so anyone — including a future you — can execute it.",
    technicalStructured: {
      heading: "The standard test-case fields every Indian company uses:",
      blocks: [
        { h: "Identity", b: "**Test Case ID** (TC_LOGIN_001), **Module/Feature** (Login), **Title** (one-line summary)" },
        { h: "Setup", b: "**Pre-conditions** (what must be true before you start) and **Test Data** (exact values — email, password, OTP)" },
        { h: "Execution", b: "**Steps** — numbered, clear, action-oriented. Each step should be doable by someone who has never seen the app." },
        { h: "Verification", b: "**Expected Result** (what should happen) vs **Actual Result** (what did happen — filled at execution time)" },
        { h: "Outcome", b: "**Status**: Pass / Fail / Blocked / Skipped, plus **Priority** (P1/P2/P3), **Author**, **Execution Date**" }
      ],
      rules: [
        "ONE test case = ONE behaviour. Don't combine 'login + add to cart' in one case.",
        "Steps must be reproducible by a stranger. No 'login and check'. Use 'enter X, click Y, verify Z'.",
        "Never assume the environment. Specify the build, browser, OS."
      ]
    },
    realworld: "Below is a real Swiggy login test case in the exact format used at TCS, Infosys, and Capgemini:",
    image: { src: "swiggy-login", alt: "Swiggy login screen mockup", caption: "The login screen we're writing test cases for" },
    testTable: [
      { id: "TC_SL_001", desc: "Valid mobile + valid OTP login", pre: "App installed, location enabled", steps: "1. Open Swiggy 2. Enter mobile 9876543210 3. Tap Send OTP 4. Enter 6-digit OTP from SMS 5. Tap Verify", expected: "Home page loads with restaurants nearby", status: "Pass ✅", severity: "Critical", priority: "P1" },
      { id: "TC_SL_002", desc: "Mobile less than 10 digits", pre: "Login screen open", steps: "1. Enter 9 digits 2. Tap Send OTP", expected: "Inline error: 'Enter valid 10-digit number'. Button stays disabled.", status: "Fail ❌", severity: "Medium", priority: "P2" },
      { id: "TC_SL_003", desc: "OTP entered 31s after expiry", pre: "OTP sent 31 seconds ago", steps: "1. Wait 31 seconds 2. Enter received OTP 3. Tap Verify", expected: "Error: 'OTP expired. Request a new one'", status: "Pass ✅", severity: "High", priority: "P2" }
    ],
    followups: ["What's the difference between a test case and a test scenario?", "What is a test data sheet?", "How do you handle test cases for negative scenarios?"]
  },

  // ===================== HIGH-FREQUENCY QUESTIONS =====================
  {
    id: "m_test_def",
    freq: "hot",
    q: "What is software testing? Why do we need it?",
    analogy: "Imagine a K-drama where the lead's secret twin is revealed in episode 14 — but the writers forgot to introduce him in episode 1. Testing is what stops that plot hole from reaching viewers.",
    plain: "Testing is the act of checking that software does what it's supposed to do — and doesn't do what it isn't. The goal is confidence that the product is ready for real users.",
    technicalStructured: {
      heading: "Two halves of testing:",
      blocks: [
        { h: "Verification", b: "'Are we building the product right?' — done through reviews, walkthroughs, document checks. No code is run." },
        { h: "Validation", b: "'Are we building the right product?' — done through actual test execution on real builds." }
      ],
      rules: [
        "Testing reduces risk; it can never prove a product is bug-free.",
        "Early testing is 100× cheaper than late testing."
      ]
    },
    realworld: "Before [Swiggy](glossary:Swiggy) releases the new 'Schedule Order' feature, QA validates: user can pick a time slot, the kitchen receives the order at the right moment, payment is held correctly, and cancellations refund the right amount.",
    image: { src: "testing-pyramid", alt: "Testing pyramid", caption: "Why testing matters at every layer" },
    followups: ["What's the difference between QA and QC?", "What is verification vs validation?", "Can we ship software without testing?"]
  },
  {
    id: "m_sdlc_stlc",
    freq: "hot",
    q: "Difference between SDLC and STLC?",
    analogy: "SDLC is the whole K-drama production — writing, casting, shooting, editing, airing. STLC is the script supervisor walking the set making sure no one wears the wrong wig in episode 7.",
    plain: "[SDLC](glossary:SDLC) is the full journey of building a product. [STLC](glossary:STLC) is the testing-specific journey that runs in parallel with SDLC.",
    technicalStructured: {
      heading: "SDLC phases vs STLC phases:",
      blocks: [
        { h: "SDLC", b: "Requirement → Design → Development → Testing → Deployment → Maintenance" },
        { h: "STLC", b: "Requirement Analysis → Test Planning → Test Case Design → Environment Setup → Test Execution → Test Closure" }
      ],
      rules: [
        "STLC begins as soon as requirements are baselined — not after dev is done.",
        "STLC is a subset of SDLC focused entirely on quality."
      ]
    },
    realworld: "At [Razorpay](glossary:UPI), while dev is writing code for a new UPI flow (SDLC: Development), QA is already writing test cases from the requirement doc (STLC: Test Case Design). Both run in parallel — that's shift-left testing.",
    flowchart: {
      title: "STLC — the testing life cycle",
      nodes: ["Requirement Analysis", "Test Planning", "Test Case Design", "Environment Setup", "Test Execution", "Test Closure"]
    },
    followups: ["What is shift-left testing?", "Which STLC phase is most critical?", "What is an entry and exit criteria?"]
  },
  {
    id: "m_sev_pri",
    freq: "hot",
    q: "Severity vs Priority — explain with examples.",
    analogy: "Severity = how badly the K-drama lead is hurt. Priority = how fast the ambulance needs to come. The villain CEO has a paper cut (low severity) but it's bleeding on a merger contract that signs in 10 minutes (high priority).",
    plain: "Severity is about IMPACT. Priority is about URGENCY. They are independent of each other.",
    technicalStructured: {
      heading: "The two axes:",
      blocks: [
        { h: "Severity (set by tester)", b: "Technical impact on the system. Critical / Major / Minor / Cosmetic." },
        { h: "Priority (set by PM/business)", b: "How urgently the fix is needed. P0 / P1 / P2 / P3." }
      ],
      rules: [
        "A bug can have any combination — high/high, high/low, low/high, low/low.",
        "Severity rarely changes over time. Priority changes often."
      ]
    },
    realworld: "Examples on [PhonePe](glossary:UPI):",
    table: {
      headers: ["Bug", "Severity", "Priority"],
      rows: [
        ["Payment fails silently", "High", "High"],
        ["Company logo misspelled on splash screen", "Low", "High (brand!)"],
        ["App crashes only on Nokia from 2014", "High", "Low (no users)"],
        ["Footer copyright says 2022", "Low", "Low"]
      ]
    },
    followups: ["Give me a bug that is high severity but low priority.", "Who decides priority — tester or PM?", "Can severity change over time?"]
  },
  {
    id: "m_bug_lifecycle",
    freq: "hot",
    q: "Explain the Bug Life Cycle.",
    analogy: "A bug's life is like a reality-show contestant: discovered (NEW), admitted (ASSIGNED), gets a makeover (FIXED), faces eviction round (RETEST), survives (REOPENED) or is gone forever (CLOSED).",
    plain: "Every defect goes through a defined set of states from the moment it's found until it's resolved or thrown out.",
    technicalStructured: {
      heading: "Bug states and who owns them:",
      blocks: [
        { h: "QA owns", b: "**New**, **Retest**, **Verified**, **Closed**, **Reopened**" },
        { h: "Dev owns", b: "**Assigned**, **Open** (in progress), **Fixed**" },
        { h: "Lead/PM owns", b: "**Deferred**, **Rejected**, **Duplicate**, **Not a Bug**" }
      ],
      rules: [
        "Normal flow: New → Assigned → Open → Fixed → Retest → Verified → Closed",
        "Alternate path: Retest fails → Reopened → back to Open"
      ]
    },
    realworld: "At CRED, a tester finds the rewards counter showing -5 coins. Here's the journey the defect takes through the system:",
    flowchart: {
      title: "CRED — Negative coins bug life cycle",
      nodes: ["NEW (logged)", "ASSIGNED (to Aman)", "OPEN (in progress)", "FIXED (dev done)", "RETEST (QA on staging)", "VERIFIED", "CLOSED (after prod sanity)"]
    },
    followups: ["When would you mark a bug as Deferred?", "What is a Reopen rate and why does it matter?", "What info goes in a good bug report?"]
  },
  {
    id: "m_smoke_sanity_regression",
    freq: "hot",
    q: "Smoke vs Sanity vs Regression testing?",
    analogy: "Smoke = 'Is the K-drama even playing on the TV?' Sanity = 'Does this new episode make sense?' Regression = 'After adding this new character, do all 60 previous episodes still feel consistent?'",
    plain: "Three different goals, three different scopes.",
    technicalStructured: {
      heading: "Side-by-side:",
      blocks: [
        { h: "[Smoke](glossary:Smoke Test) — shallow & wide", b: "Run first on every new build. Verifies critical paths work (login, home page loads, payment opens). If smoke fails, build is rejected — no further testing." },
        { h: "[Sanity](glossary:Sanity Test) — narrow & deep", b: "Verifies a specific bug fix or small feature works. Skips full regression." },
        { h: "[Regression](glossary:Regression Test) — wide & deep", b: "Ensures existing functionality isn't broken by new code. Usually automated due to volume." }
      ],
      rules: ["Smoke runs first, always.", "Sanity is informal — no detailed cases needed.", "Regression scales with product size — automate it."]
    },
    realworld: "Swiggy v8.2 release flow:",
    flowchart: {
      title: "Build → release flow for a new Swiggy build",
      nodes: ["New Build", "Smoke Test ✓", "Sanity (changed features)", "Full Regression (~800 tests)", "Release 🚀"]
    },
    followups: ["Can smoke testing be automated?", "Which one happens first?", "What happens if smoke fails?"]
  },
  {
    id: "m_test_swiggy_login",
    freq: "hot",
    q: "How would you test a Swiggy login screen? (Show your thought process)",
    analogy: "Approaching a feature is like a golden retriever entering a new park — first sniff the obvious paths, then the corners (edge cases), then the fence (boundaries), then what happens when it rains (negative).",
    plain: "Interviewers don't want a flat list of 50 cases — they want to SEE you think. Walk through categories in a logical order.",
    technicalStructured: {
      heading: "Your six-step thought process (memorize this order):",
      blocks: [
        { h: "1. Happy Path", b: "Valid mobile + valid OTP → home screen. Confirm the main flow works first." },
        { h: "2. Negative Cases", b: "Invalid OTP, expired OTP, wrong mobile format, blocked account, no internet, server down." },
        { h: "3. Edge & Boundary", b: "9 digits, 11 digits, leading 0, special characters, copy-paste OTP with trailing spaces, OTP entered exactly at second 30." },
        { h: "4. UI / UX", b: "Cursor auto-focus, OTP auto-read from SMS, 'Resend OTP' enabled only after timer, error messages are clear, screen rotation preserves data." },
        { h: "5. Performance & Security", b: "OTP delivery <10s, 2G network behaviour, OTP not in logs, max 3 wrong attempts then lock, OTP single-use, no SQL injection in mobile field." },
        { h: "6. Compatibility", b: "Android 8–14, iOS, small screens, dark mode, Hindi/Tamil regional languages." }
      ],
      rules: ["Always START with happy path — it earns credibility before you go deeper.", "Mention security and performance explicitly — most freshers forget these."]
    },
    realworld: "Real Swiggy bugs that hit production: (1) Resend OTP enabled before timer ended → DDoS risk. (2) OTP auto-read worked on Samsung but failed on OnePlus. (3) +91 prefix broke validation when copy-pasted.",
    flowchart: {
      title: "Tester's thought process — the order of attack",
      nodes: ["Happy Path", "Negative Cases", "Edge & Boundary", "UI / UX", "Performance", "Security", "Compatibility"]
    },
    testTable: [
      { id: "TC_SL_001", desc: "Valid mobile + valid OTP", pre: "App open at login screen", steps: "Enter 10-digit mobile → Tap Send OTP → Enter received OTP → Tap Verify", expected: "Home page loads", status: "🔥 Happy", severity: "Critical", priority: "P1" },
      { id: "TC_SL_002", desc: "Mobile less than 10 digits", pre: "Login screen", steps: "Enter 9 digits → Tap Send OTP", expected: "Error: 'Enter valid 10-digit number'", status: "❌ Negative", severity: "Medium", priority: "P2" },
      { id: "TC_SL_003", desc: "OTP after 30s expiry", pre: "OTP sent", steps: "Wait 31s → Enter OTP → Verify", expected: "Error: 'OTP expired, request new'", status: "🎯 Edge", severity: "High", priority: "P2" },
      { id: "TC_SL_004", desc: "3 wrong OTPs in a row", pre: "OTP sent", steps: "Enter wrong OTP × 3", expected: "Account locked 30 min", status: "🔒 Security", severity: "Critical", priority: "P1" },
      { id: "TC_SL_005", desc: "Login on 2G network", pre: "Network throttled", steps: "Complete login flow", expected: "Loader shown, success < 30s", status: "⚡ Perf", severity: "Medium", priority: "P3" }
    ],
    followups: ["What if there's no requirement document?", "How many test cases would you write for a login screen?", "Have you found a real bug in a login flow before?"]
  },
  {
    id: "m_bva_ep",
    freq: "hot",
    q: "Boundary Value Analysis (BVA) and Equivalence Partitioning (EP) — explain with an example.",
    analogy: "If a Venetian bridge has a sign 'max 50 people', the interesting test isn't 25 walking on it — it's 49, 50, and 51. Bugs love the edges.",
    plain: "Instead of testing every input, group similar ones ([EP](glossary:EP)) and test values at the borders of those groups ([BVA](glossary:BVA)).",
    technicalStructured: {
      heading: "How each technique works:",
      blocks: [
        { h: "Equivalence Partitioning", b: "Divide inputs into classes where the system behaves the same. Test ONE value per class." },
        { h: "Boundary Value Analysis", b: "Test values at the boundary (min, min+1, max-1, max) and just outside (min-1, max+1). Bugs cluster at edges." }
      ],
      rules: ["EP and BVA are usually used together.", "BVA assumes off-by-one bugs are the most common bug type — and they are."]
    },
    realworld: "Amazon 'Add to cart' allows 1–10 items per product.",
    table: {
      headers: ["Technique", "Values to test", "Why"],
      rows: [
        ["EP", "0 (invalid class), 5 (valid class), 11 (invalid class)", "One value per class"],
        ["BVA", "0, 1, 2, 9, 10, 11", "Edges of valid range"]
      ]
    },
    followups: ["Apply BVA on an age field 18–60.", "What is decision table testing?", "What is pairwise testing?"]
  },
  {
    id: "m_exploratory",
    freq: "star",
    q: "What is Exploratory Testing?",
    analogy: "Scripted testing = following a Google Map. Exploratory = wandering Venetian alleys without GPS — you find the bakery no tourist sees, and also the dead-end alley with a 'beware of cat' sign.",
    plain: "Simultaneous learning, test design, and execution. You explore the app guided by intuition — without a pre-written script.",
    technicalStructured: {
      heading: "How professionals do it:",
      blocks: [
        { h: "Charter", b: "Each session starts with a charter — 'Explore the new Travel tab to find usability issues, 90 min.'" },
        { h: "Time-boxed sessions", b: "Session-Based Test Management — fixed-duration explorations with notes." },
        { h: "Document as you go", b: "Note bugs, ideas, questions. Share with the team after each session." }
      ],
      rules: ["Best for new features, unclear requirements, and finding bugs scripted tests miss.", "Not a substitute for scripted regression."]
    },
    realworld: "When [CRED](glossary:UPI) launches a new 'Travel' tab, the QA spends a 90-minute exploratory session — booking a hotel, going back mid-flow, killing the app, switching language to Hindi, rotating the screen — and finds 6 issues no test case in the suite would catch.",
    followups: ["How do you document exploratory testing?", "When is exploratory testing NOT useful?", "What's the difference between exploratory and ad-hoc testing?"]
  },
  {
    id: "m_plan_strategy",
    freq: "star",
    q: "Test Plan vs Test Strategy — what's the difference?",
    analogy: "Test Strategy = the studio's rule book for ALL its K-dramas. Test Plan = the script for THIS specific drama airing this season.",
    plain: "Strategy is org-wide. Plan is project-specific.",
    technicalStructured: {
      heading: "Side-by-side comparison:",
      blocks: [
        { h: "Test Strategy (static, org level)", b: "Defines testing types, tools, levels, roles, environments. Set by leadership. Doesn't change per project." },
        { h: "Test Plan (dynamic, project level)", b: "Defines scope, schedule, resources, deliverables, entry/exit criteria, risks for one release. Written by Test Lead." }
      ],
      rules: ["Strategy answers 'how do we test in general?'. Plan answers 'how do we test THIS release?'."]
    },
    realworld: "At [Capgemini](glossary:Jenkins), Banking practice has a Test Strategy mandating: Selenium for web, REST Assured for API, JIRA for defects, 80% automation. The Test Plan for HDFC's mobile release lists the actual 14 modules, 6 testers, 4-week schedule.",
    followups: ["Who signs off on a test plan?", "Can a test plan exist without a strategy?", "What's the IEEE 829 standard?"]
  },
  {
    id: "m_decision_table",
    freq: "star",
    q: "What is Decision Table Testing?",
    analogy: "A K-drama love triangle: 'If she's rich AND he's poor AND dad approves → marriage. If she's rich AND he's poor AND dad disapproves → tragic montage.' A decision table is the spreadsheet version of all outcomes.",
    plain: "A technique to test all valid combinations of input conditions and their expected actions — for business rules with multiple inputs.",
    technicalStructured: {
      heading: "How to build one:",
      blocks: [
        { h: "Conditions (rows)", b: "List all input conditions: Amount > ₹2000, KYC done, etc." },
        { h: "Rules (columns)", b: "Each column is a unique combination of True/False for those conditions." },
        { h: "Actions (rows)", b: "What the system should do for each rule." }
      ]
    },
    realworld: "Razorpay payment routing decision table:",
    table: {
      headers: ["Condition", "R1", "R2", "R3", "R4"],
      rows: [
        ["Amount > ₹2000", "T", "T", "F", "F"],
        ["KYC verified", "T", "F", "T", "F"],
        ["Action", "Allow UPI", "Block", "Allow UPI", "Allow UPI"]
      ]
    },
    followups: ["When NOT to use decision tables?", "What is cause-effect graphing?", "Decision table vs state transition testing?"]
  },
  {
    id: "m_uat",
    freq: "hot",
    q: "What is UAT? Who performs it?",
    analogy: "After 16 episodes of edits, the K-drama is shown to a focus group before airing. [UAT](glossary:UAT) is QA's focus group — real users sign off.",
    plain: "The final round of testing where actual business users validate the system meets their needs.",
    technicalStructured: {
      heading: "Who, when, what:",
      blocks: [
        { h: "Who", b: "Business users, clients, or product owners — NOT the QA team." },
        { h: "When", b: "After system testing, before production release." },
        { h: "Focus", b: "Real business workflows, not technical defects." }
      ],
      rules: ["UAT pass = sign-off to release.", "Critical UAT bugs delay the release."]
    },
    realworld: "Infosys delivers a new HR portal. After QA certifies it, the client's Bangalore HR team spends 2 weeks doing UAT — running real leave applications, payroll cycles, exit clearances — before signing off.",
    followups: ["What if UAT finds a critical bug?", "Difference between UAT and System Testing?", "Who writes UAT test cases?"]
  },
  {
    id: "m_regression",
    freq: "star",
    q: "What is Regression Testing? When do you run it?",
    analogy: "Every time a new K-drama character joins the cast, you re-watch episodes 1–10 to make sure they don't accidentally appear in a flashback they shouldn't be in.",
    plain: "Re-testing previously working functionality after a code change to ensure nothing else broke.",
    technicalStructured: {
      heading: "When to run regression:",
      blocks: [
        { h: "Triggers", b: "Bug fix, new feature, environment change, refactor, dependency upgrade." },
        { h: "Strategies", b: "Full regression (entire suite), partial (impacted modules), risk-based (high-value tests)." },
        { h: "Frequency", b: "On every commit (smoke), nightly (full), and before release." }
      ],
      rules: ["Regression suites grow over time — keep them maintained.", "Automate it — too repetitive to do manually."]
    },
    realworld: "PhonePe pushes a security patch to its OTP service. Even though only OTP changed, the automated regression suite (~1200 tests) runs across UPI, recharges, bill pay, gold, mutual funds — because OTP touches every login-required flow.",
    followups: ["How do you decide what to include in a regression suite?", "How often should regression run?", "Selenium for regression — yes or no?"]
  },
  {
    id: "m_defect_report",
    freq: "star",
    q: "What is a Defect Report? What must it contain?",
    analogy: "If a witness in a courtroom drama says 'something bad happened somewhere', the judge laughs them out. A defect report is the notarised statement with video evidence.",
    plain: "A document raised by QA describing a defect clearly enough that the developer can reproduce and fix it.",
    technicalStructured: {
      heading: "Mandatory fields in every bug report:",
      blocks: [
        { h: "Identification", b: "Defect ID, Title (concise), Module, Reporter, Date" },
        { h: "Reproduction", b: "Numbered steps to reproduce, Test data, Reproducibility (Always / Intermittent)" },
        { h: "Comparison", b: "Expected vs Actual result" },
        { h: "Evidence", b: "Screenshot, video, console logs, network logs" },
        { h: "Triage", b: "Severity, Priority, Environment (browser, OS, build), Linked test case" }
      ],
      rules: ["NEVER write 'login is broken'. ALWAYS include steps, environment, evidence."]
    },
    realworld: "Bad: 'Login doesn't work.' Good (JIRA BUG-4521): 'User unable to login with valid credentials on Chrome 122 + Windows 11 (build 8.4.2). Steps: 1. Open app.swiggy.com 2. Enter email 3. Enter password 4. Click Login. Expected: home page. Actual: blank screen, console error in screenshot. Repro: Always. Severity: High. Priority: P1.'",
    followups: ["What is a duplicate defect?", "What if the dev says 'works on my machine'?", "How do you handle intermittent bugs?"]
  },
  {
    id: "m_func_nonfunc",
    freq: "star",
    q: "Functional vs Non-Functional Testing?",
    analogy: "Functional = 'Does the K-drama have a romance plot?' Non-functional = 'Is the cinematography beautiful? Does the soundtrack make us cry?'",
    plain: "Functional = WHAT the system does. Non-functional = HOW WELL it does it.",
    technicalStructured: {
      heading: "Types under each:",
      blocks: [
        { h: "Functional", b: "Unit, integration, smoke, sanity, regression, UAT. Derived from requirements." },
        { h: "Non-functional", b: "Performance, load, stress, security, usability, compatibility, accessibility, reliability." }
      ],
      rules: ["Both are essential — failing either can kill a release."]
    },
    realworld: "Hotstar during IPL final. Functional: video plays, login works, chat works. Non-functional: site survives 25M concurrent viewers, video loads < 3s, no [XSS](glossary:XSS) in chat, works on smart TVs.",
    followups: ["Give 3 non-functional test types.", "Is performance testing the QA's job or DevOps?", "What is accessibility testing?"]
  },
  {
    id: "m_no_docs",
    freq: "star",
    q: "How do you test an application with no requirement documents?",
    analogy: "When a K-drama airs without a script leak, fans still figure out the plot from trailers, interviews, past shows. A tester without docs becomes a detective.",
    plain: "Use every available source to derive your own implicit requirements.",
    technicalStructured: {
      heading: "Your detective playbook:",
      blocks: [
        { h: "Talk to people", b: "PM, dev, designer, support — gather tribal knowledge." },
        { h: "Use baselines", b: "Existing app, older version, competitor apps." },
        { h: "Use visual artifacts", b: "Wireframes, Figma, user stories, tickets." },
        { h: "Explore", b: "Apply exploratory testing. Document assumptions." },
        { h: "Confirm", b: "Get your derived requirements approved in writing." }
      ]
    },
    realworld: "A startup gives you an MVP with only Figma + Slack threads. You sit with the founder, list 20 user journeys, validate against competitors, do exploratory sessions, and produce a defect log + a 'shadow requirements' document the team adopts.",
    followups: ["What is SFDPOT?", "How do you handle changing requirements?", "Have you ever tested an app with zero docs before?"]
  },
  {
    id: "m_agile",
    freq: "pin",
    q: "What is Agile testing? How is it different from Waterfall?",
    analogy: "Waterfall = a 16-episode K-drama you can't edit after airing episode 1. Agile = a daily web series rewritten based on viewer comments overnight.",
    plain: "Agile testing happens continuously, in small increments, alongside development. Waterfall testing happens in one big block at the end.",
    technicalStructured: {
      heading: "What makes Agile testing different:",
      blocks: [
        { h: "Continuous", b: "Tests written and run every sprint, not at the end." },
        { h: "Whole-team quality", b: "Dev, QA, PM share responsibility for quality." },
        { h: "Automation-first", b: "Frequent releases demand automated regression." },
        { h: "Practices", b: "TDD, [BDD](glossary:BDD), ATDD, [CI/CD](glossary:CI/CD), sprint test cycles." }
      ]
    },
    realworld: "Razorpay 2-week sprint: Day 1 — QA reads stories, writes acceptance criteria. Day 3–8 — dev codes, QA writes automation in parallel. Day 9–12 — testing on daily build. Day 13 — regression + demo. Day 14 — release.",
    flowchart: {
      title: "Razorpay 2-week sprint",
      nodes: ["Stories", "Dev + QA in parallel", "Daily build testing", "Regression + Demo", "Release"]
    },
    followups: ["What is BDD?", "Tools used in Agile testing?", "What is a Definition of Done?"]
  },
  {
    id: "m_test_env",
    freq: "pin",
    q: "What is a Test Bed / Test Environment?",
    analogy: "A film set is the test bed — costumes, props, lighting, crew. You wouldn't shoot a Venice gondola scene in a Mumbai studio without dressing it up first.",
    plain: "The complete setup of hardware, software, data, and configuration where testing is performed.",
    technicalStructured: {
      heading: "Components of a test environment:",
      blocks: [
        { h: "Software stack", b: "OS, browsers, database, application server, dependencies." },
        { h: "Test data", b: "Pre-seeded users, products, orders, edge-case datasets." },
        { h: "External services", b: "Third-party API sandboxes, mock SMS, mock payment gateways." },
        { h: "Environments", b: "Dev → QA → Staging → Pre-prod → Prod" }
      ]
    },
    realworld: "To test PhonePe's UPI flow you need: Android emulator + iOS sim, sandbox UPI server, test bank accounts, mock SMS server for OTP, test merchant IDs.",
    followups: ["What is test data management?", "What is environment masking?", "What's the difference between staging and pre-prod?"]
  },
  {
    id: "m_v_v",
    freq: "pin",
    q: "What is the difference between Verification and Validation?",
    analogy: "Verification = the chef tastes the recipe to confirm it matches what was written. Validation = the customer tastes the dish to confirm it's what they wanted.",
    plain: "Verification: are we building the product right? Validation: are we building the right product?",
    technicalStructured: {
      heading: "Two different activities:",
      blocks: [
        { h: "Verification (static)", b: "Reviews, walkthroughs, inspections, document checks. No code is run." },
        { h: "Validation (dynamic)", b: "Actual execution — unit, integration, system, UAT." }
      ],
      rules: ["Verification catches defects early and cheaply.", "Validation catches what slipped through."]
    },
    realworld: "An e-commerce wishlist feature: verification confirms design doc, code, DB schema match. Validation confirms users can actually add, remove, share, and buy from a wishlist on real devices.",
    followups: ["Give a real example of verification.", "Which is more expensive — fixing in verification or validation?", "Can validation happen without verification?"]
  },
  {
    id: "m_risk_based",
    freq: "pin",
    q: "What is Risk-Based Testing?",
    analogy: "When Venice's acqua alta flooding comes, you don't sandbag every house — you sandbag the lowest, most expensive neighbourhoods first.",
    plain: "Prioritize testing based on: 'What's most likely to break × what hurts most if it breaks.'",
    technicalStructured: {
      heading: "The formula and process:",
      blocks: [
        { h: "Risk = Probability × Impact", b: "Score each on 1–5. Score 20+ = high risk." },
        { h: "Map modules to a 2×2 matrix", b: "Allocate test effort proportional to risk." },
        { h: "High-risk modules", b: "Deep testing, full regression, automation, performance tests." },
        { h: "Low-risk modules", b: "Smoke only, minimal effort." }
      ]
    },
    realworld: "PhonePe release. Payment module = high prob (many changes) + high impact (real money) → deep test. Static 'Help & Support' page = low/low → smoke only. Time saved is reinvested in risky areas.",
    followups: ["How do you assign risk scores?", "Who decides what's high risk?", "Give me a recent example where risk-based testing helped."]
  },
  {
    id: "m_test_levels",
    freq: "star",
    q: "What are the different levels of testing?",
    analogy: "Like checking a K-drama production: actor rehearsals (unit), full scene rehearsals (integration), full episode dress rehearsal (system), screening to focus group (UAT).",
    plain: "Testing happens at four levels — each catches different bugs.",
    technicalStructured: {
      heading: "The 4 standard levels:",
      blocks: [
        { h: "Unit Testing", b: "Individual functions / classes. Done by devs. Tools: JUnit, TestNG." },
        { h: "Integration Testing", b: "How modules work together. APIs, services, databases interacting." },
        { h: "System Testing", b: "End-to-end testing of the entire app against requirements." },
        { h: "Acceptance Testing", b: "Business users validate it meets their needs ([UAT](glossary:UAT))." }
      ]
    },
    realworld: "PhonePe payment: Unit — does the convertCurrency() function return right value? Integration — does payment service talk to bank service correctly? System — full payment flow on real device. UAT — finance team verifies daily reconciliation.",
    followups: ["What is integration testing strategy — big bang or incremental?", "Who does unit testing?", "What is the difference between system and UAT?"]
  },
  {
    id: "m_test_pyramid",
    freq: "pin",
    q: "What is the Test Pyramid?",
    analogy: "A pyramid is broad at the base and narrow at the top — that's exactly how your tests should be distributed.",
    plain: "A model showing the ideal ratio: many unit tests, fewer integration tests, even fewer UI tests.",
    technicalStructured: {
      heading: "The three layers (bottom to top):",
      blocks: [
        { h: "Unit (70%) — broad base", b: "Fast, isolated, cheap. Run on every save." },
        { h: "Integration / API (20%)", b: "Slower but still fast. Run on every PR." },
        { h: "UI / End-to-End (10%) — narrow top", b: "Slowest, flakiest, most expensive. Only critical user journeys." }
      ],
      rules: ["Don't invert it (ice-cream cone) — slow, flaky UI tests will kill your team."]
    },
    realworld: "A healthy Selenium suite has ~50 UI tests for critical flows, ~300 REST Assured API tests for service contracts, and ~1500 unit tests in the codebase. Bug found at unit level = 5 min fix. Same bug found at UI level = 2 hour debug.",
    flowchart: {
      title: "Test Pyramid",
      nodes: ["Unit (70%)", "Integration / API (20%)", "UI / E2E (10%)"]
    },
    followups: ["What is the test ice-cream cone anti-pattern?", "Why are UI tests flaky?", "What is contract testing?"]
  },
  {
    id: "m_qa_qc",
    freq: "star",
    q: "What's the difference between QA and QC?",
    analogy: "QA = the kitchen's recipes, hygiene rules, and chef training. QC = the supervisor who tastes every dish before serving.",
    plain: "QA prevents defects through process. QC catches defects through testing.",
    technicalStructured: {
      heading: "Two different focuses:",
      blocks: [
        { h: "QA (Quality Assurance)", b: "Process-focused. Reviews, standards, audits, process improvements. Prevention." },
        { h: "QC (Quality Control)", b: "Product-focused. Test execution, defect finding. Detection." }
      ]
    },
    realworld: "QA: writing standards for how API contracts should be reviewed. QC: actually executing 800 tests on the new payment build. Often the same team does both.",
    followups: ["Is testing QA or QC?", "What is process audit?", "Who is responsible for QA in Agile?"]
  },
  {
    id: "m_static_dynamic",
    freq: "pin",
    q: "Static vs Dynamic Testing?",
    analogy: "Static = reading a screenplay to spot plot holes. Dynamic = watching the actual filmed episode.",
    plain: "Static = without running the code. Dynamic = while running the code.",
    technicalStructured: {
      heading: "Examples of each:",
      blocks: [
        { h: "Static", b: "Code reviews, walkthroughs, inspections, document reviews, static analysis tools (SonarQube)." },
        { h: "Dynamic", b: "Unit testing, integration testing, system testing, UAT, performance testing." }
      ]
    },
    realworld: "Static: SonarQube scans the codebase nightly and flags 47 issues — unused variables, complex methods, security risks. Dynamic: QA runs 1200 tests against the staging build.",
    followups: ["What is SonarQube?", "Is code review considered testing?", "What is static analysis?"]
  },
  {
    id: "m_compatibility",
    freq: "pin",
    q: "What is Compatibility Testing?",
    analogy: "Like ensuring your K-drama plays on Netflix, Hotstar, smart TVs, phones — different platforms, same story.",
    plain: "Testing if the app works correctly across different environments — browsers, OSes, devices, networks.",
    technicalStructured: {
      heading: "Common compatibility dimensions:",
      blocks: [
        { h: "Browser", b: "Chrome, Firefox, Safari, Edge — different versions." },
        { h: "OS", b: "Windows 10/11, macOS, Linux, Android 8–14, iOS." },
        { h: "Device", b: "Desktop, tablet, mobile — various screen sizes." },
        { h: "Network", b: "WiFi, 5G, 4G, 3G, 2G, offline." },
        { h: "Language / Locale", b: "Hindi, Tamil, Telugu, RTL languages, currency formats." }
      ]
    },
    realworld: "Swiggy launches a redesign. Compatibility matrix: top 10 device models × top 3 browsers × Android 11/12/13 = 90 test environments. Done via BrowserStack and physical device labs.",
    followups: ["What is BrowserStack?", "Cross-browser vs cross-platform testing?", "How do you test on real devices?"]
  },
  {
    id: "m_usability",
    freq: "pin",
    q: "What is Usability Testing?",
    analogy: "Watching a stranger try to make tea in your kitchen — where do they get confused? That's usability.",
    plain: "Testing how easy and intuitive the app is for real users.",
    technicalStructured: {
      heading: "What to evaluate:",
      blocks: [
        { h: "Learnability", b: "Can a new user figure it out without help?" },
        { h: "Efficiency", b: "How fast can experienced users complete tasks?" },
        { h: "Memorability", b: "After 2 weeks away, can users come back and still use it?" },
        { h: "Error recovery", b: "When users make a mistake, how easily do they recover?" },
        { h: "Satisfaction", b: "Subjective — do users enjoy using it?" }
      ]
    },
    realworld: "Zomato launches a new filter UI. They invite 8 users to a usability lab, give them tasks ('find a Chinese restaurant under ₹500 near you'), watch screen + face, note where users hesitate or click wrong. Result: redesign before public release.",
    followups: ["Difference between usability and UX testing?", "What is a usability heuristic?", "What is A/B testing?"]
  },

  // ===================== NEWLY ADDED — high-frequency interview gaps =====================
  {
    id: "m_severity_priority",
    freq: "hot",
    q: "Severity vs Priority — explain with examples (top 5 most-asked interview question)",
    analogy: "Severity is how bad the wound is. Priority is how soon the ambulance comes. A paper cut on the President (low severity, high priority) gets the ambulance faster than a broken leg on a forest hiker (high severity, low priority).",
    plain: "Severity = how badly the bug affects the application. Priority = how urgently it must be fixed. They are decided by different people for different reasons.",
    technicalStructured: {
      heading: "Who decides what, and how:",
      blocks: [
        { h: "Severity (decided by QA)", b: "Technical impact of the bug. Critical / Major / Minor / Cosmetic. Driven by FUNCTIONAL damage." },
        { h: "Priority (decided by PM / Business)", b: "Business urgency. P1 (fix now) / P2 (this sprint) / P3 (next sprint) / P4 (backlog). Driven by USER and REVENUE impact." },
        { h: "All 4 combinations exist", b: "High-Sev/High-Pri, High-Sev/Low-Pri, Low-Sev/High-Pri, Low-Sev/Low-Pri." }
      ],
      rules: [
        "Never write 'Severity: P1' — P1 is a priority, Critical is a severity. Mixing them up will fail an interview.",
        "Cosmetic bug on landing page logo during Diwali campaign = Low Severity + High Priority."
      ]
    },
    realworld: "Real Indian-app examples for each combo:",
    table: {
      headers: ["Combo", "Example bug", "Why"],
      rows: [
        ["High Sev + High Pri", "PhonePe UPI payment debits ₹ but doesn't credit beneficiary", "Money lost — fix now"],
        ["High Sev + Low Pri", "Crash on Android 6 (only 0.4% of users)", "Bad bug, tiny audience"],
        ["Low Sev + High Pri", "Misspelt 'Razorpay' on the public homepage", "Cosmetic but embarrassing — fix today"],
        ["Low Sev + Low Pri", "Footer link colour is #333 instead of #2A2A2A", "Pixel difference no one will see"]
      ]
    },
    followups: ["Give an example of High Severity + Low Priority.", "Who decides severity in your team?", "Can a bug's priority change over time?"]
  },
  {
    id: "m_smoke_sanity",
    freq: "hot",
    q: "Smoke testing vs Sanity testing — what's the difference?",
    analogy: "Smoke = 'Did the car start at all?' (full but shallow check across the whole car). Sanity = 'I just oiled the brakes — do they still work?' (deep check on one area after a small change).",
    plain: "Both are SHORT tests to decide if a deeper round of testing should happen — but they fire at different times for different reasons.",
    technicalStructured: {
      heading: "Side-by-side:",
      blocks: [
        { h: "Smoke Testing", b: "BROAD + SHALLOW. After every new build, check that critical functions work (login, search, checkout). If smoke fails → reject build." },
        { h: "Sanity Testing", b: "NARROW + DEEP. After a minor change or bug fix, check that the specific area still works AND nothing nearby broke." },
        { h: "Documentation", b: "Smoke is usually scripted and automated. Sanity is usually unscripted." }
      ],
      rules: [
        "Smoke = build acceptance test. Sanity = sub-set of regression.",
        "If smoke fails, you don't even start regression."
      ]
    },
    realworld: "Swiggy nightly build comes in at 9 PM. Smoke (15 min): login → search → add to cart → place order → logout. If green, full regression starts. Mid-sprint, dev fixes coupon-code bug → QA does sanity on coupon-code area only, no full regression.",
    followups: ["Is smoke testing the same as build verification test (BVT)?", "Is sanity testing automated?", "What if smoke passes but sanity fails?"]
  },
  {
    id: "m_bug_lifecycle",
    freq: "hot",
    q: "Explain the Bug / Defect Life Cycle in detail",
    analogy: "A bug's life is like a courtroom case — Reported → Triaged → Assigned → Argued → Verdict → Closed. Some get dismissed, some appeal, some come back as cold cases (Reopened).",
    plain: "The states a defect moves through from when QA finds it to when it's permanently closed.",
    technicalStructured: {
      heading: "Standard 8-state lifecycle every JIRA team uses:",
      blocks: [
        { h: "1. New", b: "QA logs the bug for the first time." },
        { h: "2. Assigned", b: "Lead/PM assigns to a developer." },
        { h: "3. Open / In Progress", b: "Developer starts working on it." },
        { h: "4. Fixed", b: "Developer pushes the fix and moves status." },
        { h: "5. Retest / Ready for QA", b: "Build with fix reaches QA environment." },
        { h: "6. Verified / Closed", b: "QA retests, bug doesn't reproduce." },
        { h: "7. Reopened", b: "Fix didn't work — bounces back to developer." },
        { h: "8. Rejected / Duplicate / Won't Fix / Deferred", b: "Alternative end states." }
      ],
      rules: [
        "A bug closes only after QA verifies the fix — never on the dev's word alone.",
        "If a closed bug reappears in a later release, REOPEN the same ticket; don't file a new one."
      ]
    },
    realworld: "PhonePe BUG-7621 'Refund stuck in pending': New → Assigned to backend dev Aman → Open → Fixed (dev pushes patch to QA build 8.4.3) → Retest by QA → Verified ✅ Closed. Three months later, similar bug in 8.6.0 → Reopened.",
    flowchart: {
      title: "Bug Life Cycle (happy path + alternate)",
      nodes: ["New", "Assigned", "Open", "Fixed", "Retest", "Verified / Closed", "(or) Reopened → back to Open"]
    },
    followups: ["What is 'Duplicate' status?", "What is 'Deferred'?", "Who has the authority to mark a bug 'Won't Fix'?"]
  },
  {
    id: "m_test_scenario_vs_case",
    freq: "hot",
    q: "Test Scenario vs Test Case — what's the difference?",
    analogy: "Test scenario = 'Verify login' (the topic of the K-drama episode). Test case = the line-by-line script with every dialogue and action.",
    plain: "A scenario is a HIGH-LEVEL description of what to test. A test case is the STEP-BY-STEP execution document derived from a scenario.",
    technicalStructured: {
      heading: "How one scenario explodes into many test cases:",
      blocks: [
        { h: "Test Scenario", b: "One-line statement: 'Verify user can log in to Swiggy'. Derived from requirement." },
        { h: "Test Case", b: "Detailed steps with data, expected results, status. One scenario → 5–20 test cases." },
        { h: "Used for", b: "Scenarios for quick coverage discussion. Cases for actual execution." }
      ],
      rules: [
        "Always start with scenarios — they ensure breadth.",
        "Always finish with cases — they ensure repeatability."
      ]
    },
    realworld: "Scenario: 'Verify Swiggy login'. Cases: TC_001 valid mobile + valid OTP / TC_002 invalid OTP / TC_003 expired OTP / TC_004 mobile less than 10 digits / TC_005 max OTP attempts / TC_006 login on slow network …",
    followups: ["How many test cases come from one scenario typically?", "Who writes scenarios — BA or QA?", "Can you skip writing scenarios and go straight to cases?"]
  },
  {
    id: "m_retest_vs_regression",
    freq: "hot",
    q: "Re-testing vs Regression testing — distinguish clearly",
    analogy: "Re-test = 'I told the dog NOT to chew the slipper — let me check if it learnt.' Regression = 'I told the dog one new rule — let me check it didn't forget every OLD rule.'",
    plain: "Re-testing verifies a SPECIFIC bug fix. Regression verifies that the fix didn't break anything ELSE.",
    technicalStructured: {
      heading: "Key differences:",
      blocks: [
        { h: "Re-testing", b: "Focused on the failed test cases / fixed bugs. Cannot be automated easily (data + state-specific). Higher priority than regression." },
        { h: "Regression", b: "Re-running PASSED test cases of nearby/all features after a code change. Highly automatable. Lower per-test priority but high in volume." }
      ],
      rules: [
        "Re-test runs FIRST (verify the fix). Regression runs AFTER (verify nothing else broke).",
        "Re-test uses the SAME data as the failed case. Regression uses its standard data."
      ]
    },
    realworld: "Razorpay closes BUG-9001 (refund stuck). QA: (1) re-runs the 3 failed test cases on the fixed build → all pass = Closed. (2) Triggers full regression on payments + refunds + reports — 240 tests. 1 unrelated test fails → BUG-9002 (regression bug) raised.",
    followups: ["Can re-testing be automated?", "Can the same person do both?", "What is a regression bug?"]
  },
  {
    id: "m_blackbox_whitebox_graybox",
    freq: "hot",
    q: "Black Box, White Box and Gray Box testing — explain with examples",
    analogy: "Black box = you watch the K-drama and rate it — you don't see the script. White box = you ARE the writer, reviewing your own script. Gray box = you peeked at the script summary on the internet.",
    plain: "Three categories based on how much of the INTERNAL code/logic the tester can see.",
    technicalStructured: {
      heading: "Comparison:",
      blocks: [
        { h: "Black Box", b: "No code access. Test from user/UI perspective. Done by QA. Techniques: BVA, EP, decision tables, exploratory." },
        { h: "White Box", b: "Full code access. Test internal logic, paths, conditions. Done by developers. Techniques: statement coverage, branch coverage, path coverage." },
        { h: "Gray Box", b: "Partial code/design access — DB schema, API contracts, log files. Done by QA who can read code but doesn't write it. Catches integration bugs." }
      ]
    },
    realworld: "Swiggy: Black-box QA tests the cart UI. White-box devs write unit tests for the discount calculator method. Gray-box QA writes API tests for `/cart/total` AND verifies the DB `cart_items` table updates correctly.",
    table: {
      headers: ["Aspect", "Black Box", "White Box", "Gray Box"],
      rows: [
        ["Code access", "No", "Full", "Partial"],
        ["Done by", "QA", "Developer", "QA with tech skills"],
        ["Focus", "Behaviour", "Logic", "Integration"]
      ]
    },
    followups: ["What is statement coverage?", "What is branch coverage?", "Is API testing black-box or gray-box?"]
  },
  {
    id: "m_alpha_beta",
    freq: "star",
    q: "Alpha testing vs Beta testing",
    analogy: "Alpha = friends-and-family preview of the K-drama at the studio. Beta = early-access streaming to 10,000 paying viewers before the public premiere.",
    plain: "Both are types of acceptance testing done BEFORE the public release — they differ by who tests and where.",
    technicalStructured: {
      heading: "Side-by-side:",
      blocks: [
        { h: "Alpha Testing", b: "Inside the company, by employees acting as users. Controlled environment. Catches major issues before exposing real users." },
        { h: "Beta Testing", b: "Outside the company, by real end users in real environments. Catches usability + compatibility issues at scale." }
      ]
    },
    realworld: "WhatsApp rolls out a new 'Channels' feature. Alpha: 200 Meta employees in Bangalore test internally for 2 weeks. Beta: opt-in users via Play Store Beta program (~5M users) test for 4 weeks. Then public launch.",
    followups: ["Is beta testing free for testers?", "Who pays for beta testing?", "What's a closed vs open beta?"]
  },
  {
    id: "m_test_principles",
    freq: "hot",
    q: "What are the 7 Principles of Software Testing (ISTQB)?",
    analogy: "Like the 7 rules every Indian household kitchen follows — wash hands, fresh ingredients, taste while cooking. ISTQB's 7 principles are the QA kitchen's golden rules.",
    plain: "Foundational principles every QA must know. Asked verbatim in 30%+ of fresher interviews.",
    technicalStructured: {
      heading: "Memorize these 7:",
      blocks: [
        { h: "1. Testing shows the presence of defects", b: "Testing PROVES bugs exist. It can NEVER prove a product is bug-free." },
        { h: "2. Exhaustive testing is impossible", b: "Testing every input + combination would take infinite time. Use risk-based prioritization instead." },
        { h: "3. Early testing saves time and money", b: "Bugs found in requirements are 100× cheaper than bugs found in production." },
        { h: "4. Defects cluster together", b: "80% of bugs come from 20% of modules. Test the hot zones harder." },
        { h: "5. Pesticide paradox", b: "Same tests run repeatedly stop finding new bugs. Refresh and review test cases regularly." },
        { h: "6. Testing is context-dependent", b: "An e-commerce app is tested differently from a medical-device app." },
        { h: "7. Absence-of-errors fallacy", b: "Software with zero defects can still be useless if it doesn't meet user needs." }
      ]
    },
    realworld: "Pesticide paradox in action: Razorpay's payment regression suite stopped finding bugs after 18 months. Team did a 2-day review, deleted 80 redundant tests, added 35 new tests covering recent features — bug-find rate doubled in the next 2 sprints.",
    followups: ["Which principle is the pesticide paradox?", "Give an example of defect clustering.", "What does 'absence-of-errors fallacy' mean?"]
  },
  {
    id: "m_rtm",
    freq: "hot",
    q: "What is a Requirements Traceability Matrix (RTM)?",
    analogy: "RTM is the seating chart at an Indian wedding — every guest (requirement) is mapped to their assigned table (test case). One look tells you who's missing.",
    plain: "A document that MAPS each business requirement to one or more test cases (and bugs) so nothing is left untested.",
    technicalStructured: {
      heading: "What an RTM contains and what it answers:",
      blocks: [
        { h: "Columns", b: "Req ID, Req description, Test Case IDs that cover it, Status (Pass/Fail/Blocked), Bug IDs found." },
        { h: "Forward Traceability", b: "Requirement → Test cases. Ensures every requirement is tested." },
        { h: "Backward Traceability", b: "Test case → Requirement. Ensures every test maps to a real requirement (no orphan tests)." },
        { h: "Bi-directional", b: "Both — used at most Indian service companies." }
      ],
      rules: [
        "Update RTM EVERY sprint — stale RTM is worse than no RTM.",
        "RTM coverage gap = untested requirement = production bug waiting to happen."
      ]
    },
    realworld: "Capgemini banking project RTM:",
    table: {
      headers: ["Req ID", "Requirement", "Test Cases", "Status", "Bug IDs"],
      rows: [
        ["REQ-101", "User can transfer up to ₹2L via IMPS", "TC_011, TC_012, TC_013", "Pass / Pass / Fail", "BUG-553"],
        ["REQ-102", "OTP expires in 30s", "TC_014, TC_015", "Pass / Pass", "—"],
        ["REQ-103", "Multi-currency support", "(none)", "❗ Coverage gap", "—"]
      ]
    },
    followups: ["What tool do you use to maintain RTM?", "What's the difference between RTM and a test plan?", "Why is bi-directional traceability important?"]
  },
  {
    id: "m_entry_exit_criteria",
    freq: "star",
    q: "What are Entry and Exit Criteria in testing?",
    analogy: "Entry criteria = checklist before boarding an airline (passport, boarding pass, no weapons). Exit criteria = checklist before landing announcement (seatbelts, tray tables up, all good).",
    plain: "Entry = conditions that must be TRUE before testing can START. Exit = conditions that must be TRUE before testing can be considered COMPLETE.",
    technicalStructured: {
      heading: "Typical lists:",
      blocks: [
        { h: "Entry criteria", b: "Test environment ready, test data loaded, smoke pass on the build, requirements signed off, test cases reviewed." },
        { h: "Exit criteria", b: "100% planned tests executed, ≥95% pass rate, zero open Critical/High bugs, all P1/P2 closed, test summary report signed off." }
      ],
      rules: ["Entry criteria failure = stop and fix BEFORE starting.", "Exit criteria failure = don't sign off, escalate."]
    },
    realworld: "Razorpay release 8.4.0 — Exit criteria stated 'zero open P1/P2'. QA found 1 P1 on the day of release. Release was postponed 24 hours. The discipline of exit criteria prevented a production money-loss bug.",
    followups: ["Who signs off on exit criteria?", "What if exit criteria is partially met?", "Are entry/exit criteria the same as DoR/DoD in Agile?"]
  },
  {
    id: "m_acceptance_criteria",
    freq: "hot",
    q: "What is Acceptance Criteria? How is it different from UAT?",
    analogy: "Acceptance criteria = the wedding caterer's checklist for ONE dish ('paneer must be soft, gravy thick, served at 70°C'). UAT = the bride and groom tasting the entire menu before signing off the caterer.",
    plain: "Acceptance Criteria = predefined conditions a user story must meet to be 'Done'. UAT = the formal activity where business users verify the system meets THEIR needs.",
    technicalStructured: {
      heading: "Two related but different concepts:",
      blocks: [
        { h: "Acceptance Criteria (AC)", b: "Written on each user story by PM/BA. Format often 'Given / When / Then'. Used by dev + QA inside the sprint." },
        { h: "UAT", b: "An ACTIVITY done by business users at the end of a release. They test against business processes, not individual ACs." }
      ],
      rules: [
        "A story isn't 'Done' until all ACs pass.",
        "UAT is a project-level gate. AC is a story-level gate."
      ]
    },
    realworld: "Swiggy story 'Add gift wrap option': AC = (1) Gift wrap costs ₹49 (2) Only valid if order > ₹500 (3) Visible only for non-restaurant items. UAT a month later: Swiggy ops team runs real gift-order workflows end-to-end with all stakeholders.",
    followups: ["Who writes acceptance criteria?", "What is BDD's role in AC?", "Can ACs change mid-sprint?"]
  },
  {
    id: "m_adhoc_monkey",
    freq: "star",
    q: "Adhoc, Exploratory and Monkey testing — distinguish",
    analogy: "Exploratory = a tourist exploring Venice with a Lonely Planet guide. Adhoc = a tourist with no map at all. Monkey = letting an actual monkey walk around Venice clicking everything.",
    plain: "All three are unscripted testing — they differ in structure, intent, and how randomized the input is.",
    technicalStructured: {
      heading: "Spectrum of randomness:",
      blocks: [
        { h: "Exploratory", b: "Unscripted but STRUCTURED. Charter, time-box, notes. Most respected of the three." },
        { h: "Adhoc", b: "Unscripted and UNSTRUCTURED. Done at random whenever a tester gets a hunch. Useful but inconsistent." },
        { h: "Monkey / Random", b: "Random/automated inputs — tap, swipe, type random text. Often automated (Android's Monkey tool). Stress-tests stability." }
      ]
    },
    realworld: "PhonePe pre-release: exploratory session on the new 'Bank Statement' tab (90 min charter), adhoc session by senior QA who randomly tried Hindi/Tamil/emoji search inputs, plus 24-hour automated Monkey run on Android emulator → caught 3 crashes no scripted test caught.",
    followups: ["Is exploratory testing the same as adhoc?", "What is the Android Monkey tool?", "When NOT to do adhoc testing?"]
  },
  {
    id: "m_localization_globalization",
    freq: "star",
    q: "Localization (L10n) vs Globalization (i18n / G11n) testing",
    analogy: "Globalization is BUILDING a K-drama so it can be dubbed into 30 languages. Localization is the actual Hindi-dubbed Korean drama on Netflix India — with rupee prices and local cultural references.",
    plain: "Globalization (i18n / g11n) = preparing the product for international use. Localization (L10n) = adapting it for a SPECIFIC region.",
    technicalStructured: {
      heading: "What testers verify:",
      blocks: [
        { h: "Globalization tests", b: "App supports Unicode, dates/numbers/currency are configurable, no hardcoded English strings, RTL languages render correctly." },
        { h: "Localization tests", b: "All strings translated, no overlapping UI, currency symbol ₹, date format DD/MM/YYYY, regional images/colours appropriate, mobile keyboard supports script." }
      ],
      rules: [
        "Pseudo-localization (replacing English with accented chars) catches hardcoded strings cheaply.",
        "RTL (Arabic/Hebrew) testing is the hardest — entire UI mirrors."
      ]
    },
    realworld: "Swiggy India supports Hindi, Tamil, Telugu, Kannada, Bengali. Localization bugs found in 11.2.0: 'Cart' icon overlapped a long Tamil translation; ₹ symbol cut off on small screens; some Hindi push-notification text rendered as '???'.",
    followups: ["What is pseudo-localization?", "Why is RTL testing harder?", "What is the difference between i18n and g11n?"]
  },
  {
    id: "m_mobile_testing",
    freq: "hot",
    q: "What's different about mobile app testing vs web testing?",
    analogy: "Web testing is testing a meal in a restaurant. Mobile testing is testing the same meal in a moving train — battery limits, network changes, interruptions, multiple cuisines (OEMs).",
    plain: "Mobile adds many dimensions web doesn't have — devices, OS versions, gestures, networks, battery, interruptions, app store policies.",
    technicalStructured: {
      heading: "Extra dimensions only mobile testers worry about:",
      blocks: [
        { h: "Device fragmentation", b: "Hundreds of Android OEMs, screen sizes, RAM tiers. Test on top-10 devices per market." },
        { h: "OS versions", b: "Android 9–14, iOS 15–18. Each OS update brings permission/UI changes." },
        { h: "Network", b: "WiFi → 4G handover, 2G fallback, airplane mode, captive WiFi portals." },
        { h: "Interruptions", b: "Incoming calls, low battery, push notifications, alarms, app switch." },
        { h: "Gestures", b: "Tap, double tap, long press, swipe, pinch, drag, shake." },
        { h: "App types", b: "Native (Swiggy) vs Hybrid (some screens are web) vs PWA." },
        { h: "Store policies", b: "Play Store / App Store reviews can reject builds for policy violations." }
      ]
    },
    realworld: "Swiggy 11.3.0 release matrix: 12 Android devices (Samsung S22, OnePlus 11, Redmi 12, Realme C55, Pixel 7, …) + 4 iOS devices + 3 network conditions + dark/light + Hindi/English = ~150 combinations on BrowserStack.",
    followups: ["What is device fragmentation?", "How do you test app-in-background scenarios?", "Real devices vs emulators?"]
  },
  {
    id: "m_negative_positive",
    freq: "star",
    q: "Positive vs Negative testing — give 5 examples each for a Signup form",
    analogy: "Positive testing = checking the dog comes when called. Negative testing = checking the dog DOESN'T come when you call the neighbour's dog's name.",
    plain: "Positive = verify the system works with VALID inputs. Negative = verify the system FAILS GRACEFULLY with INVALID inputs.",
    technicalStructured: {
      heading: "Both are mandatory — coverage is incomplete with only one:",
      blocks: [
        { h: "Positive examples (Signup)", b: "Valid email + strong password → success; password with exactly 8 chars (min boundary) → success; signup with valid OTP within 30s; phone +91 prefix accepted; existing user logs out → can re-signup with different email." },
        { h: "Negative examples (Signup)", b: "Email without @ → error; password 7 chars (below min) → error; password without uppercase → error; signup with already-registered email → 'email exists'; submit form 20 times rapidly → rate-limit error." }
      ],
      rules: [
        "Interview rule of thumb: at least 2 negative cases for every positive case.",
        "Negative cases are where most production bugs hide."
      ]
    },
    realworld: "A CRED signup negative test caught: user with `email@cred.club` (double @ at start) crashed the iOS app because validation regex was loose. One negative test = one crash saved.",
    followups: ["What ratio of positive to negative tests do you write?", "What's a 'destructive test'?", "Are security tests negative tests?"]
  },
  {
    id: "m_e2e",
    freq: "star",
    q: "What is End-to-End (E2E) testing? Give an example for an e-commerce flow",
    analogy: "E2E = watching the entire K-drama from episode 1 to the finale, including the OTT login, ads, and credit roll. Nothing skipped, nothing mocked.",
    plain: "Testing a COMPLETE user journey from start to finish, across ALL integrated layers (UI, API, DB, payment gateway, email, SMS).",
    technicalStructured: {
      heading: "Characteristics:",
      blocks: [
        { h: "Real environment", b: "Pre-prod that mirrors production. Real third-party sandboxes (not mocks)." },
        { h: "Real data", b: "Actual test users, real OTP delivery, real transactions in test mode." },
        { h: "Slow but deep", b: "Few in number, high in confidence." },
        { h: "Top of test pyramid", b: "Only 10% of total tests should be E2E." }
      ]
    },
    realworld: "Amazon 'place an order' E2E: open homepage → search → add to cart → login → choose address → choose payment (UPI sandbox) → confirm OTP → place order → verify confirmation email + SMS + order appears in DB + warehouse system receives pick request. ~14 systems touched in ONE test.",
    flowchart: {
      title: "Amazon E2E order flow",
      nodes: ["Homepage", "Search", "Cart", "Login", "Address", "Payment", "OTP", "Confirmation", "Email + SMS", "Warehouse Pick"]
    },
    followups: ["Why are E2E tests flaky?", "Should E2E run on every build?", "E2E vs system testing — different?"]
  },
  {
    id: "m_triage",
    freq: "star",
    q: "What happens in a Defect Triage meeting? Who attends?",
    analogy: "Triage = the hospital ER doctors deciding 'this patient first, that one can wait, this one goes home'. Same thing — but for bugs.",
    plain: "A short, recurring meeting where the team reviews open bugs and decides severity, priority, assignee, and target release for each.",
    technicalStructured: {
      heading: "Who attends and what they decide:",
      blocks: [
        { h: "Attendees", b: "QA Lead, Dev Lead, Product Manager. Sometimes architect or support lead." },
        { h: "Inputs", b: "List of NEW bugs since last triage + REOPENED bugs." },
        { h: "Decisions per bug", b: "Confirm severity, assign priority, assign owner, decide target release (this sprint / next / backlog / won't fix)." },
        { h: "Frequency", b: "Daily during a release crunch; weekly otherwise." }
      ]
    },
    realworld: "Razorpay daily triage at 11 AM: ~30 new bugs reviewed in 30 min. Severity rules: any money-loss bug auto-P1. UI cosmetic auto-P3. Disputed severity goes to head of QA for final call.",
    followups: ["How long should a triage meeting be?", "What if QA and dev disagree on severity?", "Can a bug skip triage?"]
  },
  {
    id: "m_test_deliverables",
    freq: "pin",
    q: "What are typical Test Deliverables across STLC?",
    analogy: "Deliverables are the receipts the QA team hands the project manager — proof that work happened and quality was measured.",
    plain: "The documents and artefacts QA produces at each STLC phase. Asked to gauge process maturity.",
    technicalStructured: {
      heading: "Phase-wise deliverables:",
      blocks: [
        { h: "Test Planning", b: "Test Plan, Test Strategy, RTM v1, Effort Estimation." },
        { h: "Test Design", b: "Test scenarios, test cases, test data sheet, automation scripts, updated RTM." },
        { h: "Test Execution", b: "Test execution report (daily), defect reports, defect log, screenshots, videos." },
        { h: "Test Closure", b: "Test summary report, lessons learnt, metrics dashboard, sign-off document." }
      ]
    },
    realworld: "End-of-release deliverables a Capgemini QA Lead hands to the client: Test Plan v3, RTM (100% coverage), Defect log (412 raised, 408 closed), Test Summary (1240 tests, 96% pass), Lessons Learnt (top 5 issues + actions).",
    followups: ["What goes in a Test Summary Report?", "Who signs off the test closure?", "What metrics are tracked at closure?"]
  }
];
