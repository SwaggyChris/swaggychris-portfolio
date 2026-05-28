import { ExternalLink, MessageCircle, Twitch, X, Youtube } from "lucide-react";
import { PageShell } from "../../components/PageShell";
import { SectionHero } from "../../components/SectionHero";
import { site } from "../../data/site";

const platforms = [
  { name: "YouTube", handle: "@swaggychris20", copy: "Watch uploads and subscribe for upcoming content.", href: site.youtube, Icon: Youtube },
  { name: "Reddit", handle: "r/SwaggyChrisWTLO", copy: "Join discussions and community posts.", href: site.reddit, Icon: MessageCircle },
  { name: "X", handle: "@SwaggyChrisWTLO", copy: "Follow updates and announcements.", href: site.x, Icon: X },
  { name: "Twitch", handle: "swaggychrisofficial", copy: "Connect through streams and live moments.", href: site.twitchOfficial, Icon: Twitch },
];

export default function CommunityPage() {
  return (
    <PageShell>
      <SectionHero
        label="Community"
        title="Connect with SwaggyChris."
        description="Find the official platforms for content, updates, discussions and live interaction."
      />
      <section className="platformGrid">
        {platforms.map(({ name, handle, copy, href, Icon }) => (
          <a key={name} className="platformCard" href={href} target="_blank" rel="noreferrer">
            <Icon size={29} />
            <h2>{name}</h2>
            <small>{handle}</small>
            <p>{copy}</p>
            <span>Visit platform <ExternalLink size={15} /></span>
          </a>
        ))}
      </section>
    </PageShell>
  );
}
