"use client";

import Link from "next/link";
import { useState } from "react";
import { categoryHref } from "../lib/categories";
import { useCategoryMenu } from "../lib/useCategoryMenu";

export default function MobileCategoriesMenu() {
  const { items: categoryMenu } = useCategoryMenu();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="text-[11px] font-semibold text-zirah-charcoal"
      >
        Categories {open ? "▴" : "▾"}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-50 border-b border-zirah-stone-light bg-white px-4 py-3 shadow-lg">
          <div className="max-h-[70vh] space-y-2 overflow-y-auto">
            <Link
              href="/categories"
              onClick={() => setOpen(false)}
              className="mb-2 block rounded-xl bg-zirah-black px-3 py-2.5 text-center text-sm font-semibold text-white"
            >
              View Categories Page
            </Link>
            {categoryMenu.map((category) => {
              const expanded = active === category.slug;
              return (
                <div
                  key={category.slug}
                  className="rounded-xl border border-zirah-stone-light bg-zirah-stone-light/40"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActive(expanded ? null : category.slug)
                    }
                    className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-semibold text-zirah-ink"
                  >
                    {category.name}
                    <span className="text-zirah-black">{expanded ? "−" : "+"}</span>
                  </button>
                  {expanded && (
                    <ul className="space-y-1 border-t border-zirah-stone-light px-3 py-2">
                      <li>
                        <Link
                          href={categoryHref(category.slug)}
                          onClick={() => setOpen(false)}
                          className="block py-1.5 text-xs font-semibold text-zirah-black"
                        >
                          All {category.name}
                        </Link>
                      </li>
                      {category.subs.map((sub) => (
                        <li key={sub.slug}>
                          <Link
                            href={categoryHref(category.slug, sub.slug)}
                            onClick={() => setOpen(false)}
                            className="block py-1.5 text-xs text-zirah-charcoal"
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
