import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const newsEnDirectory = path.join(process.cwd(), "content/news-en");

export type NewsEnMeta = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
};

export function getNewsEnArticles(): NewsEnMeta[] {
  const filenames = fs.readdirSync(newsEnDirectory);

  return filenames
    .filter((name) => name.endsWith(".md"))
    .map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const fullPath = path.join(newsEnDirectory, filename);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);
      return {
        slug,
        title: data.title as string,
        excerpt: data.excerpt as string,
        date: data.date as string,
        category: data.category as string,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getNewsEnArticleBySlug(slug: string) {
  const fullPath = path.join(newsEnDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const processed = await remark().use(html).process(content);

  return {
    slug,
    title: data.title as string,
    excerpt: data.excerpt as string,
    date: data.date as string,
    category: data.category as string,
    contentHtml: processed.toString(),
  };
}
