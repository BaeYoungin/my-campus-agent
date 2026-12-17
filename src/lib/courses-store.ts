"use client";

import { useCallback, useSyncExternalStore } from "react";
import { SEED_COURSES, type Course } from "@/data/courses";

// 수강 내역은 브라우저 localStorage에 저장합니다 (로그인/DB 없이 테스트용).
const KEY = "mycampus.courses.v1";
const EVENT = "mycampus-courses-change";

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function parse(raw: string | null): Course[] {
  if (!raw) return SEED_COURSES;
  try {
    const parsed = JSON.parse(raw) as Course[];
    return Array.isArray(parsed) ? parsed : SEED_COURSES;
  } catch {
    return SEED_COURSES;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

// 서버 렌더링 시점에는 저장값을 알 수 없으므로 ready=false로 둡니다.
const SERVER_SNAPSHOT: string | undefined = undefined;

export function useCourses() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => SERVER_SNAPSHOT);
  const ready = raw !== SERVER_SNAPSHOT;
  const courses = parse(raw ?? null);

  const save = useCallback((next: Course[]) => {
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const add = useCallback(
    (c: Omit<Course, "id">) => {
      const id = `u${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
      save([...courses, { ...c, id }]);
    },
    [courses, save],
  );

  const remove = useCallback(
    (id: string) => save(courses.filter((c) => c.id !== id)),
    [courses, save],
  );

  const reset = useCallback(() => {
    window.localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { courses, ready, add, remove, reset };
}
