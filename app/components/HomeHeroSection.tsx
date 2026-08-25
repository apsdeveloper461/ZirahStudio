import HomeHero from "./HomeHero";
import { fetchPublicCategories, toMenuTree } from "../lib/categories";
import { buildHeroSlides } from "../lib/home";

export default async function HomeHeroSection() {
  const slides = buildHeroSlides(
    toMenuTree(await fetchPublicCategories()).filter((item) => item),
  );
  return <HomeHero slides={slides} />;
}
