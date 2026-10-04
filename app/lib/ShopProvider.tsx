"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "../data/products";
import {
  cartKey,
  createShopOrder,
  defaultPublicSettings,
  fetchMe,
  fetchRemoteCart,
  fetchRemoteWish,
  fetchStoreSettings,
  loginCustomer,
  mergeCart,
  mergeWish,
  readLocalCart,
  readLocalWish,
  readToken,
  registerCustomer,
  saveRemoteCart,
  saveRemoteWish,
  writeLocalCart,
  writeLocalWish,
  writeToken,
  type PublicStoreSettings,
  type ShopCartItem,
  type ShopCustomer,
  type ShopWishItem,
} from "./shop";
import { trackAddToCart } from "./meta-pixel";
import { BRAND_NAME, BRAND_TAGLINE, BRAND_META_DESCRIPTION } from "./brand";

type ShopContextValue = {
  ready: boolean
  customer: ShopCustomer | null
  settings: PublicStoreSettings
  cart: ShopCartItem[]
  wishlist: ShopWishItem[]
  cartCount: number
  wishCount: number
  toast: string
  addToCart: (product: Product, options?: { qty?: number; size?: string; color?: string }) => void
  toggleCart: (product: Product, options?: { qty?: number; size?: string; color?: string }) => void
  buyNowItem: (product: Product, options?: { qty?: number; size?: string; color?: string }) => ShopCartItem
  updateQty: (item: ShopCartItem, qty: number) => void
  removeFromCart: (item: ShopCartItem) => void
  clearCart: () => void
  toggleWish: (product: Product) => void
  isWished: (productId: string) => boolean
  isInCart: (productId: string) => boolean
  login: (email: string, password: string) => Promise<void>
  register: (payload: { name: string; email: string; phone: string; password: string }) => Promise<void>
  logout: () => void
  placeOrder: (payload: {
    name: string
    email: string
    phone: string
    address: string
    city: string
    note?: string
    paymentMethod: "COD" | "Bank Transfer"
    payerName?: string
    transactionId?: string
    screenshotUrl?: string
    couponCode?: string
    transferredAmount?: number
  }) => Promise<{
    orderNumber: string
    accountCreated: boolean
    email: string
    passwordHint: string
    total: number
    items: { productId: string; slug?: string; qty: number }[]
  }>
}

const ShopContext = createContext<ShopContextValue | null>(null);

function productId(product: Product) {
  return product.uuid || product.id;
}

function toCartItem(
  product: Product,
  options?: { qty?: number; size?: string; color?: string },
): ShopCartItem {
  return {
    productId: productId(product),
    slug: product.id,
    name: product.name,
    image: product.image,
    price: product.salePrice || product.price,
    qty: Math.max(1, options?.qty || 1),
    size: options?.size || "",
    color: options?.color || "",
    packQty: product.packQty,
    packDisplay: product.packDisplay,
  };
}

function toWishItem(product: Product): ShopWishItem {
  return {
    productId: productId(product),
    slug: product.id,
    name: product.name,
    image: product.image,
    price: product.salePrice || product.price,
  };
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [customer, setCustomer] = useState<ShopCustomer | null>(null);
  const [settings, setSettings] = useState<PublicStoreSettings>(defaultPublicSettings);
  const [cart, setCart] = useState<ShopCartItem[]>([]);
  const [wishlist, setWishlist] = useState<ShopWishItem[]>([]);
  const [toast, setToast] = useState("");

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    let cancelled = false;

    async function boot() {
      const localCart = readLocalCart();
      const localWish = readLocalWish();
      const savedToken = readToken();
      setCart(localCart);
      setWishlist(localWish);
      setToken(savedToken);

      try {
        const store = await fetchStoreSettings();
        if (!cancelled) {
          const item = store.item
          setSettings({
            ...defaultPublicSettings,
            ...item,
            siteName: BRAND_NAME,
            tagline: BRAND_TAGLINE,
            footer: `© ${new Date().getFullYear()} ${BRAND_NAME}. All rights reserved.`,
            metaTitle: `${BRAND_NAME} | Activewear & Lifestyle Clothing`,
            metaDesc: BRAND_META_DESCRIPTION,
            defaultShip: Number(item.defaultShip ?? defaultPublicSettings.defaultShip),
            freeShipMin: Number(item.freeShipMin ?? defaultPublicSettings.freeShipMin),
            facebook: item.facebook || defaultPublicSettings.facebook,
            instagram: item.instagram || defaultPublicSettings.instagram,
          });
        }
      } catch {
        // keep defaults if settings API is down
      }

      if (savedToken) {
        try {
          const me = await fetchMe(savedToken);
          if (cancelled) return;
          setCustomer(me.customer);
          const [remoteCart, remoteWish] = await Promise.all([
            fetchRemoteCart(savedToken),
            fetchRemoteWish(savedToken),
          ]);
          const nextCart = mergeCart(localCart, remoteCart.items || [], "max");
          const nextWish = mergeWish(localWish, remoteWish.items || []);
          setCart(nextCart);
          setWishlist(nextWish);
          writeLocalCart(nextCart);
          writeLocalWish(nextWish);
          await Promise.all([
            saveRemoteCart(savedToken, nextCart),
            saveRemoteWish(savedToken, nextWish),
          ]);
        } catch {
          writeToken(null);
          if (!cancelled) {
            setToken(null);
            setCustomer(null);
          }
        }
      }

      if (!cancelled) setReady(true);
    }

    boot();
    return () => {
      cancelled = true;
    };
  }, []);

  const persistCart = useCallback(
    async (items: ShopCartItem[], nextToken = token) => {
      setCart(items);
      writeLocalCart(items);
      if (nextToken) {
        try {
          await saveRemoteCart(nextToken, items);
        } catch {
          // keep local copy if sync fails
        }
      }
    },
    [token],
  );

  const persistWish = useCallback(
    async (items: ShopWishItem[], nextToken = token) => {
      setWishlist(items);
      writeLocalWish(items);
      if (nextToken) {
        try {
          await saveRemoteWish(nextToken, items);
        } catch {
          // keep local copy if sync fails
        }
      }
    },
    [token],
  );

  const addToCart = useCallback(
    (product: Product, options?: { qty?: number; size?: string; color?: string }) => {
      const incoming = toCartItem(product, options);
      if (cart.some((item) => item.productId === incoming.productId)) {
        showToast("Already in cart");
        return;
      }
      void persistCart([...cart, incoming]);
      showToast("Added to cart");
      trackAddToCart(incoming);
    },
    [cart, persistCart, showToast],
  );

  const toggleCart = useCallback(
    (product: Product, options?: { qty?: number; size?: string; color?: string }) => {
      const incoming = toCartItem(product, options);
      if (cart.some((item) => item.productId === incoming.productId)) {
        void persistCart(cart.filter((item) => item.productId !== incoming.productId));
        showToast("Removed from cart");
        return;
      }
      void persistCart([...cart, incoming]);
      showToast("Added to cart");
      trackAddToCart(incoming);
    },
    [cart, persistCart, showToast],
  );

  const buyNowItem = useCallback(
    (product: Product, options?: { qty?: number; size?: string; color?: string }) => {
      const incoming = toCartItem(product, options);
      const existing = cart.find((item) => item.productId === incoming.productId);
      if (existing) return existing;
      void persistCart([...cart, incoming]);
      trackAddToCart(incoming);
      return incoming;
    },
    [cart, persistCart],
  );

  const updateQty = useCallback(
    (item: ShopCartItem, qty: number) => {
      const nextQty = Math.max(1, qty);
      void persistCart(
        cart.map((row) => (cartKey(row) === cartKey(item) ? { ...row, qty: nextQty } : row)),
      );
    },
    [cart, persistCart],
  );

  const removeFromCart = useCallback(
    (item: ShopCartItem) => {
      void persistCart(cart.filter((row) => cartKey(row) !== cartKey(item)));
    },
    [cart, persistCart],
  );

  const clearCart = useCallback(() => {
    void persistCart([]);
  }, [persistCart]);

  const toggleWish = useCallback(
    (product: Product) => {
      const id = productId(product);
      const exists = wishlist.some((item) => item.productId === id);
      const next = exists
        ? wishlist.filter((item) => item.productId !== id)
        : [...wishlist, toWishItem(product)];
      void persistWish(next);
      showToast(exists ? "Removed from favorites" : "Added to favorites");
    },
    [persistWish, showToast, wishlist],
  );

  const isWished = useCallback(
    (id: string) => wishlist.some((item) => item.productId === id),
    [wishlist],
  );

  const isInCart = useCallback(
    (id: string) => cart.some((item) => item.productId === id),
    [cart],
  );

  const afterAuth = useCallback(
    async (nextToken: string, nextCustomer: ShopCustomer) => {
      writeToken(nextToken);
      setToken(nextToken);
      setCustomer(nextCustomer);
      const localCart = readLocalCart();
      const localWish = readLocalWish();
      const [remoteCart, remoteWish] = await Promise.all([
        fetchRemoteCart(nextToken),
        fetchRemoteWish(nextToken),
      ]);
      const nextCart = mergeCart(localCart, remoteCart.items || [], "sum");
      const nextWish = mergeWish(localWish, remoteWish.items || []);
      await persistCart(nextCart, nextToken);
      await persistWish(nextWish, nextToken);
    },
    [persistCart, persistWish],
  );

  const login = useCallback(
    async (email: string, password: string) => {
      const result = await loginCustomer(email, password);
      await afterAuth(result.token, result.customer);
      showToast("Welcome back");
    },
    [afterAuth, showToast],
  );

  const register = useCallback(
    async (payload: { name: string; email: string; phone: string; password: string }) => {
      const result = await registerCustomer(payload);
      await afterAuth(result.token, result.customer);
      showToast("Account created");
    },
    [afterAuth, showToast],
  );

  const logout = useCallback(() => {
    writeToken(null);
    setToken(null);
    setCustomer(null);
    showToast("Logged out");
  }, [showToast]);

  const placeOrder = useCallback(
    async (payload: {
      name: string
      email: string
      phone: string
      address: string
      city: string
      note?: string
      paymentMethod: "COD" | "Bank Transfer"
      payerName?: string
      transactionId?: string
      screenshotUrl?: string
      couponCode?: string
      transferredAmount?: number
    }) => {
      if (!cart.length) throw new Error("Your cart is empty");
      const result = await createShopOrder({ ...payload, items: cart }, token);
      await persistCart([]);
      return {
        orderNumber: result.item.orderNumber,
        accountCreated: result.accountCreated,
        email: result.email,
        passwordHint: result.passwordHint,
        total: Number(result.item.total || 0),
        items: (result.item.items || []).map((item) => ({
          productId: item.productId,
          slug: item.slug,
          qty: item.qty,
        })),
      };
    },
    [cart, persistCart, token],
  );

  const value = useMemo<ShopContextValue>(
    () => ({
      ready,
      customer,
      settings,
      cart,
      wishlist,
      cartCount: cart.reduce((sum, item) => sum + item.qty, 0),
      wishCount: wishlist.length,
      toast,
      addToCart,
      toggleCart,
      buyNowItem,
      updateQty,
      removeFromCart,
      clearCart,
      toggleWish,
      isWished,
      isInCart,
      login,
      register,
      logout,
      placeOrder,
    }),
    [
      addToCart,
      toggleCart,
      buyNowItem,
      cart,
      clearCart,
      customer,
      settings,
      isWished,
      isInCart,
      login,
      logout,
      placeOrder,
      ready,
      register,
      removeFromCart,
      toast,
      toggleWish,
      updateQty,
      wishlist,
    ],
  );

  const closed = ready && (settings.maintenance || !settings.live);

  return (
    <ShopContext.Provider value={value}>
      {closed ? (
        <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-medium text-fb-ink">
            {BRAND_NAME}
          </h1>
          <p className="mt-3 max-w-md text-sm text-fb-mute">{settings.maintenanceMsg}</p>
        </main>
      ) : (
        children
      )}
      {toast ? (
        <div className="fixed bottom-24 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-fb-ink px-4 py-2 text-xs font-semibold text-white shadow-lg lg:bottom-8">
          {toast}
        </div>
      ) : null}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const value = useContext(ShopContext);
  if (!value) throw new Error("useShop must be used inside ShopProvider");
  return value;
}
