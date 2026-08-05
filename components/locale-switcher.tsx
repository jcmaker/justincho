"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Language } from "@/content";
import { cn } from "@/lib/utils";

export function LocaleSwitcher({ locale }: { locale: Language }) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(en|ko)/, "") || "";

  return (
    <nav
      className="inline-flex items-center rounded-full border border-white/15 bg-black/40 p-1 backdrop-blur"
      aria-label="Language"
    >
      {(
        [
          { code: "en", label: "EN" },
          { code: "ko", label: "한글" },
        ] as const
      ).map((item) => {
        const active = locale === item.code;
        return (
          <Link
            key={item.code}
            href={`/${item.code}${rest}`}
            hrefLang={item.code}
            aria-current={active ? "page" : undefined}
            className={cn(
              "min-h-11 min-w-11 rounded-full px-3 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
              active ? "bg-white text-black" : "text-gray-400 hover:text-white",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
