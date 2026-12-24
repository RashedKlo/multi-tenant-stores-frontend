"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { cn } from "@/shared/lib/utils";

import { GlobeIcon } from "./icons";
import { ICON_BUTTON_CLASS } from "../lib/icon-button";
import { writePreferenceCookie } from "../lib/preference-cookie";

const LOCALE_COOKIE = "locale";
const LOCALES = ["en", "ar"] as const;

/**
 * Shows the language you would switch *to*: one tap, no dropdown. Writes
 * the cookie `i18n/request.ts` reads, then refreshes the server tree so
 * `lang`/`dir` and every string update together.
 */
export function LocaleSwitcher({ className }: { className?: string }) {
  const t = useTranslations("layout.actions");
  const locale = useLocale();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const nextLocale = LOCALES.find((code) => code !== locale) ?? LOCALES[0];
  const nextLabel = nextLocale.toUpperCase();

  const handleSwitch = () => {
    writePreferenceCookie(LOCALE_COOKIE, nextLocale);
    startTransition(() => router.refresh());
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      disabled={isPending}
      aria-label={`${t("switchLanguage")} ${nextLabel}`}
      className={cn(ICON_BUTTON_CLASS, "gap-1.5 px-3 text-sm font-medium", className)}
    >
      <GlobeIcon className="size-4" />
      <span>{nextLabel}</span>
    </button>
  );
}