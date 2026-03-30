import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type Product = Tables<"products">;
export type ClickEvent = Tables<"click_events">;

type ProductQueryOptions = {
  category?: string;
  trending?: boolean;
  limit?: number;
  search?: string;
};

export const useProducts = (options?: ProductQueryOptions) => {
  return useQuery({
    queryKey: ["products", options],
    queryFn: async () => {
      let query = supabase
        .from("products")
        .select("*")
        .order("score", { ascending: false });

      if (options?.category) {
        query = query.eq("category", options.category);
      }

      if (options?.trending) {
        query = query.eq("is_trending", true);
      }

      if (options?.search) {
        const search = options.search.trim();
        query = query.or(
          `title.ilike.%${search}%,description.ilike.%${search}%,ai_description.ilike.%${search}%`,
        );
      }

      if (options?.limit) {
        query = query.limit(options.limit);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data ?? [];
    },
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });
};

export const useDeals = () => {
  return useQuery({
    queryKey: ["deals"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .gte("score", 70)
        .lte("price_cad", 75)
        .order("score", { ascending: false })
        .limit(24);

      if (error) throw error;
      return data ?? [];
    },
  });
};

export const useClickMetrics = () => {
  return useQuery({
    queryKey: ["click-metrics"],
    queryFn: async () => {
      const [{ data: products, error: productError }, { data: clickEvents, error: clickError }] =
        await Promise.all([
          supabase.from("products").select("*").order("score", { ascending: false }),
          supabase.from("click_events").select("*").order("clicked_at", { ascending: false }),
        ]);

      if (productError) throw productError;
      if (clickError) throw clickError;

      return {
        products: products ?? [],
        clickEvents: clickEvents ?? [],
      };
    },
  });
};
