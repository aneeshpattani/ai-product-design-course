import type { MDXComponents } from "mdx/types";
import {
  Callout,
  Exercise,
  DiscussionPrompt,
  Framework,
  VideoEmbed,
  ComparisonTable,
} from "@/components/content";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    Callout,
    Exercise,
    DiscussionPrompt,
    Framework,
    VideoEmbed,
    ComparisonTable,
    ...components,
  };
}
