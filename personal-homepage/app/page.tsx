import Link from "next/link";
import { getAllPosts } from "@/site/lib/content";
import { siteProfile } from "@/site/config/profile";
import { homepageModules } from "@/site/config/modules";

export default function HomePage() {
  const posts = getAllPosts();
  const recentPosts = posts.slice(0, 4);

  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{siteProfile.role}</p>
          <h1>{siteProfile.name}</h1>
          <p className="tagline">{siteProfile.tagline}</p>
          <p className="intro">{siteProfile.intro}</p>
          <div className="cta-row">
            <Link href="/updates" className="primary-link">
              看最新更新
            </Link>
            <a href={siteProfile.communityLink} className="secondary-link">
              加入讨论
            </a>
          </div>
        </div>
        <div className="hero-card">
          <p className="card-label">当前运营重点</p>
          <ul>
            {siteProfile.focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="module-grid">
        {homepageModules.map((module) => (
          <article key={module.title} className="module-card">
            <p className="card-label">{module.kicker}</p>
            <h2>{module.title}</h2>
            <p>{module.description}</p>
            <Link href={module.href}>进入</Link>
          </article>
        ))}
      </section>

      <section className="content-section">
        <div className="section-heading">
          <p className="eyebrow">Recent Updates</p>
          <h2>近期内容</h2>
        </div>
        <div className="post-list">
          {recentPosts.map((post) => (
            <article key={post.slug} className="post-card">
              <p className="post-meta">
                <span>{post.category}</span>
                <span>{post.publishDate}</span>
              </p>
              <h3>
                <Link href={`/posts/${post.slug}`}>{post.title}</Link>
              </h3>
              <p>{post.summary}</p>
              <div className="tag-row">
                {post.tags.slice(0, 4).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
