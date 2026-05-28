import { ArrowRight, Globe2, Layers3, Sparkles } from "lucide-react";
import Link from "next/link";
import { PageShell } from "../../components/PageShell";
import { SectionHero } from "../../components/SectionHero";

export default function AboutPage() {
  return (
    <PageShell>
      <SectionHero
        label="About me"
        title="The person behind SwaggyChris."
        description="SwaggyChris is a creator-focused personal brand built around digital content, creative projects and community connection."
      />
      <section className="twoColumnSection">
        <div className="proseCard">
          <span className="eyebrow">My story</span>
          <h2>Creating a recognisable digital presence.</h2>
          <p>
            This website is designed as the official home of SwaggyChris: a place to present new
            ideas, highlight ongoing work and make it easy for followers to discover content.
          </p>
          <p>
            The goal is simple: build meaningful creative experiences, share them professionally
            and grow a welcoming community around the work.
          </p>
          <Link className="textAction" href="/content-creation">
            Explore content <ArrowRight size={17} />
          </Link>
        </div>
        <div className="valueGrid">
          <article><Sparkles /><h3>Creativity</h3><p>Original content and presentation built with identity and style.</p></article>
          <article><Globe2 /><h3>Connection</h3><p>A central home linking platforms and the community together.</p></article>
          <article><Layers3 /><h3>Growth</h3><p>Projects and content evolving into a complete creator brand.</p></article>
        </div>
      </section>
    </PageShell>
  );
}
