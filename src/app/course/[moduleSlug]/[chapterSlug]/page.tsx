import { notFound } from "next/navigation";
import {
  getModules,
  getModule,
  getChapterContent,
  getAdjacentChapters,
  extractHeadings,
} from "@/lib/content";
import { ChapterSidebar } from "@/components/course/ChapterSidebar";
import { ChapterNav } from "@/components/course/ChapterNav";
import { TableOfContents } from "@/components/course/TableOfContents";
import { MDXRemoteContent } from "@/components/course/MDXRemoteContent";

interface PageProps {
  params: Promise<{ moduleSlug: string; chapterSlug: string }>;
}

export async function generateStaticParams() {
  const modules = getModules();
  const params: { moduleSlug: string; chapterSlug: string }[] = [];

  for (const mod of modules) {
    for (const ch of mod.chapters) {
      params.push({ moduleSlug: mod.slug, chapterSlug: ch.slug });
    }
  }

  return params;
}

export async function generateMetadata({ params }: PageProps) {
  const { moduleSlug, chapterSlug } = await params;
  const chapter = getChapterContent(moduleSlug, chapterSlug);
  if (!chapter) return { title: "Not Found" };

  return {
    title: `${chapter.frontmatter.chapter} ${chapter.frontmatter.title} — AI for Product Designers`,
  };
}

export default async function ChapterPage({ params }: PageProps) {
  const { moduleSlug, chapterSlug } = await params;
  const modules = getModules();
  const mod = getModule(moduleSlug);
  const chapter = getChapterContent(moduleSlug, chapterSlug);

  if (!mod || !chapter) notFound();

  const { prev, next } = getAdjacentChapters(moduleSlug, chapterSlug);
  const headings = extractHeadings(chapter.content);

  return (
    <div className="flex min-h-screen">
      <ChapterSidebar modules={modules} />

      <div className="flex-1 flex justify-center lg:pl-0">
        <article className="flex-1 max-w-3xl px-6 py-10">
          <div className="mb-8">
            <p className="text-sm font-mono text-accent mb-2">
              Module {chapter.frontmatter.module} · Chapter{" "}
              {chapter.frontmatter.chapter}
            </p>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {chapter.frontmatter.title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {chapter.frontmatter.estimatedMinutes} min read
            </p>
          </div>

          <div className="prose">
            <MDXRemoteContent source={chapter.content} />
          </div>

          <ChapterNav prev={prev} next={next} />
        </article>

        <TableOfContents headings={headings} />
      </div>
    </div>
  );
}
