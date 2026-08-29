const CURRENCY = "PKR";
const PURCHASE_KEY = "fb-meta-purchase";
const CHECKOUT_KEY = "fb-meta-initiate-checkout";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
  }
}

const recent = new Map<string, number>();

function recentlyFired(key: string, windowMs = 1500) {
  const now = Date.now();
  const prev = recent.get(key) || 0;
  if (now - prev < windowMs) return true;
  recent.set(key, now);
  return false;
}

function fbqTrack(
  event: string,
  params?: Record<string, unknown>,
  options?: { eventID?: string },
) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  if (options?.eventID) {
    window.fbq("track", event, params, { eventID: options.eventID });
    return;
  }
  window.fbq("track", event, params);
}

export function catalogId(item: {
  id?: string;
  slug?: string;
  productId?: string;
  uuid?: string;
}) {
  return String(item.slug || item.id || item.productId || item.uuid || "").trim();
}

export function trackViewContent(product: {
  id?: string;
  slug?: string;
  uuid?: string;
  name: string;
  price: number;
  salePrice?: number;
}) {
  const id = catalogId(product);
  if (!id || recentlyFired(`ViewContent:${id}`)) return;
  const value = Number(product.salePrice || product.price || 0);
  fbqTrack("ViewContent", {
    content_ids: [id],
    content_name: product.name,
    content_type: "product",
    value,
    currency: CURRENCY,
  });
}

export function trackAddToCart(product: {
  id?: string;
  slug?: string;
  productId?: string;
  uuid?: string;
  name: string;
  price: number;
  qty?: number;
}) {
  const id = catalogId(product);
  if (!id) return;
  const qty = Math.max(1, product.qty || 1);
  fbqTrack("AddToCart", {
    content_ids: [id],
    content_name: product.name,
    content_type: "product",
    value: Number(product.price || 0) * qty,
    currency: CURRENCY,
  });
}

export function trackInitiateCheckout(
  cart: {
    id?: string;
    slug?: string;
    productId?: string;
    price: number;
    qty: number;
  }[],
  extras?: { value?: number },
) {
  if (!cart.length || typeof window === "undefined") return;
  const content_ids = cart.map(catalogId).filter(Boolean);
  if (!content_ids.length) return;

  const signature = content_ids.slice().sort().join(",");
  try {
    if (window.sessionStorage.getItem(CHECKOUT_KEY) === signature) return;
    window.sessionStorage.setItem(CHECKOUT_KEY, signature);
  } catch {
    if (recentlyFired(`InitiateCheckout:${signature}`, 4000)) return;
  }

  const num_items = cart.reduce((sum, item) => sum + Math.max(1, item.qty || 1), 0);
  const fallbackValue = cart.reduce(
    (sum, item) => sum + Number(item.price || 0) * Math.max(1, item.qty || 1),
    0,
  );
  fbqTrack("InitiateCheckout", {
    content_ids,
    content_type: "product",
    value: Number(extras?.value ?? fallbackValue),
    currency: CURRENCY,
    num_items,
  });
}

export function trackPurchase(order: {
  orderId: string;
  contentIds: string[];
  value: number;
  numItems: number;
}) {
  const orderId = String(order.orderId || "").trim();
  if (!orderId || typeof window === "undefined") return;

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

  fbqTrack(
    "Purchase",
    {
      content_ids: order.contentIds.filter(Boolean),
      content_type: "product",
      value: Number(order.value || 0),
      currency: CURRENCY,
      num_items: Math.max(1, order.numItems || 0),
    },
    { eventID: orderId },
  );
}
