import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ModuleMeta, ChapterMeta, ChapterFrontmatter, ChapterNavItem } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");

export function getModules(): ModuleMeta[] {
  const modulesData = JSON.parse(
    fs.readFileSync(path.join(CONTENT_DIR, "modules.json"), "utf-8")
  ) as Omit<ModuleMeta, "chapters">[];

  return modulesData.map((mod) => ({
    ...mod,
    chapters: getChaptersForModule(mod.slug),
  }));
}

export function getModule(slug: string): ModuleMeta | undefined {
  return getModules().find((m) => m.slug === slug);
}

function getChaptersForModule(moduleSlug: string): ChapterMeta[] {
  const moduleDir = path.join(CONTENT_DIR, moduleSlug);
  if (!fs.existsSync(moduleDir)) return [];

  const files = fs
    .readdirSync(moduleDir)
    .filter((f) => f.endsWith(".mdx") && f !== "index.mdx");

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(moduleDir, file), "utf-8");
      const { data } = matter(raw);
      const fm = data as ChapterFrontmatter;
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: fm.title,
        chapter: fm.chapter,
        order: fm.order,
        status: fm.status || "published",
        estimatedMinutes: fm.estimatedMinutes || 5,
      } satisfies ChapterMeta;
    })
    .sort((a, b) => a.order - b.order);
}

export function getChapterContent(moduleSlug: string, chapterSlug: string) {
  const filePath = path.join(CONTENT_DIR, moduleSlug, `${chapterSlug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    frontmatter: data as ChapterFrontmatter,
    content,
  };
}

export function getAdjacentChapters(
  moduleSlug: string,
  chapterSlug: string
): { prev: ChapterNavItem | null; next: ChapterNavItem | null } {
  const modules = getModules().filter((m) => m.status === "published");

  const allChapters: ChapterNavItem[] = [];
  for (const mod of modules) {
    for (const ch of mod.chapters) {
      allChapters.push({
        moduleSlug: mod.slug,
        chapterSlug: ch.slug,
        title: ch.title,
        chapter: ch.chapter,
      });
    }
  }

  const currentIndex = allChapters.findIndex(
    (ch) => ch.moduleSlug === moduleSlug && ch.chapterSlug === chapterSlug
  );

  return {
    prev: currentIndex > 0 ? allChapters[currentIndex - 1] : null,
    next:
      currentIndex < allChapters.length - 1
        ? allChapters[currentIndex + 1]
        : null,
  };
}

export function extractHeadings(
  content: string
): { text: string; slug: string; level: number }[] {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const headings: { text: string; slug: string; level: number }[] = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const text = match[2].trim();
    const slug = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    headings.push({ text, slug, level: match[1].length });
  }

  return headings;
}
