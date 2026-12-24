import { useTranslations } from "next-intl";
import { LogoutButton } from "@/features/profile/components/sections/Session/LogoutButton";
import { NAV_ITEMS } from "../constants/nav-items";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { Logo } from "./Logo";

import { ThemeToggle } from "./ThemeToggle";
import { DesktopNavLink, MobileTab } from "./NavLinks";
import { SearchLink } from "./SearchLink";

interface NavbarProps {
  isAuthenticated?: boolean;
}

/**
 * - Mobile (< md): fixed bottom tab bar.
 * - Desktop (>= md): sticky header with logo, centered links, actions.
 * Only the links are client components, because only they need the pathname.
 */
export function Navbar({ isAuthenticated = false }: NavbarProps) {
  const t = useTranslations("nav");
  const tLayout = useTranslations("layout");

  return (
    <>
      {/* ========== Mobile: fixed bottom tab bar ========== */}
      <nav
        aria-label={tLayout("mainNav")}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-md supports-backdrop-filter:bg-background/70 md:hidden"
      >
        <ul className="flex h-(--bottom-nav-height) items-stretch justify-around px-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className="flex-1">
              <MobileTab href={item.href} icon={item.icon} label={t(item.labelKey)} />
            </li>
          ))}
        </ul>
      </nav>

      {/* ========== Desktop: sticky top header ========== */}
      <header className="sticky top-0 z-40 hidden border-b border-border/70 bg-background/80 backdrop-blur-md supports-backdrop-filter:bg-background/60 md:block">
        <div className="mx-auto flex h-(--desktop-nav-height) max-w-(--container-max) items-center gap-8 px-6">
          <Logo className="shrink-0" />

          <nav aria-label={tLayout("mainNav")} className="flex-1">
            <ul className="flex items-center justify-center gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <DesktopNavLink href={item.href} icon={item.icon} label={t(item.labelKey)} />
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <SearchLink />
            <LocaleSwitcher />
            <ThemeToggle />
            {isAuthenticated && <LogoutButton variant="icon" />}
          </div>
        </div>
      </header>
    </>
  );
}