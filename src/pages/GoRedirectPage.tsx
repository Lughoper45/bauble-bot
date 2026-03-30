import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useProduct } from "@/hooks/useProducts";

const GoRedirectPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading } = useProduct(id || "");
  const [message, setMessage] = useState("Preparing redirect...");

  useEffect(() => {
    if (isLoading || !product) return;

    const logAndRedirect = async () => {
      try {
        const referrer = typeof document !== "undefined" ? document.referrer : "";
        const userAgent = typeof navigator !== "undefined" ? navigator.userAgent : "";

        const { error } = await supabase.from("click_events").insert({
          product_id: product.id,
          referrer,
          user_agent: userAgent,
        });

        if (error) {
          console.error("Failed to log click event", error);
        }
      } finally {
        setMessage(`Redirecting to ${product.title}...`);
        window.location.replace(product.affiliate_url);
      }
    };

    void logAndRedirect();
  }, [isLoading, product]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-primary">Affiliate Redirect</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-foreground">Sheikha.ca</h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
          {message}
        </p>
      </div>
    </div>
  );
};

export default GoRedirectPage;
