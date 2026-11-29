-- ==============================================================================
-- Zen PCs - Emergency Fallback: Disable RLS on All Tables
-- Use this ONLY if you wish to disable Row Level Security entirely across all tables.
-- ==============================================================================

ALTER TABLE IF EXISTS public.components DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.component_images DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.ready_pcs DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.cart_items DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.orders DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.order_items DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.custom_build_submissions DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.custom_build_parts DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.support_tickets DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.warranties DISABLE ROW LEVEL SECURITY;
