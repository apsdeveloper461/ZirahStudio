"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold tracking-wide text-fb-ink uppercase">
            Name
          </span>
          <input
            required
            name="name"
            placeholder="Your name"
            className="h-12 w-full rounded-xl border border-fb-line bg-white px-4 text-sm outline-none transition focus:border-fb-pink"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold tracking-wide text-fb-ink uppercase">
            Email
          </span>
          <input
            required
            type="email"
            name="email"
            placeholder="you@email.com"
            className="h-12 w-full rounded-xl border border-fb-line bg-white px-4 text-sm outline-none transition focus:border-fb-pink"
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold tracking-wide text-fb-ink uppercase">
          Subject
        </span>
        <select
          required
          name="subject"
          defaultValue=""
          className="h-12 w-full rounded-xl border border-fb-line bg-white px-4 text-sm outline-none transition focus:border-fb-pink"
        >
          <option value="" disabled>
            Select a subject
          </option>
          <option value="order">Order help</option>
          <option value="shipping">Shipping</option>
          <option value="returns">Returns & exchange</option>
          <option value="size">Size guide</option>
          <option value="feedback">Feedback</option>
          <option value="other">Other</option>
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold tracking-wide text-fb-ink uppercase">
          Your Message
        </span>
        <textarea
          required
          name="message"
          rows={5}
          placeholder="Write your message..."
          className="w-full resize-y rounded-xl border border-fb-line bg-white px-4 py-3 text-sm outline-none transition focus:border-fb-pink"
        />
      </label>

      <button
        type="submit"
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-fb-pink text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-fb-pink-deep"
      >
        Send message →
      </button>

      {sent && (
        <p className="rounded-xl bg-fb-pink-wash px-4 py-3 text-sm text-fb-pink">
          Thank you! Your message has been noted. We will reply soon.
        </p>
      )}
    </form>
  );
}
