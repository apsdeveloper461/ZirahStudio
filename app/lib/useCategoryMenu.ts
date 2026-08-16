"use client";

import { useEffect, useState } from "react";
import { toMenuTree, type ApiCategory, type CategoryMenuItem } from "./categories";
import { getApiUrl } from "./api-url";

export function useCategoryMenu() {
  const [items, setItems] = useState<CategoryMenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        const res = await fetch(`${getApiUrl()}/api/categories?status=Active`);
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
