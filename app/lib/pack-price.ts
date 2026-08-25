export type PricedItem = {
  price: number
  salePrice?: number
  onSale?: boolean
  packQty?: number
  packDisplay?: 'unit' | 'pack'
}

export function formatPrice(price: number) {
  return `Rs ${Number(price || 0).toLocaleString('en-PK')}`
}

export function packPay(item: Pick<PricedItem, 'price' | 'salePrice'>) {
  return item.salePrice || item.price
}

export function packUnit(total: number, qty: number) {
  if (!qty || qty < 2) return total
  return Math.max(1, Math.round(total / qty))
}

export function packCount(item: Pick<PricedItem, 'packQty'>) {
  const qty = Math.floor(Number(item.packQty) || 0)
  return qty >= 2 ? qty : 0
}

export function shopShowPrice(item: PricedItem) {
  const pay = packPay(item)
  const qty = packCount(item)
  if (qty && item.packDisplay === 'unit') return packUnit(pay, qty)
  return pay
}
