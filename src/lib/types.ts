export interface ModuleMeta {
  slug: string;
  number: number;
  title: string;
  description: string;
  status: "published" | "coming-soon";
  chapters: ChapterMeta[];
}

export interface ChapterMeta {
  slug: string;
  title: string;
  chapter: string;
  order: number;
  status: "published" | "coming-soon";
  estimatedMinutes: number;
}

export interface ChapterFrontmatter {
  title: string;
  module: number;
  chapter: string;
  order: number;
  status: "published" | "coming-soon";
  estimatedMinutes: number;
}

export interface ChapterNavItem {
  moduleSlug: string;
  chapterSlug: string;
  title: string;
  chapter: string;
}
