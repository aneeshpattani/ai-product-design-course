import Link from "next/link";
import type { ChapterNavItem } from "@/lib/types";

export function ChapterNav({
  prev,
  next,
}: {
  prev: ChapterNavItem | null;
  next: ChapterNavItem | null;
}) {
  return (
    <nav className="flex items-stretch gap-4 mt-12 pt-8 border-t border-border">
      {prev ? (
        <Link
          href={`/course/${prev.moduleSlug}/${prev.chapterSlug}`}
          className="flex-1 group border border-border rounded-xl p-4 hover:border-accent transition-colors"
        >
          <span className="text-xs text-muted-foreground">← Previous</span>
          <p className="text-sm font-semibold group-hover:text-accent transition-colors mt-1">
            {prev.chapter} {prev.title}
          </p>
        </Link>
      ) : (
        <div className="flex-1" />
      )}
      {next ? (
        <Link
          href={`/course/${next.moduleSlug}/${next.chapterSlug}`}
          className="flex-1 group border border-border rounded-xl p-4 hover:border-accent transition-colors text-right"
        >
          <span className="text-xs text-muted-foreground">Next →</span>
          <p className="text-sm font-semibold group-hover:text-accent transition-colors mt-1">
            {next.chapter} {next.title}
          </p>
        </Link>
      ) : (
        <div className="flex-1" />
      )}
    </nav>
  );
}
