import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { Skeleton } from "@/components/ui/skeleton";
import { categories } from "@/lib/mockData";

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = categories.find((item) => item.slug === slug);
  const categoryName = category?.name || slug || "";

  const { data: products, isLoading } = useProducts({ category: categoryName });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="transition-colors hover:text-primary">Home</Link>
          <span>/</span>
          <span className="font-medium text-foreground">{categoryName}</span>
        </nav>

        <div className="mb-10 text-center">
          <span className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-foreground">
            {category?.label ?? "C"}
          </span>
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            {categoryName}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {products?.length || 0} products. Sorted by AI quality score.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square rounded-xl" />
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-muted-foreground">No products found in this category yet.</p>
            <Link to="/" className="mt-2 inline-block text-sm text-primary hover:text-primary/80">
              Back to home
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CategoryPage;
