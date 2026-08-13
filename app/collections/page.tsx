import type { Metadata } from "next";
import { Suspense } from "react";
import ShopBanner from "../components/shop/ShopBanner";
import ShopCatalog from "../components/shop/ShopCatalog";
import ShopFeatures from "../components/shop/ShopFeatures";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop FemaleBazaar bras, panties, sets, sleepwear and more. Find your perfect fit.",
};

function ShopFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-sm text-fb-mute">
      Loading shop...
    </div>
  );
}

export default function ShopPage() {
  return (
    <main className="flex-1">
      <Suspense fallback={<ShopFallback />}>
        <ShopBanner />
        <ShopCatalog />
      </Suspense>
      <ShopFeatures />
    </main>
  );
}
