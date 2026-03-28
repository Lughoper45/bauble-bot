import sampleRing from "@/assets/sample-ring.jpg";
import sampleNecklace from "@/assets/sample-necklace.jpg";
import sampleEarrings from "@/assets/sample-earrings.jpg";
import sampleBracelet from "@/assets/sample-bracelet.jpg";
import sampleWatch from "@/assets/sample-watch.jpg";

export type Product = {
  id: string;
  title: string;
  description: string;
  image: string;
  priceCAD: number;
  rating: number;
  reviewCount: number;
  category: string;
  source: "amazon" | "aliexpress" | "etsy" | "shareasale" | "clickbank";
  isTrending: boolean;
  shipsCanada: boolean;
  score: number;
  affiliateUrl: string;
};

export const categories = [
  { name: "Rings", slug: "rings", emoji: "💍" },
  { name: "Necklaces", slug: "necklaces", emoji: "📿" },
  { name: "Earrings", slug: "earrings", emoji: "✨" },
  { name: "Bracelets", slug: "bracelets", emoji: "⭐" },
  { name: "Watches", slug: "watches", emoji: "⌚" },
  { name: "Anklets", slug: "anklets", emoji: "💫" },
  { name: "Sets", slug: "sets", emoji: "🎁" },
];

const images = [sampleRing, sampleNecklace, sampleEarrings, sampleBracelet, sampleWatch];
const categoryImages: Record<string, string> = {
  Rings: sampleRing,
  Necklaces: sampleNecklace,
  Earrings: sampleEarrings,
  Bracelets: sampleBracelet,
  Watches: sampleWatch,
  Sets: sampleRing,
};

export const mockProducts: Product[] = [
  {
    id: "1",
    title: "14K Gold Solitaire Diamond Ring",
    description: "A timeless solitaire ring crafted in 14K gold with a brilliant-cut diamond. Perfect for engagements or everyday elegance.",
    image: sampleRing,
    priceCAD: 189.99,
    rating: 4.8,
    reviewCount: 1243,
    category: "Rings",
    source: "amazon",
    isTrending: true,
    shipsCanada: true,
    score: 92,
    affiliateUrl: "#",
  },
  {
    id: "2",
    title: "Freshwater Pearl Drop Necklace",
    description: "Elegant freshwater pearl pendant on a delicate 18K gold-filled chain. A sophisticated accessory for any occasion.",
    image: sampleNecklace,
    priceCAD: 67.50,
    rating: 4.6,
    reviewCount: 856,
    category: "Necklaces",
    source: "etsy",
    isTrending: true,
    shipsCanada: true,
    score: 88,
    affiliateUrl: "#",
  },
  {
    id: "3",
    title: "Classic Gold Hoop Earrings",
    description: "Lightweight 18K gold-plated hoops that go with everything. Hypoallergenic and perfect for sensitive ears.",
    image: sampleEarrings,
    priceCAD: 34.99,
    rating: 4.7,
    reviewCount: 2105,
    category: "Earrings",
    source: "amazon",
    isTrending: false,
    shipsCanada: true,
    score: 85,
    affiliateUrl: "#",
  },
  {
    id: "4",
    title: "Italian Chain Link Bracelet",
    description: "Handcrafted Italian gold chain bracelet with a secure lobster clasp. Adds understated luxury to any look.",
    image: sampleBracelet,
    priceCAD: 52.00,
    rating: 4.5,
    reviewCount: 634,
    category: "Bracelets",
    source: "shareasale",
    isTrending: false,
    shipsCanada: true,
    score: 79,
    affiliateUrl: "#",
  },
  {
    id: "5",
    title: "Rose Gold Minimalist Watch",
    description: "Slim rose gold case with genuine leather strap. Japanese quartz movement. Water resistant to 30m.",
    image: sampleWatch,
    priceCAD: 124.99,
    rating: 4.4,
    reviewCount: 412,
    category: "Watches",
    source: "aliexpress",
    isTrending: true,
    shipsCanada: false,
    score: 76,
    affiliateUrl: "#",
  },
  {
    id: "6",
    title: "Cubic Zirconia Tennis Bracelet",
    description: "Sparkling CZ tennis bracelet in rhodium-plated sterling silver. A stunning evening piece at an accessible price.",
    image: sampleBracelet,
    priceCAD: 45.99,
    rating: 4.3,
    reviewCount: 918,
    category: "Bracelets",
    source: "aliexpress",
    isTrending: false,
    shipsCanada: false,
    score: 72,
    affiliateUrl: "#",
  },
  {
    id: "7",
    title: "Birthstone Pendant Necklace",
    description: "Personalised birthstone pendant on a sterling silver chain. Available in all 12 birthstones. A thoughtful gift.",
    image: sampleNecklace,
    priceCAD: 39.99,
    rating: 4.9,
    reviewCount: 1567,
    category: "Necklaces",
    source: "etsy",
    isTrending: true,
    shipsCanada: true,
    score: 95,
    affiliateUrl: "#",
  },
  {
    id: "8",
    title: "Stackable Midi Ring Set",
    description: "Set of 5 dainty gold-plated midi rings. Mix and match for a boho-chic look. Adjustable sizing.",
    image: sampleRing,
    priceCAD: 22.99,
    rating: 4.2,
    reviewCount: 345,
    category: "Rings",
    source: "aliexpress",
    isTrending: false,
    shipsCanada: false,
    score: 68,
    affiliateUrl: "#",
  },
];

export const getCategoryImage = (cat: string) => categoryImages[cat] || sampleRing;
