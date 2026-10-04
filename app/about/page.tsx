import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AboutTestimonials from "../components/about/AboutTestimonials";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Get to know ZIRAH STUDIO, a modern activewear and lifestyle clothing brand built for movement, training, and everyday confidence.",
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
    title: "Performance Fabrics",
    text: "Breathable, stretchy and durable",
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
  { title: "Everyday Movement", text: "Performance clothing for all-day confidence." },
  { title: "Honest & Transparent", text: "Clear quality with no fuss." },
];

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { label: "About Us" },
        ]}
        eyebrow="Get to know us"
        title="About ZIRAH STUDIO"
        subtitle={
          <>
            <p>
              ZIRAH STUDIO is a modern activewear and lifestyle clothing brand
              built for movement, training and everyday confidence.
            </p>
            <p className="mt-3">
              From training sessions to the rest of your day, our point of view
              is simple: move with purpose and feel like yourself.
            </p>
          </>
        }
        extra={
          <Link
            href="/collections"
            className="mt-7 inline-flex h-12 items-center rounded-md bg-zirah-black px-6 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-zirah-black"
          >
            Our collections →
          </Link>
        }
        image="/about/hero-about.png"
        imageAlt="ZIRAH STUDIO story"
        imageLabel="About us"
      />

      <section className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 rounded-2xl border border-zirah-stone-light bg-white p-5 shadow-[0_12px_40px_rgba(234,0,102,0.08)] sm:grid-cols-2 lg:grid-cols-5 lg:gap-2 lg:p-6">
          {benefits.map((item) => (
            <div key={item.title} className="px-2 text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-zirah-stone-light text-zirah-black">
                ✦
              </div>
              <h3 className="text-xs font-bold tracking-[0.1em] text-zirah-ink uppercase">
                {item.title}
              </h3>
              <p className="mt-1 text-[11px] leading-relaxed text-zirah-graphite">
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
                alt="ZIRAH STUDIO community"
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
            <p className="text-xs font-bold tracking-[0.22em] text-zirah-black uppercase">
              Our story
            </p>
            <h2 className="mt-2 font-primary text-3xl font-medium tracking-tight text-zirah-ink sm:text-4xl">
              Made for movement. Ready for every day.{" "}
              <span className="text-zirah-black">♥</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zirah-graphite sm:text-base">
              ZIRAH STUDIO is built around the way people move: in training, on
              the go, and through everyday life. We bring an athletic point of
              view to clothing designed for confidence beyond the gym.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zirah-graphite sm:text-base">
              Performance meets everyday. Train, move, perform, live.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {storyPoints.map((item) => (
                <div key={item.title}>
                  <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-zirah-stone-light text-zirah-black">
                    ✦
                  </div>
                  <h3 className="text-sm font-semibold text-zirah-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-zirah-graphite">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 rounded-2xl bg-zirah-stone-light p-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 px-3 py-2 lg:justify-center"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-zirah-black shadow-sm">
                ✦
              </span>
              <div>
                <p className="font-primary text-2xl font-medium text-zirah-ink">
                  {item.value}
                </p>
                <p className="text-xs text-zirah-graphite">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold tracking-[0.22em] text-zirah-black uppercase">
              Our values
            </p>
            <h2 className="mt-2 font-primary text-3xl text-zirah-ink sm:text-4xl">
              What We Stand For
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((item) => (
              <div key={item.title} className="text-center lg:px-2">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-zirah-black/25 bg-zirah-stone-light text-zirah-black">
                  ♥
                </div>
                <h3 className="text-sm font-semibold text-zirah-ink">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-zirah-graphite">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zirah-stone-light/50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold tracking-[0.22em] text-zirah-black uppercase">
              Loved by thousands
            </p>
            <h2 className="mt-2 font-primary text-3xl text-zirah-ink sm:text-4xl">
              What Our Customers Say
            </h2>
          </div>
          <AboutTestimonials />
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-3xl bg-zirah-stone-light px-6 py-8 sm:flex-row sm:px-8">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-xl text-zirah-black shadow-sm">
              ✉
            </span>
            <div>
              <h2 className="font-primary text-2xl text-zirah-ink">
                Stay in the loop!
              </h2>
              <p className="text-sm text-zirah-graphite">
                Subscribe for new arrivals, offers and soft updates.
              </p>
            </div>
          </div>
          <form className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="h-12 flex-1 rounded-md border border-zirah-stone-light bg-white px-4 text-sm outline-none focus:border-zirah-black"
            />
            <button
              type="submit"
              className="h-12 rounded-md bg-zirah-black px-6 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-zirah-black"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
