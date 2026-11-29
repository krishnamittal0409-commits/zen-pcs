-- supabase/migrations/20261129_warranties.sql
-- Zen PCs Hardware Lifecycle, 3-Year Warranty & Annual Maintenance Schema

CREATE TABLE IF NOT EXISTS public.warranties (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT REFERENCES public.orders(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id),
  status TEXT NOT NULL DEFAULT 'active', -- 'active', 'service_due', 'expired', 'pending_dispatch', 'void'
  warranty_start TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  warranty_end TIMESTAMP WITH TIME ZONE,
  services_total INT DEFAULT 3,
  services_claimed INT DEFAULT 0,
  last_service_date TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Indexing for fast search and lifecycle querying
CREATE INDEX IF NOT EXISTS idx_warranties_order_id ON public.warranties(order_id);
CREATE INDEX IF NOT EXISTS idx_warranties_user_id ON public.warranties(user_id);
CREATE INDEX IF NOT EXISTS idx_warranties_status ON public.warranties(status);

-- Row Level Security (RLS)
ALTER TABLE public.warranties ENABLE ROW LEVEL SECURITY;

-- Customers can view their own warranty details
CREATE POLICY "Customers can view their own warranties"
  ON public.warranties
  FOR SELECT
  USING (auth.uid() = user_id);

-- Admins and staff have full access
CREATE POLICY "Admins full access to warranties"
  ON public.warranties
  FOR ALL
  USING (true);
