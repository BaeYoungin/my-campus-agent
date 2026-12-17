# my-campus-agent

캠퍼스 안내 질문에 답하는 채팅 에이전트입니다. Next.js(App Router)로 만들었고, 답변은 Google Gemini API로 생성합니다.
-> 실제 에이전트 체험하기 : https://my-campus-agent-q3xmjuhsk-bae-7516.vercel.app/

## 시작하기

1. 환경 변수 설정

   ```bash
   cp .env.example .env.local
   ```

   `.env.local`의 `GEMINI_API_KEY`에 [Google AI Studio](https://aistudio.google.com/apikey)에서 발급받은 키를 입력합니다.
   키가 없으면 API는 Mock 응답을 반환합니다.

2. 의존성 설치 및 개발 서버 실행

   ```bash
   npm install
   npm run dev
   ```

   [http://localhost:3000](http://localhost:3000)에서 확인할 수 있습니다.

## 구조

- `src/app/page.tsx` : 채팅 UI (클라이언트 컴포넌트)
- `src/app/api/chat/route.ts` : `POST /api/chat` 요청 검증 및 응답
- `src/lib/gemini.ts` : Gemini REST API 호출, 시스템 프롬프트, Mock 응답

## API

`POST /api/chat`

```json
{
  "messages": [{ "role": "user", "content": "도서관 운영 시간 알려줘" }]
}
```

- 메시지는 최대 20개까지 사용하며, 마지막 메시지는 반드시 `user`여야 합니다.
- 각 메시지 내용은 2000자 이하여야 합니다.
- 성공 시 `{ "reply": "...", "source": "gemini" | "mock" }`을 반환합니다.
- 잘못된 요청은 `400`, Gemini 호출 실패는 `502`를 반환합니다.

## 스크립트

- `npm run dev` : 개발 서버
- `npm run build` : 프로덕션 빌드
- `npm run lint` : ESLint

## 참고

- 사용 모델: `gemini-3.5-flash-lite`
- Gemini 호출은 20초 타임아웃이 적용됩니다.
