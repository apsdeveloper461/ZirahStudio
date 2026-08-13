import Image from "next/image";
import Link from "next/link";

export default function SpecialOffer() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-2xl bg-fb-pink-wash lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[200px] sm:min-h-[240px] lg:min-h-[320px]">
          <Image
            src="/home/product-set-1.png"
            alt="Special offer"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>

        <div className="relative flex flex-col justify-center px-5 py-8 sm:px-10 sm:py-10 lg:px-14">
          <p className="text-[11px] font-bold tracking-[0.2em] text-fb-pink uppercase sm:text-xs">
            Special offer
          </p>
          <h2 className="mt-2 pr-16 font-[family-name:var(--font-display)] text-2xl font-medium text-fb-ink sm:mt-3 sm:pr-24 sm:text-4xl">
            Flat 20% Off On Your First Order
          </h2>
          <p className="mt-3 text-sm text-fb-mute sm:text-base">
            Use code:{" "}
            <span className="font-bold text-fb-ink">WELCOME20</span> at checkout
          </p>
          <Link
            href="/collections"
            className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-md bg-fb-ink px-6 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-fb-pink sm:mt-6 sm:w-fit"
          >
            Shop now →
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
