import Image from "next/image";
import Link from "next/link";

const collage = [
  { src: "/home/product-set-1.png", alt: "Innerwear" },
  { src: "/home/hero-beauty.png", alt: "Beauty" },
  { src: "/home/hero-kitchen.png", alt: "Kitchen" },
];

export default function SpecialOffer() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-2xl bg-fb-pink-wash lg:grid-cols-[0.95fr_1.05fr]">
        <div className="grid min-h-[220px] grid-cols-2 grid-rows-2 gap-1 sm:min-h-[260px] lg:min-h-[340px]">
          <div className="relative row-span-2">
            <Image
              src={collage[0].src}
              alt={collage[0].alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 50vw, 25vw"
            />
          </div>
          <div className="relative">
            <Image
              src={collage[1].src}
              alt={collage[1].alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 50vw, 22vw"
            />
          </div>
          <div className="relative">
            <Image
              src={collage[2].src}
              alt={collage[2].alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 50vw, 22vw"
            />
          </div>
        </div>

        <div className="relative flex flex-col justify-center px-5 py-8 sm:px-10 sm:py-10 lg:px-14">
          <p className="text-[11px] font-bold tracking-[0.2em] text-fb-pink uppercase sm:text-xs">
            Special offer
          </p>
          <h2 className="mt-2 pr-16 font-[family-name:var(--font-display)] text-2xl font-medium text-fb-ink sm:mt-3 sm:pr-24 sm:text-4xl">
            Flat 20% Off On Your First Order
          </h2>
          <p className="mt-3 text-sm text-fb-mute sm:text-base">
            Use on innerwear, beauty, kitchen or home. Code:{" "}
            <span className="font-bold text-fb-ink">WELCOME20</span>
          </p>
          <Link
            href="/collections"
            className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-md bg-fb-ink px-6 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-fb-pink sm:mt-6 sm:w-fit"
          >
            Shop all categories →
          </Link>

          <div className="absolute top-4 right-4 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-fb-pink text-center text-[8px] font-bold tracking-wide text-white uppercase shadow-lg sm:top-5 sm:right-5 sm:h-24 sm:w-24 sm:text-xs">
            <span>Limited</span>
            <span>Time</span>
            <span>Offer</span>
          </div>
        </div>
      </div>
    </section>
  );
}
