import Link from "next/link";
import { loadNews } from "@/lib/news";

export default async function NewsPage() {
  const sections = await loadNews();

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <h2 className="mb-6 text-2xl font-bold text-zinc-900">학교 소식</h2>

      {sections.map((sec) => (
        <section key={sec.source.id} className="mb-8">
          <div className="mb-3 flex items-baseline justify-between">
            <h3 className="text-lg font-semibold text-zinc-800">{sec.source.label}</h3>
            <a
              href={sec.source.listUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-500 underline"
            >
              전체 보기
            </a>
          </div>

          {sec.error && (
            <p className="text-sm text-red-600">불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>
          )}

          <ul className="flex flex-col gap-4">
            {sec.items.map((item, i) => (
              <li key={i} className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-lg font-semibold leading-7 text-zinc-900">{item.title}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
                  {item.date && <span className="text-zinc-500">{item.date}</span>}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-blue-600 underline"
                  >
                    {item.url}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-8 text-center text-sm text-zinc-500">
        <Link href="/" className="underline">
          챗봇으로 돌아가기
        </Link>
      </p>
    </div>
  );
}
