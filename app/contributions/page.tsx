import { contributions } from "../../data/site";
import { PageShell } from "../../components/PageShell";
import { SectionHero } from "../../components/SectionHero";

export default function ContributionsPage() {
  return (
    <PageShell>
      <SectionHero
        label="Contributions"
        title="Work shared with the audience."
        description="The areas where SwaggyChris creates value through content, community activity and digital projects."
      />
      <section className="contributionsList">
        {contributions.map((item) => (
          <article key={item.title}>
            <span>{item.number}</span>
            <div>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}
