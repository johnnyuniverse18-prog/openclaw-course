import type { Metadata } from "next";
import Link from "next/link";
import { getNewsEnArticles } from "@/lib/news-en";

export const metadata: Metadata = {
  title: "AI Industry News | Deep Claude",
  description:
    "Stay current with the latest developments in AI — model releases, tool reviews, policy updates, and enterprise adoption stories. Updated every few days.",
};

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function NewsEnPage() {
  const articles = getNewsEnArticles();

  return (
    <main className="page-shell">
      <div className="container">
        {/* Hero */}
        <div className="news-hero">
          <p className="eyebrow">Latest Intelligence</p>
          <h1 className="section-heading serif-display">AI Industry News</h1>
          <p className="news-hero-sub">
            Tracking the latest in large language models, AI tooling, and
            real-world deployment.
            <br />
            Updated every few days. Signal over noise.
          </p>
        </div>

        {/* Article grid */}
        <div className="news-grid">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/news-en/${article.slug}`}
              className="news-card"
            >
              <span className="news-category">{article.category}</span>
              <h2 className="news-card-title">{article.title}</h2>
              <p className="news-card-excerpt">{article.excerpt}</p>
              <div className="news-card-footer">
                <span className="news-date">{formatDate(article.date)}</span>
                <span className="news-read-more">Read more →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
