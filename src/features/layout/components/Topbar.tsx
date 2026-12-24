import { LocaleSwitcher } from "./LocaleSwitcher";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { SearchLink } from "./SearchLink";

interface TopbarProps {
  /** Overrides the brand label shown next to the logo. */
  readonly title: string;
}

/** Mobile top bar. Hidden on md+, where the desktop Navbar takes over. */
export function Topbar({ title }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 pt-[env(safe-area-inset-top)] backdrop-blur-md supports-backdrop-filter:bg-background/70 md:hidden">
      <div className="flex h-(--topbar-height) items-center justify-between gap-2 ps-4 pe-3">
        <Logo label={title} />
        <div className="flex items-center gap-1">
          <SearchLink />
          <LocaleSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}