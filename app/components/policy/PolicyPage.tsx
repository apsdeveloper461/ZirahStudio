import Link from "next/link";
import { policyLinks, type PolicyContent } from "../../data/policies";
import PageHero from "../PageHero";

export default function PolicyPage({ policy }: { policy: PolicyContent }) {
  return (
    <main className="flex-1 bg-white">
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { label: policy.title },
        ]}
        eyebrow={policy.eyebrow}
        title={policy.title}
        subtitle={
          <>
            <p>{policy.intro}</p>
            <p className="mt-3 text-xs">Last updated {policy.updated}</p>
          </>
        }
        image="/home/hero-slide-2.png"
        imageAlt={policy.title}
        imageLabel={policy.title}
      />

      <section className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 rounded-2xl border border-zirah-stone-light bg-white p-5 shadow-[0_12px_40px_rgba(234,0,102,0.08)] sm:grid-cols-3">
          {policy.highlights.map((item) => (
            <div key={item.title} className="px-2 text-center sm:text-left">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-zirah-stone-light text-zirah-black sm:mx-0">
                ✦
              </div>
              <h2 className="text-sm font-semibold text-zirah-ink">{item.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-zirah-graphite">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="h-fit rounded-3xl border border-zirah-stone-light bg-zirah-stone-light/50 p-4 lg:sticky lg:top-24">
            <p className="px-2 text-[11px] font-bold tracking-[0.16em] text-zirah-black uppercase">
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
                        ? "bg-white font-semibold text-zirah-black shadow-sm"
                        : "text-zirah-graphite hover:bg-white hover:text-zirah-ink"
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
                className="rounded-3xl border border-zirah-stone-light bg-white p-6 shadow-[0_8px_30px_rgba(234,0,102,0.04)] sm:p-8"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zirah-black text-[11px] font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-primary text-2xl text-zirah-ink">
                      {section.title}
                    </h2>
                    <div className="mt-2 h-1 w-12 rounded-full bg-zirah-black" />
                    {section.paragraphs.map((text) => (
                      <p key={text} className="mt-3 text-sm leading-relaxed text-zirah-graphite">
                        {text}
                      </p>
                    ))}
                    {section.bullets?.length ? (
                      <ul className="mt-4 space-y-2">
                        {section.bullets.map((item) => (
                          <li key={item} className="flex gap-2 text-sm text-zirah-charcoal">
                            <span className="mt-0.5 text-zirah-black">♥</span>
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
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 rounded-3xl bg-zirah-stone-light px-6 py-8 sm:flex-row sm:px-8">
          <div>
            <h2 className="font-primary text-2xl text-zirah-ink">
              Need a human?
            </h2>
            <p className="mt-1 text-sm text-zirah-graphite">
              We reply within 24 hours on working days.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center rounded-md bg-zirah-black px-6 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-zirah-black"
          >
            Contact support →
          </Link>
        </div>
      </section>
    </main>
  );
}
