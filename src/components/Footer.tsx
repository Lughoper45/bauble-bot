import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 mb-10">
          <div className="md:col-span-2">
            <div className="mb-3 flex items-center gap-2">
              <span className="text-xl font-semibold">SJ</span>
              <span className="font-display text-lg font-semibold text-primary-foreground">Sheikha.ca</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed">
              AI-curated jewelry from top Canadian and international retailers. The demo storefront shows how discovery,
              curation, and affiliate monetization work together.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-display text-sm font-semibold text-primary-foreground">Browse</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/category/rings" className="transition-colors hover:text-primary-foreground">Rings</Link></li>
              <li><Link to="/category/necklaces" className="transition-colors hover:text-primary-foreground">Necklaces</Link></li>
              <li><Link to="/search" className="transition-colors hover:text-primary-foreground">Search</Link></li>
              <li><Link to="/deals" className="transition-colors hover:text-primary-foreground">Deals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-display text-sm font-semibold text-primary-foreground">Internal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/admin" className="transition-colors hover:text-primary-foreground">Admin Dashboard</Link></li>
              <li><a href="#privacy" className="transition-colors hover:text-primary-foreground">Privacy Policy</a></li>
              <li><a href="#terms" className="transition-colors hover:text-primary-foreground">Terms of Service</a></li>
              <li><a href="#contact" className="transition-colors hover:text-primary-foreground">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-6">
          <p className="text-xs leading-relaxed text-primary-foreground/40">
            <strong className="text-primary-foreground/60">Affiliate Disclosure:</strong> Sheikha.ca earns a commission
            when you purchase through our links, at no extra cost to you. All prices displayed are in Canadian Dollars
            (CAD) before tax. Prices may vary on the retailer's website.
          </p>
          <p className="mt-3 text-xs text-primary-foreground/30">
            &copy; {new Date().getFullYear()} Sheikha.ca. All rights reserved. Demo data shown for concept validation.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
