import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guideContent, guides } from "../content";
import "../docs.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/docs/${slug}` },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();

  return (
    <div className="wrap docs-layout">
      <header className="page-intro">
        <Link className="eyebrow docs-back" href="/docs">← Documentation</Link>
        <h1>{guide.title}</h1>
        <p>{guide.description}</p>
      </header>
      <article className="prose docs-prose">{guideContent[guide.slug]}</article>
      <nav className="docs-more" aria-label="Other guides">
        {guides.filter((item) => item.slug !== slug).map((item) => (
          <Link key={item.slug} href={`/docs/${item.slug}`}>{item.title} <span aria-hidden="true">↗</span></Link>
        ))}
      </nav>
    </div>
  );
}
