import { PageShell } from "../../components/PageShell";
import { SectionHero } from "../../components/SectionHero";
import { VideoShowcase } from "../../components/VideoShowcase";

export default function ContentCreationPage() {
  return (
    <PageShell>
      <SectionHero
        label="Content creation"
        title="Videos, streams and creator highlights."
        description="Explore featured content and browse the SwaggyChris YouTube channel archive directly from the portfolio."
      />
      <VideoShowcase />
    </PageShell>
  );
}
