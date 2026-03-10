import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";

type PostFrontmatter = {
  title: string;
  summary: string;
  category: string;
  tags: string[];
  publishDate: string;
  sourceFile: string;
};

export type Post = PostFrontmatter & {
  slug: string;
  content: string;
};

const postsDirectory = path.join(process.cwd(), "site/content/posts");

function normalizeDate(value: unknown) {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  if (typeof value === "string") {
    return value;
  }

  return "";
}

function ensurePostsDirectory() {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"));
}

export function getAllPosts(): Post[] {
  return ensurePostsDirectory()
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);
      const frontmatter = data as Partial<PostFrontmatter>;

      return {
        slug,
        title: frontmatter.title ?? slug,
        summary: frontmatter.summary ?? "",
        category: frontmatter.category ?? "未分类",
        tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
        publishDate: normalizeDate(frontmatter.publishDate),
        sourceFile: frontmatter.sourceFile ?? "",
        content,
      };
    })
    .sort((a, b) => b.publishDate.localeCompare(a.publishDate));
}

export async function getPostBySlug(slug: string) {
  const post = getAllPosts().find((item) => item.slug === slug);

  if (!post) {
    return null;
  }

  const processedContent = await remark().use(gfm).use(html).process(post.content);

  return {
    ...post,
    html: processedContent.toString(),
  };
}
