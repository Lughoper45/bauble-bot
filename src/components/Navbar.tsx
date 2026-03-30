import { Search, Gem, Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "Rings", to: "/category/rings" },
  { label: "Necklaces", to: "/category/necklaces" },
  { label: "Earrings", to: "/category/earrings" },
  { label: "Deals", to: "/deals" },
  { label: "Admin", to: "/admin" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground">
              <Gem className="h-4 w-4" />
            </span>
            <div className="flex items-end gap-1">
              <span className="font-display text-xl font-semibold tracking-tight text-foreground">
                Sheikha
              </span>
              <span className="text-xs font-body text-muted-foreground">.ca</span>
            </div>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/search"
              className="rounded-full p-2 transition-colors hover:bg-secondary"
              aria-label="Search"
            >
              <Search className="h-4 w-4 text-muted-foreground" />
            </Link>
            <button
              className="rounded-full p-2 transition-colors hover:bg-secondary md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              <Menu className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="flex flex-col gap-2 border-t border-border pb-4 pt-3 md:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="rounded px-2 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
