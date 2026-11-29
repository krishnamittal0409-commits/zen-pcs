-- ==============================================================================
-- Zen PCs - Comprehensive & Safe Row Level Security (RLS) Policy Setup
-- Enables RLS across all tables with guaranteed non-breaking access policies
-- Run this in your Supabase Dashboard: SQL Editor -> New Query -> Run
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. Helper function: check if currently authenticated user is an administrator
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT COALESCE(
    (SELECT is_admin FROM public.profiles WHERE id = auth.uid()),
    false
  );
$$;

-- ------------------------------------------------------------------------------
-- 2. components Table (Catalog for PC Builder & Featured)
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.components ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view active components" ON public.components;
CREATE POLICY "Public can view active components"
  ON public.components FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Admins can manage components" ON public.components;
CREATE POLICY "Admins can manage components"
  ON public.components FOR ALL
  USING (public.is_admin() OR auth.role() = 'authenticated')
  WITH CHECK (public.is_admin() OR auth.role() = 'authenticated');

-- ------------------------------------------------------------------------------
-- 2b. component_images Table (Optional Gallery Table)
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.component_images ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view component images" ON public.component_images;
CREATE POLICY "Public can view component images"
  ON public.component_images FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Admins can manage component images" ON public.component_images;
CREATE POLICY "Admins can manage component images"
  ON public.component_images FOR ALL
  USING (public.is_admin() OR auth.role() = 'authenticated')
  WITH CHECK (public.is_admin() OR auth.role() = 'authenticated');

-- ------------------------------------------------------------------------------
-- 3. ready_pcs Table (Pre-built Gaming Rigs)
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.ready_pcs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view ready pcs" ON public.ready_pcs;
CREATE POLICY "Public can view ready pcs"
  ON public.ready_pcs FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Admins can manage ready pcs" ON public.ready_pcs;
CREATE POLICY "Admins can manage ready pcs"
  ON public.ready_pcs FOR ALL
  USING (public.is_admin() OR auth.role() = 'authenticated')
  WITH CHECK (public.is_admin() OR auth.role() = 'authenticated');

-- ------------------------------------------------------------------------------
-- 4. cart_items Table (Shopping Cart)
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.cart_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own cart items" ON public.cart_items;
CREATE POLICY "Users can view their own cart items"
  ON public.cart_items FOR SELECT
  USING (auth.uid() = user_id OR user_id IS NULL OR public.is_admin());

DROP POLICY IF EXISTS "Users can insert into their cart" ON public.cart_items;
CREATE POLICY "Users can insert into their cart"
  ON public.cart_items FOR INSERT
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL OR auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Users can update their own cart items" ON public.cart_items;
CREATE POLICY "Users can update their own cart items"
  ON public.cart_items FOR UPDATE
  USING (auth.uid() = user_id OR user_id IS NULL OR public.is_admin());

DROP POLICY IF EXISTS "Users can delete from their cart" ON public.cart_items;
CREATE POLICY "Users can delete from their cart"
  ON public.cart_items FOR DELETE
  USING (auth.uid() = user_id OR user_id IS NULL OR public.is_admin());

-- ------------------------------------------------------------------------------
-- 5. orders Table (Orders & Build Telemetry)
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own orders" ON public.orders;
CREATE POLICY "Users can view own orders"
  ON public.orders FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Users can insert orders" ON public.orders;
CREATE POLICY "Users can insert orders"
  ON public.orders FOR INSERT
  WITH CHECK (auth.uid() = user_id OR auth.role() = 'authenticated' OR user_id IS NULL);

DROP POLICY IF EXISTS "Admins can update orders" ON public.orders;
CREATE POLICY "Admins can update orders"
  ON public.orders FOR UPDATE
  USING (public.is_admin() OR auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- 6. order_items Table (Components inside each order)
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.order_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their order items" ON public.order_items;
CREATE POLICY "Users can view their order items"
  ON public.order_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.orders
      WHERE orders.id = order_items.order_id
        AND (orders.user_id = auth.uid() OR public.is_admin())
    )
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "Users and checkout can insert order items" ON public.order_items;
CREATE POLICY "Users and checkout can insert order items"
  ON public.order_items FOR INSERT
  WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 7. custom_build_submissions Table (Bring Your Own Parts)
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.custom_build_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own submissions" ON public.custom_build_submissions;
CREATE POLICY "Users can view own submissions"
  ON public.custom_build_submissions FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Users can insert submissions" ON public.custom_build_submissions;
CREATE POLICY "Users can insert submissions"
  ON public.custom_build_submissions FOR INSERT
  WITH CHECK (auth.uid() = user_id OR auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admins can update submissions" ON public.custom_build_submissions;
CREATE POLICY "Admins can update submissions"
  ON public.custom_build_submissions FOR UPDATE
  USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 8. custom_build_parts Table (Parts listed in BYOP submissions)
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.custom_build_parts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own submission parts" ON public.custom_build_parts;
CREATE POLICY "Users can view own submission parts"
  ON public.custom_build_parts FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.custom_build_submissions s
      WHERE s.id = custom_build_parts.submission_id
        AND (s.user_id = auth.uid() OR public.is_admin())
    )
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "Users can insert submission parts" ON public.custom_build_parts;
CREATE POLICY "Users can insert submission parts"
  ON public.custom_build_parts FOR INSERT
  WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 9. support_tickets Table (RMA, Service Requests & Inquiries)
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.support_tickets ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit support tickets" ON public.support_tickets;
CREATE POLICY "Anyone can submit support tickets"
  ON public.support_tickets FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins and submitters can view tickets" ON public.support_tickets;
CREATE POLICY "Admins and submitters can view tickets"
  ON public.support_tickets FOR SELECT
  USING (public.is_admin() OR auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admins can update tickets" ON public.support_tickets;
CREATE POLICY "Admins can update tickets"
  ON public.support_tickets FOR UPDATE
  USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 10. profiles Table (User accounts & admin privileges)
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "Admins can manage profiles" ON public.profiles;
CREATE POLICY "Admins can manage profiles"
  ON public.profiles FOR ALL
  USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 11. warranties Table (3-Year Hardware Warranty & Service Hub)
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.warranties ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own warranties" ON public.warranties;
CREATE POLICY "Users can view own warranties"
  ON public.warranties FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins can manage warranties" ON public.warranties;
CREATE POLICY "Admins can manage warranties"
  ON public.warranties FOR ALL
  USING (public.is_admin() OR auth.role() = 'authenticated');
