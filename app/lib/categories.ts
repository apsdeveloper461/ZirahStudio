import { getApiUrl } from './api-url'
import { BRAND_NAME } from './brand'

export type ApiCategory = {
  id: string
  name: string
  slug: string
  description: string
  parent_id: string | null
  parent_name: string | null
  image_url: string | null
  banner_url: string | null
  status: string
  show_in_menu: boolean
  show_in_home: boolean
  sort_order: number
  created_at: string
  subcategories: number
}

export type CategoryMenuItem = {
  name: string
  slug: string
  image: string
  banner: string
  blurb: string
  description: string
  cta: string
  subs: { name: string; slug: string }[]
}

export function categoryHref(categorySlug: string, subSlug?: string) {
  const params = new URLSearchParams()
  params.set('category', categorySlug)
  if (subSlug) params.set('sub', subSlug)
  return `/collections?${params.toString()}`
}

const CATEGORY_IMAGE_OVERRIDE: Record<string, string> = {
  panties: '/home/category-sets.png',
}

function displayImage(slug: string, url: string | null) {
  return CATEGORY_IMAGE_OVERRIDE[slug] || url || ''
}

export async function fetchPublicCategories(): Promise<ApiCategory[]> {
  try {
    const res = await fetch(`${getApiUrl()}/api/categories?status=Active`, {
      next: { revalidate: 30 },
    })
    if (!res.ok) return []
    const body = (await res.json()) as { items?: ApiCategory[] }
    return body.items ?? []
  } catch {
    return []
  }
}

export function toMenuTree(items: ApiCategory[]): CategoryMenuItem[] {
  const parents = items
    .filter((item) => !item.parent_id && item.show_in_menu !== false)
    .sort((a, b) => a.sort_order - b.sort_order)

  return parents.map((parent) => ({
    name: parent.name,
    slug: parent.slug,
    image: displayImage(parent.slug, parent.image_url),
    banner: displayImage(parent.slug, parent.banner_url || parent.image_url),
    blurb: parent.description || `Shop ${parent.name}`,
    description: parent.description || `Explore ${parent.name} at ${BRAND_NAME}.`,
    cta: `Shop ${parent.name}`,
    subs: items
      .filter((item) => item.parent_id === parent.id)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((sub) => ({ name: sub.name, slug: sub.slug })),
  }))
}
