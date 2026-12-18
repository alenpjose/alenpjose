import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { publishedArticles } from "@/content/writing";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedArticles.map(({ slug }) => ({ slug }));
}

async function findArticle({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = publishedArticles.find((entry) => entry.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata(props: ArticlePageProps): Promise<Metadata> {
  const { title, takeaway } = await findArticle(props);
  return { title, description: takeaway, openGraph: { title, description: takeaway, type: "article" } };
}

export default async function ArticlePage(props: ArticlePageProps) {
  const article = await findArticle(props);
  return (
    <article className="page-section detail-page technical-article">
      <Link className="back-link" href="/writing">← Writing</Link>
      <header className="detail-hero">
        <h1>{article.title}</h1>
        <p className="lede">{article.takeaway}</p>
      </header>
      <div className="detail-body">
        {article.sections.map((section, index) => (
          <section key={section.heading ?? index}>
            {section.heading && <h2>{section.heading}</h2>}
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && (
              <ul className="content-bullets">
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
