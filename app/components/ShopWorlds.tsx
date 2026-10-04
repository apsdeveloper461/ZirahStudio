import Link from "next/link";
import Image from "next/image";

export default function ShopWorlds() {
  return (
    <section className="relative h-[80vh] min-h-[500px] w-full overflow-hidden sm:h-[85vh]">
      <div className="absolute inset-0 z-0">
        <Image
          src="/home/hero-home.png"
          alt="Zirah Studio Campaign"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center text-white">
        <span className="zirah-fade-up text-[10px] font-bold tracking-[0.2em] uppercase">
          ZIRAH STUDIO / COLLECTION 01
        </span>
        <h2 className="zirah-fade-up zirah-fade-up-delay-1 mt-4 font-primary text-5xl font-medium tracking-tight sm:text-7xl md:text-8xl">
          BUILT FOR MOTION.
        </h2>
        <div className="zirah-fade-up zirah-fade-up-delay-2 mt-8">
          <Link
            href="/collections"
            className="group relative inline-flex h-12 items-center justify-center overflow-hidden border border-white px-8 text-xs font-bold tracking-[0.15em] text-white uppercase transition-all hover:bg-white hover:text-zirah-black"
          >
            <span>Explore Collection &rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
