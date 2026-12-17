"use client";

import { FormEvent, useMemo, useState } from "react";
import { CATEGORIES, earnedCredits, isEarned, type Category } from "@/data/courses";
import { useCourses } from "@/lib/courses-store";

export default function CoursesPage() {
  const { courses, ready, add, remove, reset } = useCourses();
  const [term, setTerm] = useState("");
  const [category, setCategory] = useState<Category>("전공선택");
  const [name, setName] = useState("");
  const [credits, setCredits] = useState(3);

  const byCategory = useMemo(() => {
    const m = new Map<Category, number>();
    for (const cat of CATEGORIES) m.set(cat, earnedCredits(courses, (c) => c.category === cat));
    return m;
  }, [courses]);

  const total = earnedCredits(courses);

  const grouped = useMemo(() => {
    const m = new Map<string, typeof courses>();
    for (const c of courses) {
      const list = m.get(c.term) ?? [];
      list.push(c);
      m.set(c.term, list);
    }
    return [...m.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [courses]);

  function onAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const n = name.trim();
    if (!n || !term.trim() || credits <= 0) return;
    add({ term: term.trim(), category, name: n, credits });
    setName("");
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <h2 className="mb-6 text-2xl font-bold text-zinc-900">수강 내역</h2>

      <div className="mb-6 rounded-xl bg-white p-4 shadow-sm">
        <h3 className="mb-2 font-semibold text-zinc-800">이수 학점 요약</h3>
        <ul className="grid grid-cols-2 gap-1 text-sm text-zinc-700">
          {CATEGORIES.map((c) => (
            <li key={c}>
              {c}: {byCategory.get(c) ?? 0}학점
            </li>
          ))}
          <li className="col-span-2 font-semibold text-zinc-900">전체: {total}학점</li>
        </ul>
        <p className="mt-2 text-xs text-zinc-500">
          성적은 입력하지 않습니다. 이 기록은 이 브라우저에만 저장됩니다.
        </p>
      </div>

      <form onSubmit={onAdd} className="mb-6 rounded-xl bg-white p-4 shadow-sm">
        <h3 className="mb-3 font-semibold text-zinc-800">과목 추가</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="학기 (예: 2026-2)"
            className="rounded-md border border-zinc-300 px-2 py-1"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="rounded-md border border-zinc-300 px-2 py-1"
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="과목명"
            className="col-span-2 rounded-md border border-zinc-300 px-2 py-1"
          />
          <input
            type="number"
            min={0.5}
            step={0.5}
            value={credits}
            onChange={(e) => setCredits(Number(e.target.value))}
            className="rounded-md border border-zinc-300 px-2 py-1"
          />
          <button type="submit" className="rounded-md bg-zinc-900 px-2 py-1 text-white">
            추가
          </button>
        </div>
      </form>

      {!ready ? (
        <p className="text-sm text-zinc-500">불러오는 중...</p>
      ) : (
        <div className="flex flex-col gap-4">
          {grouped.map(([t, list]) => (
            <section key={t} className="rounded-xl bg-white p-4 shadow-sm">
              <h3 className="mb-2 text-sm font-semibold text-zinc-700">{t}</h3>
              <ul className="flex flex-col divide-y divide-zinc-100 text-sm">
                {list.map((c) => (
                  <li key={c.id} className="flex items-center justify-between gap-2 py-2">
                    <span className={isEarned(c) ? "text-zinc-800" : "text-zinc-400 line-through"}>
                      {c.name}
                      <span className="ml-2 text-xs text-zinc-500">
                        {c.category} · {c.credits}학점{isEarned(c) ? "" : " (미취득)"}
                      </span>
                    </span>
                    <button
                      onClick={() => remove(c.id)}
                      className="text-xs text-red-600 underline"
                      aria-label={`${c.name} 삭제`}
                    >
                      삭제
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <div className="mt-6 text-center">
        <button onClick={reset} className="text-xs text-zinc-500 underline">
          기본 수강 내역으로 되돌리기
        </button>
      </div>
    </div>
  );
}
