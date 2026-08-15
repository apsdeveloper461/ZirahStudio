import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Newsletter from "../../components/Newsletter";
import ProductDetail from "../../components/product/ProductDetail";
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
  return {
    title: product.name,
    description: product.description,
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
