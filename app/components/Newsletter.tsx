"use client";

import { useState } from "react";
import { getApiUrl } from "../lib/api-url";

const API_URL = getApiUrl();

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
    <section className="bg-zirah-stone-light px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 lg:flex-row lg:gap-6">
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row lg:text-left">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-3xl text-zirah-black shadow-sm sm:h-20 sm:w-20 sm:text-4xl">
            ✉
          </span>
          <div>
            <h2 className="font-primary text-xl text-zirah-ink sm:text-3xl">
              Get 10% Off Your First Order
            </h2>
            <p className="mt-1 text-sm text-zirah-graphite">
              New drops, fresh movement, and everyday essentials.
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
            className="h-11 flex-1 rounded-md border border-zirah-stone-light bg-white px-4 text-sm text-zirah-ink outline-none focus:border-zirah-black sm:h-12"
          />
          <button
            type="submit"
            disabled={saving}
            className="h-11 rounded-md bg-zirah-black px-6 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-zirah-black disabled:opacity-60 sm:h-12"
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
        <div className="zirah-coupon-backdrop fixed inset-0 z-[90] flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(234,0,102,0.28),rgba(0,0,0,0.55))] px-4">
          <div className="zirah-coupon-card relative w-full max-w-[380px] overflow-hidden rounded-[28px] bg-white p-6 text-center">
            <button
              type="button"
              aria-label="Close"
              onClick={() => setThanksOpen(false)}
              className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full text-zirah-graphite hover:bg-zirah-stone-light hover:text-zirah-black"
            >
              ✕
            </button>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-zirah-black text-3xl text-white">
              ♥
            </div>
            <h3 className="mt-4 font-primary text-3xl text-zirah-ink">
              Thank you
            </h3>
            <p className="mt-2 text-sm text-zirah-graphite">
              {already
                ? "You are already on our list."
                : "You are subscribed to ZIRAH STUDIO."}
            </p>
            <p className="mt-3 text-sm font-semibold text-zirah-ink">
              Coupon codes aapko future mein milte rahenge.
            </p>
            <p className="mt-1 text-xs text-zirah-graphite">
              Deals, new arrivals, and special offers will come to your email.
            </p>
            <button
              type="button"
              onClick={() => setThanksOpen(false)}
              className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-md bg-zirah-black text-xs font-bold tracking-[0.14em] text-white uppercase"
            >
              Continue shopping
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
