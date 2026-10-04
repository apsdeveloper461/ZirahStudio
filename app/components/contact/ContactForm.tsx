"use client";

import { FormEvent, useState } from "react";
import { submitContactMessage } from "../../lib/shop";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setSaving(true);
    setError("");
    try {
      await submitContactMessage({
        name: String(data.get("name") || ""),
        email: String(data.get("email") || ""),
        subject: String(data.get("subject") || ""),
        message: String(data.get("message") || ""),
      });
      setSent(true);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send message");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={(event) => void onSubmit(event)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold tracking-wide text-zirah-ink uppercase">
            Name
          </span>
          <input
            required
            name="name"
            placeholder="Your name"
            className="h-12 w-full rounded-xl border border-zirah-stone-light bg-white px-4 text-sm outline-none transition focus:border-zirah-black"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold tracking-wide text-zirah-ink uppercase">
            Email
          </span>
          <input
            required
            type="email"
            name="email"
            placeholder="you@email.com"
            className="h-12 w-full rounded-xl border border-zirah-stone-light bg-white px-4 text-sm outline-none transition focus:border-zirah-black"
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold tracking-wide text-zirah-ink uppercase">
          Subject
        </span>
        <select
          required
          name="subject"
          defaultValue=""
          className="h-12 w-full rounded-xl border border-zirah-stone-light bg-white px-4 text-sm outline-none transition focus:border-zirah-black"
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
        <span className="mb-1.5 block text-xs font-semibold tracking-wide text-zirah-ink uppercase">
          Your Message
        </span>
        <textarea
          required
          name="message"
          rows={5}
          minLength={8}
          placeholder="Write your message..."
          className="w-full resize-y rounded-xl border border-zirah-stone-light bg-white px-4 py-3 text-sm outline-none transition focus:border-zirah-black"
        />
      </label>

      <button
        type="submit"
        disabled={saving}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-zirah-black text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-zirah-black disabled:opacity-60"
      >
        {saving ? "Sending..." : "Send message →"}
      </button>

      {error ? <p className="text-sm text-rose-600">{error}</p> : null}

      {sent && (
        <p className="rounded-xl bg-zirah-stone-light px-4 py-3 text-sm text-zirah-black">
          Thank you! We received your message. Admin will reply within 24 hours.
          Please check your email.
        </p>
      )}
    </form>
  );
}
