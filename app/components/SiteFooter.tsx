"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { shopFilters } from "../data/shopFilters";
import { categoryHref } from "../lib/categories";
import { phoneTelHref, STORE_WHATSAPP, whatsappHref } from "../lib/shop";
import { useCategoryMenu } from "../lib/useCategoryMenu";
import { useShop } from "../lib/ShopProvider";
import { BRAND_NAME, BRAND_TAGLINE } from "../lib/brand";

type FooterLink = { href: string; label: string };

const care: FooterLink[] = [
  { href: "/shipping", label: "Shipping Info" },
  { href: "/returns", label: "Returns" },
  { href: "/contact", label: "Contact Us" },
];

const company: FooterLink[] = [
  { href: "/about", label: "About Us" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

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

function IconPhone() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 3.5h3.2l1.3 3.1-1.7 1.2a12.5 12.5 0 006.4 6.4l1.2-1.7 3.1 1.3V17c0 1.1-.9 2-2 2C9.6 19 5 14.4 5 8.5c0-1.1.9-2 2-2z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconMail() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.5 7.5L12 13l7.5-5.5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.3C12.3 3 11 4.5 11 6.7v1.8H9v2.8h2V21h3.5v-9.7h2.4l.4-2.8h-2.8z" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="4" y="4" width="16" height="16" rx="4.5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="16.6" cy="7.4" r="1" fill="currentColor" />
    </svg>
  );
}

function IconTikTok() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M14.2 4c.5 2.6 2.2 4.3 4.8 4.6v2.7c-1.6.1-3.1-.4-4.5-1.4v6.4c0 3.3-2.6 5.7-6.1 5.7S2.3 19.6 2.3 16.3c0-3.2 2.5-5.6 5.9-5.7v2.8c-1.6.1-2.9 1.4-2.9 2.9 0 1.6 1.3 2.9 3 2.9s3-1.3 3-2.9V4h2.9z" />
    </svg>
  );
}

function socialIcon(label: string) {
  if (label === "Facebook") return <IconFacebook />;
  if (label === "Instagram") return <IconInstagram />;
  if (label === "TikTok") return <IconTikTok />;
  return null;
}

export default function SiteFooter() {
  const [openId, setOpenId] = useState<string | null>("shop");
  const { settings } = useShop();
  const { items: categoryMenu } = useCategoryMenu();
  const shopLinks = useMemo<FooterLink[]>(() => {
    const seen = new Set<string>();
    const links: FooterLink[] = [
      { href: "/collections", label: "All Products" },
      ...shopFilters
        .filter((item) => item.slug !== "all")
        .map((item) => ({ href: item.href, label: item.name })),
      { href: "/categories", label: "All Categories" },
      ...categoryMenu.map((item) => ({
        href: categoryHref(item.slug),
        label: item.name,
      })),
    ];
    return links.filter((item) => {
      const key = item.href;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [categoryMenu]);
  const sections = [
    { id: "shop", title: "Shop", links: shopLinks },
    { id: "care", title: "Customer Care", links: care },
    { id: "company", title: "Company", links: company },
  ];
  const phoneHref = phoneTelHref(settings.phone);
  const mailHref = `mailto:${settings.email}`;
  const waHref = whatsappHref(
    STORE_WHATSAPP,
    "Hi ZIRAH STUDIO, I have a question.",
  );
  const waLabel = "0300 0606375";
  const socials = [
    {
      href:
        settings.facebook ||
        "https://www.facebook.com/profile.php?id=61593338739253",
      label: "Facebook",
    },
    {
      href: settings.instagram || "https://www.instagram.com/zirahstudio/",
      label: "Instagram",
    },
    { href: settings.tiktok, label: "TikTok" },
  ].filter((item) => item.href);

  function toggle(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <footer className="mt-auto bg-[#FAFAFA] border-t border-zirah-stone-light">
      <div className="mx-auto max-w-7xl px-4 pt-7 pb-5 sm:px-6 sm:pt-12 sm:pb-10 lg:px-8 lg:py-14">
        {/* Brand */}
        <div className="text-center md:text-left">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 md:justify-start"
          >
            <span className="text-left text-sm font-bold leading-none tracking-[0.12em] text-zirah-ink sm:text-base">
              <span className="block">ZIRAH</span>
              <span className="mt-1 block text-[9px] font-medium tracking-[0.28em] text-zirah-graphite sm:text-[10px]">
                STUDIO
              </span>
            </span>
          </Link>
          <p className="mx-auto mt-2.5 max-w-xs text-xs leading-relaxed text-zirah-graphite sm:mt-3 sm:max-w-md sm:text-sm md:mx-0">
            {BRAND_TAGLINE}
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="mx-auto mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366]/15 px-3 py-1.5 text-sm font-semibold text-[#128C7E] transition hover:bg-[#25D366]/25 md:mx-0"
          >
            <span className="text-[#25D366]">
              <IconWhatsApp />
            </span>
            WhatsApp {waLabel}
          </a>
        </div>

        {/* Mobile quick actions */}
        <div className="mt-5 grid grid-cols-3 gap-2 md:hidden">
          <a
            href={phoneHref}
            className="inline-flex h-11 items-center justify-center gap-1 rounded-xl bg-white px-1 text-[11px] font-semibold text-zirah-ink shadow-sm ring-1 ring-zirah-stone-light"
          >
            <span className="text-zirah-ink">
              <IconPhone />
            </span>
            Call
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center gap-1 rounded-xl bg-[#25D366] px-1 text-[11px] font-semibold text-white shadow-sm"
          >
            <IconWhatsApp />
            Chat
          </a>
          <a
            href={mailHref}
            className="inline-flex h-11 items-center justify-center gap-1 rounded-xl bg-white px-1 text-[11px] font-semibold text-zirah-ink shadow-sm ring-1 ring-zirah-stone-light"
          >
            <span className="text-zirah-ink">
              <IconMail />
            </span>
            Email
          </a>
        </div>

        {/* Mobile accordion */}
        <div className="mt-5 divide-y divide-zirah-stone-light rounded-2xl border border-zirah-stone-light bg-white/70 md:hidden">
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
                  <span className="text-[11px] font-bold tracking-[0.16em] text-zirah-ink uppercase">
                    {section.title}
                  </span>
                  <span className="text-zirah-graphite">
                    <Chevron open={open} />
                  </span>
                </button>
                {open ? (
                  <ul className="grid grid-cols-2 gap-x-3 gap-y-1 px-4 pb-3.5">
                    {section.links.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="block rounded-lg px-1 py-2 text-sm text-zirah-graphite transition hover:bg-zirah-stone-light hover:text-zirah-black"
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
              <span className="text-[11px] font-bold tracking-[0.16em] text-zirah-ink uppercase">
                Contact Us
              </span>
              <span className="text-zirah-graphite">
                <Chevron open={openId === "contact"} />
              </span>
            </button>
            {openId === "contact" ? (
              <ul className="space-y-1 px-4 pb-3.5 text-sm text-zirah-graphite">
                <li>
                  <a
                    href={mailHref}
                    className="flex items-center gap-2 rounded-lg px-1 py-2 transition hover:bg-zirah-stone-light hover:text-zirah-black"
                  >
                    <IconMail />
                    {settings.email}
                  </a>
                </li>
                <li>
                  <a
                    href={phoneHref}
                    className="flex items-center gap-2 rounded-lg px-1 py-2 transition hover:bg-zirah-stone-light hover:text-zirah-black"
                  >
                    <IconPhone />
                    {settings.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-lg px-1 py-2 font-semibold text-[#128C7E] transition hover:bg-zirah-stone-light"
                  >
                    <span className="text-[#25D366]">
                      <IconWhatsApp />
                    </span>
                    {waLabel}
                  </a>
                </li>
                {socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-lg px-1 py-2 transition hover:bg-zirah-stone-light hover:text-zirah-black"
                    >
                      {socialIcon(item.label)}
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
              <h3 className="text-xs font-bold tracking-[0.16em] text-zirah-ink uppercase">
                {section.title}
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-zirah-graphite">
                {section.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 transition hover:text-zirah-black"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-xs font-bold tracking-[0.16em] text-zirah-ink uppercase">
              Contact Us
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zirah-graphite">
              <li>
                <a
                  href={mailHref}
                  className="inline-flex items-center gap-2 break-all transition hover:text-zirah-black"
                >
                  <IconMail />
                  {settings.email}
                </a>
              </li>
              <li>
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-2 transition hover:text-zirah-black"
                >
                  <IconPhone />
                  {settings.phone}
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-[#128C7E] transition hover:text-[#25D366]"
                >
                  <span className="text-[#25D366]">
                    <IconWhatsApp />
                  </span>
                  {waLabel}
                </a>
              </li>
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition hover:text-zirah-black"
                  >
                    {socialIcon(item.label)}
                    {item.label}
                  </a>
                </li>
              ))}
              <li>Mon – Sat, 10am – 6pm</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-zirah-black px-4 py-3.5 text-center text-[10px] leading-relaxed text-white/70 sm:px-6 sm:py-4 sm:text-xs lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1.5 sm:flex-row sm:gap-3">
          <p>© {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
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
