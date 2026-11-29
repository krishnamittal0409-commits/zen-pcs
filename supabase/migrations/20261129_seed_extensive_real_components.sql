-- =========================================================================
-- Seed Extensive Authentic Hardware Components with Real Indian Market Pricing (₹)
-- Generated on: 2026-11-29
-- Idempotent: Uses WHERE NOT EXISTS so it can be safely re-run without duplicate rows
-- =========================================================================

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ZOTAC Gaming GeForce RTX 3050 6GB GDDR6 Solo', 'gpu', 17499, 12, true, 'ZOTAC', NULL, NULL, '6GB GDDR6', NULL, '70W', NULL, 'Dual-Slot', 42, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 3050 6GB GDDR6 Solo'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASSRock AMD Radeon RX 6600 Challenger D 8GB', 'gpu', 19999, 10, true, 'ASRock', NULL, NULL, '8GB GDDR6', NULL, '132W', NULL, 'Dual-Slot', 52, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASSRock AMD Radeon RX 6600 Challenger D 8GB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASSRock AMD Radeon RX 7600 Challenger 8GB OC', 'gpu', 25499, 8, true, 'ASRock', NULL, NULL, '8GB GDDR6', NULL, '165W', NULL, 'Dual-Slot', 60, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASSRock AMD Radeon RX 7600 Challenger 8GB OC'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Arc A770 16GB GDDR6 Limited Edition', 'gpu', 28999, 6, true, 'Intel', NULL, NULL, '16GB GDDR6', NULL, '225W', NULL, 'Dual-Slot', 64, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Arc A770 16GB GDDR6 Limited Edition'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Sapphire Pulse AMD Radeon RX 7600 XT 16GB OC', 'gpu', 33499, 9, true, 'Sapphire', NULL, NULL, '16GB GDDR6', NULL, '190W', NULL, 'Dual-Slot', 66, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pulse AMD Radeon RX 7600 XT 16GB OC'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ZOTAC Gaming GeForce RTX 4060 Ti 16GB Twin Edge', 'gpu', 46999, 7, true, 'ZOTAC', NULL, NULL, '16GB GDDR6', NULL, '165W', NULL, 'Dual-Slot', 74, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4060 Ti 16GB Twin Edge'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Sapphire Pulse AMD Radeon RX 7700 XT 12GB Gaming', 'gpu', 41999, 8, true, 'Sapphire', NULL, NULL, '12GB GDDR6', NULL, '245W', NULL, '2.5-Slot', 76, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pulse AMD Radeon RX 7700 XT 12GB Gaming'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Sapphire Pure AMD Radeon RX 7900 GRE 16GB White', 'gpu', 54999, 6, true, 'Sapphire', NULL, NULL, '16GB GDDR6', NULL, '260W', NULL, 'Triple-Fan', 84, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pure AMD Radeon RX 7900 GRE 16GB White'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Sapphire Pulse AMD Radeon RX 7900 XT 20GB', 'gpu', 72999, 5, true, 'Sapphire', NULL, NULL, '20GB GDDR6', NULL, '315W', NULL, 'Triple-Fan', 89, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pulse AMD Radeon RX 7900 XT 20GB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ZOTAC Gaming GeForce RTX 4070 Ti Super 16GB Trinity', 'gpu', 82499, 6, true, 'ZOTAC', NULL, NULL, '16GB GDDR6X', NULL, '285W', NULL, 'Triple-Fan', 91, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4070 Ti Super 16GB Trinity'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Sapphire Nitro+ AMD Radeon RX 7900 XTX 24GB Vapor-X', 'gpu', 97999, 4, true, 'Sapphire', NULL, NULL, '24GB GDDR6', NULL, '355W', NULL, 'Triple-Slot', 94, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Nitro+ AMD Radeon RX 7900 XTX 24GB Vapor-X'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS TUF Gaming GeForce RTX 4080 Super 16GB OC', 'gpu', 104999, 5, true, 'ASUS', NULL, NULL, '16GB GDDR6X', NULL, '320W', NULL, '3.2-Slot', 95, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS TUF Gaming GeForce RTX 4080 Super 16GB OC'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI GeForce RTX 5080 16GB GDDR7 Suprim Liquid', 'gpu', 124999, 4, true, 'MSI', NULL, NULL, '16GB GDDR7', NULL, '380W', NULL, '240mm AIO Hybrid', 98, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI GeForce RTX 5080 16GB GDDR7 Suprim Liquid'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Strix GeForce RTX 4090 24GB White Edition', 'gpu', 219999, 3, true, 'ASUS', NULL, NULL, '24GB GDDR6X', NULL, '450W', NULL, '3.5-Slot', 99, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix GeForce RTX 4090 24GB White Edition'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston NV2 500GB PCIe 4.0 NVMe M.2 (3500 MB/s)', 'storage', 3499, 25, true, 'Kingston', NULL, NULL, '500GB', '3500 MB/s', NULL, NULL, 'M.2 2280', 65, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston NV2 500GB PCIe 4.0 NVMe M.2 (3500 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial P3 Plus 500GB PCIe 4.0 NVMe M.2 (4700 MB/s)', 'storage', 3799, 20, true, 'Crucial', NULL, NULL, '500GB', '4700 MB/s', NULL, NULL, 'M.2 2280', 70, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 500GB PCIe 4.0 NVMe M.2 (4700 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Western Digital Blue SN580 1TB PCIe 4.0 NVMe (4150 MB/s)', 'storage', 5899, 30, true, 'Western Digital', NULL, NULL, '1TB', '4150 MB/s', NULL, NULL, 'M.2 2280', 75, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Blue SN580 1TB PCIe 4.0 NVMe (4150 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial P3 Plus 1TB PCIe 4.0 NVMe M.2 (5000 MB/s)', 'storage', 5999, 25, true, 'Crucial', NULL, NULL, '1TB', '5000 MB/s', NULL, NULL, 'M.2 2280', 78, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 1TB PCIe 4.0 NVMe M.2 (5000 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Lexar NM790 1TB PCIe 4.0 NVMe with Heatsink (7400 MB/s)', 'storage', 7899, 18, true, 'Lexar', NULL, NULL, '1TB', '7400 MB/s', NULL, NULL, 'M.2 2280', 88, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lexar NM790 1TB PCIe 4.0 NVMe with Heatsink (7400 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston KC3000 1TB PCIe 4.0 NVMe TLC (7000 MB/s)', 'storage', 8799, 15, true, 'Kingston', NULL, NULL, '1TB', '7000 MB/s', NULL, NULL, 'M.2 2280', 89, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston KC3000 1TB PCIe 4.0 NVMe TLC (7000 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'WD Black SN850X 1TB PCIe 4.0 Gaming NVMe (7300 MB/s)', 'storage', 8999, 16, true, 'Western Digital', NULL, NULL, '1TB', '7300 MB/s', NULL, NULL, 'M.2 2280', 92, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('WD Black SN850X 1TB PCIe 4.0 Gaming NVMe (7300 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial P3 Plus 2TB PCIe 4.0 NVMe M.2 (5000 MB/s)', 'storage', 10999, 14, true, 'Crucial', NULL, NULL, '2TB', '5000 MB/s', NULL, NULL, 'M.2 2280', 82, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 2TB PCIe 4.0 NVMe M.2 (5000 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Western Digital Blue SN580 2TB PCIe 4.0 NVMe (4150 MB/s)', 'storage', 11499, 15, true, 'Western Digital', NULL, NULL, '2TB', '4150 MB/s', NULL, NULL, 'M.2 2280', 80, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Blue SN580 2TB PCIe 4.0 NVMe (4150 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Lexar NM790 2TB PCIe 4.0 NVMe without Heatsink (7400 MB/s)', 'storage', 13899, 12, true, 'Lexar', NULL, NULL, '2TB', '7400 MB/s', NULL, NULL, 'M.2 2280', 91, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lexar NM790 2TB PCIe 4.0 NVMe without Heatsink (7400 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston KC3000 2TB PCIe 4.0 NVMe TLC (7000 MB/s)', 'storage', 15499, 10, true, 'Kingston', NULL, NULL, '2TB', '7000 MB/s', NULL, NULL, 'M.2 2280', 92, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston KC3000 2TB PCIe 4.0 NVMe TLC (7000 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'WD Black SN850X 2TB PCIe 4.0 Gaming NVMe (7300 MB/s)', 'storage', 16999, 12, true, 'Western Digital', NULL, NULL, '2TB', '7300 MB/s', NULL, NULL, 'M.2 2280', 95, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('WD Black SN850X 2TB PCIe 4.0 Gaming NVMe (7300 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial T700 1TB PCIe 5.0 Extreme NVMe (11,700 MB/s)', 'storage', 16999, 8, true, 'Crucial', NULL, NULL, '1TB', '11700 MB/s', NULL, NULL, 'M.2 2280 (Gen5)', 97, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial T700 1TB PCIe 5.0 Extreme NVMe (11,700 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'WD Black SN850X 4TB PCIe 4.0 Gaming NVMe (7300 MB/s)', 'storage', 34999, 5, true, 'Western Digital', NULL, NULL, '4TB', '7300 MB/s', NULL, NULL, 'M.2 2280', 98, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('WD Black SN850X 4TB PCIe 4.0 Gaming NVMe (7300 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial T705 4TB PCIe 5.0 Flagship NVMe (14,500 MB/s)', 'storage', 58999, 4, true, 'Crucial', NULL, NULL, '4TB', '14500 MB/s', NULL, NULL, 'M.2 2280 (Gen5)', 100, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial T705 4TB PCIe 5.0 Flagship NVMe (14,500 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial MX500 1TB 2.5-inch SATA III SSD (560 MB/s)', 'storage', 6499, 15, true, 'Crucial', NULL, NULL, '1TB', '560 MB/s', NULL, NULL, '2.5-inch SATA', 50, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial MX500 1TB 2.5-inch SATA III SSD (560 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Samsung 870 EVO 1TB 2.5-inch SATA III SSD (560 MB/s)', 'storage', 7999, 12, true, 'Samsung', NULL, NULL, '1TB', '560 MB/s', NULL, NULL, '2.5-inch SATA', 52, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 870 EVO 1TB 2.5-inch SATA III SSD (560 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Samsung 870 EVO 2TB 2.5-inch SATA III SSD (560 MB/s)', 'storage', 14999, 8, true, 'Samsung', NULL, NULL, '2TB', '560 MB/s', NULL, NULL, '2.5-inch SATA', 55, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 870 EVO 2TB 2.5-inch SATA III SSD (560 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool PK550D 550W 80+ Bronze Power Supply', 'psu', 3499, 20, true, 'DeepCool', NULL, NULL, NULL, NULL, '550W', '80+ Bronze', 'ATX Non-Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool PK550D 550W 80+ Bronze Power Supply'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG A650BN 650W 80+ Bronze Gaming PSU', 'psu', 4899, 18, true, 'MSI', NULL, NULL, NULL, NULL, '650W', '80+ Bronze', 'ATX Non-Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A650BN 650W 80+ Bronze Gaming PSU'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Cooler Master MWE 750W 80+ Bronze V2 230V', 'psu', 6499, 15, true, 'Cooler Master', NULL, NULL, NULL, NULL, '750W', '80+ Bronze', 'ATX Non-Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Cooler Master MWE 750W 80+ Bronze V2 230V'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool PM750D 750W 80+ Gold Non-Modular', 'psu', 6899, 12, true, 'DeepCool', NULL, NULL, NULL, NULL, '750W', '80+ Gold', 'ATX Non-Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool PM750D 750W 80+ Gold Non-Modular'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG A750GL PCIE5 750W 80+ Gold Fully Modular ATX 3.0', 'psu', 7899, 14, true, 'MSI', NULL, NULL, NULL, NULL, '750W', '80+ Gold', 'ATX 3.0 Modular (12VHPWR)', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A750GL PCIE5 750W 80+ Gold Fully Modular ATX 3.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG A850GL PCIE5 850W 80+ Gold Fully Modular ATX 3.0', 'psu', 8999, 16, true, 'MSI', NULL, NULL, NULL, NULL, '850W', '80+ Gold', 'ATX 3.0 Modular (12VHPWR)', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A850GL PCIE5 850W 80+ Gold Fully Modular ATX 3.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Seasonic Focus GX-750 750W 80+ Gold Modular', 'psu', 10499, 10, true, 'Seasonic', NULL, NULL, NULL, NULL, '750W', '80+ Gold', 'ATX Fully Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Focus GX-750 750W 80+ Gold Modular'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'be quiet! Pure Power 12 M 850W 80+ Gold ATX 3.0 Modular', 'psu', 11499, 8, true, 'be quiet!', NULL, NULL, NULL, NULL, '850W', '80+ Gold', 'ATX 3.0 Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('be quiet! Pure Power 12 M 850W 80+ Gold ATX 3.0 Modular'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Seasonic Focus GX-850 850W ATX 3.0 PCIe 5.0 Gold', 'psu', 12999, 8, true, 'Seasonic', NULL, NULL, NULL, NULL, '850W', '80+ Gold', 'ATX 3.0 Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Focus GX-850 850W ATX 3.0 PCIe 5.0 Gold'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Thermaltake Toughpower GF3 1000W 80+ Gold ATX 3.0', 'psu', 14999, 7, true, 'Thermaltake', NULL, NULL, NULL, NULL, '1000W', '80+ Gold', 'ATX 3.0 Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermaltake Toughpower GF3 1000W 80+ Gold ATX 3.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair HX1000i 1000W 80+ Platinum Fully Modular ATX 3.0', 'psu', 21999, 5, true, 'Corsair', NULL, NULL, NULL, NULL, '1000W', '80+ Platinum', 'ATX 3.0 Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair HX1000i 1000W 80+ Platinum Fully Modular ATX 3.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Seasonic Prime TX-1300 1300W 80+ Titanium ATX 3.0', 'psu', 38999, 3, true, 'Seasonic', NULL, NULL, NULL, NULL, '1300W', '80+ Titanium', 'ATX 3.0 Ultra-High Efficiency', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Prime TX-1300 1300W 80+ Titanium ATX 3.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Seasonic Prime TX-1600 1600W 80+ Titanium ATX 3.0 Flagship', 'psu', 45999, 2, true, 'Seasonic', NULL, NULL, NULL, NULL, '1600W', '80+ Titanium', 'ATX 3.0 Titanium', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Prime TX-1600 1600W 80+ Titanium ATX 3.0 Flagship'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston Fury Beast 8GB DDR4 3200MHz CL16', 'ram', 1899, 30, true, 'Kingston', NULL, NULL, '8GB', '3200MHz CL16', NULL, NULL, NULL, 40, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston Fury Beast 8GB DDR4 3200MHz CL16'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'G.Skill Ripjaws V 16GB (2x8GB) DDR4 3600MHz CL18', 'ram', 3899, 25, true, 'G.Skill', NULL, NULL, '16GB (2x8GB)', '3600MHz CL18', NULL, NULL, NULL, 50, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Ripjaws V 16GB (2x8GB) DDR4 3600MHz CL18'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'TeamGroup T-Force Delta RGB 16GB (2x8GB) DDR4 3600MHz White', 'ram', 4299, 18, true, 'TeamGroup', NULL, NULL, '16GB (2x8GB)', '3600MHz CL18', NULL, NULL, NULL, 52, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('TeamGroup T-Force Delta RGB 16GB (2x8GB) DDR4 3600MHz White'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'G.Skill Ripjaws V 32GB (2x16GB) DDR4 3600MHz CL18', 'ram', 6999, 20, true, 'G.Skill', NULL, NULL, '32GB (2x16GB)', '3600MHz CL18', NULL, NULL, NULL, 65, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Ripjaws V 32GB (2x16GB) DDR4 3600MHz CL18'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial Pro 32GB (2x16GB) DDR5 5600MHz CL46 Plug-and-Play', 'ram', 8299, 16, true, 'Crucial', NULL, NULL, '32GB (2x16GB)', '5600MHz', NULL, NULL, NULL, 72, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial Pro 32GB (2x16GB) DDR5 5600MHz CL46 Plug-and-Play'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'TeamGroup T-Force Delta RGB 32GB (2x16GB) DDR5 6000MHz CL30 Black', 'ram', 10999, 15, true, 'TeamGroup', NULL, NULL, '32GB (2x16GB)', '6000MHz CL30', NULL, NULL, NULL, 85, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('TeamGroup T-Force Delta RGB 32GB (2x16GB) DDR5 6000MHz CL30 Black'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston Fury Renegade RGB 32GB (2x16GB) DDR5 6400MHz CL32', 'ram', 13999, 10, true, 'Kingston', NULL, NULL, '32GB (2x16GB)', '6400MHz CL32', NULL, NULL, NULL, 90, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston Fury Renegade RGB 32GB (2x16GB) DDR5 6400MHz CL32'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair Dominator Titanium RGB 32GB (2x16GB) DDR5 6000MHz CL30 Gray', 'ram', 17499, 8, true, 'Corsair', NULL, NULL, '32GB (2x16GB)', '6000MHz CL30', NULL, NULL, NULL, 92, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Dominator Titanium RGB 32GB (2x16GB) DDR5 6000MHz CL30 Gray'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'G.Skill Trident Z5 Royal Gold 32GB (2x16GB) DDR5 7200MHz CL34', 'ram', 19999, 6, true, 'G.Skill', NULL, NULL, '32GB (2x16GB)', '7200MHz CL34', NULL, NULL, NULL, 96, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Trident Z5 Royal Gold 32GB (2x16GB) DDR5 7200MHz CL34'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'G.Skill Trident Z5 RGB 64GB (2x32GB) DDR5 6400MHz CL32 Black', 'ram', 23999, 8, true, 'G.Skill', NULL, NULL, '64GB (2x32GB)', '6400MHz CL32', NULL, NULL, NULL, 95, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Trident Z5 RGB 64GB (2x32GB) DDR5 6400MHz CL32 Black'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair Dominator Titanium RGB 64GB (2x32GB) DDR5 6000MHz CL30 White', 'ram', 26999, 6, true, 'Corsair', NULL, NULL, '64GB (2x32GB)', '6000MHz CL30', NULL, NULL, NULL, 97, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Dominator Titanium RGB 64GB (2x32GB) DDR5 6000MHz CL30 White'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair Vengeance 192GB (4x48GB) DDR5 5200MHz Workstation Kit', 'ram', 68999, 3, true, 'Corsair', NULL, NULL, '192GB (4x48GB)', '5200MHz', NULL, NULL, NULL, 99, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Vengeance 192GB (4x48GB) DDR5 5200MHz Workstation Kit'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASRock B450M-HDV R4.0 Micro-ATX (AM4)', 'motherboard', 4899, 15, true, 'ASRock', 'AM4', 'B450', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock B450M-HDV R4.0 Micro-ATX (AM4)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI PRO H610M-E DDR4 Micro-ATX (LGA1700)', 'motherboard', 5999, 18, true, 'MSI', 'LGA1700', 'H610', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI PRO H610M-E DDR4 Micro-ATX (LGA1700)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS Prime B550M-K Micro-ATX (AM4)', 'motherboard', 8499, 12, true, 'ASUS', 'AM4', 'B550', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS Prime B550M-K Micro-ATX (AM4)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASRock B650M HDV/M.2 DDR5 Micro-ATX (AM5)', 'motherboard', 10999, 14, true, 'ASRock', 'AM5', 'B650', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock B650M HDV/M.2 DDR5 Micro-ATX (AM5)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI B760M Bomber WiFi DDR5 Micro-ATX (LGA1700)', 'motherboard', 11999, 10, true, 'MSI', 'LGA1700', 'B760', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI B760M Bomber WiFi DDR5 Micro-ATX (LGA1700)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Gigabyte B650 Gaming X AX WiFi DDR5 (AM5)', 'motherboard', 18499, 9, true, 'Gigabyte', 'AM5', 'B650', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte B650 Gaming X AX WiFi DDR5 (AM5)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Strix B650-A Gaming WiFi White Edition (AM5)', 'motherboard', 23999, 7, true, 'ASUS', 'AM5', 'B650', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix B650-A Gaming WiFi White Edition (AM5)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG X670E Tomahawk WiFi (AM5 PCIe 5.0)', 'motherboard', 29999, 6, true, 'MSI', 'AM5', 'X670E', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG X670E Tomahawk WiFi (AM5 PCIe 5.0)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Maximus Z790 Dark Hero (LGA1700 Flagship)', 'motherboard', 64999, 4, true, 'ASUS', 'LGA1700', 'Z790', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Maximus Z790 Dark Hero (LGA1700 Flagship)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MEG X870E GODLIKE Flagship WiFi 7 (AM5 Ultra)', 'motherboard', 109999, 2, true, 'MSI', 'AM5', 'X870E', NULL, NULL, NULL, NULL, 'E-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MEG X870E GODLIKE Flagship WiFi 7 (AM5 Ultra)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool AG300 Compact 3-Heatpipe Air Cooler', 'cooling', 1299, 20, true, 'DeepCool', NULL, NULL, NULL, NULL, '150W TDP', NULL, 'Single Tower 92mm', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool AG300 Compact 3-Heatpipe Air Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Thermalright Peerless Assassin 120 SE Dual-Tower ARGB', 'cooling', 3799, 18, true, 'Thermalright', NULL, NULL, NULL, NULL, '245W TDP', NULL, 'Dual-Tower 120mm', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermalright Peerless Assassin 120 SE Dual-Tower ARGB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Thermalright Phantom Spirit 120 EVO 7-Heatpipe Air Cooler', 'cooling', 4699, 14, true, 'Thermalright', NULL, NULL, NULL, NULL, '280W TDP', NULL, 'Dual-Tower 120mm', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermalright Phantom Spirit 120 EVO 7-Heatpipe Air Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Arctic Liquid Freezer III 240 ARGB All-In-One Liquid Cooler', 'cooling', 8499, 12, true, 'Arctic', NULL, NULL, NULL, NULL, '300W TDP', NULL, '240mm AIO (38mm Radiator)', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic Liquid Freezer III 240 ARGB All-In-One Liquid Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Noctua NH-D15 Chromax.Black Dual-Tower Flagship Air Cooler', 'cooling', 9999, 8, true, 'Noctua', NULL, NULL, NULL, NULL, '250W TDP', NULL, 'Dual-Tower 140mm', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Noctua NH-D15 Chromax.Black Dual-Tower Flagship Air Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Arctic Liquid Freezer III 360 ARGB High-Performance AIO Cooler', 'cooling', 10499, 10, true, 'Arctic', NULL, NULL, NULL, NULL, '350W TDP', NULL, '360mm AIO', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic Liquid Freezer III 360 ARGB High-Performance AIO Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT Kraken 240 RGB High-Performance Liquid Cooler', 'cooling', 12499, 9, true, 'NZXT', NULL, NULL, NULL, NULL, '280W TDP', NULL, '240mm AIO with 1.54-inch Display', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT Kraken 240 RGB High-Performance Liquid Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT Kraken Elite 360 RGB with 2.36-inch 60Hz LCD Screen', 'cooling', 26999, 6, true, 'NZXT', NULL, NULL, NULL, NULL, '350W TDP', NULL, '360mm AIO LCD Display', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT Kraken Elite 360 RGB with 2.36-inch 60Hz LCD Screen'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Ryujin III 360 ARGB with 3.5-inch OLED Display', 'cooling', 32999, 4, true, 'ASUS', NULL, NULL, NULL, NULL, '380W TDP', NULL, '360mm AIO OLED Screen', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Ryujin III 360 ARGB with 3.5-inch OLED Display'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG Forge 120A Airflow with 6x Auto-RGB Fans', 'case', 3799, 16, true, 'MSI', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid-Tower Mesh', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG Forge 120A Airflow with 6x Auto-RGB Fans'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Deepcool CC560 V2 ARGB Mid-Tower Tempered Glass', 'case', 3999, 15, true, 'DeepCool', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid-Tower', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Deepcool CC560 V2 ARGB Mid-Tower Tempered Glass'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT H6 Flow Dual-Chamber Compact Panoramic Glass (Black)', 'case', 9999, 10, true, 'NZXT', NULL, NULL, NULL, NULL, NULL, NULL, 'Dual-Chamber Mid-Tower', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H6 Flow Dual-Chamber Compact Panoramic Glass (Black)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT H7 Flow (2024) High-Airflow Perforated Mid-Tower', 'case', 11999, 8, true, 'NZXT', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid-Tower E-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H7 Flow (2024) High-Airflow Perforated Mid-Tower'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Montech King 95 Pro Curved Glass Panoramic Showcase (White)', 'case', 12999, 7, true, 'Montech', NULL, NULL, NULL, NULL, NULL, NULL, 'Dual-Chamber Curved Glass', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Montech King 95 Pro Curved Glass Panoramic Showcase (White)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Fractal Design North Mesh Charcoal Black (Real Oak Wood Slat Front)', 'case', 14499, 6, true, 'Fractal Design', NULL, NULL, NULL, NULL, NULL, NULL, 'Designer Mid-Tower', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Fractal Design North Mesh Charcoal Black (Real Oak Wood Slat Front)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair iCUE 5000T RGB Premium Mid-Tower with 208 Individually Addressable LEDs', 'case', 34999, 3, true, 'Corsair', NULL, NULL, NULL, NULL, NULL, NULL, 'Premium Mid-Tower', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair iCUE 5000T RGB Premium Mid-Tower with 208 Individually Addressable LEDs'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'HYTE Y70 Touch Infinite with 4K Integrated Touchscreen', 'case', 38999, 3, true, 'HYTE', NULL, NULL, NULL, NULL, NULL, NULL, 'Panoramic Dual-Chamber 4K Display', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('HYTE Y70 Touch Infinite with 4K Integrated Touchscreen'))
);

