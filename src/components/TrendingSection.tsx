import ProductCard from "./ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { Skeleton } from "@/components/ui/skeleton";

const TrendingSection = () => {
  const { data: trending, isLoading } = useProducts({ trending: true });

  return (
    <section id="trending" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-primary mb-2">
            🔥 Hot Right Now
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Trending Picks
          </h2>
        </div>
        <a
          href="#all"
          className="hidden sm:inline-flex text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          View all →
        </a>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[3/4] rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trending?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default TrendingSection;
