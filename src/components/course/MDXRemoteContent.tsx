import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import {
  Callout,
  Exercise,
  DiscussionPrompt,
  Framework,
  VideoEmbed,
  ComparisonTable,
} from "@/components/content";

const components = {
  Callout,
  Exercise,
  DiscussionPrompt,
  Framework,
  VideoEmbed,
  ComparisonTable,
};

export function MDXRemoteContent({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [rehypeSlug],
        },
      }}
    />
  );
}
