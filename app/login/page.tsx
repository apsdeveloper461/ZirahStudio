"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useShop } from "../lib/ShopProvider";
import { pushRoute } from "../lib/route-progress";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/account";
  const { customer, login, logout, settings } = useShop();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      await login(email, password);
      pushRoute(router, next);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not login");
    } finally {
      setSaving(false);
    }
  }

  if (customer) {
    return (
      <div className="rounded-2xl border border-zirah-stone-light p-6 text-center">
        <p className="text-sm text-zirah-graphite">Logged in as</p>
        <p className="mt-1 font-semibold text-zirah-ink">{customer.email}</p>
        <Link
          href="/account"
          className="mt-4 inline-flex h-11 items-center justify-center rounded-md bg-zirah-black px-5 text-xs font-bold tracking-[0.14em] text-white uppercase"
        >
          Open my dashboard
        </Link>
        <button
          type="button"
          onClick={logout}
          className="mt-4 block w-full text-sm font-semibold text-zirah-black"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-zirah-stone-light p-6">
      <label className="block text-sm font-semibold">
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 h-11 w-full rounded-md border border-zirah-stone-light px-3 text-sm outline-none focus:border-zirah-black"
          required
        />
      </label>
      <label className="mt-4 block text-sm font-semibold">
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 h-11 w-full rounded-md border border-zirah-stone-light px-3 text-sm outline-none focus:border-zirah-black"
          required
        />
      </label>
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      <button
        type="submit"
        disabled={saving}
        className="mt-5 flex h-11 w-full items-center justify-center rounded-md bg-zirah-black text-xs font-bold tracking-[0.14em] text-white uppercase disabled:opacity-60"
      >
        {saving ? "Please wait..." : "Login"}
      </button>
      {settings.allowRegister ? (
        <p className="mt-4 text-center text-sm text-zirah-graphite">
          New here?{" "}
          <Link href="/register" className="font-semibold text-zirah-black">
            Create account
          </Link>
        </p>
      ) : null}
    </form>
  );
}

export default function LoginPage() {
  return (
    <main className="flex-1 bg-white px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-md">
        <h1 className="text-center font-primary text-4xl font-medium text-zirah-ink">
          Login
        </h1>
        <p className="mt-2 text-center text-sm text-zirah-graphite">
          Guest orders use your email and the last 6 digits of your mobile number as password.
        </p>
        <div className="mt-8">
          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
