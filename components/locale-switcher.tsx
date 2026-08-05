"use client";

import { usePathname, useRouter } from "next/navigation";
import { Switch } from "@/components/animate-ui/components/headless/switch";
import type { Language } from "@/content";

export function LocaleSwitcher({ locale }: { locale: Language }) {
  const router = useRouter();
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(en|ko)/, "") || "";
  const isKorean = locale === "ko";

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-400">EN</span>
      <Switch
        checked={isKorean}
        onChange={(checked) => {
          router.push(`/${checked ? "ko" : "en"}${rest}`);
        }}
        aria-label={locale === "en" ? "Switch to Korean" : "영문으로 전환"}
      />
      <span className="text-sm text-gray-400">한글</span>
    </div>
  );
}
