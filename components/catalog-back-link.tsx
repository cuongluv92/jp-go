"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { catalogLessonHref, readLessonNumber } from "@/lib/data/lesson-structure";

const linkClass = "inline-flex min-h-11 items-center self-start rounded-lg px-2 text-sm font-semibold text-accent focus-visible:outline-2 focus-visible:outline-accent";

function BackLink({ href, label }: { href: string; label: string }) {
  const params = useSearchParams();
  const originLesson = readLessonNumber(params.get("lesson"));
  return <Link href={catalogLessonHref(href, originLesson)} className={linkClass}>← {label}</Link>;
}

export function CatalogBackLink({ href, label }: { href: string; label: string }) {
  return <Suspense fallback={<Link href={href} className={linkClass}>← {label}</Link>}><BackLink href={href} label={label} /></Suspense>;
}
