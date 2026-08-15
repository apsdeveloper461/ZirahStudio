import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AboutTestimonials from "../components/about/AboutTestimonials";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Get to know FemaleBazaar — premium innerwear made for comfort, confidence, and every woman.",
};

const benefits = [
  {
    title: "Premium Quality",
    text: "Carefully selected fabrics & designs",
  },
  {
    title: "Made For You",
    text: "Comfort, fit & style for every body",
  },
  {
    title: "Trust & Safety",
    text: "Secure payments 100% safe & secure",
  },
  {
    title: "Discreet Packaging",
    text: "Your privacy is our priority",
  },
  {
    title: "Customer Support",
    text: "We're here to help you always",
  },
];

const storyPoints = [
  { title: "Customer First", text: "Your comfort comes first." },
  { title: "Quality Promise", text: "Soft fabrics, honest fit." },
  { title: "Made with Love", text: "Designed with care." },
];

const stats = [
  { value: "10K+", label: "Happy Customers" },
  { value: "500+", label: "Premium Products" },
  { value: "4.8/5", label: "Average Rating" },
  { value: "99%", label: "Satisfaction Rate" },
];

const values = [
  { title: "Self Love", text: "Feel good in your own skin every day." },
  { title: "Inclusivity", text: "Comfort and fit for every body." },
  { title: "Sustainability", text: "Better choices for softer living." },
  { title: "Empowering Women", text: "Confidence that feels quiet and real." },
  { title: "Honest & Transparent", text: "Clear quality with no fuss." },
];

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">
      <section className="bg-fb-pink-mist">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:py-16">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-fb-pink uppercase">
              Get to know us ♥
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-medium tracking-tight text-fb-ink sm:text-5xl md:text-6xl">
              About Female<span className="text-fb-pink">Bazaar</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-fb-mute sm:text-base">
              We are more than just an online store. We are a community that
              celebrates comfort, confidence and every woman.
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-fb-mute">
              From everyday bras to soft matching sets, we curate pieces that
              feel as good as they look — discreet, modern, and made for real
              days.
            </p>
            <Link
              href="/collections"
              className="mt-7 inline-flex h-12 items-center rounded-md bg-fb-pink px-6 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-fb-pink-deep"
            >
              Our collections →
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-3xl shadow-[0_20px_50px_rgba(234,0,102,0.15)]">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/about/hero-about.png"
                alt="FemaleBazaar about hero"
                fill
                priority
                quality={95}
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 640px"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 rounded-2xl border border-fb-line bg-white p-5 shadow-[0_12px_40px_rgba(234,0,102,0.08)] sm:grid-cols-2 lg:grid-cols-5 lg:gap-2 lg:p-6">
          {benefits.map((item) => (
            <div key={item.title} className="px-2 text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-fb-pink-wash text-fb-pink">
                ✦
              </div>
              <h3 className="text-xs font-bold tracking-[0.1em] text-fb-ink uppercase">
                {item.title}
              </h3>
              <p className="mt-1 text-[11px] leading-relaxed text-fb-mute">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/about/story-about.png"
                alt="FemaleBazaar community"
                fill
                quality={95}
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 640px"
              />
            </div>
            <div className="absolute bottom-4 left-4 max-w-[200px] rounded-2xl bg-[linear-gradient(135deg,#ff4d8d,#ea0066)] px-4 py-3 text-white shadow-lg">
              <p className="text-lg font-semibold">Thank You!</p>
              <p className="mt-1 text-xs leading-relaxed">
                ♥ For being a part of our journey
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-fb-pink uppercase">
              Our story
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-fb-ink sm:text-4xl">
              Empowering Confidence, Every Single Day{" "}
              <span className="text-fb-pink">♥</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-fb-mute sm:text-base">
              FemaleBazaar was founded with a simple belief — every woman
              deserves to feel confident, comfortable and beautiful in her own
              skin. We curate premium lingerie that blends style, comfort and
              quality, because we know that the right fit can change the way you
              feel.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-fb-mute sm:text-base">
              From everyday essentials to indulgent pieces, we are here to
              support you in every moment of your life.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {storyPoints.map((item) => (
                <div key={item.title}>
                  <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-fb-pink-wash text-fb-pink">
                    ✦
                  </div>
                  <h3 className="text-sm font-semibold text-fb-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-fb-mute">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 rounded-2xl bg-fb-pink-wash p-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 px-3 py-2 lg:justify-center"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-fb-pink shadow-sm">
                ✦
              </span>
              <div>
                <p className="font-[family-name:var(--font-display)] text-2xl font-medium text-fb-ink">
                  {item.value}
                </p>
                <p className="text-xs text-fb-mute">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold tracking-[0.22em] text-fb-pink uppercase">
              Our values
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-fb-ink sm:text-4xl">
              What We Stand For
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((item) => (
              <div key={item.title} className="text-center lg:px-2">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-fb-pink/25 bg-fb-pink-wash text-fb-pink">
                  ♥
                </div>
                <h3 className="text-sm font-semibold text-fb-ink">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-fb-mute">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-fb-pink-mist/50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold tracking-[0.22em] text-fb-pink uppercase">
              Loved by thousands
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-fb-ink sm:text-4xl">
              What Our Customers Say
            </h2>
          </div>
          <AboutTestimonials />
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-3xl bg-fb-pink-wash px-6 py-8 sm:flex-row sm:px-8">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-xl text-fb-pink shadow-sm">
              ✉
            </span>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-fb-ink">
                Stay in the loop!
              </h2>
              <p className="text-sm text-fb-mute">
                Subscribe for new arrivals, offers and soft updates.
              </p>
            </div>
          </div>
          <form className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
            <input
              type="email"
              required
              placeholder="Enter your email"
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
