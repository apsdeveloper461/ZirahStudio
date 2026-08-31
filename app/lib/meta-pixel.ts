export const META_PIXEL_IDS = ["4549372521949307", "1732777471325468"] as const;

const CURRENCY = "PKR";
const PURCHASE_KEY = "fb-meta-purchase";
const CHECKOUT_KEY = "fb-meta-initiate-checkout";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
  }
}

export type MetaContent = {
  id: string;
  quantity: number;
};

export type MetaEventParams = {
  content_ids?: string[];
  content_type?: "product";
  contents?: MetaContent[];
  content_name?: string;
  value?: number;
  currency?: string;
  num_items?: number;
};

type CatalogItem = {
  id?: string;
  slug?: string;
  productId?: string;
  uuid?: string;
  name?: string;
};

const recent = new Map<string, number>();

function recentlyFired(key: string, windowMs = 1500) {
  const now = Date.now();
  const prev = recent.get(key) || 0;
  if (now - prev < windowMs) return true;
  recent.set(key, now);
  return false;
}

export function catalogId(item: CatalogItem) {
  return String(item.slug || item.id || item.productId || item.uuid || "").trim();
}

export function toMetaContents(
  items: (CatalogItem & { qty?: number; quantity?: number })[],
): MetaContent[] {
  return items
    .map((item) => ({
      id: catalogId(item),
      quantity: Math.max(1, Number(item.qty || item.quantity || 1)),
    }))
    .filter((item) => item.id);
}

export function trackMetaEvent(
  eventName: string,
  params?: MetaEventParams,
  options?: { eventID?: string },
) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  const payload = params ? { ...params, currency: params.currency || CURRENCY } : undefined;
  if (options?.eventID) {
    window.fbq("track", eventName, payload, { eventID: options.eventID });
    return;
  }
  window.fbq("track", eventName, payload);
}

export function trackViewContent(product: CatalogItem & { price: number; salePrice?: number }) {
  const id = catalogId(product);
  if (!id || recentlyFired(`ViewContent:${id}`)) return;
  const value = Number(product.salePrice || product.price || 0);
  trackMetaEvent("ViewContent", {
    content_ids: [id],
    content_type: "product",
    value,
    currency: CURRENCY,
  });
}

export function trackAddToCart(
  product: CatalogItem & { price: number; qty?: number },
) {
  const id = catalogId(product);
  if (!id) return;
  const quantity = Math.max(1, Number(product.qty || 1));
  const value = Number(product.price || 0) * quantity;
  trackMetaEvent("AddToCart", {
    content_ids: [id],
    content_type: "product",
    contents: [{ id, quantity }],
    value,
    currency: CURRENCY,
  });
}

export function trackInitiateCheckout(
  cart: (CatalogItem & { price: number; qty: number })[],
  extras?: { value?: number },
) {
  if (!cart.length || typeof window === "undefined") return;
  const contents = toMetaContents(cart);
  const content_ids = contents.map((item) => item.id);
  if (!content_ids.length) return;

  const signature = content_ids.slice().sort().join(",");
  try {
    if (window.sessionStorage.getItem(CHECKOUT_KEY) === signature) return;
    window.sessionStorage.setItem(CHECKOUT_KEY, signature);
  } catch {
    if (recentlyFired(`InitiateCheckout:${signature}`, 4000)) return;
  }

  const num_items = contents.reduce((sum, item) => sum + item.quantity, 0);
  const fallbackValue = cart.reduce(
    (sum, item) => sum + Number(item.price || 0) * Math.max(1, item.qty || 1),
    0,
  );
  trackMetaEvent("InitiateCheckout", {
    content_ids,
    content_type: "product",
    contents,
    value: Number(extras?.value ?? fallbackValue),
    num_items,
    currency: CURRENCY,
  });
}

export function trackPurchase(order: {
  orderId: string;
  contents: MetaContent[];
  value: number;
}) {
  const orderId = String(order.orderId || "").trim();
  if (!orderId || typeof window === "undefined") return;

  const contents = order.contents
    .map((item) => ({
      id: String(item.id || ""),
      quantity: Math.max(1, Number(item.quantity || 1)),
    }))
    .filter((item) => item.id);
  if (!contents.length) return;

  const storageKey = `${PURCHASE_KEY}:${orderId}`;
  try {
    if (window.localStorage.getItem(storageKey)) return;
    window.localStorage.setItem(storageKey, "1");
  } catch {
    if (recentlyFired(`Purchase:${orderId}`, 60_000)) return;
  }

  try {
    window.sessionStorage.removeItem(CHECKOUT_KEY);
  } catch {
    // ignore
  }

  trackMetaEvent(
    "Purchase",
    {
      content_ids: contents.map((item) => item.id),
      content_type: "product",
      contents,
      value: Number(order.value || 0),
      currency: CURRENCY,
    },
    { eventID: orderId },
  );
}
