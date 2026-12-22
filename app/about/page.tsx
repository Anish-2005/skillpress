import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DocumentMasthead } from "../docs/masthead";
import "../docs/docs.css";

export const metadata: Metadata = {
  title: "About",
  description: "The work and evaluation behind Anish Seth’s collection of AI agent skills.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="wrap docs-layout">
      <DocumentMasthead marker="About Skillpress" title="An independent press." description="A collection of workflows developed through real engineering work and creative experiments." />
      <div className="document-columns">
        <article className="prose docs-prose">
          <h2>Make the decisions reusable</h2>
          <p>A good workflow carries forward what you learned doing the work. It describes which inputs matter, how to make decisions along the way, and what to inspect before handing over the result. Skillpress packages that judgment in small, readable folders.</p>
          <h2>Leave room for scrutiny</h2>
          <p>Every skill exposes its instructions and any supporting resources. Candidate and verified labels describe where each skill stands in the collection’s review process. The evaluation guide calls for comparison against a baseline and a fresh case before promotion.</p>
          <h2>From Anish Seth</h2>
          <p>Skillpress is my working collection. It spans the tasks I keep coming back to, from debugging agent checkpoints to designing an interface and directing an animated sequence.</p>
        </article>
        <nav className="document-rail about-rail" aria-label="Anish Seth’s work">
          <a href="https://www.anishseth.in/">Engineering <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href="https://photos.anishseth.in/">Photography <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href="https://github.com/Anish-2005/skillpress">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          <Link href="/skills">Browse skills <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </nav>
      </div>
    </div>
  );
}
