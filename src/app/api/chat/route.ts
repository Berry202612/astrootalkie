import { computeChart, type BirthInput } from "@/lib/astro";
import {
  resolveProvider,
  streamAnthropic,
  streamMock,
  streamOpenAI,
  systemPrompt,
  type ChatMessage,
} from "@/lib/ai";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_TURNS = 24; // hard server-side cap for the free demo
const MAX_CHARS = 800;

export async function POST(req: Request) {
  let body: { profile?: BirthInput; messages?: ChatMessage[] };
  try {
    body = await req.json();
  } catch {
    return new Response("Bad request", { status: 400 });
  }

  const profile = body.profile;
  if (!profile?.dob || !/^\d{4}-\d{2}-\d{2}$/.test(profile.dob)) {
    return new Response("Birth date required", { status: 400 });
  }

  const messages = (body.messages || [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))
    .slice(-MAX_TURNS);

  if (messages.filter((m) => m.role === "user").length > MAX_TURNS / 2) {
    return new Response("Free session limit reached", { status: 429 });
  }
  // Providers require the conversation to start with a user turn.
  while (messages[0]?.role === "assistant") messages.shift();
  if (!messages.length) messages.push({ role: "user", content: "Namaste, please read my chart." });

  const chart = computeChart(profile);
  const provider = resolveProvider();
  const system = systemPrompt(profile, chart);
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      let sent = false;
      try {
        const gen =
          provider === "anthropic"
            ? streamAnthropic(system, messages)
            : provider === "openai"
              ? streamOpenAI(system, messages)
              : streamMock(profile, chart, messages);
        for await (const chunk of gen) {
          sent = true;
          controller.enqueue(encoder.encode(chunk));
        }
      } catch (err) {
        console.error(`[chat] ${provider} failed, falling back to mock:`, err);
        if (!sent) {
          for await (const chunk of streamMock(profile, chart, messages)) controller.enqueue(encoder.encode(chunk));
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Astro-Provider": provider,
    },
  });
}
