import Link from "next/link";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/lib/utils";
import { ICON_BUTTON_CLASS } from "../lib/icon-button";
import { SearchIcon } from "./icons";

export function SearchLink({ className }: { className?: string }) {
  const t = useTranslations("layout.actions");

  return (
    <Link
      href="/search"
      aria-label={t("search")}
      className={cn(ICON_BUTTON_CLASS, "w-10", className)}
    >
      <SearchIcon />
    </Link>
  );
}