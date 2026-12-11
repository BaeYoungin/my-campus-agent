import { NextResponse } from "next/server";
import {
  ChatMessage,
  generateReply,
  isGeminiConfigured,
  mockReply,
} from "@/lib/gemini";

const MAX_MESSAGES = 20;
const MAX_CHARS = 2000;

function parseMessages(body: unknown): ChatMessage[] | null {
  if (typeof body !== "object" || body === null) return null;
  const raw = (body as { messages?: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0) return null;

  const messages: ChatMessage[] = [];
  for (const item of raw.slice(-MAX_MESSAGES)) {
    if (typeof item !== "object" || item === null) return null;
    const { role, content } = item as { role?: unknown; content?: unknown };
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string") return null;
    const trimmed = content.trim();
    if (!trimmed || trimmed.length > MAX_CHARS) return null;
    messages.push({ role, content: trimmed });
  }

  // 마지막 메시지는 반드시 사용자 질문이어야 합니다.
  if (messages[messages.length - 1].role !== "user") return null;
  return messages;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const messages = parseMessages(body);
  if (!messages) {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  // 키가 없으면 Mock 응답으로 대체합니다.
  if (!isGeminiConfigured()) {
    return NextResponse.json({ reply: mockReply(messages), source: "mock" });
  }

  try {
    const reply = await generateReply(messages);
    return NextResponse.json({ reply, source: "gemini" });
  } catch (err) {
    console.error("[api/chat] Gemini 호출 실패:", err);
    return NextResponse.json(
      { error: "응답을 생성하지 못했습니다. 잠시 후 다시 시도해 주세요." },
      { status: 502 },
    );
  }
}
