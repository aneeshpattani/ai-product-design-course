"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ModuleMeta } from "@/lib/types";
import { useState } from "react";

export function ChapterSidebar({ modules }: { modules: ModuleMeta[] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed bottom-4 left-4 z-50 bg-accent text-accent-foreground p-3 rounded-full shadow-lg"
        aria-label="Toggle navigation"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/30 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-72 bg-background border-r border-border overflow-y-auto p-5 transition-transform lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Link
          href="/"
          className="block text-sm font-bold text-foreground mb-6 hover:text-accent transition-colors"
        >
          ← AI for Product Designers
        </Link>

        <nav className="space-y-6">
          {modules
            .filter((m) => m.status === "published")
            .map((mod) => (
              <div key={mod.slug}>
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                  Module {mod.number}
                </h4>
                <p className="text-sm font-semibold text-foreground mb-2">
                  {mod.title}
                </p>
                <ul className="space-y-0.5">
                  {mod.chapters.map((ch) => {
                    const href = `/course/${mod.slug}/${ch.slug}`;
                    const isActive = pathname === href;
                    return (
                      <li key={ch.slug}>
                        <Link
                          href={href}
                          onClick={() => setMobileOpen(false)}
                          className={`block text-sm px-3 py-1.5 rounded-md transition-colors ${
                            isActive
                              ? "bg-accent text-accent-foreground font-medium"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted"
                          }`}
                        >
                          <span className="font-mono text-xs mr-1.5">
                            {ch.chapter}
                          </span>
                          {ch.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
        </nav>
      </aside>
    </>
  );
}
