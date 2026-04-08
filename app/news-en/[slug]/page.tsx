import type { Metadata } from "next";
import Link from "next/link";
import { getNewsEnArticles, getNewsEnArticleBySlug } from "@/lib/news-en";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const articles = getNewsEnArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsEnArticleBySlug(slug);
  return {
    title: `${article.title} | Deep Claude`,
    description: article.excerpt,
  };
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function NewsEnArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getNewsEnArticleBySlug(slug);

  return (
    <main className="page-shell">
      <div className="container">
        <div className="article-layout">
          {/* Back link */}
          <Link href="/news-en" className="article-back">
            ← Back to News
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
            <p className="eyebrow">Go Deeper</p>
            <h3 className="article-cta-title serif-display">
              Turn AI Awareness into Workflow Advantage
            </h3>
            <p className="article-cta-copy">
              Staying informed is the starting point. Knowing how to systematically
              integrate AI into your work — with reusable frameworks and proven
              playbooks — is where the real edge lives.
            </p>
            <Link href="/pricing" className="primary-button">
              Get the Playbook
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
