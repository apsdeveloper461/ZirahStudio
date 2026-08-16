import Link from "next/link";
import { policyLinks, type PolicyContent } from "../../data/policies";

export default function PolicyPage({ policy }: { policy: PolicyContent }) {
  return (
    <main className="flex-1 bg-white">
      <section className="bg-fb-pink-mist">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-[11px] font-bold tracking-[0.22em] text-fb-pink uppercase">
            {policy.eyebrow} ♥
          </p>
          <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-medium tracking-tight text-fb-ink sm:text-5xl md:text-6xl">
            {policy.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-fb-mute sm:text-base">
            {policy.intro}
          </p>
          <p className="mt-3 text-xs text-fb-mute">Last updated {policy.updated}</p>
        </div>
      </section>

      <section className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 rounded-2xl border border-fb-line bg-white p-5 shadow-[0_12px_40px_rgba(234,0,102,0.08)] sm:grid-cols-3">
          {policy.highlights.map((item) => (
            <div key={item.title} className="px-2 text-center sm:text-left">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-fb-pink-wash text-fb-pink sm:mx-0">
                ✦
              </div>
              <h2 className="text-sm font-semibold text-fb-ink">{item.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-fb-mute">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="h-fit rounded-3xl border border-fb-line bg-fb-pink-mist/50 p-4 lg:sticky lg:top-24">
            <p className="px-2 text-[11px] font-bold tracking-[0.16em] text-fb-pink uppercase">
              Policies
            </p>
            <nav className="mt-3 space-y-1">
              {policyLinks.map((item) => {
                const active = item.id === policy.id;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block rounded-xl px-3 py-2.5 text-sm transition ${
                      active
                        ? "bg-white font-semibold text-fb-pink shadow-sm"
                        : "text-fb-mute hover:bg-white hover:text-fb-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>

          <div className="space-y-5">
            {policy.sections.map((section, index) => (
              <article
                key={section.title}
                className="rounded-3xl border border-fb-line bg-white p-6 shadow-[0_8px_30px_rgba(234,0,102,0.04)] sm:p-8"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-fb-pink text-[11px] font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-[family-name:var(--font-display)] text-2xl text-fb-ink">
                      {section.title}
                    </h2>
                    <div className="mt-2 h-1 w-12 rounded-full bg-fb-pink" />
                    {section.paragraphs.map((text) => (
                      <p key={text} className="mt-3 text-sm leading-relaxed text-fb-mute">
                        {text}
                      </p>
                    ))}
                    {section.bullets?.length ? (
                      <ul className="mt-4 space-y-2">
                        {section.bullets.map((item) => (
                          <li key={item} className="flex gap-2 text-sm text-fb-charcoal">
                            <span className="mt-0.5 text-fb-pink">♥</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 rounded-3xl bg-fb-pink-wash px-6 py-8 sm:flex-row sm:px-8">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-fb-ink">
              Need a human?
            </h2>
            <p className="mt-1 text-sm text-fb-mute">
              We reply within 24 hours on working days.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center rounded-md bg-fb-pink px-6 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-fb-pink-deep"
          >
            Contact support →
          </Link>
        </div>
      </section>
    </main>
  );
}
