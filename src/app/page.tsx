import { CategoriesSection } from "@/components/categories-section";
import { FeaturedProducts } from "@/components/featured-products";
import { HeroSection } from "@/components/hero-section";
import { VideoSection } from "@/components/video-section";
import { WhyUsSection } from "@/components/why-us-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <CategoriesSection />
      <WhyUsSection />
      <VideoSection />
    </>
  );
}
