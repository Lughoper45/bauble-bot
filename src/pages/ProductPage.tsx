import { useParams, Link } from "react-router-dom";
import { Star, TrendingUp, MapPin, ExternalLink, ShieldCheck, Truck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useProduct } from "@/hooks/useProducts";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

const sourceLabels: Record<string, string> = {
  amazon: "Amazon.ca",
  aliexpress: "AliExpress",
  etsy: "Etsy",
  shareasale: "ShareASale",
  clickbank: "ClickBank",
};

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading } = useProduct(id || "");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <Skeleton className="aspect-square rounded-xl" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-12 w-48" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="mb-4 text-2xl font-bold text-foreground">Product not found</h1>
          <Link to="/" className="text-primary hover:text-primary/80">Back to home</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="transition-colors hover:text-primary">Home</Link>
          <span>/</span>
          <Link
            to={`/category/${product.category.toLowerCase()}`}
            className="transition-colors hover:text-primary"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="line-clamp-1 font-medium text-foreground">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
            <img
              src={product.image_url || "/placeholder.svg"}
              alt={product.title}
              className="h-full w-full object-cover"
              width={600}
              height={600}
            />
            {product.is_trending && (
              <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-gold-gradient px-3 py-1.5 text-xs font-semibold text-primary-foreground">
                <TrendingUp className="h-3 w-3" />
                Trending
              </span>
            )}
            {product.ships_canada && (
              <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-card/90 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-sm">
                <MapPin className="h-3 w-3" />
                Ships from Canada
              </span>
            )}
            {product.long_shipping && (
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1 rounded-full bg-foreground/85 px-3 py-1.5 text-xs font-medium text-background">
                <Truck className="h-3 w-3" />
                Long Shipping
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {sourceLabels[product.source] || product.source}
            </span>

            <h1 className="mb-3 font-display text-2xl font-bold text-foreground sm:text-3xl">
              {product.title}
            </h1>

            <div className="mb-4 flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="text-sm font-semibold text-foreground">{product.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground">
                ({(product.review_count || 0).toLocaleString()} reviews)
              </span>
              {(product.score || 0) >= 80 && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Top Rated
                </span>
              )}
            </div>

            <p className="mb-1 text-3xl font-bold text-foreground">
              ${product.price_cad.toFixed(2)}
              <span className="ml-2 text-sm font-normal text-muted-foreground">CAD</span>
            </p>
            <p className="mb-6 text-xs text-muted-foreground">Price before tax. Final retailer pricing may vary.</p>

            <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
              {product.ai_description || product.description || product.raw_description}
            </p>

            <Link to={`/go/${product.id}`} className="inline-flex">
              <Button className="h-auto rounded-full bg-gold-gradient px-8 py-3 text-base font-semibold text-primary-foreground shadow-elevated hover:opacity-90">
                View Deal on {sourceLabels[product.source]}
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </Link>

            <p className="mt-3 text-[10px] text-muted-foreground">
              Affiliate link. Sheikha.ca earns a commission at no extra cost to you.
            </p>

            <div className="mt-8 rounded-xl border border-border bg-secondary/50 p-4">
              <p className="mb-2 text-xs font-semibold text-foreground">AI Quality Score</p>
              <div className="flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-gold-gradient transition-all"
                    style={{ width: `${product.score || 0}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-foreground">{product.score}/100</span>
              </div>
              <p className="mt-1.5 text-[10px] text-muted-foreground">
                Based on rating, reviews, price competitiveness, and presentation quality.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductPage;
