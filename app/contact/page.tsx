import type { Metadata } from "next";
import Image from "next/image";
import ContactFaq from "../components/contact/ContactFaq";
import ContactForm from "../components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact FemaleBazaar for order help, shipping and returns support.",
};

const contactItems = [
  {
    title: "Phone",
    lines: ["+92 312 3456789", "Mon – Sat: 9AM – 8PM"],
  },
  {
    title: "Email",
    lines: ["femalebazaar06@gmail.com", "We reply within 24 hours"],
  },
  {
    title: "Address",
    lines: ["123, Fashion Street", "Karachi, Pakistan"],
  },
  {
    title: "Working Hours",
    lines: ["Monday – Saturday: 9AM – 8PM", "Sunday: Closed"],
  },
  {
    title: "Instagram",
    lines: ["@femalebazaar06"],
    href: "https://www.instagram.com/femalebazaar06/",
  },
  {
    title: "Facebook",
    lines: ["Female Bazaar"],
    href: "https://www.facebook.com/profile.php?id=61593338739253",
  },
];

export default function ContactPage() {
  return (
    <main className="flex-1 bg-white">
      <section className="px-4 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#fff0f5_0%,#ffe4ef_50%,#fff7fa_100%)] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:py-16">
            <p className="text-xs font-bold tracking-[0.2em] text-fb-pink uppercase">
              We&apos;d love to hear from you ♥
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-medium tracking-tight text-fb-ink sm:text-5xl md:text-6xl">
              Contact Us
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-fb-mute sm:text-base">
              Have a question, feedback, or need help? We&apos;re here for you!
            </p>
          </div>

          <div className="relative hidden min-h-[240px] lg:block lg:min-h-full">
            <Image
              src="/home/hero-slide-1.png"
              alt="Contact FemaleBazaar"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#fff0f5]/40 lg:to-transparent" />
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-fb-line bg-white p-6 shadow-[0_12px_40px_rgba(234,0,102,0.06)] sm:p-8">
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-fb-ink">
              Send Us a Message
            </h2>
            <div className="mt-2 h-1 w-14 rounded-full bg-fb-pink" />
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <aside className="rounded-3xl border border-fb-line bg-fb-pink-mist/50 p-6 sm:p-8">
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-fb-ink">
              Get in Touch
            </h2>
            <div className="mt-2 h-1 w-14 rounded-full bg-fb-pink" />

            <ul className="mt-6 space-y-0">
              {contactItems.map((item) => (
                <li
                  key={item.title}
                  className="flex gap-3 border-b border-fb-line py-4 last:border-b-0"
                >
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-fb-pink text-sm text-white">
                    ✦
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-fb-ink">
                      {item.title}
                    </p>
                    {item.lines.map((line) =>
                      "href" in item && item.href ? (
                        <a
                          key={line}
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-0.5 block text-sm text-fb-pink hover:underline"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="mt-0.5 text-sm text-fb-mute">
                          {line}
                        </p>
                      ),
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#f7f2f4,#efe8ec_40%,#fdf2f5)] px-6 py-14 sm:px-10">
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <div className="absolute top-8 left-10 h-24 w-24 rounded-full border border-fb-pink/20" />
            <div className="absolute top-24 left-40 h-16 w-16 rounded-full border border-fb-pink/15" />
            <div className="absolute right-20 bottom-10 h-28 w-28 rounded-full border border-fb-pink/20" />
            <div className="absolute top-1/2 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-fb-pink shadow-[0_0_0_10px_rgba(234,0,102,0.15)]" />
          </div>

          <div className="relative max-w-sm rounded-2xl bg-white/95 p-6 shadow-lg">
            <h3 className="font-[family-name:var(--font-display)] text-2xl text-fb-ink">
              Visit Our Store
            </h3>
            <p className="mt-2 text-sm text-fb-mute">
              Come see our soft collection in person — discreet help, friendly
              fitting tips, and easy shopping.
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 items-center rounded-md bg-fb-pink px-5 text-xs font-bold tracking-[0.12em] text-white uppercase transition hover:bg-fb-pink-deep"
            >
              Get directions →
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold tracking-[0.22em] text-fb-pink uppercase">
              Popular questions
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-fb-ink sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <ContactFaq />
          <div className="mt-6 text-center">
            <a
              href="mailto:femalebazaar06@gmail.com"
              className="text-sm font-semibold text-fb-pink hover:underline"
            >
              Need size help? Email us →
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-3xl bg-fb-pink-wash px-6 py-8 sm:flex-row sm:px-8">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-xl text-fb-pink shadow-sm">
              ✉
            </span>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-fb-ink">
                Stay in the Loop
              </h2>
              <p className="text-sm text-fb-mute">
                Subscribe for new arrivals, exclusive offers and more.
              </p>
            </div>
          </div>
          <form className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="h-12 flex-1 rounded-md border border-fb-line bg-white px-4 text-sm outline-none focus:border-fb-pink"
            />
            <button
              type="submit"
              className="h-12 rounded-md bg-fb-pink px-6 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-fb-pink-deep"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
