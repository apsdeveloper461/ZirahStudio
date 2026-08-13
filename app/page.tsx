import FeaturesBar from "./components/FeaturesBar";
import HomeHero from "./components/HomeHero";
import NewArrivals from "./components/NewArrivals";
import Newsletter from "./components/Newsletter";
import ShopByCategory from "./components/ShopByCategory";
import SpecialOffer from "./components/SpecialOffer";
import Testimonials from "./components/Testimonials";

export default function Home() {
  return (
    <main className="flex-1">
      <HomeHero />
      <FeaturesBar />
      <ShopByCategory />
      <NewArrivals />
      <SpecialOffer />
      <Testimonials />
      <Newsletter />
    </main>
  );
}
