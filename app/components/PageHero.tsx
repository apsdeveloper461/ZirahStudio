type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
}: PageHeroProps) {
  return (
    <section className="border-b border-fb-line bg-fb-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p className="text-xs font-bold tracking-[0.22em] text-fb-pink uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl leading-tight font-medium tracking-tight text-fb-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-fb-mute sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
