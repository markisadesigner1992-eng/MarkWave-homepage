import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/site/lib/content";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="page-shell inner-page">
      <article className="article-shell">
        <p className="post-meta">
          <span>{post.category}</span>
          <span>{post.publishDate}</span>
        </p>
        <h1>{post.title}</h1>
        <p className="article-summary">{post.summary}</p>
        <div
          className="article-body"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </article>
    </main>
  );
}
