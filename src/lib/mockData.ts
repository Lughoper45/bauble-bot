import sampleRing from "@/assets/sample-ring.jpg";
import sampleNecklace from "@/assets/sample-necklace.jpg";
import sampleEarrings from "@/assets/sample-earrings.jpg";
import sampleBracelet from "@/assets/sample-bracelet.jpg";
import sampleWatch from "@/assets/sample-watch.jpg";

export const categories = [
  { name: "Rings", slug: "rings", label: "R" },
  { name: "Necklaces", slug: "necklaces", label: "N" },
  { name: "Earrings", slug: "earrings", label: "E" },
  { name: "Bracelets", slug: "bracelets", label: "B" },
  { name: "Watches", slug: "watches", label: "W" },
  { name: "Anklets", slug: "anklets", label: "A" },
  { name: "Sets", slug: "sets", label: "S" },
];

const categoryImages: Record<string, string> = {
  Rings: sampleRing,
  Necklaces: sampleNecklace,
  Earrings: sampleEarrings,
  Bracelets: sampleBracelet,
  Watches: sampleWatch,
  Sets: sampleRing,
  Anklets: sampleBracelet,
};

export const getCategoryImage = (category: string) => categoryImages[category] || sampleRing;
