import type { Metadata } from "next";
import Link from "next/link";
import { publishedArticles } from "@/content/writing";

export const metadata: Metadata = {
  title: "Writing",
  description: "Articles on additive manufacturing and production operations.",
};

export default function WritingPage() {
  return (
    <section className="page-section index-hero">
      <h1>Writing</h1>
      {publishedArticles.length ? (
        <ul className="writing-list">
          {publishedArticles.map(({ slug, title, takeaway }) => (
            <li key={slug}>
              <Link href={`/writing/${slug}`}>{title}</Link>
              <p>{takeaway}</p>
            </li>
          ))}
        </ul>
      ) : <p className="lede">No published articles yet.</p>}
    </section>
  );
}
