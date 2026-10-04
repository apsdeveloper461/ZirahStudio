"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useShop } from "../lib/ShopProvider";
import { pushRoute } from "../lib/route-progress";

const inputClass =
  "mt-1.5 h-11 w-full rounded-md border border-zirah-stone-light px-3 text-sm outline-none focus:border-zirah-black";

export default function RegisterPage() {
  const router = useRouter();
  const { register, settings, ready } = useShop();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      await register({ name, email, phone, password });
      pushRoute(router, "/account");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create account");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="flex-1 bg-white px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-md">
        <h1 className="text-center font-primary text-4xl font-medium text-zirah-ink">
          Create account
        </h1>
        {ready && !settings.allowRegister ? (
          <div className="mt-8 rounded-2xl border border-zirah-stone-light p-6 text-center">
            <p className="text-sm text-zirah-graphite">New account signup is turned off right now.</p>
            <Link href="/login" className="mt-4 inline-block text-sm font-semibold text-zirah-black">
              Login
            </Link>
          </div>
        ) : (
        <form onSubmit={onSubmit} className="mt-8 rounded-2xl border border-zirah-stone-light p-6">
          <label className="block text-sm font-semibold">
            Name
            <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            Email
            <input type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            Mobile number
            <input className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            Password
            <input type="password" className={inputClass} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
          </label>
          {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
          <button
            type="submit"
            disabled={saving}
            className="mt-5 flex h-11 w-full items-center justify-center rounded-md bg-zirah-black text-xs font-bold tracking-[0.14em] text-white uppercase disabled:opacity-60"
          >
            {saving ? "Please wait..." : "Create account"}
          </button>
          <p className="mt-4 text-center text-sm text-zirah-graphite">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-zirah-black">
              Login
            </Link>
          </p>
        </form>
        )}
      </div>
    </main>
  );
}
