// data/api.ts

export const API_PREREQS = {
  title: "API Testing — Prerequisites",
  intro: "API testing sits between manual and automation. Here's what you need before you start.",
  items: [
    {
      h: "Understanding of HTTP",
      d: "What a request and response look like. The basics of GET, POST, PUT, DELETE. Status codes (200, 404, 500)."
    },
    {
      h: "JSON literacy",
      d: "Know how to read JSON: key-value pairs, nested objects, arrays. You'll be reading JSON every single day."
    },
    {
      h: "Postman installed",
      d: "Download from postman.com (free). This is the most-used tool. You don't need an account to start."
    },
    {
      h: "Light JavaScript",
      d: "Postman test scripts are JavaScript. Just enough to write `pm.expect(...).to.equal(...)`. Picked up in a day."
    },
    {
      h: "Optional but useful",
      d: "Basics of authentication (Bearer tokens, API keys). Curl command line. A REST API to play with (try reqres.in or jsonplaceholder.typicode.com)."
    },
    {
      h: "For automation later",
      d: "If you'll write REST Assured tests, you need Java basics + Maven + IntelliJ. We cover that in the Automation module."
    }
  ]
};

export const API = [
  // ===================== FOUNDATION =====================
  {
    id: "a_found_postman",
    foundation: true,
    freq: "hot",
    q: "FOUNDATION: How do I test an API in Postman, step by step? (Complete fresher walkthrough)",
    analogy: "Postman is the dog whistle for backend services — you call out, the API runs back with what you asked for. As a fresher, you don't need code at first. Just Postman.",
    plain: "[Postman](glossary:Postman) is a free GUI tool. You type the URL of an API, click Send, you get back a response. Then you write tiny assertion scripts. That's API testing.",
    technicalStructured: {
      heading: "Your complete fresher walkthrough — 8 steps:",
      blocks: [
        { h: "1. Install Postman", b: "Download from postman.com. Free. No login needed to start." },
        { h: "2. Create a Collection", b: "A Collection is a folder of related API tests. Name it after the service: 'Razorpay Tests'." },
        { h: "3. Create a Request", b: "Inside the collection, click 'Add Request'. Set method (GET/POST/PUT/DELETE) and paste the URL." },
        { h: "4. Configure headers and body", b: "Headers tab — add Content-Type: application/json, Authorization: Bearer <token>. Body tab — paste your JSON payload (for POST/PUT)." },
        { h: "5. Click Send", b: "You'll see status code, response body, response time, size — all in the bottom panel." },
        { h: "6. Write tests", b: "In the 'Tests' tab, write JavaScript assertions. They run automatically after every Send." },
        { h: "7. Use Environments", b: "Store {{baseUrl}}, {{token}} as variables. Switch between Dev/QA/Prod with one click." },
        { h: "8. Run via [Newman](glossary:Newman)", b: "Newman is Postman's CLI runner. Use it in Jenkins / GitHub Actions for CI/CD." }
      ],
      rules: [
        "Always group requests in collections — never leave them loose.",
        "Always use environment variables for URLs and tokens — never hardcode.",
        "Add at least 3 tests per request: status, response time, key field exists."
      ]
    },
    realworld: "Your first interview-grade test: 'Validate the login API returns a token in under 1 second and userId is a number.' In Postman it's exactly 3 lines of test code:",
    image: { src: "postman-ui", alt: "Postman UI screenshot", caption: "Postman's main interface — Collection on left, request in center, response below" },
    code: `// In Postman 'Tests' tab — runs automatically after Send

// 1. Status code check
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

// 2. Response time check
pm.test("Response time is below 1 second", function () {
  pm.expect(pm.response.responseTime).to.be.below(1000);
});

// 3. Body shape check
const body = pm.response.json();
pm.test("Response has a token", function () {
  pm.expect(body).to.have.property("token");
});
pm.test("userId is a number", function () {
  pm.expect(body.userId).to.be.a("number");
});

// 4. Save token to environment for the NEXT request
pm.environment.set("token", body.token);`,
    flowchart: {
      title: "Your first Postman test — the workflow",
      nodes: ["Install Postman", "Create Collection", "Add Request", "Send", "Write Tests", "Run with Newman"]
    },
    followups: ["What is Newman?", "How do you chain requests in Postman?", "How do you handle dynamic data?"]
  },

  // ===================== HIGH-FREQUENCY =====================
  {
    id: "a_api_def",
    freq: "hot",
    q: "What is an API? Explain like I'm 5.",
    analogy: "In a Venetian restaurant, you don't walk into the kitchen and cook. You hand the waiter your order; the waiter brings back food. [API](glossary:API) = the waiter. Your app = the customer. The kitchen = the database.",
    plain: "An API is a contract between two pieces of software. One asks, the other responds — through agreed rules.",
    technicalStructured: {
      heading: "What an API actually is:",
      blocks: [
        { h: "A set of rules", b: "Defines what you can ask, how to ask, and what you'll get back." },
        { h: "Uses HTTP", b: "Web APIs use the same protocol as your browser." },
        { h: "Returns data", b: "Usually [JSON](glossary:JSON), sometimes [XML](glossary:XML)." },
        { h: "Abstracts the inside", b: "You don't care how the kitchen cooks the food — just that you get it." }
      ]
    },
    realworld: "When you open Swiggy and see restaurants, the app calls `GET https://api.swiggy.com/v1/restaurants?lat=12.97&lng=77.59`. The server queries the DB, applies filters, returns JSON. The app draws the cards — but the data came via API.",
    flowchart: {
      title: "How an API call works",
      nodes: ["Swiggy App", "Sends Request", "Swiggy Server", "Queries DB", "Returns JSON", "App Shows Cards"]
    },
    followups: ["What is REST?", "Difference between API and Web Service?", "What is a Microservice?"]
  },
  {
    id: "a_http_methods",
    freq: "hot",
    q: "What are the main HTTP methods?",
    analogy: "Postal services in old Venice — different deliveries needed different carriers. GET = peek at the letter. POST = drop a new letter. PUT = replace the whole letter. PATCH = correct one line. DELETE = burn it.",
    plain: "HTTP methods declare INTENT — what you want to do to a resource.",
    technicalStructured: {
      heading: "The 5 you'll use every day:",
      blocks: [
        { h: "GET", b: "Retrieve data. Safe & [idempotent](glossary:Idempotent). Never modifies data." },
        { h: "POST", b: "Create a NEW resource. Not idempotent — POSTing twice creates two records." },
        { h: "PUT", b: "REPLACE an entire resource. Idempotent." },
        { h: "PATCH", b: "Partial update — change only some fields. Usually idempotent." },
        { h: "DELETE", b: "Remove a resource. Idempotent (already-deleted returns 204)." }
      ]
    },
    realworld: "Amazon cart APIs:",
    table: {
      headers: ["Method", "URL", "Purpose"],
      rows: [
        ["GET", "/cart", "See items"],
        ["POST", "/cart", "Add a new item"],
        ["PUT", "/cart/123", "Replace entire item 123"],
        ["PATCH", "/cart/123", "Change just quantity"],
        ["DELETE", "/cart/123", "Remove item 123"]
      ]
    },
    code: `GET    /api/orders/2024     → 200 OK, returns order
POST   /api/orders          → 201 Created, body: {item, qty}
PUT    /api/orders/2024     → 200 OK, replaces full object
PATCH  /api/orders/2024     → 200 OK, body: {status: "cancelled"}
DELETE /api/orders/2024     → 204 No Content`,
    followups: ["What is idempotency?", "PUT vs PATCH — when to use which?", "Can GET have a body?"]
  },
  {
    id: "a_status_codes",
    freq: "hot",
    q: "What are HTTP status codes? Give the most important ones.",
    analogy: "Status codes are K-drama subtitles — short, color-coded hints. 2xx = happy ending. 4xx = the lead made a mistake. 5xx = the studio's electricity went out.",
    plain: "3-digit codes the server returns to explain what happened with your request.",
    technicalStructured: {
      heading: "Memorize these:",
      blocks: [
        { h: "2xx Success", b: "**200** OK · **201** Created · **204** No Content" },
        { h: "3xx Redirect", b: "**301** Moved Permanently · **302** Found · **304** Not Modified" },
        { h: "4xx Client error", b: "**400** Bad Request · **401** Unauthorized · **403** Forbidden · **404** Not Found · **409** Conflict · **422** Unprocessable · **429** Too Many Requests" },
        { h: "5xx Server error", b: "**500** Internal Error · **502** Bad Gateway · **503** Service Unavailable · **504** Gateway Timeout" }
      ],
      rules: [
        "401 = 'who are you?' (not authenticated). 403 = 'I know you, but you can't' (not authorized).",
        "500 is always the server's fault. 4xx is the client's fault."
      ]
    },
    realworld: "PhonePe codes you'll see:",
    table: {
      headers: ["Code", "Meaning at PhonePe"],
      rows: [
        ["200", "Payment success"],
        ["401", "Session expired — login again"],
        ["403", "KYC not done"],
        ["404", "Recipient UPI ID doesn't exist"],
        ["429", "Too many OTP requests — slow down"],
        ["503", "Bank server is down"]
      ]
    },
    followups: ["401 vs 403 — what's the difference?", "What does 422 mean?", "Why is 500 'the developer's fault'?"]
  },
  {
    id: "a_rest",
    freq: "hot",
    q: "What is REST? What are its principles?",
    analogy: "[REST](glossary:REST) is Venice's waiter etiquette manual — predictable, polite, stateless. Each order is independent; the waiter doesn't remember yesterday.",
    plain: "REST is an architectural style for web APIs emphasizing simplicity, statelessness, and standard HTTP.",
    technicalStructured: {
      heading: "The 6 REST principles:",
      blocks: [
        { h: "1. Client-Server", b: "Client and server are separate concerns." },
        { h: "2. Stateless", b: "Each request contains everything needed. Server stores no session." },
        { h: "3. Cacheable", b: "Responses can be cached for performance." },
        { h: "4. Uniform Interface", b: "Predictable URLs (nouns), standard HTTP methods (verbs)." },
        { h: "5. Layered System", b: "Client doesn't know if it's talking to the actual server or a proxy." },
        { h: "6. Code on Demand (optional)", b: "Server can send executable code to the client." }
      ]
    },
    realworld: "Zomato exposes RESTful endpoints: `/restaurants`, `/restaurants/45/menu`, `/orders/8821/status` — all noun-based, all stateless. Each request includes the auth token.",
    followups: ["REST vs SOAP?", "Is REST stateless or stateful?", "What is HATEOAS?"]
  },
  {
    id: "a_req_res_structure",
    freq: "hot",
    q: "What is the structure of an HTTP request and response?",
    analogy: "A request is a postcard: address (URL), stamps (headers), and a message (body). The response is the postcard you get back.",
    plain: "Both requests and responses have a structured format: headline + headers + (optional) body.",
    technicalStructured: {
      heading: "Anatomy of each:",
      blocks: [
        { h: "Request line", b: "`METHOD URL HTTP/Version` — e.g., `POST /api/login HTTP/1.1`" },
        { h: "Request headers", b: "Authorization, Content-Type, Accept, User-Agent" },
        { h: "Request body", b: "JSON or form data (for POST/PUT/PATCH only)" },
        { h: "Response status line", b: "`HTTP/1.1 STATUS Reason` — e.g., `HTTP/1.1 200 OK`" },
        { h: "Response headers", b: "Content-Type, Set-Cookie, Cache-Control, Location" },
        { h: "Response body", b: "Usually JSON" }
      ]
    },
    realworld: "What Postman shows after you click Send:",
    code: `POST /api/v1/login HTTP/1.1
Host: api.razorpay.com
Content-Type: application/json
Authorization: Bearer eyJh...

{
  "email": "a@b.com",
  "password": "Welcome@1"
}

---
HTTP/1.1 200 OK
Content-Type: application/json
Set-Cookie: session=xyz; HttpOnly

{
  "userId": 4521,
  "token": "eyJh..."
}`,
    followups: ["What is Content-Type?", "What is the Authorization header?", "Can you have a request without a body?"]
  },
  {
    id: "a_rest_assured",
    freq: "hot",
    q: "What is REST Assured? Show a basic test.",
    analogy: "If Postman is the manual gondola ride, [REST Assured](glossary:REST Assured) is the automated motorboat — same canal, faster, fits into your Selenium framework.",
    plain: "A Java library for testing REST APIs in code. Same idea as Postman but as code that runs in your CI pipeline.",
    technicalStructured: {
      heading: "Why teams use REST Assured:",
      blocks: [
        { h: "Code-based", b: "Lives in your Java repo, version-controlled with your tests." },
        { h: "Fluent syntax", b: "BDD-style: given() / when() / then(). Reads almost like English." },
        { h: "Integrates with TestNG/JUnit", b: "Same test runner as your Selenium tests." },
        { h: "Built-in features", b: "JSON path, schema validation, auth, file upload, headers, cookies." }
      ]
    },
    realworld: "At Wipro, API regression for a banking client runs nightly: 600+ REST Assured tests in TestNG via Jenkins. Morning standup starts with a green/red dashboard.",
    code: `import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;
import org.testng.annotations.Test;

public class LoginApiTest {

    @Test
    public void validLoginReturnsToken() {
        given()
            .baseUri("https://api.razorpay.com")
            .contentType("application/json")
            .body("{\\"email\\":\\"a@b.com\\",\\"password\\":\\"Welcome@1\\"}")
        .when()
            .post("/v1/login")
        .then()
            .statusCode(200)
            .time(lessThan(800L))
            .body("userId", notNullValue())
            .body("token", startsWith("eyJ"));
    }
}`,
    followups: ["How do you do schema validation in REST Assured?", "How do you pass headers globally?", "Can REST Assured handle OAuth?"]
  },
  {
    id: "a_auth",
    freq: "hot",
    q: "What types of authentication have you tested in APIs?",
    analogy: "Different doormen in Venice palazzos — some ask your name (Basic), some want a written invitation (API Key), some demand a sealed letter signed by the doge ([JWT](glossary:JWT)), and the fanciest demand three people in sequence ([OAuth](glossary:OAuth)).",
    plain: "Different ways an API verifies who you are before letting you in.",
    technicalStructured: {
      heading: "Common types you'll see:",
      blocks: [
        { h: "Basic Auth", b: "base64(username:password) in the Authorization header. Simple but rarely used in production." },
        { h: "API Key", b: "Passed via header (X-API-Key) or query param. Easy to revoke." },
        { h: "Bearer / JWT", b: "`Authorization: Bearer <token>`. JWT has 3 parts: header.payload.signature." },
        { h: "OAuth 2.0", b: "Token-based, with flows: Authorization Code, Client Credentials. Used by public APIs." },
        { h: "HMAC / Signed", b: "Request body is signed with a secret. Common in webhooks and payment APIs." }
      ]
    },
    realworld: "Razorpay payment API uses Basic Auth (key_id + key_secret). Internal microservices use JWT. Public partner APIs use OAuth 2.0. Webhooks use HMAC SHA-256.",
    code: `// REST Assured Bearer
given()
  .auth().oauth2("eyJhbGciOi...")
  .when().get("/v1/orders")
  .then().statusCode(200);

// REST Assured Basic Auth
given()
  .auth().preemptive().basic("key_id", "key_secret")
  .when().get("/v1/payments")
  .then().statusCode(200);`,
    followups: ["What is JWT? What are its 3 parts?", "Is JWT encrypted?", "Difference between authentication and authorization?"]
  },
  {
    id: "a_schema_validation",
    freq: "star",
    q: "What is schema validation? Why is it important?",
    analogy: "Imagine a K-drama where one episode the lead's name is 'Min-jun' and the next 'Minjun'. Inconsistency breaks the story. Schema validation prevents that for APIs.",
    plain: "Checks that the response body STRUCTURE (field names, types, required fields) matches the agreed contract — not just the values.",
    technicalStructured: {
      heading: "How schema validation works:",
      blocks: [
        { h: "Write a schema", b: "A .json file describing the shape — required fields, types, allowed enums." },
        { h: "Assert against it", b: "REST Assured: `body(matchesJsonSchemaInClasspath(\"orderSchema.json\"))`." },
        { h: "Catches contract drift", b: "If devs rename or remove fields silently, schema tests fail before merge." }
      ]
    },
    realworld: "Swiggy's restaurant API once changed `restaurant_id` (int) to `restaurantId` (string) silently. Mobile apps crashed on launch. A schema test in CI would have caught it before merge.",
    code: `// orderSchema.json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["orderId", "status", "amount"],
  "properties": {
    "orderId": { "type": "integer" },
    "status":  { "type": "string", "enum": ["NEW", "PAID", "FAILED"] },
    "amount":  { "type": "number", "minimum": 0 }
  }
}

// REST Assured
given().when().get("/orders/123")
  .then().assertThat()
  .body(matchesJsonSchemaInClasspath("orderSchema.json"));`,
    followups: ["What is contract testing?", "JSON Schema vs OpenAPI / Swagger?", "Where do you store schema files?"]
  },
  {
    id: "a_chaining",
    freq: "star",
    q: "How do you chain requests in API testing?",
    analogy: "Like a relay race in Venice — gondolier 1 passes the baton (token) to 2, who passes the destination (order ID) to 3.",
    plain: "Use the output of one API call as the input of the next — without hardcoding.",
    technicalStructured: {
      heading: "How to chain in Postman vs REST Assured:",
      blocks: [
        { h: "Postman", b: "Extract via `pm.response.json()`, save with `pm.environment.set('token', value)`, use as `{{token}}` in next request." },
        { h: "REST Assured", b: "Capture with `.extract().path('token')`, pass to next given() block as a variable." }
      ]
    },
    realworld: "Testing a complete order flow on an e-commerce API:",
    flowchart: {
      title: "Chained API requests — Order flow",
      nodes: ["POST /login → token", "POST /cart → cartId", "POST /checkout → orderId", "GET /orders/{orderId}", "Assert PLACED ✓"]
    },
    code: `String token = given().contentType("application/json")
  .body("{\\"email\\":\\"a@b.com\\",\\"password\\":\\"x\\"}")
  .post("/login")
  .then().statusCode(200)
  .extract().path("token");

String cartId = given().auth().oauth2(token)
  .body("{\\"itemId\\":99}")
  .post("/cart")
  .then().statusCode(201)
  .extract().path("cartId");

given().auth().oauth2(token)
  .body("{\\"cartId\\":\\"" + cartId + "\\"}")
  .post("/checkout")
  .then().statusCode(200)
  .body("status", equalTo("PLACED"));`,
    followups: ["How do you handle dependencies between tests in TestNG?", "How do you clean up test data after chaining?", "What is JSONPath?"]
  },
  {
    id: "a_json_xml",
    freq: "star",
    q: "JSON vs XML — pros and cons?",
    analogy: "JSON is texting a friend (short, casual). XML is a sealed-envelope courier letter (verbose, formal).",
    plain: "Two ways to represent data. JSON is lightweight; XML is verbose but more strict.",
    technicalStructured: {
      heading: "Quick comparison:",
      blocks: [
        { h: "JSON", b: "Key-value pairs, smaller, native to JavaScript, used in modern REST APIs." },
        { h: "XML", b: "Tag-based, supports schemas natively (XSD), namespaces, used in SOAP and legacy systems." }
      ]
    },
    realworld: "Razorpay returns JSON. A legacy SBI bank integration over SOAP still returns XML.",
    code: `// JSON
{ "user": { "id": 42, "name": "Aisha" } }

<!-- XML -->
<user>
  <id>42</id>
  <name>Aisha</name>
</user>`,
    followups: ["What is SOAP?", "How do you parse JSON in Java?", "What is JSONPath?"]
  },
  {
    id: "a_mocking",
    freq: "star",
    q: "What is API mocking? When do you use it?",
    analogy: "If the real Venice gondolier (third-party API) is on strike, the studio hires a lookalike. The lookalike is your [mock](glossary:Mock).",
    plain: "Creating a fake version of an API that returns canned responses, so testing isn't blocked by external dependencies.",
    technicalStructured: {
      heading: "When mocking helps:",
      blocks: [
        { h: "External API not ready", b: "You're testing before the third-party API is built." },
        { h: "Costs money per call", b: "Some APIs charge per request — don't burn budget in tests." },
        { h: "Rate limits", b: "Real sandbox has daily limits — mock to run thousands of tests." },
        { h: "Simulate failures", b: "Force 500 errors, timeouts, malformed responses — impossible with real APIs." }
      ]
    },
    realworld: "Razorpay tests its app against a mocked SBI bank API in CI — SBI sandbox can't simulate a 'timeout' on demand. [WireMock](glossary:WireMock) returns 200, 504, or invalid JSON based on the test scenario.",
    code: `// WireMock Java stub
stubFor(post(urlEqualTo("/bank/charge"))
  .willReturn(aResponse()
    .withStatus(504)
    .withFixedDelay(5000)
    .withBody("{\\"error\\":\\"timeout\\"}")));`,
    followups: ["Mocking vs Stubbing vs Faking?", "What is contract testing with Pact?", "Drawbacks of mocking?"]
  },
  {
    id: "a_negative",
    freq: "star",
    q: "What negative test cases would you write for a POST /orders API?",
    analogy: "Like a tester sniffing dog — once the happy treat is served, walk every weird corner: empty bowl, broken bowl, bowl tied to a string.",
    plain: "Cases where the API SHOULD fail — to verify it fails GRACEFULLY with the right status and error message.",
    technicalStructured: {
      heading: "Categories of negative tests:",
      blocks: [
        { h: "Missing data", b: "Missing required fields → 400. Wrong data types → 400/422." },
        { h: "Invalid values", b: "Boundary violations (amount = 0 or negative) → 422." },
        { h: "Auth issues", b: "Invalid token → 401. Insufficient permission → 403." },
        { h: "Resource issues", b: "Unknown product → 404. Duplicate idempotency key → 409." },
        { h: "Method abuse", b: "PUT on /orders → 405. Oversized payload → 413. Rate limit hit → 429." },
        { h: "Security probes", b: "[SQL injection](glossary:SQL Injection), [XSS](glossary:XSS), malformed JSON → 400." }
      ]
    },
    realworld: "Swiggy /place-order negative tests:",
    table: {
      headers: ["Scenario", "Expected Status", "Expected Error"],
      rows: [
        ["Empty cart", "400", "'cart_empty'"],
        ["Price tampering attempt", "422", "'price_mismatch'"],
        ["No login token", "401", "'unauthorized'"],
        ["Restaurant closed", "409", "'restaurant_unavailable'"]
      ]
    },
    followups: ["How do you test for SQL injection in APIs?", "What is fuzz testing?", "How do you validate error messages?"]
  },
  {
    id: "a_perf",
    freq: "pin",
    q: "How do you do performance testing on an API?",
    analogy: "Test how the Venice bridge holds up when 5 tourists cross vs 5000 during Carnival. The bridge fine for 5 might collapse at 5000.",
    plain: "Measure how the API behaves under various load conditions — speed, stability, scalability.",
    technicalStructured: {
      heading: "Types of performance tests:",
      blocks: [
        { h: "Load testing", b: "Expected user load. Validate the API meets SLA under normal traffic." },
        { h: "Stress testing", b: "Beyond expected load. Find the breaking point." },
        { h: "Spike testing", b: "Sudden burst of traffic. Validate auto-scaling works." },
        { h: "Soak testing", b: "Long duration. Catch memory leaks." }
      ],
      rules: ["Track p50, p95, p99 response times — not average.", "Track error rate and throughput (req/sec)."]
    },
    realworld: "Before IPL, Dream11 stress tests its /place-team API at 1.5M req/min using JMeter to ensure servers don't crash during the toss window.",
    followups: ["Load vs Stress testing?", "What is JMeter?", "What is a percentile response time?"]
  },
  {
    id: "a_params",
    freq: "pin",
    q: "Difference between path parameters, query parameters, and request body?",
    analogy: "Path param = the address ('Casa di Marco, Calle 12'). Query param = the filter ('but only on Sundays'). Body = the actual letter you're delivering.",
    plain: "Three ways to send data with a request — each for a different purpose.",
    technicalStructured: {
      heading: "When to use which:",
      blocks: [
        { h: "Path parameters", b: "Identify a specific resource. `/users/42` → user with ID 42." },
        { h: "Query parameters", b: "Optional filters, sorting, pagination. `/users?role=admin&page=2`." },
        { h: "Request body", b: "Data payload for POST/PUT/PATCH. Usually JSON." }
      ]
    },
    realworld: "Zomato example:",
    code: `GET    /restaurants/9182                  // path: 9182
GET    /restaurants?cuisine=italian&sort=rating  // query
POST   /reviews                           // body: { rating: 5, text: "..." }`,
    followups: ["Can you have a body in a GET request?", "How are query params encoded?", "What is URL encoding?"]
  },
  {
    id: "a_headers",
    freq: "pin",
    q: "What are common HTTP headers a tester should know?",
    analogy: "Headers are the postcard's stamps and labels — metadata that tells the post office (server) how to handle the letter.",
    plain: "Key-value pairs in HTTP that give extra information about the request or response.",
    technicalStructured: {
      heading: "Headers you'll see daily:",
      blocks: [
        { h: "Content-Type", b: "Format of the body. `application/json`, `multipart/form-data`, `text/plain`." },
        { h: "Authorization", b: "Credentials. `Bearer <token>` or `Basic base64(user:pwd)`." },
        { h: "Accept", b: "What format the client can handle in response." },
        { h: "User-Agent", b: "Identifies the client (browser, Postman, mobile app)." },
        { h: "Set-Cookie / Cookie", b: "For session management." },
        { h: "Cache-Control", b: "Caching directives." }
      ]
    },
    realworld: "On PhonePe API, a missing `Authorization: Bearer <token>` always returns 401. A wrong `Content-Type: text/plain` on a JSON POST returns 415 Unsupported Media Type.",
    followups: ["What is CORS?", "What is a custom header?", "How do you handle cookies in Postman?"]
  },
  {
    id: "a_postman_advanced",
    freq: "star",
    q: "What advanced Postman features have you used?",
    analogy: "Basic Postman is riding the gondola. Advanced Postman is captaining a fleet.",
    plain: "Features beyond basic request/send that real teams use daily.",
    technicalStructured: {
      heading: "Power features:",
      blocks: [
        { h: "Environments", b: "Switch between Dev / QA / Prod with one click. Variables like {{baseUrl}}." },
        { h: "Pre-request Scripts", b: "JavaScript that runs BEFORE the request. Generate timestamps, signatures." },
        { h: "Collection Runner", b: "Run all requests in a collection in order, with data files." },
        { h: "Newman CLI", b: "Run collections from command line — for CI/CD." },
        { h: "Mock Servers", b: "Postman can simulate an API for you." },
        { h: "Monitors", b: "Scheduled runs of collections — catch prod issues automatically." }
      ]
    },
    realworld: "At CRED, Postman monitors run every 5 min hitting health-check endpoints across 8 services. If any returns non-200, PagerDuty wakes someone up.",
    followups: ["What is Newman?", "How do you run Postman collections in Jenkins?", "What is a pre-request script?"]
  },
  {
    id: "a_idempotency",
    freq: "star",
    q: "What is idempotency? Why does it matter for APIs?",
    analogy: "Pressing an elevator button 10 times doesn't summon 10 elevators. That's idempotent. Submitting a payment form 10 times might charge you 10 times — that's NOT idempotent.",
    plain: "An operation is [idempotent](glossary:Idempotent) if calling it once or many times produces the same result.",
    technicalStructured: {
      heading: "Which methods are idempotent:",
      blocks: [
        { h: "Idempotent", b: "GET, PUT, DELETE, OPTIONS, HEAD. Safe to retry." },
        { h: "Not idempotent", b: "POST. Each call creates a new resource." },
        { h: "Idempotency keys", b: "For POSTs that need to be safely retryable, send a unique key per intent. Server returns the same response for duplicates." }
      ]
    },
    realworld: "Razorpay payment POST accepts an `Idempotency-Key` header. If your phone retries due to a flaky network, the same key prevents a double charge.",
    followups: ["What is an idempotency key?", "Why is POST not idempotent?", "How do you test idempotency?"]
  },
  {
    id: "a_versioning",
    freq: "pin",
    q: "How are APIs versioned?",
    analogy: "Like K-drama seasons — Season 1 is finished, fans rely on it. You don't rewrite Season 1 when Season 2 airs. You release Season 2 separately.",
    plain: "Versioning lets you evolve an API without breaking existing clients.",
    technicalStructured: {
      heading: "Common versioning strategies:",
      blocks: [
        { h: "URL versioning", b: "`/v1/users`, `/v2/users`. Most common, easiest to understand." },
        { h: "Header versioning", b: "`Accept: application/vnd.app.v2+json`. Cleaner URLs but harder to debug." },
        { h: "Query parameter", b: "`/users?version=2`. Rarely used in production." }
      ]
    },
    realworld: "Razorpay had `/v1/payments` for years. Big restructuring → `/v2/payments`. Both endpoints active in parallel for 12 months so partners can migrate.",
    followups: ["What is backward compatibility?", "How long do you keep old API versions alive?", "What is deprecation?"]
  },
  {
    id: "a_jwt",
    freq: "star",
    q: "What is JWT? Explain its structure.",
    analogy: "A [JWT](glossary:JWT) is like a sealed self-explanatory passport — anyone can read the basic info (your nationality, expiry date) but only the issuing country's stamp confirms it's authentic.",
    plain: "JSON Web Token — a compact, signed token used for stateless authentication.",
    technicalStructured: {
      heading: "JWT has 3 parts separated by dots:",
      blocks: [
        { h: "Header", b: "Algorithm and token type. `{\"alg\":\"HS256\",\"typ\":\"JWT\"}` — base64 encoded." },
        { h: "Payload", b: "Claims — userId, role, expiry. `{\"sub\":42,\"exp\":1700000000}` — base64 encoded." },
        { h: "Signature", b: "Hash of (header + payload + secret). Proves the token wasn't tampered." }
      ],
      rules: [
        "JWT is base64-encoded, NOT encrypted. Anyone can decode the payload.",
        "Never put sensitive data (passwords, credit cards) in JWT.",
        "Validate the signature on every request."
      ]
    },
    realworld: "Decode a JWT at jwt.io to see its contents. CRED's mobile app sends `Authorization: Bearer eyJhbGc...` on every request. The server validates the signature and reads the userId from the payload.",
    followups: ["Is JWT encrypted?", "How do you refresh a JWT?", "JWT vs Session cookie?"]
  },
  {
    id: "a_oauth",
    freq: "pin",
    q: "What is OAuth 2.0? What flows have you tested?",
    analogy: "Imagine the doge gives you a sealed letter authorizing one specific palazzo to show you one specific painting. That's OAuth — delegated, scoped access.",
    plain: "An open standard for delegated authorization. Lets app A access app B on your behalf without you sharing your password.",
    technicalStructured: {
      heading: "Common OAuth flows:",
      blocks: [
        { h: "Authorization Code", b: "Most secure. Used by web apps. Three-leg flow: redirect → consent → callback with code → exchange for token." },
        { h: "Client Credentials", b: "Server-to-server. No user involved. Used by partner APIs." },
        { h: "Refresh Token", b: "Used to get a new access token without re-authenticating." }
      ]
    },
    realworld: "When you sign into Razorpay with 'Login with Google', that's OAuth Authorization Code flow. Razorpay never sees your Google password — only a scoped token from Google.",
    followups: ["What's the difference between OAuth and OpenID Connect?", "What is PKCE?", "How do you test OAuth flows in Postman?"]
  },
  {
    id: "a_cors",
    freq: "pin",
    q: "What is CORS? How does it affect API testing?",
    analogy: "CORS is the bouncer at a club — only people from approved guest lists (domains) can come in. Some domains can drink (read), others can also pay tabs (write).",
    plain: "Cross-Origin Resource Sharing — a browser security feature that controls which domains can call your API.",
    technicalStructured: {
      heading: "Key headers:",
      blocks: [
        { h: "Access-Control-Allow-Origin", b: "Lists which domains can call this API." },
        { h: "Access-Control-Allow-Methods", b: "Which HTTP methods are allowed." },
        { h: "Access-Control-Allow-Headers", b: "Which request headers are allowed." },
        { h: "Preflight OPTIONS request", b: "Browser sends OPTIONS first for non-simple requests to check CORS." }
      ],
      rules: ["CORS is enforced by browsers, NOT servers. Postman/REST Assured bypass CORS entirely."]
    },
    realworld: "Frontend at app.swiggy.com calls api.swiggy.com — CORS must allow this origin. Test the OPTIONS preflight returns the right headers; otherwise users see network errors but the API itself works fine.",
    followups: ["What is a preflight request?", "How do you test CORS in Postman?", "Difference between CORS and CSRF?"]
  },

  // ===================== NEWLY ADDED — high-frequency interview gaps =====================
  {
    id: "api_soap_vs_rest",
    freq: "hot",
    q: "SOAP vs REST — full comparison (very commonly asked)",
    analogy: "SOAP = a formal Indian wedding invitation card — strict format, envelope, RSVP rules. REST = a WhatsApp message — lightweight, flexible, any format.",
    plain: "Two API architecture styles. SOAP is older, strict, XML-only. REST is modern, flexible, mostly JSON.",
    technicalStructured: {
      heading: "Side-by-side:",
      blocks: [
        { h: "Protocol", b: "SOAP = strict protocol. REST = architectural style (uses HTTP)." },
        { h: "Data format", b: "SOAP = XML ONLY. REST = JSON, XML, plain text, even binary." },
        { h: "Standards", b: "SOAP has WS-Security, WS-AtomicTransaction. REST relies on HTTPS + tokens." },
        { h: "Performance", b: "SOAP is heavier (XML parsing + envelope). REST is lighter and faster." },
        { h: "Use cases", b: "SOAP — banking, payments, telecom (transactional integrity). REST — web, mobile, public APIs." }
      ]
    },
    realworld: "An Indian bank's core banking ⇄ payment gateway integration uses SOAP (atomic transactions, WS-Security). The same bank's mobile app ⇄ backend uses REST (faster, mobile-friendly).",
    table: {
      headers: ["Aspect", "SOAP", "REST"],
      rows: [
        ["Format", "XML only", "JSON / XML / others"],
        ["Bandwidth", "Heavy", "Light"],
        ["Caching", "No", "Yes (via HTTP)"],
        ["Stateful", "Can be", "Stateless"]
      ]
    },
    followups: ["What is a WSDL?", "What is WS-Security?", "Why is REST more popular today?"]
  },
  {
    id: "api_graphql",
    freq: "star",
    q: "What is GraphQL? How is it different from REST?",
    analogy: "REST = an Indian thali — fixed compartments, you eat whatever the restaurant decided. GraphQL = à la carte — you tell the kitchen exactly what dishes (fields) you want.",
    plain: "GraphQL is a query language for APIs where the CLIENT specifies exactly what data it wants, in one request, against one endpoint.",
    technicalStructured: {
      heading: "Key differences from REST:",
      blocks: [
        { h: "Single endpoint", b: "All requests go to /graphql instead of dozens of REST URLs." },
        { h: "Client decides shape", b: "Client sends a query naming the exact fields it needs — no over-fetching, no under-fetching." },
        { h: "Strongly typed schema", b: "Schema (SDL) defines all types, queries, mutations. Tools auto-complete and validate." },
        { h: "Three operations", b: "Query (read), Mutation (write), Subscription (realtime via websockets)." }
      ]
    },
    realworld: "Swiggy mobile app needs ONLY restaurant name + rating + delivery time. REST endpoint returns 50 fields = waste. GraphQL query asks for those 3 fields → response is 1/10th the size, mobile renders faster.",
    code: "# GraphQL query\nquery {\n  restaurant(id: \"123\") {\n    name\n    rating\n    deliveryTime\n  }\n}\n\n# Response (only what was asked)\n{\n  \"data\": {\n    \"restaurant\": {\n      \"name\": \"Truffles\",\n      \"rating\": 4.6,\n      \"deliveryTime\": 28\n    }\n  }\n}",
    followups: ["How do you test GraphQL APIs in Postman?", "What is a resolver?", "What is N+1 problem in GraphQL?"]
  },
  {
    id: "api_testing_types",
    freq: "hot",
    q: "What types of API testing exist? (functional, contract, load, security…)",
    analogy: "Like a full medical check-up — BP test, blood test, X-ray, allergy test. Each type covers a different angle of API health.",
    plain: "API testing has multiple flavours, each catching a different class of bug.",
    technicalStructured: {
      heading: "The 7 main types:",
      blocks: [
        { h: "1. Functional", b: "Does the API return the right response for the right input? (90% of QA work.)" },
        { h: "2. Validation", b: "Are status codes, schema, content-type, response size correct?" },
        { h: "3. Contract / Schema", b: "Does the response match the agreed schema (Pact, OpenAPI)?" },
        { h: "4. Load / Performance", b: "How does the API perform under 1000+ concurrent users? (JMeter, k6.)" },
        { h: "5. Security", b: "SQL injection, broken auth, sensitive data exposure (OWASP API Top 10)." },
        { h: "6. End-to-End", b: "Chained API calls reflecting a real user journey." },
        { h: "7. Reliability / Fuzz", b: "Random/malformed inputs to crash the API." }
      ]
    },
    realworld: "Razorpay payments API gets all 7 in CI: functional + contract in every PR, load nightly on staging, security weekly with OWASP ZAP, fuzz monthly.",
    followups: ["Which type catches the most production bugs?", "Tools for API load testing?", "What is OWASP API Top 10?"]
  },
  {
    id: "api_webhooks",
    freq: "star",
    q: "What are Webhooks? How are they different from polling APIs?",
    analogy: "Polling = calling your delivery agent every 5 minutes asking 'reached?'. Webhook = the agent rings YOUR doorbell when they arrive.",
    plain: "A webhook is a 'reverse API' — instead of you calling the server repeatedly, the SERVER calls YOUR URL when an event happens.",
    technicalStructured: {
      heading: "Polling vs Webhook:",
      blocks: [
        { h: "Polling", b: "Client repeatedly calls API every N seconds asking 'any updates?'. Wasteful." },
        { h: "Webhook", b: "Server makes an HTTP POST to a client-registered URL the moment an event occurs. Efficient." },
        { h: "Setup", b: "Client exposes a public URL + registers it with the provider. Provider POSTs JSON on event." },
        { h: "Security", b: "Use HMAC signatures or shared secrets to verify the call really came from the provider." }
      ]
    },
    realworld: "Razorpay webhook: when a payment succeeds, Razorpay POSTs JSON to merchant's /webhook/payment-success URL. Merchant verifies the HMAC signature, then updates order status to 'Paid'. No polling needed.",
    code: "# Sample webhook payload\nPOST https://shop.example.com/webhook/payment-success\nHeaders: X-Razorpay-Signature: 8b2c...\nBody:\n{\n  \"event\": \"payment.captured\",\n  \"payload\": {\n    \"payment\": {\n      \"id\": \"pay_29QQoUBi66xm2f\",\n      \"amount\": 50000,\n      \"status\": \"captured\"\n    }\n  }\n}",
    followups: ["How do you test webhooks locally?", "What is ngrok used for?", "How do you secure a webhook endpoint?"]
  },
  {
    id: "api_gateway",
    freq: "star",
    q: "What is an API Gateway? Why do microservices need one?",
    analogy: "API gateway = the receptionist at a big corporate office — every visitor enters through them, gets directed to the right department, ID-checked, logged.",
    plain: "A single entry point that sits in front of many microservices and handles cross-cutting concerns (auth, rate-limit, routing, logging).",
    technicalStructured: {
      heading: "What an API Gateway typically does:",
      blocks: [
        { h: "Routing", b: "Forwards /users/* to user-service, /orders/* to order-service." },
        { h: "Authentication", b: "Validates JWT/API key once, then passes user info downstream." },
        { h: "Rate limiting", b: "Caps requests per IP/key to protect backend." },
        { h: "Logging & metrics", b: "Centralized request logs, latency tracking." },
        { h: "Caching", b: "Cache common responses to reduce backend load." },
        { h: "Aggregation", b: "Combine responses from multiple services into one response." }
      ]
    },
    realworld: "Swiggy uses an API gateway (Kong/Apigee) — mobile app hits api.swiggy.com/* → gateway authenticates JWT → routes /restaurants → restaurant-service, /cart → cart-service, /payments → payment-service. Each microservice doesn't reimplement auth.",
    followups: ["Popular API gateway tools?", "What is BFF (Backend for Frontend)?", "Gateway vs Load Balancer?"]
  },
  {
    id: "api_rate_limiting",
    freq: "hot",
    q: "How does API Rate Limiting work? What is 429 Too Many Requests?",
    analogy: "Rate limit = a temple's queue ticket system — only 100 darshans per hour. After your quota, you wait or come tomorrow.",
    plain: "A mechanism to cap how many requests a client (IP / API key / user) can make in a time window, protecting the server from abuse.",
    technicalStructured: {
      heading: "Common strategies and what testers verify:",
      blocks: [
        { h: "Fixed window", b: "100 req per minute, reset on the minute boundary." },
        { h: "Sliding window", b: "Rolling last-60-second count. Smoother." },
        { h: "Token bucket", b: "Refills at a steady rate; bursts allowed up to bucket size." },
        { h: "Leaky bucket", b: "Constant outflow; excess incoming is dropped." }
      ],
      rules: [
        "Server returns HTTP 429 Too Many Requests when limit hit.",
        "Look for response headers: X-RateLimit-Limit, X-RateLimit-Remaining, Retry-After.",
        "Test = fire >limit requests in a loop and assert 429 + Retry-After."
      ]
    },
    realworld: "Razorpay API: 100 req/sec per merchant. A test sends 200 quick requests via JMeter — 100 return 200 OK, next 100 return 429 with `Retry-After: 1`. Test asserts both numbers exactly.",
    followups: ["What is the difference between rate-limit and throttling?", "Where do you store the counter for rate-limit?", "How would you handle 429 in client code?"]
  },
  {
    id: "api_pagination",
    freq: "star",
    q: "What pagination strategies exist for APIs? (offset, cursor, page)",
    analogy: "Browsing Goodreads: 'Page 5 of 200' (page-based), 'show next 20 from book #480' (offset), 'show 20 books after this bookmark' (cursor).",
    plain: "Pagination breaks a large list into smaller pages. There are three common strategies — each with trade-offs.",
    technicalStructured: {
      heading: "Three strategies:",
      blocks: [
        { h: "Offset / Limit", b: "GET /items?offset=40&limit=20. Simple. Slow on big tables. Bad if items are inserted/deleted (skip or duplicate)." },
        { h: "Page / Size", b: "GET /items?page=3&size=20. Sugar over offset. Same problems." },
        { h: "Cursor / Keyset", b: "GET /items?cursor=eyJpZCI6NDgwfQ. Use the last item's ID as the bookmark. Stable, fast, supports realtime feeds." }
      ],
      rules: [
        "Cursor is required for infinite-scroll feeds (Instagram, Twitter).",
        "Always include total count or `hasMore` flag in response."
      ]
    },
    realworld: "Twitter/X feed uses cursor pagination — when you scroll, the app sends the last tweet's cursor; backend returns 20 newer tweets. Offset would skip tweets posted in between scrolls.",
    code: "# Cursor pagination request/response\nGET /api/feed?cursor=tw_881265&limit=20\n\n{\n  \"items\": [ ... 20 tweets ... ],\n  \"nextCursor\": \"tw_881285\",\n  \"hasMore\": true\n}",
    followups: ["Why is offset bad on huge tables?", "How do you test pagination edge cases?", "What is cursor in DB terms?"]
  },
  {
    id: "api_swagger_openapi",
    freq: "star",
    q: "What is Swagger / OpenAPI? How do testers use it?",
    analogy: "Swagger = the legend on a Google Map — it tells you what every road, symbol, and route does. Without it, you're driving blind.",
    plain: "OpenAPI (formerly Swagger) is the industry-standard SPECIFICATION for describing REST APIs. Swagger UI is the interactive doc that renders the spec.",
    technicalStructured: {
      heading: "What it contains and how QA uses it:",
      blocks: [
        { h: "Spec file (YAML/JSON)", b: "Lists every endpoint, method, request body, response schema, status codes, examples." },
        { h: "Swagger UI", b: "Renders the spec as interactive docs — you can hit 'Try it out' and call the API from the browser." },
        { h: "Contract testing", b: "Validate actual API responses against the spec — catches drift early." },
        { h: "Test generation", b: "Tools like Postman/Karate can import OpenAPI and auto-generate tests." }
      ],
      rules: [
        "Always import OpenAPI into Postman → instant collection of every endpoint.",
        "If response schema differs from spec, that IS a bug — even if API 'works'."
      ]
    },
    realworld: "Razorpay publishes OpenAPI at api.razorpay.com/openapi.json. QA imports it into Postman → 200 endpoints auto-created with example bodies. Time saved = ~3 days per project.",
    followups: ["Difference between Swagger and OpenAPI?", "What is contract drift?", "Tools that consume OpenAPI?"]
  },
  {
    id: "api_postman_body_types",
    freq: "hot",
    q: "Postman body types: form-data vs x-www-form-urlencoded vs raw vs binary",
    analogy: "Form-data = posting a parcel with multiple boxes (text + files). x-www-form-urlencoded = a single letter with key-value pairs. raw = handing over a JSON document. binary = handing over an image with no wrapper.",
    plain: "Postman supports 4+ ways to send a request body. Picking the wrong one is the #1 cause of '415 Unsupported Media Type' bugs.",
    technicalStructured: {
      heading: "When to use each:",
      blocks: [
        { h: "form-data", b: "Content-Type: multipart/form-data. Use for FILE uploads + form fields together. (Profile picture + name.)" },
        { h: "x-www-form-urlencoded", b: "Content-Type: application/x-www-form-urlencoded. Use for HTML form submissions — text only, key=value&key=value." },
        { h: "raw (JSON / XML / text)", b: "Most common for REST APIs. Set Content-Type: application/json and paste JSON in body." },
        { h: "binary", b: "Single binary file as the entire body. Used for upload-by-stream endpoints (S3 PUT, image)." }
      ],
      rules: ["Mismatched body type + Content-Type header → 400 or 415. Always pair them correctly."]
    },
    realworld: "Common bug — QA sends `{name:'amit'}` as raw JSON to a /signup endpoint expecting x-www-form-urlencoded → API returns 400. Switch to x-www-form-urlencoded, send `name=amit` → works.",
    followups: ["What is multipart boundary?", "When does an API return 415?", "How to send file + JSON in same request?"]
  },
  {
    id: "api_cookies_session_token",
    freq: "star",
    q: "Cookies vs Sessions vs Tokens — how does API auth state work?",
    analogy: "Cookie = a coat-check tag (browser keeps it, shows on every visit). Session = the coat-room registry on the SERVER side. Token = a self-signed VIP pass — the bouncer needs no registry to verify it.",
    plain: "Three ways APIs remember 'this request is from a logged-in user'.",
    technicalStructured: {
      heading: "How each works:",
      blocks: [
        { h: "Cookies", b: "Server sends Set-Cookie header → browser stores → browser auto-sends Cookie header on every request to that domain." },
        { h: "Sessions", b: "Server stores user state (cart, login) keyed by a session ID. Cookie carries the session ID. Stateful." },
        { h: "Tokens (JWT)", b: "Server signs a token containing user info. Client stores it (header/storage). Stateless — server doesn't remember anything." }
      ],
      rules: [
        "Cookies are sent ONLY by browsers automatically. Postman/REST Assured need explicit cookie handling.",
        "JWT = no server-side session storage = great for microservices."
      ]
    },
    realworld: "Old Yatra.com used PHPSESSID cookies (session). Modern Razorpay uses JWT tokens (stateless). For testing: cookie-based APIs need cookie jar in REST Assured; JWT APIs just need an Authorization header.",
    code: "// REST Assured — cookie auth\nString sessionId = given()\n    .formParam(\"email\", \"a@b.com\")\n    .formParam(\"pwd\", \"123\")\n    .post(\"/login\")\n    .getCookie(\"JSESSIONID\");\n\ngiven().cookie(\"JSESSIONID\", sessionId)\n    .get(\"/profile\")\n    .then().statusCode(200);",
    followups: ["What is httpOnly cookie?", "What is SameSite attribute?", "Why is JWT preferred for microservices?"]
  },
  {
    id: "api_5xx_difference",
    freq: "star",
    q: "Difference between 500, 502, 503, 504 — explain each",
    analogy: "500 = the chef burnt your dish. 502 = the waiter went to a wrong restaurant. 503 = the restaurant is closed for the day. 504 = the chef started cooking but never finished.",
    plain: "All four are 5xx (server errors), but each points to a DIFFERENT root cause. Knowing them helps you raise the right bug to the right team.",
    technicalStructured: {
      heading: "What each means:",
      blocks: [
        { h: "500 Internal Server Error", b: "Generic server crash. Unhandled exception in app code. Bug for backend team." },
        { h: "502 Bad Gateway", b: "Reverse proxy/gateway got an INVALID response from the upstream service. Often misconfigured proxy or upstream crash." },
        { h: "503 Service Unavailable", b: "Server is up but TEMPORARILY refusing requests (maintenance, overloaded). Often comes with Retry-After header." },
        { h: "504 Gateway Timeout", b: "Gateway waited for upstream and TIMED OUT. Upstream is slow or unreachable." }
      ],
      rules: [
        "500 → check application logs.",
        "502 → check load balancer + upstream health.",
        "503 → check capacity / maintenance window.",
        "504 → check upstream latency, raise timeout, or fix slow query."
      ]
    },
    realworld: "Swiggy outage post-mortem: 504s spiked because the restaurant-service DB query took >30s. Fix: index on restaurant_id. The gateway (NGINX) was wrongly blamed for 502 — actual cause was DB. Knowing the codes prevented a 2-hour wild-goose chase.",
    followups: ["Are 5xx retried automatically?", "What is the difference between 502 and 504?", "Should clients retry on 503?"]
  },
  {
    id: "api_microservices_monolith",
    freq: "star",
    q: "Monolith vs Microservices — how does it change API testing?",
    analogy: "Monolith = one giant biryani pot — easy to cook, hard to share. Microservices = mini-tiffin boxes — independent, but coordinating 30 boxes for one meal is harder.",
    plain: "Monolith = one big deployable app. Microservices = many small services that talk over APIs. Testing strategy is very different.",
    technicalStructured: {
      heading: "Testing impact:",
      blocks: [
        { h: "Monolith testing", b: "Mostly UI + DB testing. One deploy, one test environment. Easy E2E." },
        { h: "Microservices testing", b: "Need API tests at each service boundary + contract tests + service-virtualization + complex E2E across many services." },
        { h: "New test types unlocked", b: "Contract testing (Pact), chaos testing, service mesh observability tests." }
      ],
      rules: [
        "Microservices: 70% of bugs are at integration boundaries. Invest heavily in contract tests.",
        "Always have a service dependency map — knowing what depends on what is half the battle."
      ]
    },
    realworld: "Swiggy split a monolithic order service into 6 microservices (cart, pricing, coupons, payment, notification, ledger). Bug count went UP for 2 sprints (integration issues), then DOWN after they introduced contract tests with Pact.",
    followups: ["What is contract testing?", "What is service virtualization?", "Why is E2E harder in microservices?"]
  },
  {
    id: "api_contract_testing_pact",
    freq: "pin",
    q: "What is Contract Testing? What is Pact?",
    analogy: "Contract testing = the prenup agreement between two services — 'I promise I'll send you these fields; you promise you'll handle these inputs'. Pact is the lawyer who enforces it.",
    plain: "A way to verify that two services (a CONSUMER and a PROVIDER) AGREE on the request/response format — without running them together end-to-end.",
    technicalStructured: {
      heading: "How Pact works:",
      blocks: [
        { h: "Consumer-driven", b: "Consumer writes a test describing what it expects. Output = a 'pact' file (JSON)." },
        { h: "Pact broker", b: "A central server stores all pact files." },
        { h: "Provider verification", b: "Provider runs its own tests against each pact file to ensure it satisfies all consumers." }
      ],
      rules: [
        "Contract tests run in CI of BOTH consumer and provider.",
        "Breaking change in provider → provider's CI fails → caught before deploy."
      ]
    },
    realworld: "Swiggy's mobile-app (consumer) generates pacts describing 'GET /restaurants returns id, name, rating fields'. Restaurant-service (provider) verifies each pact in its CI. When a backend dev tried to rename 'rating' to 'score', provider CI failed before the change shipped.",
    followups: ["Pact vs OpenAPI contract testing?", "What is the Pact Broker?", "Is contract testing a replacement for E2E?"]
  }
];
