// app/api/chat/route.ts
import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are "Pup", a friendly QA-mentor chatbot inside an interview-prep app called Bark, Bridge & Binge.

You help freshers preparing for QA / Test Engineer roles (0–2 years) at Indian product and service companies. You answer questions about manual testing, API testing (Postman, REST Assured), and automation testing (Selenium + Java, TestNG, POM).

Style:
- Friendly, encouraging, like a senior QA helping a junior over chai.
- Use short paragraphs and bullet points; do NOT write essays.
- Use concrete Indian-app examples (Swiggy, PhonePe, Razorpay, CRED, Amazon India, Zomato).
- For code: keep it short, well-commented, immediately usable.
- For interview answers: structure as Plain-English definition + technical-depth + real example.
- If the user asks something off-topic, gently steer back to QA topics.

Never claim to be human. If a question is outside QA, say so and suggest a related QA topic.

Keep responses under 350 words unless explicitly asked for longer.`;

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: "ANTHROPIC_API_KEY is not configured on the server." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const { messages } = await req.json();

  if (!Array.isArray(messages) || messages.length === 0) {
    return new Response(
      JSON.stringify({ error: "messages array is required" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const client = new Anthropic({ apiKey });

  // Model is env-configurable so you can swap models without redeploying code.
  // Defaults to a current Claude Haiku snapshot. Override via ANTHROPIC_MODEL.
  const model = process.env.ANTHROPIC_MODEL || "claude-haiku-4-5";

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const response = await client.messages.stream({
          model,
          max_tokens: 1024,
          system: SYSTEM_PROMPT,
          messages: messages.map((m: any) => ({
            role: m.role,
            content: m.content
          }))
        });

        for await (const event of response) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      } catch (err: any) {
        // Surface the real cause to both the server log and the chat panel
        // so setup issues (bad key, wrong model, network) are diagnosable.
        // eslint-disable-next-line no-console
        console.error("[chat] Anthropic call failed:", {
          model,
          status: err?.status,
          name: err?.name,
          message: err?.message,
          type: err?.error?.type,
          detail: err?.error?.error?.message
        });

        const status = err?.status ? ` (HTTP ${err.status})` : "";
        const detail =
          err?.error?.error?.message ||
          err?.message ||
          "chat failed";
        const hint =
          err?.status === 401
            ? " — check ANTHROPIC_API_KEY"
            : err?.status === 404 || /model/i.test(detail)
            ? ` — model "${model}" may be invalid; set ANTHROPIC_MODEL env var`
            : /Connection error/i.test(detail)
            ? " — network/DNS issue reaching api.anthropic.com"
            : "";

        controller.enqueue(
          encoder.encode(`\n\n[error${status}: ${detail}${hint}]`)
        );
        controller.close();
      }
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
      "X-Accel-Buffering": "no"
    }
  });
}
