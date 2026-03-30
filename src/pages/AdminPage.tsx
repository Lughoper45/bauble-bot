import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useClickMetrics } from "@/hooks/useProducts";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { seedDemoData } from "@/lib/seedDemo";

const currency = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 0,
});

const AdminPage = () => {
  const { data, isLoading, refetch } = useClickMetrics();
  const [seeding, setSeeding] = useState(false);
  const [seedResult, setSeedResult] = useState<{ products: number; clicks: number; errors: string[] } | null>(null);

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const result = await seedDemoData();
      setSeedResult(result);
      refetch();
    } catch (err) {
      setSeedResult({ products: 0, clicks: 0, errors: [(err as Error).message] });
    } finally {
      setSeeding(false);
    }
  };

  const products = data?.products ?? [];
  const clickEvents = data?.clickEvents ?? [];

  const clicksByProduct = clickEvents.reduce<Record<string, number>>((acc, event) => {
    const productId = event.product_id;
    if (!productId) return acc;
    acc[productId] = (acc[productId] || 0) + 1;
    return acc;
  }, {});

  const rows = products.map((product) => {
    const clicks = clicksByProduct[product.id] || 0;
    const estimatedEarnings = clicks * (product.price_cad * ((product.commission_rate ?? 4) / 100));

    return {
      ...product,
      clicks,
      estimatedEarnings,
    };
  });

  const topPerformers = [...rows].sort((a, b) => b.clicks - a.clicks).slice(0, 5);
  const lowPerformers = rows.filter((product) => product.clicks === 0).slice(0, 5);
  const earningsBySource = rows.reduce<Record<string, number>>((acc, row) => {
    acc[row.source] = (acc[row.source] || 0) + row.estimatedEarnings;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Internal Demo View</p>
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">Admin dashboard</h1>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
            Layer 1 analytics view for client demos. It shows product coverage, click activity, estimated earnings,
            and products that need review.
          </p>
          <div className="mt-4 flex items-center gap-4">
            <Button onClick={handleSeed} disabled={seeding}>
              {seeding ? "Seeding..." : "Seed Demo Data"}
            </Button>
            {seedResult && (
              <span className="text-sm text-muted-foreground">
                {seedResult.products} products, {seedResult.clicks} clicks
                {seedResult.errors.length > 0 && ` (${seedResult.errors.length} errors)`}
              </span>
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className="h-32 rounded-xl" />
            ))}
          </div>
        ) : (
          <>
            <div className="mb-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-sm text-muted-foreground">Products</p>
                <p className="mt-2 text-3xl font-bold text-foreground">{products.length}</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-sm text-muted-foreground">Tracked clicks</p>
                <p className="mt-2 text-3xl font-bold text-foreground">{clickEvents.length}</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-sm text-muted-foreground">Estimated earnings</p>
                <p className="mt-2 text-3xl font-bold text-foreground">
                  {currency.format(rows.reduce((sum, row) => sum + row.estimatedEarnings, 0))}
                </p>
              </div>
            </div>

            <div className="mb-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-5">
                <h2 className="font-display text-xl font-semibold text-foreground">Top performers</h2>
                <div className="mt-4 space-y-3">
                  {topPerformers.map((product) => (
                    <div key={product.id} className="flex items-center justify-between gap-4 rounded-lg bg-secondary/50 px-3 py-2">
                      <div>
                        <p className="text-sm font-medium text-foreground">{product.title}</p>
                        <p className="text-xs text-muted-foreground">{product.source} | score {product.score}</p>
                      </div>
                      <p className="text-sm font-semibold text-foreground">{product.clicks} clicks</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <h2 className="font-display text-xl font-semibold text-foreground">Needs attention</h2>
                <div className="mt-4 space-y-3">
                  {lowPerformers.map((product) => (
                    <div key={product.id} className="flex items-center justify-between gap-4 rounded-lg bg-secondary/50 px-3 py-2">
                      <div>
                        <p className="text-sm font-medium text-foreground">{product.title}</p>
                        <p className="text-xs text-muted-foreground">{product.category} | {product.source}</p>
                      </div>
                      <p className="text-sm font-semibold text-foreground">0 clicks</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-8 rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-xl font-semibold text-foreground">Estimated earnings by source</h2>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {Object.entries(earningsBySource).map(([source, value]) => (
                  <div key={source} className="rounded-lg bg-secondary/50 px-4 py-3">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{source}</p>
                    <p className="mt-2 text-lg font-semibold text-foreground">{currency.format(value)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-xl font-semibold text-foreground">Product list</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead className="text-muted-foreground">
                    <tr>
                      <th className="py-2 pr-4">Title</th>
                      <th className="py-2 pr-4">Category</th>
                      <th className="py-2 pr-4">Score</th>
                      <th className="py-2 pr-4">Clicks</th>
                      <th className="py-2 pr-4">Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.slice(0, 12).map((product) => (
                      <tr key={product.id} className="border-t border-border">
                        <td className="py-3 pr-4 text-foreground">{product.title}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{product.category}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{product.score}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{product.clicks}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{product.commission_rate ?? 4}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default AdminPage;
