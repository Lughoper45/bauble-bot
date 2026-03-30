import { Star, TrendingUp, MapPin, ExternalLink, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "@/hooks/useProducts";

const sourceLabels: Record<string, string> = {
  amazon: "Amazon.ca",
  aliexpress: "AliExpress",
  etsy: "Etsy",
  shareasale: "ShareASale",
  clickbank: "ClickBank",
};

const sourceColors: Record<string, string> = {
  amazon: "bg-secondary text-secondary-foreground",
  aliexpress: "bg-accent/10 text-accent",
  etsy: "bg-primary/10 text-primary",
  shareasale: "bg-secondary text-secondary-foreground",
  clickbank: "bg-muted text-muted-foreground",
};

const ProductCard = ({ product }: { product: Product }) => {
  const sourceLabel = sourceLabels[product.source] || product.source;

  return (
    <div className="group block overflow-hidden rounded-xl bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={product.image_url || "/placeholder.svg"}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            width={400}
            height={400}
          />
          {product.is_trending && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold-gradient px-2.5 py-1 text-xs font-semibold text-primary-foreground">
              <TrendingUp className="h-3 w-3" />
              Trending
            </span>
          )}
          {product.ships_canada && (
            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-card/90 px-2 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
              <MapPin className="h-3 w-3" />
              Canada
            </span>
          )}
          {product.long_shipping && (
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-foreground/80 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-background">
              <Truck className="h-3 w-3" />
              Long Shipping
            </span>
          )}
        </div>
      </Link>

      <div className="p-4">
        <span className={`mb-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${sourceColors[product.source]}`}>
          {sourceLabel}
        </span>

        <Link to={`/product/${product.id}`}>
          <h3 className="mb-1.5 line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
            {product.title}
          </h3>
        </Link>

        <div className="mb-2 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
            <span className="text-xs font-semibold text-foreground">{product.rating ?? "-"}</span>
          </div>
          <span className="text-xs text-muted-foreground">
            ({(product.review_count || 0).toLocaleString()})
          </span>
          <span className="text-xs text-muted-foreground">Score {product.score ?? 0}</span>
        </div>

        <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {product.ai_description || product.description || product.raw_description || "Curated jewelry listing."}
        </p>

        <div className="flex items-center justify-between gap-3">
          <span className="text-lg font-bold text-foreground">
            ${product.price_cad.toFixed(2)}
            <span className="ml-1 text-xs font-normal text-muted-foreground">CAD</span>
          </span>
          <Link
            to={`/go/${product.id}`}
            className="inline-flex items-center gap-1 rounded-full bg-gold-gradient px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity group-hover:opacity-100"
          >
            View Deal <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
