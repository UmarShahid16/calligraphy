import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import Collections from "@/components/home/Collections";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BrandStory from "@/components/home/BrandStory";

export default function HomePage() {
  return (
    <main>
      <Navbar />

      <Hero />

      <Collections />

      <FeaturedProducts />

      <BrandStory />

      <Footer />
    </main>
  );
}