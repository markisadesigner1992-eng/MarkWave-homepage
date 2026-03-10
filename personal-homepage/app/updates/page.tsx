import Link from "next/link";
import { getAllPosts } from "@/site/lib/content";

export default function UpdatesPage() {
  const posts = getAllPosts();

  return (
    <main className="page-shell inner-page">
      <header className="section-heading">
        <p className="eyebrow">All Updates</p>
        <h1>内容更新</h1>
        <p>这里展示的是从你的 Obsidian 内容库同步出来的公开内容。</p>
      </header>

      <div className="post-list">
        {posts.map((post) => (
          <article key={post.slug} className="post-card">
            <p className="post-meta">
              <span>{post.category}</span>
              <span>{post.publishDate}</span>
            </p>
            <h2>
              <Link href={`/posts/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.summary}</p>
            <div className="tag-row">
              {post.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
