import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const SearchPage = () => {
  const [params, setParams] = useSearchParams();
  const initialQuery = params.get("q") || "";
  const [draft, setDraft] = useState(initialQuery);
  const query = useMemo(() => initialQuery.trim(), [initialQuery]);
  const { data: products, isLoading } = useProducts({ search: query, limit: 24 });

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (draft.trim()) {
      setParams({ q: draft.trim() });
      return;
    }
    setParams({});
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Search</p>
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">Find curated jewelry</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Search across product titles and AI descriptions in the Layer 1 demo catalogue.
          </p>
        </div>

        <form onSubmit={onSubmit} className="mb-8 flex flex-col gap-3 sm:flex-row">
          <Input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Search rings, pearls, gifts, hoops..."
            className="sm:max-w-xl"
          />
          <Button type="submit">Search</Button>
        </form>

        {query ? (
          <p className="mb-6 text-sm text-muted-foreground">
            Showing results for <span className="font-medium text-foreground">{query}</span>.
          </p>
        ) : (
          <p className="mb-6 text-sm text-muted-foreground">
            Start with a keyword to explore the seeded catalogue.
          </p>
        )}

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

export default SearchPage;
