import { cacheLife } from "next/cache";

// 학교 소식 수집. 서버에서만 실행합니다 (route handler / server component).
// 각 소스는 공개 페이지를 읽어 제목과 링크를 뽑습니다. 페이지 구조가 바뀌면 실패할 수 있으므로
// 실패 시 빈 목록을 돌려주고 나머지 소스는 계속 보여줍니다.

export type NewsItem = {
  title: string;
  date?: string;
  url: string;
};

export type NewsSource = {
  id: string;
  label: string;
  // 전체 목록을 볼 수 있는 페이지 (화면의 "더보기" 링크)
  listUrl: string;
  fetchItems: () => Promise<NewsItem[]>;
};

const TIMEOUT_MS = 15_000;

async function fetchHtml(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (campus-agent)" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  // 부산대 사이트는 UTF-8 기준으로 확인했습니다.
  return await res.text();
}

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(s: string): string {
  return decodeEntities(s.replace(/<[^>]+>/g, " "));
}

// 도서관 공지 목록: 제목 링크가 JavaScript로 열려 상세 URL이 없으므로 목록 페이지로 연결합니다.
async function fetchLibraryNotices(): Promise<NewsItem[]> {
  const html = await fetchHtml("https://lib.pusan.ac.kr/guide/notice");
  const items: NewsItem[] = [];
  const rowRe = /<a[^>]*class="ikc-bulletins-title"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<span translate="no">(\d{4}\.\d{2}\.\d{2})<\/span>/g;
  let m: RegExpExecArray | null;
  while ((m = rowRe.exec(html)) && items.length < 8) {
    const title = stripTags(m[1]);
    if (title) items.push({ title, date: m[2], url: "https://lib.pusan.ac.kr/guide/notice" });
  }
  return items;
}

// 부산대 학사일정/공지는 공통 게시판 구조를 쓰는 것으로 보입니다.
// 구조를 확인하지 않은 소스는 목록에 넣지 않습니다. 추가 시 여기에 fetchItems를 작성하세요.
export const NEWS_SOURCES: NewsSource[] = [
  {
    id: "library",
    label: "도서관 공지",
    listUrl: "https://lib.pusan.ac.kr/guide/notice",
    fetchItems: fetchLibraryNotices,
  },
];

export async function loadNews(): Promise<
  { source: Omit<NewsSource, "fetchItems">; items: NewsItem[]; error?: string }[]
> {
  "use cache";
  cacheLife({ revalidate: 1800 });
  return Promise.all(
    NEWS_SOURCES.map(async (s) => {
      try {
        return { source: { id: s.id, label: s.label, listUrl: s.listUrl }, items: await s.fetchItems() };
      } catch (err) {
        return {
          source: { id: s.id, label: s.label, listUrl: s.listUrl },
          items: [],
          error: err instanceof Error ? err.message : "failed",
        };
      }
    }),
  );
}
