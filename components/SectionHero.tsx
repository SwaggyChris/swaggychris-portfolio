type Props = {
  label: string;
  title: string;
  description: string;
};

export function SectionHero({ label, title, description }: Props) {
  return (
    <section className="subpageHero">
      <span className="eyebrow">{label}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
