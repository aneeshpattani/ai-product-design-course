import Link from "next/link";
import { getModules } from "@/lib/content";
import { StatusBadge } from "@/components/ui/StatusBadge";

export const metadata = {
  title: "Course Overview — AI for Product Designers",
};

export default function CourseOverviewPage() {
  const modules = getModules();

  return (
    <main className="min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 block"
        >
          ← Back to home
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold mb-2">Course Overview</h1>
        <p className="text-muted-foreground mb-10">
          All modules and chapters in the AI for Product Designers course.
        </p>

        <div className="space-y-8">
          {modules.map((mod) => {
            const isPublished = mod.status === "published";
            return (
              <div
                key={mod.slug}
                className={`border border-border rounded-xl overflow-hidden ${
                  !isPublished ? "opacity-60" : ""
                }`}
              >
                <div className="p-5 border-b border-border bg-muted/30">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono text-muted-foreground">
                      Module {mod.number}
                    </span>
                    <StatusBadge status={mod.status} />
                  </div>
                  <h2 className="text-xl font-bold">{mod.title}</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {mod.description}
                  </p>
                </div>

                {isPublished && mod.chapters.length > 0 && (
                  <ul className="divide-y divide-border">
                    {mod.chapters.map((ch) => (
                      <li key={ch.slug}>
                        <Link
                          href={`/course/${mod.slug}/${ch.slug}`}
                          className="flex items-center justify-between px-5 py-3 hover:bg-muted/50 transition-colors group"
                        >
                          <span className="text-sm">
                            <span className="font-mono text-muted-foreground mr-2">
                              {ch.chapter}
                            </span>
                            <span className="group-hover:text-accent transition-colors">
                              {ch.title}
                            </span>
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {ch.estimatedMinutes} min
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

                {!isPublished && (
                  <div className="px-5 py-4 text-sm text-muted-foreground italic">
                    This module is being developed and will be available soon.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
