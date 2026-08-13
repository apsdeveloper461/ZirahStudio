import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Newsletter from "../../components/Newsletter";
import ProductDetail from "../../components/product/ProductDetail";
import {
  getProductById,
  getRelatedProducts,
  products,
} from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <main className="flex-1">
      <ProductDetail product={product} related={related} />
      <Newsletter />
    </main>
  );
}
