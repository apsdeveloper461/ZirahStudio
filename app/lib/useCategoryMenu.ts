"use client";

import { useEffect, useState } from "react";
import { toMenuTree, type ApiCategory, type CategoryMenuItem } from "./categories";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:4000";

export function useCategoryMenu() {
  const [items, setItems] = useState<CategoryMenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        const res = await fetch(`${API_URL}/api/categories?status=Active`);
        const body = (await res.json()) as { items?: ApiCategory[] };
        if (alive) setItems(toMenuTree(body.items ?? []));
      } catch {
        if (alive) setItems([]);
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, []);

  return { items, loading };
}
