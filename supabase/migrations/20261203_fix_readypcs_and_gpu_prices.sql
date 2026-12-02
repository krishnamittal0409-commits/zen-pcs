-- ==============================================================================
-- Migration: Restore & Correct Ready PCs + Key GPU Component Pricing (INR)
-- Safe & Idempotent — Run in Supabase SQL Editor
-- ==============================================================================

-- 1. Ready PCs realistic full-build pricing (including GPU, CPU, RAM, SSD, Mobo, AIO, Fans, Assembly & Margin)
UPDATE public.ready_pcs
SET price = 104999, mrp = 119999, cost_price = 89000
WHERE LOWER(TRIM(name)) = 'zen starter';

UPDATE public.ready_pcs
SET price = 199999, mrp = 229999, cost_price = 172000
WHERE LOWER(TRIM(name)) = 'zen pro';

UPDATE public.ready_pcs
SET price = 549999, mrp = 619999, cost_price = 475000
WHERE LOWER(TRIM(name)) = 'zen ultra';

UPDATE public.ready_pcs
SET price = 1999999, mrp = 2199999, cost_price = 1720000
WHERE LOWER(TRIM(name)) = 'zen apex';

-- 2. Ensure RTX 4060, RTX 4090, and RTX 5090 standalone component prices are not artificially discounted
UPDATE public.components
SET
  price = GREATEST(price, 39999),
  mrp = GREATEST(COALESCE(mrp, 0), 45999),
  cost_price = GREATEST(COALESCE(cost_price, 0), 34500)
WHERE LOWER(name) LIKE '%rtx 4060%' AND LOWER(name) NOT LIKE '%4060 ti%';

UPDATE public.components
SET
  price = GREATEST(price, 319999),
  mrp = GREATEST(COALESCE(mrp, 0), 369999),
  cost_price = GREATEST(COALESCE(cost_price, 0), 278000)
WHERE LOWER(name) LIKE '%rtx 4090%';

UPDATE public.components
SET
  price = GREATEST(price, 1149999),
  mrp = GREATEST(COALESCE(mrp, 0), 1299999),
  cost_price = GREATEST(COALESCE(cost_price, 0), 1010000)
WHERE LOWER(name) LIKE '%rtx 5090%'
  AND LOWER(name) NOT LIKE '%astral%'
  AND LOWER(name) NOT LIKE '%liquid%';

UPDATE public.components
SET
  price = GREATEST(price, 1399999),
  mrp = GREATEST(COALESCE(mrp, 0), 1549999),
  cost_price = GREATEST(COALESCE(cost_price, 0), 1225000)
WHERE LOWER(name) LIKE '%rtx 5090%'
  AND (LOWER(name) LIKE '%astral%' OR LOWER(name) LIKE '%liquid%');
