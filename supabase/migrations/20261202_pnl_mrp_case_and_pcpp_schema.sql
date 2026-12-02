-- ==============================================================================
-- Migration: P&L Accounting, MRP & Discounts, and Large-Catalog Indexes
-- Safe & Idempotent — Run in Supabase SQL Editor
-- ==============================================================================

-- 1. MRP & Cost Price on Components and Ready PCs
ALTER TABLE IF EXISTS public.components ADD COLUMN IF NOT EXISTS mrp INTEGER;
ALTER TABLE IF EXISTS public.components ADD COLUMN IF NOT EXISTS cost_price INTEGER;

ALTER TABLE IF EXISTS public.ready_pcs ADD COLUMN IF NOT EXISTS mrp INTEGER;
ALTER TABLE IF EXISTS public.ready_pcs ADD COLUMN IF NOT EXISTS cost_price INTEGER;

-- 2. Profit & Loss + Refund tracking on Orders
ALTER TABLE IF EXISTS public.orders ADD COLUMN IF NOT EXISTS cost_price INTEGER;
ALTER TABLE IF EXISTS public.orders ADD COLUMN IF NOT EXISTS refund_amount INTEGER NOT NULL DEFAULT 0;
ALTER TABLE IF EXISTS public.orders ADD COLUMN IF NOT EXISTS refund_reason TEXT;
ALTER TABLE IF EXISTS public.orders ADD COLUMN IF NOT EXISTS refunded_at TIMESTAMPTZ;

-- 3. Admin-Only Operating Expenses Table (Salaries, Rent, Utilities, Marketing)
CREATE TABLE IF NOT EXISTS public.admin_expenses (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'other', -- 'salary' | 'rent' | 'utilities' | 'marketing' | 'logistics' | 'other'
  amount INTEGER NOT NULL CHECK (amount >= 0),
  expense_date DATE NOT NULL DEFAULT CURRENT_DATE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_admin_expenses_date ON public.admin_expenses(expense_date DESC);
CREATE INDEX IF NOT EXISTS idx_admin_expenses_category ON public.admin_expenses(category);

ALTER TABLE public.admin_expenses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins only can view expenses" ON public.admin_expenses;
CREATE POLICY "Admins only can view expenses"
  ON public.admin_expenses FOR SELECT
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins only can insert expenses" ON public.admin_expenses;
CREATE POLICY "Admins only can insert expenses"
  ON public.admin_expenses FOR INSERT
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins only can update expenses" ON public.admin_expenses;
CREATE POLICY "Admins only can update expenses"
  ON public.admin_expenses FOR UPDATE
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins only can delete expenses" ON public.admin_expenses;
CREATE POLICY "Admins only can delete expenses"
  ON public.admin_expenses FOR DELETE
  USING (public.is_admin());

-- 4. High-Speed Search & Catalog Indexes for 30,000+ PCPartPicker Components
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE INDEX IF NOT EXISTS idx_components_cat_active_price
  ON public.components (category, active, price);

CREATE INDEX IF NOT EXISTS idx_components_brand
  ON public.components (brand);

CREATE INDEX IF NOT EXISTS idx_components_name_lower
  ON public.components (LOWER(TRIM(name)));

CREATE INDEX IF NOT EXISTS idx_components_name_trgm
  ON public.components USING gin (name gin_trgm_ops);

-- 5. Fast Catalog Stats RPC (counts by category & distinct brands for 30k+ rows)
CREATE OR REPLACE FUNCTION public.get_catalog_stats(p_category TEXT DEFAULT 'all')
RETURNS JSON
LANGUAGE sql
STABLE
AS $$
  SELECT json_build_object(
    'total_active', (SELECT COUNT(*) FROM public.components WHERE active = true),
    'category_counts', COALESCE(
      (SELECT json_object_agg(category, cnt)
       FROM (
         SELECT category, COUNT(*)::int AS cnt
         FROM public.components
         WHERE active = true
         GROUP BY category
       ) t),
      '{}'::json
    ),
    'brands', COALESCE(
      (SELECT json_agg(b ORDER BY b)
       FROM (
         SELECT DISTINCT brand AS b
         FROM public.components
         WHERE active = true
           AND brand IS NOT NULL
           AND brand <> ''
           AND (p_category = 'all' OR category = p_category)
       ) bq),
      '[]'::json
    )
  );
$$;
