import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { useDeals } from "@/hooks/useProducts";
import { Skeleton } from "@/components/ui/skeleton";

const DealsPage = () => {
  const { data: products, isLoading } = useDeals();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Deals</p>
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">Best-value finds under CAD 75</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Layer 1 uses a curated value rule: strong score, lower price point, and presentation quality fit for a client demo.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <Skeleton key={index} className="aspect-[3/4] rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default DealsPage;
