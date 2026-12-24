"use client";

import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";
import { cn } from "@/shared/lib/utils";
import { MoonIcon, SunIcon } from "./icons";
import { writePreferenceCookie } from "../lib/preference-cookie";
import { ICON_BUTTON_CLASS } from "../lib/icon-button";

const THEME_COOKIE = "theme";

/** The <html> class is the source of truth, so we subscribe to it directly. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => false;

function applyTheme(isDark: boolean) {
  document.documentElement.classList.toggle("dark", isDark);
  writePreferenceCookie(THEME_COOKIE, isDark ? "dark" : "light");
}

function switchTheme(isDark: boolean) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && typeof document.startViewTransition === "function") {
    document.startViewTransition(() => applyTheme(isDark));
  } else {
    applyTheme(isDark);
  }
}

/**
 * Writes the same `theme` cookie the root layout reads on the server.
 * Icons swap through the `dark:` variant, so they are correct on first
 * paint with no state and no flash.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("layout.actions");
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <button
      type="button"
      onClick={() => switchTheme(!isDark)}
      aria-label={isDark ? t("toLight") : t("toDark")}
      className={cn(ICON_BUTTON_CLASS, "relative w-10", className)}
    >
      <SunIcon className="absolute size-5 -rotate-90 scale-0 opacity-0 transition-all duration-300 motion-reduce:transition-none dark:rotate-0 dark:scale-100 dark:opacity-100" />
      <MoonIcon className="absolute size-5 rotate-0 scale-100 opacity-100 transition-all duration-300 motion-reduce:transition-none dark:rotate-90 dark:scale-0 dark:opacity-0" />
    </button>
  );
}