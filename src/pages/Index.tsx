import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrendingSection from "@/components/TrendingSection";
import CategoryGrid from "@/components/CategoryGrid";
import AllProducts from "@/components/AllProducts";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <TrendingSection />
      <CategoryGrid />
      <AllProducts />
      <Footer />
    </div>
  );
};

export default Index;
