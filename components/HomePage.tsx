import Link from "next/link";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { PageShell } from "./PageShell";
import { homeCommunityPreview, site } from "../data/site";

export function HomePage() {
  return (
    <PageShell>
      <section className="homeHero">
        <div className="homeHeroContent">
          <div className="welcomePill"><Sparkles size={14} /> Welcome to the official portfolio</div>
          <span className="heroTagline">{site.tagline}</span>
          <h1>
            Welcome to
            <br />
            <span>my Portfolio</span>
          </h1>
          <p>{site.description}</p>
          <div className="heroButtons">
            <Link className="primaryButton" href="/content-creation">
              <PlayCircle size={19} /> View Content
            </Link>
            <Link className="secondaryButton" href="/about">
              About Me <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="logoShowcase">
          <div className="logoHalo" />
          <img src="/swaggychris-logo.webp" alt="SwaggyChris gold metallic logo" />
        </div>
      </section>

      <section className="homeAbout">
        <div className="sectionTitle">
          <span className="eyebrow">About this page</span>
          <h2>A digital home for creative work and community.</h2>
        </div>
        <p>
          This portfolio is the central place to learn more about SwaggyChris, explore projects,
          discover creator content and connect with the wider community across social platforms.
        </p>
      </section>

      <section className="communityPreview">
        <div className="sectionHeading">
          <div>
            <span className="eyebrow">Community work</span>
            <h2>What you can explore</h2>
          </div>
          <Link className="textAction" href="/community">
            Explore Community <ArrowRight size={17} />
          </Link>
        </div>
        <div className="previewGrid">
          {homeCommunityPreview.map((item, index) => (
            <article key={item.title}>
              <span className="previewNumber">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Link href={item.href}>Learn more <ArrowRight size={15} /></Link>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
