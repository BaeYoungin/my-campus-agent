"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "챗봇" },
  { href: "/news", label: "학교 소식" },
  { href: "/courses", label: "수강 내역" },
  { href: "/graduation", label: "졸업요건" },
];

export function TabNav() {
  const pathname = usePathname();
  return (
    <nav className="sticky top-0 z-10 border-b border-zinc-200 bg-white">
      <ul className="mx-auto flex max-w-2xl">
        {TABS.map((t) => {
          const active = pathname === t.href;
          return (
            <li key={t.href} className="flex-1">
              <Link
                href={t.href}
                className={`block py-3 text-center text-sm font-medium ${
                  active
                    ? "border-b-2 border-zinc-900 text-zinc-900"
                    : "text-zinc-500 hover:text-zinc-800"
                }`}
              >
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
