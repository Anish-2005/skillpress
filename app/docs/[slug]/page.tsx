import { pageMetadata } from "@/lib/page-metadata";
import { siteUrl } from "@/lib/site";
import { StructuredData } from "@/components/structured-data";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { guideContent, guides } from "../content";
import { DocumentMasthead } from "../masthead";
import "../docs.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();
  return pageMetadata({
    path: `/docs/${slug}`,
    title: guide.title,
    description: guide.description,
  });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();

  return (
    <div className="wrap docs-layout">
      <StructuredData value={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Documentation", item: siteUrl("/docs") },
          { "@type": "ListItem", position: 2, name: guide.title, item: siteUrl(`/docs/${slug}`) },
        ],
      }} />
      <DocumentMasthead
        marker={<Link href="/docs"><ArrowLeft size={15} aria-hidden="true" /> Documentation</Link>}
        title={guide.title}
        description={guide.description}
      />
      <div className="document-columns">
        <article className="prose docs-prose">{guideContent[guide.slug]}</article>
        <nav className="document-rail" aria-label="Documentation guides">
          {guides.map((item, index) => (
            <Link key={item.slug} href={`/docs/${item.slug}`} aria-current={item.slug === slug ? "page" : undefined}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span> {item.title}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
