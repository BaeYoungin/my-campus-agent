import { CAMPUS_INFO } from "@/data/campus";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const MODEL = "gemini-3.5-flash-lite";
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const TIMEOUT_MS = 20_000;

const SYSTEM_PROMPT = [
  "당신은 부산대학교 캠퍼스 안내 에이전트입니다.",
  "학생들의 질문에 한국어로 친절하고 간결하게 답하세요.",
  "아래 [참고 정보]에 있는 내용만 근거로 답하고, 참고 정보에 없는 내용은 추측하지 마세요.",
  "정보가 없거나 바뀔 수 있는 내용(식단, 학사 일정 세부 날짜, 개별 학생 정보 등)은 해당 공식 페이지나 담당 부서에서 확인하라고 안내하세요.",
  "",
  CAMPUS_INFO,
].join("\n");

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}

// 키가 없을 때 사용하는 Mock 응답
export function mockReply(messages: ChatMessage[]): string {
  const last = messages[messages.length - 1]?.content ?? "";
  return `"${last}"에 대한 답변은 아직 준비 중입니다. GEMINI_API_KEY를 설정하면 실제 응답이 표시됩니다.`;
}

// Gemini REST API 호출. API 키는 환경변수에서만 읽습니다.
export async function generateReply(messages: ChatMessage[]): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: messages.map((m) => ({
        // Gemini는 어시스턴트 역할을 "model"로 부릅니다.
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!res.ok) {
    throw new Error(`Gemini API error: ${res.status}`);
  }

  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const text = data.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? "")
    .join("")
    .trim();

  if (!text) {
    throw new Error("Gemini API returned empty response");
  }
  return text;
}
