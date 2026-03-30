import { Link } from "react-router-dom";
import { categories, getCategoryImage } from "@/lib/mockData";

const CategoryGrid = () => {
  return (
    <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center mb-10">
        <p className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-primary mb-2">
          Browse By
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
          Category
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            to={`/category/${cat.slug}`}
            className="group relative rounded-xl overflow-hidden aspect-[3/4] bg-muted"
          >
            <img
              src={getCategoryImage(cat.name)}
              alt={cat.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
              width={300}
              height={400}
            />
            <div className="absolute inset-0" style={{ background: "var(--warm-overlay)" }} />
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-5">
              <span className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-xs font-semibold text-foreground">
                {cat.label}
              </span>
              <span className="font-display text-sm font-semibold text-foreground">
                {cat.name}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
