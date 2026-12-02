-- ==============================================================================
-- Migration: Full Catalog Price Audit, Duplicate Cleanup, MRP/Cost Backfill & Case Form-Factor Standardization
-- Safe & Idempotent — Run AFTER 20261202_pnl_mrp_case_and_pcpp_schema.sql
-- ==============================================================================

-- 1. Fix known typo ("ASSRock" -> "ASRock")
UPDATE public.components
SET name = REPLACE(name, 'ASSRock', 'ASRock'),
    brand = 'ASRock'
WHERE name LIKE '%ASSRock%';

-- 2. Remove exact/near-duplicate names keeping the lowest id
DELETE FROM public.components a
USING public.components b
WHERE a.id > b.id
  AND LOWER(TRIM(a.name)) = LOWER(TRIM(b.name));

-- 3. Audit & correct outlier component prices to current Indian retail market rates (₹)
UPDATE public.components SET price = 269999, mrp = 319999, cost_price = 238000
WHERE LOWER(name) LIKE '%rtx 5090%' AND LOWER(name) NOT LIKE '%astral%' AND LOWER(name) NOT LIKE '%liquid%';

UPDATE public.components SET price = 329999, mrp = 379999, cost_price = 289000
WHERE LOWER(name) LIKE '%rtx 5090%' AND (LOWER(name) LIKE '%astral%' OR LOWER(name) LIKE '%liquid%');

UPDATE public.components SET price = 124999, mrp = 144999, cost_price = 109000
WHERE LOWER(name) LIKE '%rtx 5080%' AND price > 150000;

UPDATE public.components SET price = 219999, mrp = 249999, cost_price = 192000
WHERE LOWER(name) LIKE '%rtx 4090%' AND price > 235000;

-- Realistic DDR5 2026 Indian retail pricing (especially 64GB / 128GB / 192GB high-density kits)
UPDATE public.components SET price = 64999, mrp = 74999, cost_price = 56500
WHERE category = 'ram' AND LOWER(name) LIKE '%128gb%' AND LOWER(name) LIKE '%ddr5%';

UPDATE public.components SET price = 94999, mrp = 109999, cost_price = 82500
WHERE category = 'ram' AND LOWER(name) LIKE '%192gb%' AND LOWER(name) LIKE '%ddr5%';

UPDATE public.components SET price = GREATEST(price, 24999), mrp = ROUND(GREATEST(price, 24999) * 1.16)
WHERE category = 'ram' AND LOWER(name) LIKE '%64gb%' AND LOWER(name) LIKE '%ddr5%';

-- Ensure every existing component has realistic MRP (+14% to +18%) and Cost Price (~88%)
UPDATE public.components
SET
  mrp = COALESCE(NULLIF(mrp, 0), ROUND(price * 1.16 / 100.0) * 100 - 1),
  cost_price = COALESCE(NULLIF(cost_price, 0), ROUND(price * 0.88))
WHERE mrp IS NULL OR cost_price IS NULL OR mrp <= price;

-- 4. Standardize Case form_factor labels for exact Motherboard-to-Case compatibility
UPDATE public.components
SET form_factor = 'ATX Full Tower (Supports E-ATX / ATX / Micro-ATX / Mini-ITX)'
WHERE category = 'case'
  AND (
    LOWER(name) LIKE '%o11%'
    OR LOWER(name) LIKE '%h7 flow%'
    OR LOWER(name) LIKE '%h9 flow%'
    OR LOWER(name) LIKE '%5000d%'
    OR LOWER(name) LIKE '%5000t%'
    OR LOWER(name) LIKE '%y70%'
    OR LOWER(name) LIKE '%king 95%'
    OR LOWER(name) LIKE '%lancool 216%'
    OR LOWER(form_factor) LIKE '%e-atx%'
  );

UPDATE public.components
SET form_factor = 'ATX Mid Tower (Supports ATX / Micro-ATX / Mini-ITX)'
WHERE category = 'case'
  AND LOWER(form_factor) NOT LIKE '%e-atx%'
  AND LOWER(form_factor) NOT LIKE '%micro%'
  AND LOWER(form_factor) NOT LIKE '%mini-itx%'
  AND (LOWER(form_factor) LIKE '%mid%' OR LOWER(form_factor) LIKE '%atx%' OR LOWER(form_factor) LIKE '%showcase%' OR form_factor IS NULL);

-- 5. Audit & update Ready PCs with realistic Indian market pricing, MRP & Cost Price
UPDATE public.ready_pcs SET price = 79999, mrp = 92999, cost_price = 68500
WHERE LOWER(TRIM(name)) = 'zen starter';

UPDATE public.ready_pcs SET price = 134999, mrp = 154999, cost_price = 115000
WHERE LOWER(TRIM(name)) = 'zen pro';

UPDATE public.ready_pcs SET price = 349999, mrp = 399999, cost_price = 302000
WHERE LOWER(TRIM(name)) = 'zen ultra';

UPDATE public.ready_pcs SET price = 529999, mrp = 599999, cost_price = 458000
WHERE LOWER(TRIM(name)) = 'zen apex';

-- 6. Ensure AMD Ryzen 9 9950X3D2 flagship CPU is present with current Indian market pricing
INSERT INTO public.components (
  name, category, price, mrp, cost_price, stock, active, brand, socket, capacity, speed, wattage, benchmark_score, warranty
) SELECT
  'AMD Ryzen 9 9950X3D2 (16 Cores, 32 Threads, Dual 3D V-Cache, 5.6GHz)',
  'cpu',
  95999,
  109999,
  84000,
  6,
  true,
  'AMD',
  'AM5',
  '16 Cores (208MB Cache)',
  '5.6 GHz',
  '200W',
  100,
  '3 Years Official AMD Boxed Processor Warranty'
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(name) LIKE '%9950x3d2%'
);
