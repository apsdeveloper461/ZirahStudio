"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { phoneTelHref } from "../lib/shop";
import { useShop } from "../lib/ShopProvider";

const shop = [
  { href: "/collections", label: "All Products" },
  { href: "/collections?category=bras", label: "Bras" },
  { href: "/collections?category=panties", label: "Panties" },
  { href: "/collections?category=lingerie-sets", label: "Lingerie Sets" },
  { href: "/collections?category=sleepwear", label: "Sleepwear" },
];

const care = [
  { href: "/shipping", label: "Shipping Info" },
  { href: "/returns", label: "Returns" },
  { href: "/contact", label: "Contact Us" },
];

const company = [
  { href: "/about", label: "About Us" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

const sections = [
  { id: "shop", title: "Shop", links: shop },
  { id: "care", title: "Customer Care", links: care },
  { id: "company", title: "Company", links: company },
] as const;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SiteFooter() {
  const [openId, setOpenId] = useState<string | null>("shop");
  const { settings } = useShop();
  const phoneHref = phoneTelHref(settings.phone);
  const mailHref = `mailto:${settings.email}`;
  const socials = [
    {
      href:
        settings.facebook ||
        "https://www.facebook.com/profile.php?id=61593338739253",
      label: "Facebook",
    },
    {
      href: settings.instagram || "https://www.instagram.com/femalebazaar06/",
      label: "Instagram",
    },
    { href: settings.tiktok, label: "TikTok" },
  ].filter((item) => item.href);

  function toggle(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <footer className="mt-auto bg-fb-footer">
      <div className="mx-auto max-w-7xl px-4 pt-7 pb-5 sm:px-6 sm:pt-12 sm:pb-10 lg:px-8 lg:py-14">
        {/* Brand */}
        <div className="text-center md:text-left">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 md:justify-start"
          >
            <Image
              src="/femalebazaar-logo.png"
              alt="FemaleBazaar"
              width={112}
              height={112}
              className="h-12 w-12 rounded-full object-cover sm:h-14 sm:w-14"
            />
            <span className="font-[family-name:var(--font-display)] text-base font-semibold sm:text-lg">
              Female<span className="text-fb-pink">Bazaar</span>
            </span>
          </Link>
          <p className="mx-auto mt-2.5 max-w-xs text-xs leading-relaxed text-fb-mute sm:mt-3 sm:max-w-md sm:text-sm md:mx-0">
            {settings.tagline}
          </p>
        </div>

        {/* Mobile quick actions */}
        <div className="mt-5 grid grid-cols-2 gap-2 md:hidden">
          <a
            href={phoneHref}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white text-xs font-semibold text-fb-ink shadow-sm ring-1 ring-fb-line"
          >
            <span aria-hidden>☎</span> Call
          </a>
          <a
            href={mailHref}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white text-xs font-semibold text-fb-ink shadow-sm ring-1 ring-fb-line"
          >
            <span aria-hidden>✉</span> Email
          </a>
        </div>

        {/* Mobile accordion */}
        <div className="mt-5 divide-y divide-fb-line rounded-2xl border border-fb-line bg-white/70 md:hidden">
          {sections.map((section) => {
            const open = openId === section.id;
            return (
              <div key={section.id}>
                <button
                  type="button"
                  onClick={() => toggle(section.id)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left"
                >
                  <span className="text-[11px] font-bold tracking-[0.16em] text-fb-ink uppercase">
                    {section.title}
                  </span>
                  <span className="text-fb-mute">
                    <Chevron open={open} />
                  </span>
                </button>
                {open ? (
                  <ul className="grid grid-cols-2 gap-x-3 gap-y-1 px-4 pb-3.5">
                    {section.links.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="block rounded-lg px-1 py-2 text-sm text-fb-mute transition hover:bg-fb-pink-wash hover:text-fb-pink"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}

          <div>
            <button
              type="button"
              onClick={() => toggle("contact")}
              aria-expanded={openId === "contact"}
              className="flex w-full items-center justify-between px-4 py-3.5 text-left"
            >
              <span className="text-[11px] font-bold tracking-[0.16em] text-fb-ink uppercase">
                Contact Us
              </span>
              <span className="text-fb-mute">
                <Chevron open={openId === "contact"} />
              </span>
            </button>
            {openId === "contact" ? (
              <ul className="space-y-1 px-4 pb-3.5 text-sm text-fb-mute">
                <li>
                  <a
                    href={mailHref}
                    className="block break-all rounded-lg px-1 py-2 transition hover:bg-fb-pink-wash hover:text-fb-pink"
                  >
                    {settings.email}
                  </a>
                </li>
                <li>
                  <a
                    href={phoneHref}
                    className="block rounded-lg px-1 py-2 transition hover:bg-fb-pink-wash hover:text-fb-pink"
                  >
                    {settings.phone}
                  </a>
                </li>
                {socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-lg px-1 py-2 transition hover:bg-fb-pink-wash hover:text-fb-pink"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li className="px-1 py-2">Mon – Sat, 10am – 6pm</li>
              </ul>
            ) : null}
          </div>
        </div>

        {/* Desktop / tablet columns */}
        <div className="mt-10 hidden gap-8 md:grid md:grid-cols-4">
          {sections.map((section) => (
            <div key={section.id}>
              <h3 className="text-xs font-bold tracking-[0.16em] text-fb-ink uppercase">
                {section.title}
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-fb-mute">
                {section.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 transition hover:text-fb-pink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-xs font-bold tracking-[0.16em] text-fb-ink uppercase">
              Contact Us
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-fb-mute">
              <li>
                <a
                  href={mailHref}
                  className="break-all transition hover:text-fb-pink"
                >
                  {settings.email}
                </a>
              </li>
              <li>
                <a
                  href={phoneHref}
                  className="transition hover:text-fb-pink"
                >
                  {settings.phone}
                </a>
              </li>
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-fb-pink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>Mon – Sat, 10am – 6pm</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-fb-footer-dark px-4 py-3.5 text-center text-[10px] leading-relaxed text-white/70 sm:px-6 sm:py-4 sm:text-xs lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1.5 sm:flex-row sm:gap-3">
          <p>{settings.footer || `© ${new Date().getFullYear()} FemaleBazaar. All rights reserved.`}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 tracking-wide">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <span className="text-white/30">·</span>
            <Link href="/returns" className="hover:text-white">
              Returns
            </Link>
            <span className="text-white/30">·</span>
            <Link href="/shipping" className="hover:text-white">
              Shipping
            </Link>
            <span className="text-white/30">·</span>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
