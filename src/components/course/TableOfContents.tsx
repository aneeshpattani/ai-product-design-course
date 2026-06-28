"use client";

import { useEffect, useState } from "react";

interface TOCItem {
  text: string;
  slug: string;
  level: number;
}

export function TableOfContents({ headings }: { headings: TOCItem[] }) {
  const [activeSlug, setActiveSlug] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSlug(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0px -60% 0px" }
    );

    for (const { slug } of headings) {
      const el = document.getElementById(slug);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <aside className="hidden xl:block w-56 shrink-0">
      <div className="sticky top-8">
        <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
          On this page
        </h4>
        <ul className="space-y-1.5">
          {headings.map((h) => (
            <li key={h.slug}>
              <a
                href={`#${h.slug}`}
                className={`block text-sm transition-colors ${
                  h.level === 3 ? "pl-3" : ""
                } ${
                  activeSlug === h.slug
                    ? "text-accent font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {h.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
