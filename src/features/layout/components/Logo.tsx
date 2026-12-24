import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/lib/utils";

interface LogoProps {
  label?: string;
  className?: string;
  /** Renders just the mark, useful for very tight spaces. */
  iconOnly?: boolean;
}

export function Logo({ label = "Saha|ساحة", className, iconOnly = false }: LogoProps) {
  return (
    <Link
      href="/home"
      aria-label={iconOnly ? label : undefined}
      className={cn(
        "group flex min-w-0 items-center gap-2.5 rounded-xl transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary/10 ring-1 ring-inset ring-primary/20 transition-transform duration-300 group-hover:scale-105 group-active:scale-95 motion-reduce:transition-none">
        <Image src="/favicon.ico" alt="logo" width={28} height={28} />
      </span>

      {!iconOnly && (
        <span className="truncate text-base font-semibold tracking-tight text-foreground">
          {label}
        </span>
      )}
    </Link>
  );
}