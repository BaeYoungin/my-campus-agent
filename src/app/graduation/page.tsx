"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DEPARTMENTS } from "@/data/graduation";
import { calcProgress } from "@/lib/graduation-calc";

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 py-2 text-sm">
      <span className="text-zinc-700">{label}</span>
      <input
        type="number"
        min={0}
        value={value}
        onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
        className="w-24 rounded-md border border-zinc-300 px-2 py-1 text-right"
      />
    </label>
  );
}

export default function GraduationPage() {
  const [deptId, setDeptId] = useState(DEPARTMENTS[0].id);
  const [generalRequired, setGeneralRequired] = useState(0);
  const [generalElective, setGeneralElective] = useState(0);
  const [total, setTotal] = useState(0);

  const dept = DEPARTMENTS.find((d) => d.id === deptId) ?? DEPARTMENTS[0];
  const progress = useMemo(
    () => calcProgress(dept, { generalRequired, generalElective, total }),
    [dept, generalRequired, generalElective, total],
  );

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <h2 className="mb-6 text-2xl font-bold text-zinc-900">졸업요건 확인</h2>

      <div className="mb-6 rounded-xl bg-white p-4 shadow-sm">
        <label className="flex items-center justify-between gap-3 text-sm">
          <span className="font-medium text-zinc-700">학과</span>
          <select
            value={deptId}
            onChange={(e) => setDeptId(e.target.value)}
            className="rounded-md border border-zinc-300 px-2 py-1"
          >
            {DEPARTMENTS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
        <p className="mt-2 text-xs text-zinc-500">
          학점표 {dept.ruleYear}학년도 기준 · 편성표 {dept.curriculumYear}학년도 기준
        </p>
        <a
          href={dept.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 block break-all text-xs text-blue-600 underline"
        >
          {dept.sourceUrl}
        </a>
      </div>

      <div className="mb-6 rounded-xl bg-white p-4 shadow-sm">
        <h3 className="mb-2 font-semibold text-zinc-800">내 이수 학점</h3>
        <NumberField label="교양필수 이수 학점" value={generalRequired} onChange={setGeneralRequired} />
        <NumberField label="교양선택 이수 학점" value={generalElective} onChange={setGeneralElective} />
        <NumberField label="전체 이수 학점" value={total} onChange={setTotal} />
        <p className="mt-2 text-xs text-zinc-500">입력값은 저장되지 않습니다. 새로고침하면 사라집니다.</p>
      </div>

      <div className="rounded-xl bg-white p-4 shadow-sm">
        <h3 className="mb-3 font-semibold text-zinc-800">결과</h3>
        <ul className="flex flex-col gap-2 text-sm">
          <li className={progress.meetsGeneral ? "text-green-700" : "text-zinc-800"}>
            교양필수: {progress.generalRequiredEarned} / {dept.general.required}
            {progress.generalRequiredRemaining > 0
              ? ` (${progress.generalRequiredRemaining}학점 부족)`
              : " (충족)"}
          </li>
          <li className={progress.meetsGeneral ? "text-green-700" : "text-zinc-800"}>
            교양선택: {progress.generalElectiveEarned} / {dept.general.elective}
            {progress.generalElectiveRemaining > 0
              ? ` (${progress.generalElectiveRemaining}학점 부족)`
              : " (충족)"}
          </li>
          <li className={progress.meetsTotal ? "font-semibold text-green-700" : "font-semibold text-zinc-900"}>
            전체: {progress.totalEarned} / {progress.totalRequired}
            {progress.totalRemaining > 0 ? ` (${progress.totalRemaining}학점 부족)` : " (충족)"}
          </li>
        </ul>

        <div className="mt-4 border-t border-zinc-200 pt-3">
          <p className="mb-1 text-xs font-medium text-zinc-600">확인이 필요한 사항</p>
          <ul className="list-disc pl-5 text-xs text-zinc-500">
            {dept.caveats.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-8 text-center text-sm text-zinc-500">
        <Link href="/" className="underline">
          챗봇으로 돌아가기
        </Link>
      </p>
    </div>
  );
}
