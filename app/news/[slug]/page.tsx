import type { Metadata } from "next";
import Link from "next/link";
import { getNewsArticles, getNewsArticleBySlug } from "@/lib/news";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const articles = getNewsArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsArticleBySlug(slug);
  return {
    title: `${article.title} | Deep Claude`,
    description: article.excerpt,
  };
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getNewsArticleBySlug(slug);

  return (
    <main className="page-shell">
      <div className="container">
        <div className="article-layout">
          {/* Back link */}
          <Link href="/news" className="article-back">
            ← 返回资讯
          </Link>

          {/* Article header */}
          <header className="article-header">
            <span className="news-category">{article.category}</span>
            <h1 className="article-title serif-display">{article.title}</h1>
            <p className="article-date">{formatDate(article.date)}</p>
          </header>

          {/* Article body */}
          <div
            className="article-content"
            dangerouslySetInnerHTML={{ __html: article.contentHtml }}
          />

          {/* Footer CTA */}
          <div className="article-cta soft-panel">
            <p className="eyebrow">深度学习</p>
            <h3 className="article-cta-title serif-display">
              将 AI 工具转化为实际生产力
            </h3>
            <p className="article-cta-copy">
              了解行业动态只是第一步。如何系统地将 AI 融入你的工作流、构建可复用的操作框架，才是真正的竞争优势所在。
            </p>
            <Link href="/pricing" className="primary-button">
              获取 Playbook
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
