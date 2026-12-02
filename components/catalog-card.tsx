import Link from "next/link";
import type { ReactNode } from "react";

export function CatalogCard({ href, title, subtitle, meaning, badge, accent, centered = false, children }: {
  href: string;
  title: string;
  subtitle?: string;
  meaning?: string | null;
  badge?: ReactNode;
  accent: string;
  centered?: boolean;
  children?: ReactNode;
}) {
  return (
    <Link href={href} className={`group relative flex h-full min-w-0 flex-col gap-1.5 overflow-hidden rounded-2xl border border-border border-b-[3px] bg-surface py-3 transition hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:border-b active:translate-y-px ${centered ? "items-center px-2 text-center" : "px-4 text-left"}`}>
      <span className={`absolute ${centered ? "inset-x-0 top-0 h-1" : "inset-y-0 left-0 w-1"} ${accent}`} aria-hidden />
      <div className="flex w-full min-w-0 flex-wrap items-start justify-between gap-x-2 gap-y-1">
        <span lang="ja" className={`min-w-0 break-words font-jp font-semibold text-foreground group-hover:text-accent ${centered ? "w-full text-3xl" : "text-lg leading-snug"}`}>{title}</span>
        {badge}
      </div>
      {subtitle && <span className="break-words text-sm font-medium text-accent">{subtitle}</span>}
      {meaning && <span className="break-words text-sm leading-relaxed text-muted">{meaning}</span>}
      {children}
    </Link>
  );
}
