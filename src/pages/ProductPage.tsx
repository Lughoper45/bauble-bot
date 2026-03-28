import { useParams, Link } from "react-router-dom";
import { Star, TrendingUp, MapPin, ExternalLink, ShieldCheck } from "lucide-react";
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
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
          <h1 className="font-display text-2xl font-bold text-foreground mb-4">Product not found</h1>
          <Link to="/" className="text-primary hover:text-primary/80">← Back to home</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link
            to={`/category/${product.category.toLowerCase()}`}
            className="hover:text-primary transition-colors"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium line-clamp-1">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Image */}
          <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
            <img
              src={product.image_url || "/placeholder.svg"}
              alt={product.title}
              className="w-full h-full object-cover"
              width={600}
              height={600}
            />
            {product.is_trending && (
              <span className="absolute top-4 left-4 inline-flex items-center gap-1 px-3 py-1.5 bg-gold-gradient text-primary-foreground text-xs font-semibold rounded-full">
                <TrendingUp className="w-3 h-3" />
                Trending
              </span>
            )}
            {product.ships_canada && (
              <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1.5 bg-card/90 backdrop-blur-sm text-foreground text-xs font-medium rounded-full">
                <MapPin className="w-3 h-3" />
                🇨🇦 Ships to Canada
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <span className="text-xs font-body font-semibold tracking-wider uppercase text-muted-foreground mb-2">
              {sourceLabels[product.source] || product.source}
            </span>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-3">
              {product.title}
            </h1>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="text-sm font-semibold text-foreground">{product.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground">
                ({(product.review_count || 0).toLocaleString()} reviews)
              </span>
              {product.score && product.score >= 80 && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Top Rated
                </span>
              )}
            </div>

            <p className="text-3xl font-bold text-foreground mb-1">
              ${product.price_cad.toFixed(2)}
              <span className="text-sm font-normal text-muted-foreground ml-2">CAD</span>
            </p>
            <p className="text-xs text-muted-foreground mb-6">Price before tax · may vary on retailer site</p>

            <p className="text-sm text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>

            <a
              href={product.affiliate_url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex"
            >
              <Button className="bg-gold-gradient text-primary-foreground hover:opacity-90 px-8 py-3 h-auto text-base font-semibold rounded-full shadow-elevated">
                View Deal on {sourceLabels[product.source]}
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </a>

            <p className="text-[10px] text-muted-foreground mt-3">
              Affiliate link — Sheikha.ca earns a commission at no extra cost to you.
            </p>

            {/* AI Score */}
            <div className="mt-8 p-4 rounded-xl bg-secondary/50 border border-border">
              <p className="text-xs font-semibold text-foreground mb-2">AI Quality Score</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold-gradient rounded-full transition-all"
                    style={{ width: `${product.score || 0}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-foreground">{product.score}/100</span>
              </div>
              <p className="text-[10px] text-muted-foreground mt-1.5">
                Based on rating, reviews, price, and image quality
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
