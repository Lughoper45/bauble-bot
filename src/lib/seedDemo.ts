import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type ProductSource = Database["public"]["Enums"]["product_source"];

const demoProducts: {
  title: string;
  description: string;
  image_url: string;
  price_cad: number;
  rating: number;
  review_count: number;
  category: string;
  source: ProductSource;
  affiliate_url: string;
  score: number;
  is_trending: boolean;
  ships_canada: boolean;
  ai_description: string;
  commission_rate: number;
  long_shipping: boolean;
}[] = [
  {
    title: "14K Gold Plated Pearl Drop Earrings",
    description: "Elegant freshwater pearl earrings with gold plated posts",
    image_url: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400",
    price_cad: 34.99,
    rating: 4.5,
    review_count: 128,
    category: "Earrings",
    source: "amazon",
    affiliate_url: "https://amazon.ca/dp/B08N5WRWNW?tag=sheikhaca-20",
    score: 72,
    is_trending: true,
    ships_canada: true,
    ai_description: "Classic pearl drop earrings featuring lustrous freshwater pearls on 14K gold plated posts. Perfect for everyday elegance or special occasions.",
    commission_rate: 4.5,
    long_shipping: false,
  },
  {
    title: "Sterling Silver Heart Pendant Necklace",
    description: "Delicate heart shaped pendant on thin silver chain",
    image_url: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400",
    price_cad: 28.50,
    rating: 4.7,
    review_count: 256,
    category: "Necklaces",
    source: "etsy",
    affiliate_url: "https://awin1.com/a-show/?clickid=xyz123&tag=sheikhaca",
    score: 85,
    is_trending: true,
    ships_canada: true,
    ai_description: "A timeless sterling silver heart pendant on an 18-inch chain. Hypoallergenic and perfect for layering.",
    commission_rate: 6.0,
    long_shipping: false,
  },
  {
    title: "Vintage Rose Gold Signet Ring",
    description: "Antique style signet ring in rose gold finish",
    image_url: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400",
    price_cad: 45.00,
    rating: 4.3,
    review_count: 89,
    category: "Rings",
    source: "aliexpress",
    affiliate_url: "https://s.click.aliexpress.com/e/_DE6fXx1?tag=sheikhaca",
    score: 58,
    is_trending: false,
    ships_canada: false,
    ai_description: "Vintage-inspired signet ring with rose gold finish. A statement piece with old-world charm.",
    commission_rate: 8.5,
    long_shipping: true,
  },
  {
    title: "Diamond Tennis Bracelet",
    description: "Stunning cz diamond tennis bracelet with sterling silver band",
    image_url: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400",
    price_cad: 79.99,
    rating: 4.6,
    review_count: 312,
    category: "Bracelets",
    source: "amazon",
    affiliate_url: "https://amazon.ca/dp/B09XYZ123?tag=sheikhaca-20",
    score: 88,
    is_trending: true,
    ships_canada: true,
    ai_description: "Brilliant CZ diamond tennis bracelet featuring princess-cut stones set in sterling silver. Sparkles from every angle.",
    commission_rate: 3.5,
    long_shipping: false,
  },
  {
    title: "Minimalist Stackable Gold Bands (3-Pack)",
    description: "Set of three thin gold stacking rings",
    image_url: "https://images.unsplash.com/photo-1603974372039-adc49044b6bd?w=400",
    price_cad: 22.99,
    rating: 4.4,
    review_count: 567,
    category: "Rings",
    source: "aliexpress",
    affiliate_url: "https://s.click.aliexpress.com/e/_DlxnF1?tag=sheikhaca",
    score: 65,
    is_trending: false,
    ships_canada: false,
    ai_description: "Three delicate 14K gold filled stacking rings. Mix and match for your perfect stack.",
    commission_rate: 7.5,
    long_shipping: true,
  },
  {
    title: "Artisan Hammered Silver Cuff Bracelet",
    description: "Handcrafted cuff with hammered texture",
    image_url: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400",
    price_cad: 55.00,
    rating: 4.8,
    review_count: 78,
    category: "Bracelets",
    source: "etsy",
    affiliate_url: "https://awin1.com/a-show/?clickid=abc456&tag=sheikhaca",
    score: 82,
    is_trending: true,
    ships_canada: true,
    ai_description: "Artisan-made hammered silver cuff bracelet. Each piece is unique with beautiful light-catching texture.",
    commission_rate: 5.5,
    long_shipping: false,
  },
  {
    title: "Birthstone Pendant Necklace - March",
    description: "Aquamarine crystal pendant with cable chain",
    image_url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400",
    price_cad: 39.99,
    rating: 4.5,
    review_count: 203,
    category: "Necklaces",
    source: "amazon",
    affiliate_url: "https://amazon.ca/dp/B07ABC123?tag=sheikhaca-20",
    score: 75,
    is_trending: false,
    ships_canada: true,
    ai_description: "Beautiful aquamarine crystal pendant on a 16-inch cable chain. The March birthstone makes a meaningful gift.",
    commission_rate: 4.0,
    long_shipping: false,
  },
  {
    title: "Pearl Hoop Earrings - Size 15mm",
    description: "Freshwater pearls set in silver hoop framework",
    image_url: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=400",
    price_cad: 32.50,
    rating: 4.2,
    review_count: 145,
    category: "Earrings",
    source: "aliexpress",
    affiliate_url: "https://s.click.aliexpress.com/e/_DHyT1?tag=sheikhaca",
    score: 55,
    is_trending: false,
    ships_canada: false,
    ai_description: "Unique pearl hoop earrings combining freshwater pearls with modern silver hoops. Fresh take on a classic.",
    commission_rate: 6.5,
    long_shipping: true,
  },
];

const generateClicks = (productIds: string[]) => {
  const clicks = [];
  const now = new Date();
  
  for (const productId of productIds) {
    const clickCount = Math.floor(Math.random() * 30) + 1;
    for (let i = 0; i < clickCount; i++) {
      const daysAgo = Math.floor(Math.random() * 14);
      const hoursAgo = Math.floor(Math.random() * 24);
      const clickedAt = new Date(now);
      clickedAt.setDate(clickedAt.getDate() - daysAgo);
      clickedAt.setHours(clickedAt.getHours() - hoursAgo);
      
      clicks.push({
        product_id: productId,
        clicked_at: clickedAt.toISOString(),
        user_agent: "Mozilla/5.0 (demo)",
        referrer: "https://sheikha.ca/",
        ip_hash: `hash_${Math.random().toString(36).substr(2, 9)}`,
      });
    }
  }
  return clicks;
};

export async function seedDemoData() {
  const results: { products: number; clicks: number; errors: string[] } = {
    products: 0,
    clicks: 0,
    errors: [],
  };

  // Insert products
  const { data: products, error: productError } = await supabase
    .from("products")
    .upsert(demoProducts, { onConflict: "title" })
    .select();

  if (productError) {
    results.errors.push(`Products: ${productError.message}`);
  } else {
    results.products = products?.length || demoProducts.length;
  }

  // Get product IDs for clicks
  const { data: insertedProducts } = await supabase
    .from("products")
    .select("id")
    .in("title", demoProducts.map((p) => p.title));

  if (insertedProducts && insertedProducts.length > 0) {
    const productIds = insertedProducts.map((p) => p.id);
    const clicks = generateClicks(productIds);
    
    const { error: clickError } = await supabase
      .from("click_events")
      .insert(clicks);

    if (clickError) {
      results.errors.push(`Clicks: ${clickError.message}`);
    } else {
      results.clicks = clicks.length;
    }
  }

  return results;
}
