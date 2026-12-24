"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/shared/lib/utils";
import type { NavItem } from "../types/layout.types";
import {
  CartIcon,
  HeartIcon,
  HomeIcon,
  OrdersIcon,
  UserIcon,
} from "./icons";

const NAV_ICONS = {
  home: HomeIcon,
  cart: CartIcon,
  heart: HeartIcon,
  orders: OrdersIcon,
  user: UserIcon,
};

interface NavLinkProps {
  href: string;
  label: string;
  icon: NavItem["icon"];
}

function useIsActive(href: string) {
  const pathname = usePathname();
  return pathname === href || pathname.startsWith(`${href}/`);
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Mobile bottom-bar tab: icon + label, soft pill behind the active icon. */
export function MobileTab({ href, label, icon }: NavLinkProps) {
  const active = useIsActive(href);
  const IconComponent = NAV_ICONS[icon];

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn("group flex h-full flex-col items-center justify-center gap-1 rounded-lg", FOCUS_RING)}
    >
      <span
        className={cn(
          "flex size-8 items-center justify-center rounded-full transition-all duration-300 motion-reduce:transition-none",
          active ? "scale-100 bg-primary/10" : "scale-90"
        )}
      >
        <IconComponent
          className={cn(
            "size-5 transition-colors",
            active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
          )}
        />
      </span>
      <span
        className={cn(
          "w-full truncate px-0.5 text-center text-[11px] leading-none transition-colors",
          active ? "font-semibold text-primary" : "text-muted-foreground"
        )}
      >
        {label}
      </span>
    </Link>
  );
}

/** Desktop link with an underline that grows from the center. */
export function DesktopNavLink({ href, label, icon }: NavLinkProps) {
  const active = useIsActive(href);
  const IconComponent = NAV_ICONS[icon];

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors",
        FOCUS_RING,
        active ? "text-primary" : "text-muted-foreground hover:text-foreground"
      )}
    >
      <IconComponent className="size-4" />
      <span className={cn(active && "font-medium")}>{label}</span>
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-4 -bottom-px h-0.5 origin-center scale-x-0 rounded-full bg-primary transition-transform duration-300 motion-reduce:transition-none",
          active && "scale-x-100"
        )}
      />
    </Link>
  );
}