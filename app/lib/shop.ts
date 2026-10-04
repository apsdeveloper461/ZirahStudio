import { getApiUrl } from './api-url'
import { BRAND_META_DESCRIPTION, BRAND_NAME, BRAND_TAGLINE } from './brand'

const API_URL = getApiUrl()

const TOKEN_KEY = 'fb-token'
const CART_KEY = 'fb-cart'
const WISH_KEY = 'fb-wishlist'

export type ShopCartItem = {
  productId: string
  slug: string
  name: string
  image: string
  price: number
  qty: number
  size: string
  color: string
  packQty?: number
  packDisplay?: 'unit' | 'pack'
}

export type ShopWishItem = {
  productId: string
  slug: string
  name: string
  image: string
  price: number
}

export type ShopCustomer = {
  id: string
  name: string
  email: string
  phone: string
  isGuest: boolean
}

export type PaymentSettings = {
  codEnabled: boolean
  bankEnabled: boolean
  bankName: string
  bankAccountNumber: string
  bankAccountHolder: string
  bankDiscount: number
}

export type PublicStoreSettings = PaymentSettings & {
  siteName: string
  tagline: string
  email: string
  phone: string
  currency: string
  live: boolean
  maintenance: boolean
  maintenanceMsg: string
  allowRegister: boolean
  guestCheckout: boolean
  productReviews: boolean
  footer: string
  trackingId: string
  storeCity: string
  storeProvince: string
  storeCountry: string
  defaultShip: number
  freeShipMin: number
  taxOn: boolean
  taxRate: number
  facebook: string
  instagram: string
  tiktok: string
  metaTitle: string
  metaDesc: string
}

export const defaultPublicSettings: PublicStoreSettings = {
  siteName: BRAND_NAME,
  tagline: BRAND_TAGLINE,
  email: 'femalebazaar06@gmail.com',
  phone: '0300-0000000',
  currency: 'PKR',
  live: true,
  maintenance: false,
  maintenanceMsg: 'We will be back soon. Thank you for your patience.',
  allowRegister: true,
  guestCheckout: true,
  productReviews: true,
  footer: `© ${new Date().getFullYear()} ${BRAND_NAME}. All rights reserved.`,
  trackingId: '',
  storeCity: '',
  storeProvince: 'Punjab',
  storeCountry: 'Pakistan',
  codEnabled: true,
  bankEnabled: true,
  bankName: '',
  bankAccountNumber: '',
  bankAccountHolder: '',
  bankDiscount: 150,
  defaultShip: 250,
  freeShipMin: 5000,
  taxOn: false,
  taxRate: 0,
  facebook: 'https://www.facebook.com/profile.php?id=61593338739253',
  instagram: 'https://www.instagram.com/femalebazaar06/',
  tiktok: '',
  metaTitle: `${BRAND_NAME} | Activewear & Lifestyle Clothing`,
  metaDesc: BRAND_META_DESCRIPTION,
}

export function shippingAmount(
  subtotal: number,
  settings: PublicStoreSettings,
  freeShipping = false,
) {
  if (freeShipping || subtotal >= Number(settings.freeShipMin || 0) || subtotal === 0) return 0
  return Number(settings.defaultShip || 0)
}

export function taxAmount(subtotal: number, settings: PublicStoreSettings) {
  if (!settings.taxOn) return 0
  return Math.round((subtotal * settings.taxRate) / 100)
}

export function phoneTelHref(phone: string) {
  const digits = phone.replace(/\D/g, '')
  if (!digits) return 'tel:'
  if (digits.startsWith('92')) return `tel:+${digits}`
  if (digits.startsWith('0')) return `tel:+92${digits.slice(1)}`
  return `tel:${digits}`
}

export const STORE_WHATSAPP = '03000606375'

export function whatsappHref(phone = STORE_WHATSAPP, message?: string) {
  let digits = phone.replace(/\D/g, '')
  if (digits.startsWith('0')) digits = `92${digits.slice(1)}`
  else if (!digits.startsWith('92')) digits = `92${digits}`
  const text = message
    ? `?text=${encodeURIComponent(message)}`
    : ''
  return `https://wa.me/${digits}${text}`
}

export type ShopOrder = {
  id: string
  orderNumber: string
  paymentMethod: string
  paymentStatus: string
  total: number
  items?: {
    productId: string
    slug?: string
    qty: number
    price: number
  }[]
}

function headers(token?: string | null): HeadersInit {
  const next: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) next['X-Customer-Token'] = token
  return next
}

async function request<T>(path: string, options?: RequestInit & { token?: string | null }) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...headers(options?.token),
      ...(options?.headers || {}),
    },
  })
  const body = (await res.json().catch(() => ({}))) as T & { error?: string }
  if (!res.ok) throw new Error(body.error || 'Request failed')
  return body
}

export function readToken() {
  if (typeof window === 'undefined') return null
  return window.localStorage.getItem(TOKEN_KEY)
}

export function writeToken(token: string | null) {
  if (typeof window === 'undefined') return
  if (token) window.localStorage.setItem(TOKEN_KEY, token)
  else window.localStorage.removeItem(TOKEN_KEY)
}

export function readLocalCart(): ShopCartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(CART_KEY)
    return raw ? (JSON.parse(raw) as ShopCartItem[]) : []
  } catch {
    return []
  }
}

export function writeLocalCart(items: ShopCartItem[]) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(CART_KEY, JSON.stringify(items))
}

export function readLocalWish(): ShopWishItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(WISH_KEY)
    return raw ? (JSON.parse(raw) as ShopWishItem[]) : []
  } catch {
    return []
  }
}

export function writeLocalWish(items: ShopWishItem[]) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(WISH_KEY, JSON.stringify(items))
}

export function cartKey(item: Pick<ShopCartItem, 'productId' | 'size' | 'color'>) {
  return `${item.productId}|${item.size}|${item.color}`
}

export function mergeCart(
  local: ShopCartItem[],
  remote: ShopCartItem[],
  mode: 'sum' | 'max' = 'max',
) {
  const map = new Map<string, ShopCartItem>()
  for (const item of [...remote, ...local]) {
    const key = cartKey(item)
    const qty = Math.max(1, Number(item.qty || 1))
    const current = map.get(key)
    if (!current) {
      map.set(key, { ...item, qty })
    } else {
      map.set(key, {
        ...current,
        ...item,
        qty: mode === 'sum' ? current.qty + qty : Math.max(current.qty, qty),
        packQty: item.packQty || current.packQty,
        packDisplay: item.packDisplay || current.packDisplay,
      })
    }
  }
  return [...map.values()]
}

export function mergeWish(local: ShopWishItem[], remote: ShopWishItem[]) {
  const map = new Map<string, ShopWishItem>()
  for (const item of [...remote, ...local]) {
    if (!map.has(item.productId)) map.set(item.productId, item)
  }
  return [...map.values()]
}

export function fetchPaymentSettings() {
  return request<{ item: PaymentSettings }>('/api/settings/payment')
}

export function fetchStoreSettings() {
  return request<{ item: PublicStoreSettings }>('/api/settings/public', {
    cache: 'no-store',
  })
}

export function loginCustomer(email: string, password: string) {
  return request<{ token: string; customer: ShopCustomer }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function registerCustomer(payload: {
  name: string
  email: string
  phone: string
  password: string
}) {
  return request<{ token: string; customer: ShopCustomer }>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function fetchMe(token: string) {
  return request<{ customer: ShopCustomer }>('/api/auth/me', { token })
}

export function fetchRemoteCart(token: string) {
  return request<{ items: ShopCartItem[] }>('/api/cart', { token })
}

export function saveRemoteCart(token: string, items: ShopCartItem[]) {
  return request<{ items: ShopCartItem[] }>('/api/cart', {
    method: 'POST',
    token,
    body: JSON.stringify({ items }),
  })
}

export function fetchRemoteWish(token: string) {
  return request<{ items: ShopWishItem[] }>('/api/wishlist', { token })
}

export function saveRemoteWish(token: string, items: ShopWishItem[]) {
  return request<{ items: ShopWishItem[] }>('/api/wishlist', {
    method: 'POST',
    token,
    body: JSON.stringify({ items }),
  })
}

export function applyShopCoupon(payload: {
  code: string
  email?: string
  customerId?: string
  items: { productId: string; price: number; qty: number }[]
}) {
  return request<{
    item: {
      code: string
      label: string
      type: string
      discount: number
      freeShipping: boolean
    }
  }>('/api/coupons/apply', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function createShopOrder(
  payload: {
    name: string
    email: string
    phone: string
    address: string
    city: string
    note?: string
    paymentMethod: 'COD' | 'Bank Transfer'
    payerName?: string
    transactionId?: string
    screenshotUrl?: string
    couponCode?: string
    transferredAmount?: number
    items: ShopCartItem[]
  },
  token?: string | null,
) {
  return request<{
    item: ShopOrder
    accountCreated: boolean
    email: string
    passwordHint: string
  }>('/api/orders', {
    method: 'POST',
    token,
    body: JSON.stringify(payload),
  })
}

export async function uploadShopImage(file: File, folder = 'payments') {
  const signed = await request<{ signedUrl: string; url: string }>('/api/uploads/sign', {
    method: 'POST',
    body: JSON.stringify({
      fileName: file.name,
      contentType: file.type || 'image/jpeg',
      folder,
    }),
  })
  const put = await fetch(signed.signedUrl, {
    method: 'PUT',
    headers: { 'Content-Type': file.type || 'image/jpeg' },
    body: file,
  })
  if (!put.ok) throw new Error('Could not upload image')
  return { url: signed.url }
}

export type AccountOrderItem = {
  id: string
  productId: string
  slug: string
  name: string
  image: string
  size: string
  color: string
  price: number
  qty: number
}

export type AccountOrder = {
  id: string
  orderNumber: string
  status: string
  paymentMethod: string
  paymentStatus: string
  subtotal: number
  shipping: number
  discount: number
  total: number
  trackingNumber: string
  courier: string
  createdAt: string
  timeline: { status: string; at: string | null; done: boolean; current: boolean }[]
  items: AccountOrderItem[]
}

export type AccountCoupon = {
  code: string
  name: string
  type: string
  value: number
  source: string
  used: boolean
  date?: string
}

export type AccountProduct = {
  productId: string
  slug: string
  name: string
  image: string
  reviewed: boolean
  lastOrderNumber: string
  lastStatus: string
  lastOrderDate: string
}

export type AccountDashboard = {
  customer: { id: string; name: string; email: string; phone: string }
  stats: { orders: number; products: number; coupons: number; pendingReviews: number }
  orders: AccountOrder[]
  coupons: AccountCoupon[]
  products: AccountProduct[]
}

export function fetchAccountDashboard(token: string) {
  return request<AccountDashboard>('/api/account/dashboard', { token })
}

export function fetchReviewStatus(productId: string, token?: string | null) {
  if (!token) {
    return Promise.resolve({ loggedIn: false, purchased: false, reviewed: false })
  }
  return request<{ loggedIn: boolean; purchased: boolean; reviewed: boolean }>(
    `/api/account/review-status?productId=${encodeURIComponent(productId)}`,
    { token },
  )
}

export function submitContactMessage(payload: {
  name: string
  email: string
  subject: string
  message: string
}) {
  return request<{ ok: boolean }>('/api/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
