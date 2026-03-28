const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">💎</span>
              <span className="font-display text-lg font-semibold text-primary-foreground">Sheikha.ca</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              AI-curated jewelry from top Canadian and international retailers. We find the best pieces so you don't have to.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-primary-foreground mb-3">Categories</h4>
            <ul className="space-y-2 text-sm">
              {["Rings", "Necklaces", "Earrings", "Bracelets", "Watches"].map((c) => (
                <li key={c}><a href={`#${c.toLowerCase()}`} className="hover:text-primary-foreground transition-colors">{c}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-primary-foreground mb-3">Info</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-primary-foreground transition-colors">About Us</a></li>
              <li><a href="#privacy" className="hover:text-primary-foreground transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-primary-foreground transition-colors">Terms of Service</a></li>
              <li><a href="#contact" className="hover:text-primary-foreground transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-6">
          <p className="text-xs text-primary-foreground/40 leading-relaxed">
            <strong className="text-primary-foreground/60">Affiliate Disclosure:</strong> Sheikha.ca earns a commission when you purchase through our links, at no extra cost to you. All prices displayed are in Canadian Dollars (CAD) before tax. Prices may vary on the retailer's website.
          </p>
          <p className="text-xs text-primary-foreground/30 mt-3">
            © {new Date().getFullYear()} Sheikha.ca — All rights reserved. Prices are subject to change.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
