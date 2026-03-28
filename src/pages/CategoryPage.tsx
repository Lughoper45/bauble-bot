import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { Skeleton } from "@/components/ui/skeleton";
import { categories } from "@/lib/mockData";

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = categories.find((c) => c.slug === slug);
  const categoryName = category?.name || slug || "";

  const { data: products, isLoading } = useProducts({ category: categoryName });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <span className="text-foreground font-medium">{categoryName}</span>
        </nav>

        <div className="text-center mb-10">
          <span className="text-3xl mb-2 block">{category?.emoji}</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            {categoryName}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {products?.length || 0} products · Sorted by AI quality score
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square rounded-xl" />
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No products found in this category yet.</p>
            <Link to="/" className="text-primary hover:text-primary/80 text-sm mt-2 inline-block">
              ← Back to home
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CategoryPage;
