"use client";

import { useState } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:4000";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [thanksOpen, setThanksOpen] = useState(false);
  const [already, setAlready] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setSaving(true);
      setError("");
      const res = await fetch(`${API_URL}/api/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const body = (await res.json().catch(() => ({}))) as {
        already?: boolean;
        error?: string;
      };
      if (!res.ok) {
        throw new Error(body.error || "Could not subscribe");
      }
      setAlready(Boolean(body.already));
      setThanksOpen(true);
      setEmail("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not subscribe");
    } finally {
      setSaving(false);
    }
  }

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

        <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="h-11 flex-1 rounded-md border border-fb-line bg-white px-4 text-sm text-fb-ink outline-none focus:border-fb-pink sm:h-12"
          />
          <button
            type="submit"
            disabled={saving}
            className="h-11 rounded-md bg-fb-pink px-6 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-fb-pink-deep disabled:opacity-60 sm:h-12"
          >
            {saving ? "Please wait" : "Subscribe"}
          </button>
        </form>
      </div>
      {error ? (
        <p className="mx-auto mt-3 max-w-7xl text-center text-sm text-rose-600 lg:text-right">
          {error}
        </p>
      ) : null}

      {thanksOpen ? (
        <div className="fb-coupon-backdrop fixed inset-0 z-[90] flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(234,0,102,0.28),rgba(0,0,0,0.55))] px-4">
          <div className="fb-coupon-card relative w-full max-w-[380px] overflow-hidden rounded-[28px] bg-white p-6 text-center">
            <button
              type="button"
              aria-label="Close"
              onClick={() => setThanksOpen(false)}
              className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full text-fb-mute hover:bg-fb-pink-mist hover:text-fb-pink"
            >
              ✕
            </button>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-fb-pink text-3xl text-white">
              ♥
            </div>
            <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl text-fb-ink">
              Thank you
            </h3>
            <p className="mt-2 text-sm text-fb-mute">
              {already
                ? "You are already on our list."
                : "You are subscribed to FemaleBazaar."}
            </p>
            <p className="mt-3 text-sm font-semibold text-fb-ink">
              Coupon codes aapko future mein milte rahenge.
            </p>
            <p className="mt-1 text-xs text-fb-mute">
              Deals, new arrivals, and special offers will come to your email.
            </p>
            <button
              type="button"
              onClick={() => setThanksOpen(false)}
              className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-md bg-fb-pink text-xs font-bold tracking-[0.14em] text-white uppercase"
            >
              Continue shopping
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
