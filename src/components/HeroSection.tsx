import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-jewelry.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Curated luxury jewelry collection"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="max-w-2xl">
          <p className="text-sm font-body font-medium tracking-[0.2em] uppercase text-primary-foreground/70 mb-4">
            AI-Curated Collection
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-[1.1] mb-6">
            Discover Jewelry
            <br />
            <span className="italic font-normal">You'll Love</span>
          </h1>
          <p className="font-body text-base sm:text-lg text-primary-foreground/80 mb-8 max-w-lg leading-relaxed">
            Thousands of pieces from top brands, scored and curated by AI. Free shipping across Canada on select items.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#trending"
              className="inline-flex items-center px-6 py-3 bg-gold-gradient text-primary-foreground font-body font-semibold text-sm rounded-full hover:opacity-90 transition-opacity shadow-elevated"
            >
              Shop Trending
            </a>
            <Link
              to="/deals"
              className="inline-flex items-center rounded-full bg-primary-foreground px-6 py-3 text-sm font-medium text-foreground shadow-elevated transition-colors hover:bg-primary-foreground/90"
            >
              View Demo Deals
            </Link>
            <a
              href="#categories"
              className="inline-flex items-center px-6 py-3 bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground font-body font-medium text-sm rounded-full border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-colors"
            >
              Browse Categories
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
