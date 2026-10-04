"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { trackPurchase, type MetaContent } from "../../lib/meta-pixel";

type Thanks = {
  orderNumber: string
  accountCreated: boolean
  email: string
  passwordHint: string
  method: string
  pixel?: {
    contents: MetaContent[]
    value: number
  }
}

export default function ThankYouPage() {
  const [thanks, setThanks] = useState<Thanks | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("fb-order-thanks");
      if (!raw) return;
      const parsed = JSON.parse(raw) as Thanks;
      setThanks(parsed);
      if (parsed.orderNumber && parsed.pixel?.contents?.length) {
        trackPurchase({
          orderId: parsed.orderNumber,
          contents: parsed.pixel.contents,
          value: parsed.pixel.value,
        });
      }
    } catch {
      setThanks(null);
    }
  }, []);

  return (
    <main className="flex-1 bg-white px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-lg rounded-3xl border border-zirah-stone-light bg-zirah-stone-light px-6 py-10 text-center">
        <p className="text-[11px] font-bold tracking-[0.2em] text-zirah-black uppercase">
          Thank you
        </p>
        <h1 className="mt-3 font-primary text-4xl font-medium text-zirah-ink">
          Order confirmed
        </h1>
        <p className="mt-3 text-sm text-zirah-graphite">
          {thanks?.orderNumber
            ? `Your order ${thanks.orderNumber} is placed.`
            : "Your order is placed."}
        </p>
        {/* Bank transfer hidden for now
        {thanks?.method === "Bank Transfer" ? (
          <p className="mt-2 text-sm text-zirah-charcoal">
            Payment is marked paid. Admin will verify the screenshot within 30 minutes.
          </p>
        ) : (
        */}
          <p className="mt-2 text-sm text-zirah-charcoal">
            You will pay cash when the order arrives.
          </p>
        {/* )} */}

        {thanks?.accountCreated ? (
          <div className="mt-6 rounded-2xl bg-white px-4 py-4 text-left text-sm">
            <p className="font-semibold text-zirah-ink">Your account is ready</p>
            <p className="mt-2 text-zirah-charcoal">
              Email: <strong>{thanks.email}</strong>
            </p>
            <p className="mt-1 text-zirah-charcoal">
              Password: last 6 digits of your mobile number
              {thanks.passwordHint ? (
                <>
                  {" "}
                  (<strong>{thanks.passwordHint}</strong>)
                </>
              ) : null}
            </p>
          </div>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/login?next=/account"
            className="inline-flex h-11 items-center justify-center rounded-md bg-zirah-black px-6 text-xs font-bold tracking-[0.14em] text-white uppercase"
          >
            Login
          </Link>
          <Link
            href="/collections"
            className="inline-flex h-11 items-center justify-center rounded-md border border-zirah-black px-6 text-xs font-bold tracking-[0.14em] text-zirah-black uppercase"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </main>
  );
}
