"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { applyShopCoupon, shippingAmount, taxAmount } from "../lib/shop";
// import { uploadShopImage } from "../lib/shop"; // Bank transfer hidden for now
import { formatPrice, packCount, packUnit } from "../lib/pack-price";
import { useShop } from "../lib/ShopProvider";
import { pushRoute } from "../lib/route-progress";
import { trackInitiateCheckout, catalogId, toMetaContents } from "../lib/meta-pixel";

const inputClass =
  "mt-1.5 h-11 w-full min-w-0 rounded-md border border-zirah-stone-light px-3 text-base outline-none focus:border-zirah-black sm:text-sm";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, customer, placeOrder, ready, settings } = useShop();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");
  const [method, setMethod] = useState<"COD" | "Bank Transfer">("COD");
  const [payerName, setPayerName] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");
  const [couponSaving, setCouponSaving] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string
    label: string
    discount: number
    freeShipping: boolean
  } | null>(null);
  const [transferAmount, setTransferAmount] = useState("");

  useEffect(() => {
    if (customer) {
      setName((current) => current || customer.name);
      setEmail((current) => current || customer.email);
      setPhone((current) => current || customer.phone);
    }
  }, [customer]);

  // Bank transfer hidden for now
  // useEffect(() => {
  //   if (!settings.codEnabled && settings.bankEnabled) setMethod("Bank Transfer");
  // }, [settings.codEnabled, settings.bankEnabled]);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart],
  );
  const shipping =
    shippingAmount(subtotal, settings, Boolean(appliedCoupon?.freeShipping));
  const bankDiscount = method === "Bank Transfer" ? settings.bankDiscount || 0 : 0;
  const couponDiscount = appliedCoupon?.discount || 0;
  const discount = bankDiscount + couponDiscount;
  const tax = taxAmount(subtotal, settings);
  const total = Math.max(0, subtotal + shipping + tax - discount);

  useEffect(() => {
    if (!ready || !cart.length) return;
    trackInitiateCheckout(cart, { value: total });
  }, [ready, cart, total]);

  async function applyCoupon() {
    setCouponError("");
    const code = couponInput.trim();
    if (!code) {
      setCouponError("Enter a coupon code");
      return;
    }
    setCouponSaving(true);
    try {
      const result = await applyShopCoupon({
        code,
        email,
        customerId: customer?.id,
        items: cart.map((item) => ({
          productId: item.productId,
          price: item.price,
          qty: item.qty,
        })),
      });
      setAppliedCoupon({
        code: result.item.code,
        label: result.item.label,
        discount: result.item.discount,
        freeShipping: result.item.freeShipping,
      });
      setCouponInput(result.item.code);
    } catch (err) {
      setAppliedCoupon(null);
      setCouponError(err instanceof Error ? err.message : "Invalid coupon");
    } finally {
      setCouponSaving(false);
    }
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (!cart.length) {
      setError("Your cart is empty");
      return;
    }
    setSaving(true);
    try {
      let screenshotUrl = "";
      // Bank transfer hidden for now
      // if (method === "Bank Transfer") {
      //   if (!screenshot) throw new Error("Upload your payment screenshot");
      //   const paid = Number(transferAmount);
      //   if (!Number.isFinite(paid) || paid <= 0) {
      //     throw new Error("Enter how much amount you transferred");
      //   }
      //   if (Math.round(paid) !== Math.round(total)) {
      //     throw new Error(`Please transfer exactly ${formatPrice(total)}`);
      //   }
      //   const uploaded = await uploadShopImage(screenshot, "payments");
      //   screenshotUrl = uploaded.url;
      // }
      const result = await placeOrder({
        name,
        email,
        phone,
        address,
        city,
        note,
        paymentMethod: method,
        payerName,
        transactionId,
        screenshotUrl,
        couponCode: appliedCoupon?.code,
        transferredAmount: method === "Bank Transfer" ? Number(transferAmount) : undefined,
      });
      const contents = result.items.length
        ? result.items.map((item) => {
            const cartItem = cart.find((row) => row.productId === item.productId);
            return {
              id: catalogId({
                slug: cartItem?.slug || item.slug,
                productId: item.productId,
              }),
              quantity: item.qty,
            };
          })
        : toMetaContents(cart);
      window.sessionStorage.setItem(
        "fb-order-thanks",
        JSON.stringify({
          orderNumber: result.orderNumber,
          accountCreated: result.accountCreated,
          email: result.email,
          passwordHint: result.passwordHint,
          method,
          pixel: {
            contents: contents.filter((item) => item.id),
            value: Number(result.total || total),
          },
        }),
      );
      pushRoute(router, "/checkout/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not place order");
    } finally {
      setSaving(false);
    }
  }

  if (!ready) {
    return (
      <main className="flex-1 bg-white px-4 py-16 text-center">
        <p className="text-sm text-zirah-graphite">Loading checkout...</p>
      </main>
    );
  }

  if (!cart.length) {
    return (
      <main className="flex-1 bg-white px-4 py-16 text-center">
        <p className="text-sm text-zirah-graphite">Your cart is empty.</p>
        <Link href="/collections" className="mt-4 inline-block text-sm font-semibold text-zirah-black">
          Go to shop
        </Link>
      </main>
    );
  }

  if (!settings.guestCheckout && !customer) {
    return (
      <main className="flex-1 bg-white px-4 py-16 text-center">
        <p className="text-sm text-zirah-graphite">Please login to checkout.</p>
        <Link
          href="/login?next=/checkout"
          className="mt-4 inline-block text-sm font-semibold text-zirah-black"
        >
          Login
        </Link>
      </main>
    );
  }

  return (
    <main className="flex-1 overflow-x-hidden bg-white px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
      <form
        onSubmit={onSubmit}
        className="mx-auto grid w-full max-w-5xl gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)] lg:gap-8"
      >
        <div className="order-2 min-w-0 lg:order-1">
          <p className="text-[10px] font-bold tracking-[0.2em] text-zirah-black uppercase sm:text-[11px]">
            Checkout
          </p>
          <h1 className="mt-1.5 font-primary text-2xl font-medium break-words text-zirah-ink sm:mt-2 sm:text-3xl">
            Delivery details
          </h1>
          <p className="mt-2 text-sm text-zirah-graphite">
            {customer
              ? "Confirm your delivery details and payment method."
              : "You can order without login. We will create your account when you confirm."}
          </p>

          <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4">
            <label className="min-w-0 text-sm font-semibold text-zirah-ink">
              Full name
              <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
            <label className="min-w-0 text-sm font-semibold text-zirah-ink">
              Email
              <input
                type="email"
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label className="min-w-0 text-sm font-semibold text-zirah-ink">
              Mobile number
              <input
                className={inputClass}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                inputMode="tel"
              />
            </label>
            <label className="min-w-0 text-sm font-semibold text-zirah-ink">
              City
              <input className={inputClass} value={city} onChange={(e) => setCity(e.target.value)} required />
            </label>
            <label className="min-w-0 text-sm font-semibold text-zirah-ink sm:col-span-2">
              Address
              <input className={inputClass} value={address} onChange={(e) => setAddress(e.target.value)} required />
            </label>
            <label className="min-w-0 text-sm font-semibold text-zirah-ink sm:col-span-2">
              Note (optional)
              <input className={inputClass} value={note} onChange={(e) => setNote(e.target.value)} />
            </label>
          </div>

          <h2 className="mt-6 text-base font-semibold text-zirah-ink sm:mt-8 sm:text-lg">Payment method</h2>
          <div className="mt-3 grid gap-2.5 sm:gap-3">
            <label className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 sm:gap-3 sm:rounded-2xl sm:p-4 ${method === "COD" ? "border-zirah-black bg-zirah-stone-light" : "border-zirah-stone-light"}`}>
                <input
                  type="radio"
                  name="method"
                  checked={method === "COD"}
                  onChange={() => setMethod("COD")}
                  className="mt-1 shrink-0"
                />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">Cash on Delivery</span>
                  <span className="mt-1 block text-xs text-zirah-graphite">Pay when your order arrives.</span>
                </span>
              </label>

            {/* Bank transfer hidden for now
            {settings.bankEnabled ? (
              <label className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 sm:gap-3 sm:rounded-2xl sm:p-4 ${method === "Bank Transfer" ? "border-zirah-black bg-zirah-stone-light" : "border-zirah-stone-light"}`}>
                <input
                  type="radio"
                  name="method"
                  checked={method === "Bank Transfer"}
                  onChange={() => setMethod("Bank Transfer")}
                  className="mt-1 shrink-0"
                />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">
                    Bank Transfer · {formatPrice(settings.bankDiscount || 0)} off
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-zirah-graphite">
                    Transfer to our account, upload screenshot, and your order will be marked paid.
                  </span>
                </span>
              </label>
            ) : null}
            */}
          </div>

          {/* Bank transfer form hidden for now
          {method === "Bank Transfer" ? (
            <div className="mt-4 overflow-hidden rounded-xl border border-zirah-stone-light bg-zirah-stone-light p-3 sm:rounded-2xl sm:p-4">
              <p className="text-sm font-semibold text-zirah-ink">Send payment to</p>
              <p className="mt-2 break-words text-sm">Bank: {settings.bankName || "Will be shown after admin adds details"}</p>
              <p className="break-words text-sm">Account title: {settings.bankAccountHolder || "—"}</p>
              <p className="break-all text-sm">Account number: {settings.bankAccountNumber || "—"}</p>
              <p className="mt-3 text-xs text-zirah-graphite">
                Admin will verify your screenshot within 30 minutes.
              </p>

              <div className="mt-4 rounded-xl bg-white p-3">
                <p className="text-xs font-semibold text-zirah-graphite">Amount to send</p>
                <p className="mt-1 text-lg font-bold break-all text-zirah-black sm:text-xl">{formatPrice(total)}</p>
              </div>

              <label className="mt-4 block text-sm font-semibold">
                How much did you transfer?
                <input
                  type="number"
                  min={1}
                  className={inputClass}
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  placeholder={String(total)}
                  required={method === "Bank Transfer"}
                />
                <span className="mt-1 block text-xs font-medium text-zirah-black">
                  Please send exactly {formatPrice(total)}
                </span>
              </label>
              <label className="mt-3 block text-sm font-semibold">
                Your account holder name
                <input className={inputClass} value={payerName} onChange={(e) => setPayerName(e.target.value)} required={method === "Bank Transfer"} />
              </label>
              <label className="mt-3 block text-sm font-semibold">
                Transaction ID
                <input className={inputClass} value={transactionId} onChange={(e) => setTransactionId(e.target.value)} required={method === "Bank Transfer"} />
              </label>
              <label className="mt-3 block text-sm font-semibold">
                Payment screenshot
                <input
                  type="file"
                  accept="image/*"
                  className="mt-1.5 w-full max-w-full text-sm file:mr-2 file:rounded-md file:border-0 file:bg-zirah-black file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white"
                  onChange={(e) => setScreenshot(e.target.files?.[0] || null)}
                  required={method === "Bank Transfer"}
                />
              </label>
            </div>
          ) : null}
          */}

          {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={saving}
            className="mt-6 flex h-12 w-full items-center justify-center rounded-md bg-zirah-black px-4 text-xs font-bold tracking-[0.12em] text-white uppercase disabled:opacity-60 sm:w-auto sm:px-10"
          >
            {saving ? "Placing order..." : "Confirm order"}
          </button>
          <p className="mt-3 text-xs leading-relaxed text-zirah-graphite">
            By confirming, you agree to our{" "}
            <Link href="/terms" className="font-semibold text-zirah-black">
              Terms
            </Link>
            ,{" "}
            <Link href="/privacy" className="font-semibold text-zirah-black">
              Privacy
            </Link>
            , and{" "}
            <Link href="/returns" className="font-semibold text-zirah-black">
              Returns
            </Link>
            .
          </p>
        </div>

        <aside className="order-1 h-fit min-w-0 rounded-xl border border-zirah-stone-light p-3 sm:rounded-2xl sm:p-5 lg:order-2">
          <h2 className="text-sm font-bold text-zirah-ink">Your items</h2>
          <ul className="mt-3 space-y-3 sm:mt-4">
            {cart.map((item) => (
              <li key={`${item.productId}|${item.size}|${item.color}`} className="flex min-w-0 gap-3">
                <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-zirah-stone-light">
                  <Image src={item.image} alt="" fill className="object-cover" sizes="48px" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{item.name}</p>
                  <p className="text-xs text-zirah-graphite">
                    {item.qty} × {formatPrice(item.price)}
                    {item.size ? ` · ${item.size}` : ""}
                  </p>
                  {packCount(item) ? (
                    <p className="text-xs font-semibold text-zirah-black">
                      {formatPrice(packUnit(item.price, packCount(item)))} × {packCount(item)}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-2 border-t border-zirah-stone-light pt-3">
            <p className="text-sm font-semibold text-zirah-ink">Coupon code</p>
            <div className="flex min-w-0 gap-2">
              <input
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                placeholder="Enter code"
                className="h-10 min-w-0 flex-1 rounded-md border border-zirah-stone-light px-3 text-base outline-none focus:border-zirah-black sm:text-sm"
              />
              <button
                type="button"
                onClick={applyCoupon}
                disabled={couponSaving}
                className="h-10 shrink-0 rounded-md bg-zirah-black px-3 text-[11px] font-bold tracking-wide text-white uppercase disabled:opacity-60"
              >
                {couponSaving ? "..." : appliedCoupon ? "Applied" : "Apply"}
              </button>
            </div>
            {appliedCoupon ? (
              <p className="text-xs font-semibold text-emerald-700">
                {appliedCoupon.label} applied
                {appliedCoupon.freeShipping ? " · Free shipping" : ""}
                {appliedCoupon.discount ? ` · - ${formatPrice(appliedCoupon.discount)}` : ""}
                {" "}
                <button
                  type="button"
                  className="font-semibold text-zirah-black"
                  onClick={() => {
                    setAppliedCoupon(null);
                    setCouponError("");
                  }}
                >
                  Remove
                </button>
              </p>
            ) : null}
            {couponError ? <p className="text-xs text-red-600">{couponError}</p> : null}
          </div>
          <div className="mt-4 space-y-1.5 border-t border-zirah-stone-light pt-3 text-sm">
            <div className="flex items-start justify-between gap-3">
              <span className="text-zirah-graphite">Subtotal</span>
              <span className="shrink-0 text-right">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex items-start justify-between gap-3">
              <span className="text-zirah-graphite">Shipping</span>
              <span className="shrink-0 text-right">{shipping ? formatPrice(shipping) : "Free"}</span>
            </div>
            {tax ? (
              <div className="flex items-start justify-between gap-3">
                <span className="text-zirah-graphite">Tax</span>
                <span className="shrink-0 text-right">{formatPrice(tax)}</span>
              </div>
            ) : null}
            {discount ? (
              <div className="flex items-start justify-between gap-3 text-zirah-black">
                <span className="min-w-0">
                  {bankDiscount && couponDiscount
                    ? "Discounts"
                    : couponDiscount
                      ? `Coupon ${appliedCoupon?.code}`
                      : "Bank transfer discount"}
                </span>
                <span className="shrink-0 text-right">- {formatPrice(discount)}</span>
              </div>
            ) : null}
            <div className="flex items-start justify-between gap-3 border-t border-zirah-stone-light pt-2 font-bold">
              <span>Total</span>
              <span className="shrink-0 text-right">{formatPrice(total)}</span>
            </div>
          </div>
        </aside>
      </form>
    </main>
  );
}
