import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Newsletter from "../../components/Newsletter";
import ProductDetail from "../../components/product/ProductDetail";
import { BRAND_NAME } from "../../lib/brand";
import { fetchPublicProduct, fetchPublicProducts } from "../../lib/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await fetchPublicProduct(id);
  if (!product) return { title: "Product" };
  const description = product.description?.replace(/\s+/g, " ").trim().slice(0, 160)
    || product.name;
  const image = product.gallery[0] || product.image;
  return {
    title: product.name,
    description,
    openGraph: {
      title: product.name,
      description,
      type: "website",
      siteName: BRAND_NAME,
      images: image ? [{ url: image, alt: product.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await fetchPublicProduct(id);
  if (!product) notFound();

  const related = (await fetchPublicProducts())
    .filter((item) => item.id !== product.id)
    .sort((a, b) => {
      const aSame = a.category === product.category ? 1 : 0;
      const bSame = b.category === product.category ? 1 : 0;
      return bSame - aSame;
    })
    .slice(0, 4);

  return (
    <main className="flex-1">
      <ProductDetail product={product} related={related} />
      <Newsletter />
    </main>
  );
}
