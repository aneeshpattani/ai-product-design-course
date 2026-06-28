import Link from "next/link";
import type { ModuleMeta } from "@/lib/types";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function ModuleCard({ module }: { module: ModuleMeta }) {
  const isPublished = module.status === "published";

  const content = (
    <div
      className={`group border border-border rounded-xl p-6 transition-all ${
        isPublished
          ? "hover:border-accent hover:shadow-md cursor-pointer"
          : "opacity-60 cursor-default"
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-sm font-mono text-muted-foreground">
          Module {module.number}
        </span>
        <StatusBadge status={module.status} />
      </div>
      <h3
        className={`text-xl font-bold mb-2 ${
          isPublished ? "group-hover:text-accent transition-colors" : ""
        }`}
      >
        {module.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
        {module.description}
      </p>
      {isPublished && module.chapters.length > 0 && (
        <p className="text-xs text-muted-foreground">
          {module.chapters.length} chapter{module.chapters.length !== 1 ? "s" : ""}
        </p>
      )}
    </div>
  );

  if (!isPublished) return content;

  const firstChapter = module.chapters[0];
  const href = firstChapter
    ? `/course/${module.slug}/${firstChapter.slug}`
    : `/course/${module.slug}`;

  return <Link href={href}>{content}</Link>;
}
