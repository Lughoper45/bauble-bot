ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS raw_description TEXT,
  ADD COLUMN IF NOT EXISTS ai_description TEXT,
  ADD COLUMN IF NOT EXISTS long_shipping BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS commission_rate DECIMAL(5, 2),
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now();

CREATE TABLE IF NOT EXISTS public.click_events (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  clicked_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  user_agent TEXT,
  referrer TEXT,
  ip_hash TEXT
);

ALTER TABLE public.click_events ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'click_events'
      AND policyname = 'Click events are insertable by everyone'
  ) THEN
    CREATE POLICY "Click events are insertable by everyone"
      ON public.click_events
      FOR INSERT
      WITH CHECK (true);
  END IF;
END
$$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'click_events'
      AND policyname = 'Click events are viewable by everyone'
  ) THEN
    CREATE POLICY "Click events are viewable by everyone"
      ON public.click_events
      FOR SELECT
      USING (true);
  END IF;
END
$$;

CREATE INDEX IF NOT EXISTS idx_click_events_product_id ON public.click_events (product_id);
CREATE INDEX IF NOT EXISTS idx_click_events_clicked_at ON public.click_events (clicked_at DESC);
CREATE INDEX IF NOT EXISTS idx_products_long_shipping ON public.products (long_shipping) WHERE long_shipping = true;

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

DROP TRIGGER IF EXISTS update_products_updated_at ON public.products;

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
