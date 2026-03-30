import ProductCard from "./ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { Skeleton } from "@/components/ui/skeleton";

const AllProducts = () => {
  const { data: products, isLoading } = useProducts();

  return (
    <section id="all" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center mb-10">
        <p className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-primary mb-2">
          AI-Scored & Ranked
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
          Top Rated Finds
        </h2>
        <p className="mt-3 text-sm text-muted-foreground max-w-md mx-auto">
          Every piece is scored on quality, reviews, price, and image clarity. Only the best make the cut.
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[3/4] rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default AllProducts;
