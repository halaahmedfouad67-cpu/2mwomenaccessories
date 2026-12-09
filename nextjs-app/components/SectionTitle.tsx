export default function SectionTitle({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-12 text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{title}</h2>
      <div className="gold-divider mt-5" />
      {subtitle ? <p className="mx-auto mt-5 max-w-xl text-muted">{subtitle}</p> : null}
    </div>
  );
}
