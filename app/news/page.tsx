import type { Metadata } from "next";
import Link from "next/link";
import { getNewsArticles } from "@/lib/news";

export const metadata: Metadata = {
  title: "AI 行业资讯 | Deep Claude",
  description:
    "持续追踪 AI 行业最新动态——模型发布、工具评测、政策法规、企业落地案例，帮助你在快速变化的 AI 时代保持信息优势。",
};

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function NewsPage() {
  const articles = getNewsArticles();

  return (
    <main className="page-shell">
      <div className="container">
        {/* Hero */}
        <div className="news-hero">
          <p className="eyebrow">实时资讯</p>
          <h1 className="section-heading serif-display">AI 行业动态</h1>
          <p className="news-hero-sub">
            持续追踪大模型、AI 工具与行业应用的最新进展，每两三天更新一次。
            <br />
            在信息密集的 AI 时代，保持清醒的视野比跟随每一个热点更有价值。
          </p>
        </div>

        {/* Article grid */}
        <div className="news-grid">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/news/${article.slug}`}
              className="news-card"
            >
              <span className="news-category">{article.category}</span>
              <h2 className="news-card-title">{article.title}</h2>
              <p className="news-card-excerpt">{article.excerpt}</p>
              <div className="news-card-footer">
                <span className="news-date">{formatDate(article.date)}</span>
                <span className="news-read-more">阅读全文 →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
