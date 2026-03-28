import { Star, TrendingUp, MapPin, ExternalLink } from "lucide-react";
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
  return (
    <div className="group block bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={product.image_url || "/placeholder.svg"}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            width={400}
            height={400}
          />
          {product.is_trending && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 bg-gold-gradient text-primary-foreground text-xs font-semibold rounded-full">
              <TrendingUp className="w-3 h-3" />
              Trending
            </span>
          )}
          {product.ships_canada && (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 bg-card/90 backdrop-blur-sm text-foreground text-xs font-medium rounded-full">
              <MapPin className="w-3 h-3" />
              🇨🇦
            </span>
          )}
        </div>
      </Link>

      <div className="p-4">
        <span className={`inline-block text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full mb-2 ${sourceColors[product.source]}`}>
          {sourceLabels[product.source]}
        </span>

        <Link to={`/product/${product.id}`}>
          <h3 className="font-display text-sm font-semibold text-foreground leading-snug mb-1.5 line-clamp-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center gap-0.5">
            <Star className="w-3.5 h-3.5 fill-primary text-primary" />
            <span className="text-xs font-semibold text-foreground">{product.rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">({(product.review_count || 0).toLocaleString()})</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-body text-lg font-bold text-foreground">
            ${product.price_cad.toFixed(2)}
            <span className="text-xs font-normal text-muted-foreground ml-1">CAD</span>
          </span>
          <a
            href={product.affiliate_url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-gold-gradient text-primary-foreground text-xs font-semibold rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            View Deal <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
