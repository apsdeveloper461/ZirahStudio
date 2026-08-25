import FeaturesBar from "./components/FeaturesBar";
import HomeHeroSection from "./components/HomeHeroSection";
import NewArrivals from "./components/NewArrivals";
import Newsletter from "./components/Newsletter";
import ShopByCategory from "./components/ShopByCategory";
import ShopWorlds from "./components/ShopWorlds";
import SpecialOffer from "./components/SpecialOffer";
import Testimonials from "./components/Testimonials";

export default function Home() {
  return (
    <main className="flex-1">
      <HomeHeroSection />
      <FeaturesBar />
      <ShopWorlds />
      <ShopByCategory />
      <NewArrivals />
      <SpecialOffer />
      <Testimonials />
      <Newsletter />
    </main>
  );
}
