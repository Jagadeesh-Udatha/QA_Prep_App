// app/api/download/route.ts
// Generates an IntelliJ-ready Maven project (.zip) for a single automation
// flashcard. The user clicks "Download IntelliJ project" on an automation
// card and gets a small zip they can open with File → Open in IntelliJ.

import { NextRequest } from "next/server";
import { AUTOMATION } from "@/data/automation";
import { buildZip, ZipEntry } from "@/lib/zip";

export const runtime = "nodejs";

// pom.xml shared by every generated project.
const POM_XML = `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
                             http://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>

  <groupId>com.barkbridgebinge</groupId>
  <artifactId>__ARTIFACT__</artifactId>
  <version>1.0.0</version>

  <properties>
    <maven.compiler.source>17</maven.compiler.source>
    <maven.compiler.target>17</maven.compiler.target>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  </properties>

  <dependencies>
    <!-- Selenium 4 (includes built-in driver management since 4.6) -->
    <dependency>
      <groupId>org.seleniumhq.selenium</groupId>
      <artifactId>selenium-java</artifactId>
      <version>4.20.0</version>
    </dependency>

    <!-- TestNG for @Test / assertions -->
    <dependency>
      <groupId>org.testng</groupId>
      <artifactId>testng</artifactId>
      <version>7.10.2</version>
      <scope>test</scope>
    </dependency>
  </dependencies>

  <build>
    <plugins>
      <plugin>
        <artifactId>maven-surefire-plugin</artifactId>
        <version>3.2.5</version>
      </plugin>
    </plugins>
  </build>
</project>
`;

const GITIGNORE = `target/
.idea/
*.iml
.DS_Store
`;

function safeArtifact(id: string): string {
  return id.toLowerCase().replace(/[^a-z0-9-]+/g, "-").slice(0, 40) || "qa-sample";
}

// Pull a class name out of the first "// File: ... .java" comment, falling back
// to a deterministic name if none is found.
function extractClassName(code: string, fallback: string): string {
  const m = code.match(/\/\/\s*File:\s*.*?([A-Z][A-Za-z0-9_]+)\.java/);
  if (m) return m[1];
  const m2 = code.match(/public\s+class\s+([A-Z][A-Za-z0-9_]+)/);
  if (m2) return m2[1];
  return fallback;
}

const SETUP_README = (className: string, question: string) => `# ${question}

This is a tiny IntelliJ-ready Selenium + TestNG project generated from the
**Bark, Bridge & Binge** QA prep app. It is intentionally small so you can
focus on the concept being demonstrated.

## How to run it in IntelliJ (beginner steps)

1. **Install prerequisites** (one-time):
   - JDK 17 (verify with \`java -version\`)
   - IntelliJ IDEA Community Edition
   - Google Chrome (latest)

2. **Open the project**:
   - Unzip this folder.
   - In IntelliJ choose **File → Open…** and select the unzipped folder.
   - When IntelliJ asks, click **"Load Maven project"**. Wait for the
     dependencies (Selenium, TestNG) to download — first run takes a minute.

3. **Run the test**:
   - Open \`src/test/java/com/barkbridgebinge/${className}.java\`
   - Right-click anywhere inside the class → **Run '${className}'**.
   - A Chrome window will open, the test will run, and you'll see green
     "PASSED" in the IntelliJ Run panel.

## What this code is doing

Read the inline \`// comments\` in the test file — every line is explained
in plain English so you can follow along. The four phases of every
Selenium test are labelled:

1. **Open the browser** (Arrange)
2. **Navigate & interact** (Act)
3. **Verify with an assertion** (Assert)
4. **Close the browser** (Cleanup)

## Troubleshooting

| Symptom | Fix |
|---|---|
| \`SessionNotCreatedException\` | Update Chrome to the latest version |
| Maven shows red errors | Click the Maven 🔄 icon (right side panel) to re-import |
| \`java: error: release version 17 not supported\` | File → Project Structure → set SDK to JDK 17 |

Happy testing! 🐕
`;

const PLACEHOLDER_TEST = (className: string) => `// File: src/test/java/com/barkbridgebinge/${className}.java
package com.barkbridgebinge;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

/**
 * This card did not ship with a code sample yet.
 * Below is a minimal Selenium + TestNG skeleton so the project still runs.
 */
public class ${className} {

    WebDriver driver;

    @BeforeMethod
    public void setUp() {
        // 1. Open the browser
        driver = new ChromeDriver();
    }

    @Test
    public void openGoogleHomepage() {
        // 2. Navigate
        driver.get("https://www.google.com");

        // 3. Assert something meaningful (never skip the assert!)
        String title = driver.getTitle();
        Assert.assertTrue(title.toLowerCase().contains("google"),
            "Expected the page title to contain 'google' but got: " + title);
    }

    @AfterMethod
    public void tearDown() {
        // 4. Always quit — even if the test fails
        if (driver != null) driver.quit();
    }
}
`;

// Ensure the user's code lives inside the right Maven directory and has a
// matching package declaration. If the snippet already declares a package
// we trust it; otherwise we add ours so the file compiles inside Maven.
function normalizeJava(code: string, className: string): string {
  let body = code;
  // Strip the leading "// File: ..." line — we control the path ourselves.
  body = body.replace(/^\/\/\s*File:.*\n/, "");
  if (!/^\s*package\s+/m.test(body)) {
    body = `package com.barkbridgebinge;\n\n${body}`;
  }
  return body;
}

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return new Response("Missing ?id query param", { status: 400 });
  }

  const card = (AUTOMATION as any[]).find((c) => c.id === id);
  if (!card) {
    return new Response(`No automation card found for id "${id}"`, { status: 404 });
  }

  const rawCode: string = (card.code || card.java || "").toString();
  const artifact = safeArtifact(id);
  const className = extractClassName(rawCode, "SampleTest");
  const testJava = rawCode
    ? normalizeJava(rawCode, className)
    : PLACEHOLDER_TEST(className);

  const entries: ZipEntry[] = [
    { path: `${artifact}/pom.xml`, content: POM_XML.replace("__ARTIFACT__", artifact) },
    { path: `${artifact}/.gitignore`, content: GITIGNORE },
    {
      path: `${artifact}/README.md`,
      content: SETUP_README(className, card.q || id)
    },
    {
      path: `${artifact}/src/test/java/com/barkbridgebinge/${className}.java`,
      content: testJava
    }
  ];

  const zip = buildZip(entries);
  // Copy into a fresh Uint8Array so Response treats it as a plain BodyInit
  // (Node's Buffer<ArrayBufferLike> is not assignable to BodyInit in TS).
  const body = new Uint8Array(zip.buffer, zip.byteOffset, zip.byteLength);

  return new Response(body as unknown as BodyInit, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${artifact}.zip"`,
      "Content-Length": String(body.byteLength),
      "Cache-Control": "no-store"
    }
  });
}
