# 🐕 Bark, Bridge & Binge — QA Interview Prep

A production-ready interview prep app for QA freshers in India, covering **Manual Testing**, **API Testing**, and **Automation Testing** (Selenium + Java).

Built with Next.js 14, Claude Haiku for the AI chatbot, Vercel KV for persistence, and JWT auth.

## ✨ Features

- **3 modules** — Manual / API / Automation, each with prerequisites and foundation walkthroughs
- **Flashcards** with structured answers, fun analogies, real-world Indian-app examples, code samples, and animated flowcharts
- **Clickable follow-up questions** that expand with answers
- **Inline jargon tooltips** — hover any underlined term for an instant definition
- **Quiz mode** with per-module questions and a full results screen showing your score, percentage, and answer review
- **Notes** — save anything you learn (requires login). Stored in Vercel KV.
- **Login / Signup** — JWT-based auth, bcrypt password hashing
- **AI mentor "Pup"** — chat with Claude Haiku for any QA question
- **Dark mode** + responsive layout
- **Flag for Review** — mark cards to revisit
- **Animated flowcharts** for processes like Bug Life Cycle, STLC, smoke→regression flow

## 🚀 Deploying to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bark-bridge-binge.git
git push -u origin main
```

### 2. Create a Vercel project

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repo
3. Framework preset will auto-detect **Next.js** — leave defaults
4. **Don't deploy yet** — we need to add env vars first

### 3. Add Vercel KV (for users & notes)

1. In your Vercel project, go to **Storage** → **Create Database** → **KV**
2. Name it `bbb-kv` and connect to your project
3. Vercel auto-injects `KV_URL`, `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `KV_REST_API_READ_ONLY_TOKEN`

### 4. Add the remaining env vars

Go to **Settings → Environment Variables** and add:

| Variable | Value | Notes |
|---|---|---|
| `ANTHROPIC_API_KEY` | `sk-ant-...` | Get one at [console.anthropic.com](https://console.anthropic.com) |
| `AUTH_SECRET` | A long random string | Generate with `openssl rand -base64 32` |

(KV vars are auto-injected when you connected the database.)

### 5. Deploy

Click **Deploy**. After ~2 minutes your app is live at `your-project.vercel.app`.

## 💻 Local development (run this BEFORE deploying to Vercel)

You can run the whole app locally — including the AI chatbot and the
"Download IntelliJ project (.zip)" button — without ever touching Vercel.
Auth + notes are the only features that need Vercel KV.

### 1. Install prerequisites

- **Node.js 18.17+** (`node -v`)
- **npm** (ships with Node)
- An **Anthropic API key** — sign up at
  [console.anthropic.com](https://console.anthropic.com) and create one.

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env.local`

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in **at minimum**:

| Variable | Required for | Example |
|---|---|---|
| `ANTHROPIC_API_KEY` | Pup chatbot | `sk-ant-...` |
| `ANTHROPIC_MODEL` | Optional override | `claude-haiku-4-5` |
| `AUTH_SECRET` | Login / signup | output of `openssl rand -base64 32` |
| `KV_*` (4 vars) | Login / signup / notes | see step 5 |

If you only want to browse flashcards + chat with Pup, **only
`ANTHROPIC_API_KEY` is required**. Login & notes will just be disabled.

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. (Optional) Enable login & notes

Login / signup / notes use Vercel KV (Redis). To get the keys locally:

```bash
npm i -g vercel
vercel link            # link this folder to a Vercel project
vercel env pull .env.local   # pulls KV_* vars into .env.local
```

### 6. Verifying it all works locally

| What | How to test |
|---|---|
| Flashcards | Visit `/`, click any module, flip a card |
| Severity/Priority columns | Open the **Manual Testing → "How do I write a test case"** card |
| IntelliJ zip download | Open any **Automation** card with a code block, click the "Download IntelliJ project (.zip)" button under the code, unzip, and `File → Open` it in IntelliJ |
| Pup chatbot | Click the 🐕 bubble (bottom-right), say "hi" — you should see a streaming reply. If you see `[error: …]`, the message now tells you exactly what's wrong (bad key, wrong model, network) |
| Login / notes | Sign up with any email/password — requires Vercel KV to be configured |

### 7. Only then, deploy to Vercel

Once everything works locally, follow the **Deploying to Vercel** section
below.

---

## 📁 Project structure

```
app/
  api/
    auth/route.ts     # signup, login, logout, me
    chat/route.ts     # Claude Haiku streaming
    notes/route.ts    # CRUD notes
  globals.css         # all styling
  layout.tsx
  page.tsx            # main app shell
components/
  FlashCard.tsx       # the centerpiece
  FlowChart.tsx       # animated process diagrams
  JargonText.tsx      # inline glossary tooltips
  ImageRef.tsx        # visual references
  Quiz.tsx            # quiz + results
  NotesView.tsx       # personal notes
  AuthModal.tsx       # login/signup modal
  ChatWidget.tsx      # Pup chat bot
data/
  manual.ts           # manual testing cards
  api.ts              # API testing cards
  automation.ts       # selenium + java cards
  followups.ts        # follow-up question answers
  quizzes.ts          # MCQ data
  glossary.ts         # jargon definitions
lib/
  auth.ts             # JWT + bcrypt + KV
  notes.ts            # KV note storage
```

## 🔐 How auth works

- `bcryptjs` hashes passwords with cost 10
- A signed JWT (HS256) is stored in an `HttpOnly` cookie (30 days)
- All `/api/notes` routes call `getSession()` and 401 if absent
- Users stored at `user:<email>` in Vercel KV
- Notes stored at `notes:<userId>` as an array

## 🧠 How the AI chat works

- `/api/chat` route uses Anthropic SDK to stream a Claude Haiku response
- System prompt tunes Pup as a QA mentor with Indian-app examples
- Streaming uses `text/plain` ReadableStream — works on Vercel Edge or Node runtime
- The client appends streamed chunks into the last assistant message

## ✍️ Editing content

All content lives in `data/*.ts`. To add a new question:

```ts
{
  id: "m_new",
  freq: "hot",
  q: "Your question?",
  analogy: "Fun analogy with [hyperlinked terms](glossary:OTP)…",
  plain: "Plain-English definition.",
  technicalStructured: {
    heading: "Optional intro sentence:",
    blocks: [
      { h: "Subhead", b: "Body text" }
    ],
    rules: ["Quick rule 1", "Quick rule 2"]
  },
  realworld: "Real-world example with [jargon](glossary:UPI).",
  image: { src: "swiggy-login", alt: "alt", caption: "caption" },
  flowchart: { title: "Optional", nodes: ["A","B","C"] },
  code: "// optional code",
  followups: ["Question 1?", "Question 2?"]
}
```

Then add answers for the new follow-ups in `data/followups.ts`.

## 📝 License

MIT — use it however you like for your own learning.

Built with ❤️ for every QA fresher chasing that first offer.
