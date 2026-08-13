export default function Newsletter() {
  return (
    <section className="bg-fb-pink-wash px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 lg:flex-row lg:gap-6">
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row lg:text-left">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-lg text-fb-pink shadow-sm sm:h-12 sm:w-12 sm:text-xl">
            ✉
          </span>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl text-fb-ink sm:text-3xl">
              Get 10% Off Your First Order
            </h2>
            <p className="mt-1 text-sm text-fb-mute">
              Join our list for soft drops and early offers.
            </p>
          </div>
        </div>

        <form className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
          <input
            type="email"
            required
            placeholder="Enter your email"
            className="h-11 flex-1 rounded-md border border-fb-line bg-white px-4 text-sm text-fb-ink outline-none focus:border-fb-pink sm:h-12"
          />
          <button
            type="submit"
            className="h-11 rounded-md bg-fb-pink px-6 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-fb-pink-deep sm:h-12"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
