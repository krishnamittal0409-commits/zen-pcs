-- =========================================================================
-- Migration: Add warranty column to components & seed LGA1851 motherboards
-- Generated on: 2026-11-29
-- =========================================================================

-- 1. Ensure warranty column exists on public.components
ALTER TABLE public.components ADD COLUMN IF NOT EXISTS warranty text;

-- 2. Backfill warranty for existing components matching by name
UPDATE public.components SET warranty = '1 to 2 Years Official Brand Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Ant Esports ICE-112 Mid-Tower Mesh Case')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '1 to 2 Years Official Brand Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Ant Esports ICE-112 Mid Tower Mesh')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official MSI Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG Forge 120A Airflow Case (6x Auto-RGB Fans Included)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official MSI Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG Forge 120A Airflow with 6x Auto-RGB Fans')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '1 to 2 Years Official Brand Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool CC560 V2 ARGB High-Airflow Mid-Tower Case')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '1 to 2 Years Official Brand Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Deepcool CC560 V2 ARGB Mid-Tower Tempered Glass')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '1 to 2 Years Official Brand Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Montech AIR 903 MAX High-Airflow Case (4x 140mm PWM Fans)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair 4000D Airflow Tempered Glass Mid-Tower')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair 4000D Airflow Tempered Glass')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official NZXT Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H5 Flow RGB Compact Mid-Tower (Tempered Glass)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official Lian Li Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lian Li Lancool 216 RGB High-Airflow Mid-Tower (2x 160mm Fans)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official Lian Li Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lian Li Lancool 216 RGB High Airflow')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official NZXT Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H6 Flow Dual-Chamber Compact Panoramic Glass (Black)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '1 to 2 Years Official Brand Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Montech King 95 Pro Curved Panoramic Tempered Glass Showcase')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official NZXT Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H6 Flow Dual-Chamber RGB Panoramic Glass Case')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official NZXT Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H7 Flow (2024) High-Airflow Perforated Mid-Tower')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official Fractal Design Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Fractal Design North Mesh Walnut Mid-Tower (Real Wood Front)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '1 to 2 Years Official Brand Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Montech King 95 Pro Curved Glass Panoramic Showcase (White)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair 5000D Core Airflow High-Airflow Tempered Glass')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official Fractal Design Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Fractal Design North Mesh Charcoal Black (Real Oak Wood Slat Front)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official NZXT Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H9 Flow Dual-Chamber Seamless Glass Showcase')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official Lian Li Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lian Li O11 Dynamic EVO RGB Dual-Chamber Showcase')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official NZXT Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H9 Flow Dual-Chamber Glass')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official Lian Li Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lian Li O11 Dynamic EVO RGB Dual-Chamber')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official HYTE Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('HYTE Y60 Panoramic 3-Piece Tempered Glass Case (PCIe 4.0 Riser)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair iCUE 5000T RGB Premium Mid-Tower with 208 Individually Addressable LEDs')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official HYTE Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('HYTE Y70 Touch 4K Integrated 14.1" Capacitive Display Showcase')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '2 Years Official HYTE Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('HYTE Y70 Touch Infinite with 4K Integrated Touchscreen')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official DeepCool Cooler Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool AG300 Compact 3-Heatpipe Air Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official DeepCool Cooler Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool AG400 ARGB 120mm Single Tower CPU Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official DeepCool Cooler Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool AG400 ARGB Tower Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official DeepCool Cooler Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool AK400 Digital Display Air Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 to 5 Years Official Thermalright Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermalright Peerless Assassin 120 SE ARGB Dual Tower Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 to 5 Years Official Thermalright Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermalright Peerless Assassin 120 SE Dual-Tower ARGB')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 to 5 Years Official Thermalright Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermalright Phantom Spirit 120 EVO Dual Tower Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 to 5 Years Official Thermalright Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermalright Phantom Spirit 120 EVO 7-Heatpipe Air Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official DeepCool Cooler Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool LE520 240mm ARGB Liquid AIO Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official DeepCool Cooler Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool AK620 Dual-Tower Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official DeepCool Cooler Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool AK620 Digital Dual-Tower Cooler with Real-Time Display')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official DeepCool Cooler Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool LE520 240mm ARGB AIO Liquid')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '6 Years Official Arctic Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic Liquid Freezer III 240 ARGB Liquid Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '6 Years Official Arctic Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic Liquid Freezer III 240 ARGB All-In-One Liquid Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official DeepCool Liquid AIO Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool LT720 360mm High-Performance Liquid AIO Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '6 Years Official Arctic Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic Liquid Freezer III 360 ARGB Liquid Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '6 Years Official Noctua Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Noctua NH-D15 chromax.black Dual-Tower Elite Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '6 Years Official Noctua Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Noctua NH-D15 Chromax.Black Dual-Tower Flagship Air Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '6 Years Official Arctic Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic Liquid Freezer III 360 ARGB High-Performance AIO Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '6 Years Official NZXT Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT Kraken 240 RGB Liquid Cooler with 1.54" LCD Display')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '6 Years Official NZXT Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT Kraken 240 RGB High-Performance Liquid Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Corsair Hydro/iCUE Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair H150 RGB 360mm AIO Liquid')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '6 Years Official NZXT Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT Kraken 360 Elite RGB with 2.36" Wide-Angle LCD Display')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Lian Li Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lian Li Galahad II LCD 360mm ARGB Liquid Cooler')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '6 Years Official NZXT Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT Kraken Elite 360 RGB with 2.36-inch 60Hz LCD Screen')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official ASUS ROG/TUF Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Ryujin III 360 ARGB with 3.5-inch OLED Display')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official ASUS ROG/TUF Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Ryujin III 360 ARGB Liquid Cooler with 3.5" Full-Color LCD')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i3-12100F (4 Cores, 8 Threads, 4.3GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i5-12400F (6 Cores, 12 Threads, 4.4GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 5 5600 (6 Cores, 12 Threads, 4.4GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 5 5600X')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i5-13400F (10 Cores, 16 Threads, 4.6GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 5 7600 (6 Cores, 12 Threads, 5.1GHz, Wraith Stealth)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i5-14400F (10 Cores, 16 Threads, 4.7GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 5700X3D (8 Cores, 16 Threads, 100MB Cache 3D V-Cache)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 5 7600')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 5 7600X (6 Cores, 12 Threads, 5.3GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 5 7600X')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 5800X3D (8 Cores, 16 Threads, 3D V-Cache)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 7700X (8 Cores, 16 Threads, 5.4GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i5-14600K (14 Cores, 20 Threads, 5.3GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core Ultra 5 245K (14 Cores, 14 Threads, Arrow Lake, 5.2GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i5-14600K')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 7700X')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 9700X (8 Cores, 16 Threads, Zen 5, 5.5GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i7-14700K (20 Cores, 28 Threads, 5.6GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core Ultra 7 265K (20 Cores, 20 Threads, Arrow Lake, 5.5GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i7-14700K')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 7800X3D (8 Cores, 16 Threads, 104MB 3D V-Cache)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 9 9900X (12 Cores, 24 Threads, Zen 5, 5.6GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 9800X3D (8 Cores, 16 Threads, 2nd Gen 3D V-Cache, 5.2GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 9 9900X')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 7800X3D (3D V-Cache)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i9-14900K (24 Cores, 32 Threads, 6.0GHz Thermal Velocity)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i9-14900K')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 9 9950X (16 Cores, 32 Threads, Zen 5, 5.7GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 9800X3D (2nd Gen V-Cache)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core Ultra 9 285K (24 Cores, 24 Threads, Arrow Lake, 5.7GHz)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 9 9950X (16-Core Flagship)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Boxed Processor Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 9 9950X3D (16 Cores, 32 Threads, Extreme V-Cache Gaming & Creator)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 + 2 Years Extended Brand Warranty (Upon Online Registration)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 3050 6GB GDDR6 Solo')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASRock India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASSRock AMD Radeon RX 6600 Challenger D 8GB')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASRock India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock AMD Radeon RX 6600 Challenger D 8GB')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASRock India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASSRock AMD Radeon RX 7600 Challenger 8GB OC')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASRock India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock AMD Radeon RX 7600 Challenger 8GB OC')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Intel Global Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Arc A770 16GB GDDR6 Limited Edition')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 + 2 Years Extended Brand Warranty (Upon Online Registration)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4060 8GB Twin Edge')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official NVIDIA Founders Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 4060 8GB')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Sapphire India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pulse AMD Radeon RX 7600 XT 16GB OC')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Sapphire India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pulse AMD Radeon RX 7700 XT 12GB Gaming')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official NVIDIA Founders Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 4060 Ti 8GB')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 + 2 Years Extended Brand Warranty (Upon Online Registration)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4060 Ti 16GB Twin Edge')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Sapphire India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pulse AMD Radeon RX 7800 XT 16GB Gaming')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Radeon Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Radeon RX 7800 XT 16GB')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Sapphire India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pure AMD Radeon RX 7900 GRE 16GB OC')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Sapphire India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pure AMD Radeon RX 7900 GRE 16GB White')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 + 2 Years Extended Brand Warranty (Upon Online Registration)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4070 Super 12GB Twin Edge')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official NVIDIA Founders Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 4070 Super 12GB')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Sapphire India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pulse AMD Radeon RX 7900 XT 20GB')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Sapphire India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pulse AMD Radeon RX 7900 XT 20GB Gaming')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official NVIDIA Founders Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 5070 12GB GDDR7')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 + 2 Years Extended Brand Warranty (Upon Online Registration)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4070 Ti Super 16GB Trinity Black')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 + 2 Years Extended Brand Warranty (Upon Online Registration)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4070 Ti Super 16GB Trinity')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official NVIDIA Founders Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 4070 Ti Super 16GB')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Sapphire India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Nitro+ AMD Radeon RX 7900 XTX 24GB Vapor-X')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official AMD Radeon Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Radeon RX 7900 XTX 24GB')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 + 2 Years Extended Brand Warranty (Upon Online Registration)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4080 Super 16GB Trinity OC')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS TUF Gaming GeForce RTX 4080 Super 16GB OC')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official NVIDIA Founders Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 4080 Super 16GB')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 + 2 Years Extended Brand Warranty (Upon Online Registration)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 5080 16GB GDDR7 Solid OC')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI GeForce RTX 5080 16GB GDDR7 Suprim Liquid')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official NVIDIA Founders Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 5080 16GB GDDR7')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix GeForce RTX 4090 24GB GDDR6X OC Edition')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix GeForce RTX 4090 24GB White Edition')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official NVIDIA Founders Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 4090 24GB')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Astral GeForce RTX 5090 32GB GDDR7 Liquid Extreme')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official NVIDIA Founders Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 5090 32GB GDDR7 (Asus Astral / Titan Edition)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI A520M-A PRO')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASRock India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock B450M-HDV R4.0 Micro-ATX (AM4)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASRock India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock B450M-HDV R4.0')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI PRO H610M-E DDR4')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI PRO H610M-E DDR4 Micro-ATX (LGA1700)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS Prime B550M-K')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS Prime B550M-K Micro-ATX (AM4)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI PRO B760M-P DDR4')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASRock India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock B650M-HDV/M.2')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASRock India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock B650M HDV/M.2 DDR5 Micro-ATX (AM5)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI Pro B650M-P DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI B760M Bomber WiFi DDR5 Micro-ATX (LGA1700)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI B550 Gaming Plus')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Gigabyte India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte B760M DS3H AX DDR5 WiFi')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG B550 TOMAHAWK MAX WIFI')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Gigabyte India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte B650 Gaming X AX WiFi DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASRock India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock B860M Pro RS WiFi DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI B650 Gaming Plus WiFi')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Gigabyte India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte B860M AORUS ELITE AX DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG B760 Tomahawk WiFi DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Gigabyte India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte B650 Gaming X AX WiFi DDR5 (AM5)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG B650 Tomahawk WiFi')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG B860 TOMAHAWK WIFI DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG B760 Tomahawk WiFi')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI PRO Z790-P WiFi DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix B650-A Gaming WiFi')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS TUF Gaming B650-Plus WiFi')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASRock India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock Z890 Pro RS WiFi DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix B650-A Gaming WiFi White Edition (AM5)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Gigabyte India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte Z890 EAGLE AX DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI PRO Z890-P WiFi DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Gigabyte India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte X670 AORUS Elite AX DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Gigabyte India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte Z890 AORUS ELITE AX DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG X670E TOMAHAWK WIFI')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG X670E Tomahawk WiFi (AM5 PCIe 5.0)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG Z890 TOMAHAWK WIFI DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS TUF Gaming Z890-PLUS WiFi')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix Z890-A Gaming WiFi DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix Z790-E Gaming WiFi II')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix X870E-E Gaming WiFi')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix Z890-E Gaming WiFi DDR5')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Crosshair X670E Hero')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Maximus Z790 Dark Hero')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Maximus Z790 Dark Hero (LGA1700 Flagship)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official ASUS India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Maximus Z890 Hero')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MEG X870E GODLIKE Flagship WiFi 7 (AM5 Ultra)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official MSI India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MEG X870E GODLIKE Flagship PCIe 5.0')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official DeepCool Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool PK550D 550W 80 Plus Bronze Power Supply')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official DeepCool Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool PK550D 550W 80+ Bronze Power Supply')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official MSI MAG Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A650BN 650W 80 Plus Bronze Power Supply')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official MSI MAG Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A650BN 650W 80+ Bronze Gaming PSU')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Cooler Master Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Cooler Master MWE 650W 80+ Bronze')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Cooler Master Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Cooler Master MWE 750W 80+ Bronze V2 230V')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Cooler Master Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Cooler Master MWE 750W V2 Bronze')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 to 10 Years Official DeepCool Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool PM750D 750W 80 Plus Gold Power Supply')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 to 10 Years Official DeepCool Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool PM750D 750W 80+ Gold Non-Modular')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official MSI MAG Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A750GL PCIE5 750W 80+ Gold Fully Modular ATX 3.0')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official MSI MAG Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A750GL PCIE5 750W ATX 3.0 80 Plus Gold Modular')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official MSI MAG Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A850GL PCIE5 850W ATX 3.0 80 Plus Gold Modular')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official MSI MAG Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A850GL PCIE5 850W 80+ Gold Fully Modular ATX 3.0')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair RM750e 750W ATX 3.0 Gold')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official Seasonic Global Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Focus GX-750 750W 80+ Gold Modular')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official Seasonic Global Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Focus GX-750 750W 80 Plus Gold Modular')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 to 10 Years Official be quiet! Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('be quiet! Pure Power 12 M 850W ATX 3.0 80 Plus Gold Modular')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 to 10 Years Official be quiet! Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('be quiet! Pure Power 12 M 850W 80+ Gold ATX 3.0 Modular')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair RM850e 850W ATX 3.0 Gold')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official Seasonic Global Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Focus GX-850 850W ATX 3.0 PCIe 5.0 Gold')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official Seasonic Global Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Focus GX-850 ATX 3.0 PCIe 5.0 850W Gold Modular')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 to 10 Years Official Thermaltake Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermaltake Toughpower GF3 1000W 80+ Gold ATX 3.0')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 to 10 Years Official Thermaltake Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermaltake Toughpower GF3 1000W 80 Plus Gold ATX 3.0 PCIe 5.0')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair RM1000x 1000W ATX 3.0 Gold')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair HX1000i 1000W 80 Plus Platinum Fully Modular ATX 3.0')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair HX1000i 1000W 80+ Platinum Fully Modular ATX 3.0')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official ASUS ROG/TUF Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Thor 1200W Platinum II OLED ATX 3.0')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official Seasonic Global Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Prime TX-1300 1300W 80+ Titanium ATX 3.0')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official Seasonic Global Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Prime TX-1300 ATX 3.0 Titanium 1300W Fully Modular')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official Seasonic Global Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Prime TX-1600 ATX 3.0 Titanium 1600W Flagship Modular')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years Official Seasonic Global Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Prime TX-1600 1600W 80+ Titanium ATX 3.0 Flagship')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime Kingston Fury Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston Fury Beast 8GB DDR4 3200MHz')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime Kingston Fury Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston Fury Beast 8GB DDR4 3200MHz CL16')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years / Limited Lifetime Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Vengeance LPX 16GB (2x8GB) DDR4 3200MHz')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime G.Skill Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Ripjaws V 16GB (2x8GB) DDR4 3600MHz CL18')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime TeamGroup Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('TeamGroup T-Force Delta RGB 16GB (2x8GB) DDR4 3600MHz White')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime TeamGroup Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('TeamGroup T-Force Delta RGB 16GB (2x8GB) DDR4 3600MHz')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime Kingston Fury Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston Fury Beast 16GB DDR5 5600MHz')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years / Limited Lifetime Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Vengeance LPX 32GB (2x16GB) DDR4 3200MHz')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime G.Skill Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Ripjaws V 32GB (2x16GB) DDR4 3600MHz CL18')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial Pro 32GB (2x16GB) DDR5 5600MHz CL46')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial Pro 32GB (2x16GB) DDR5 5600MHz CL46 Plug-and-Play')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years / Limited Lifetime Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Vengeance 32GB (2x16GB) DDR5 6000MHz')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime TeamGroup Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('TeamGroup T-Force Delta RGB 32GB (2x16GB) DDR5 6000MHz CL30')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime TeamGroup Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('TeamGroup T-Force Delta RGB 32GB (2x16GB) DDR5 6000MHz CL30 Black')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime G.Skill Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Trident Z5 Neo RGB 32GB DDR5 6000MHz')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime Kingston Fury Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston Fury Renegade RGB 32GB (2x16GB) DDR5 6400MHz CL32')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years / Limited Lifetime Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Dominator Titanium RGB 32GB (2x16GB) DDR5 6000MHz CL30 Gray')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years / Limited Lifetime Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Dominator Titanium RGB 32GB (2x16GB) DDR5 6000MHz CL30')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime G.Skill Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Trident Z5 Royal 32GB (2x16GB) DDR5 7200MHz CL34 Gold')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime G.Skill Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Trident Z5 Royal Gold 32GB (2x16GB) DDR5 7200MHz CL34')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years / Limited Lifetime Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Vengeance 64GB (2x32GB) DDR5 6000MHz')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime G.Skill Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Trident Z5 RGB 64GB (2x32GB) DDR5 6400MHz CL32 Black')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime G.Skill Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Trident Z5 RGB 64GB (2x32GB) DDR5 6400MHz CL32')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years / Limited Lifetime Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Dominator Titanium RGB 64GB (2x32GB) DDR5 6000MHz CL30 White')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years / Limited Lifetime Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Dominator Titanium RGB 64GB (2x32GB) DDR5 6000MHz CL30')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Limited Lifetime G.Skill Manufacturer Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Ripjaws S5 128GB (4x32GB) DDR5 6000MHz Titan Kit')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '10 Years / Limited Lifetime Corsair Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Vengeance 192GB (4x48GB) DDR5 5200MHz Workstation Kit')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Kingston Warranty (or 320 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston NV2 500GB PCIe 4.0 NVMe M.2 (3500 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '3 Years Official Kingston Warranty (or 320 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston NV2 500GB PCIe 4.0 NVMe SSD (3500MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 500GB PCIe 4.0 NVMe M.2 (4700 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 500GB PCIe 4.0 3D NAND NVMe SSD')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Western Digital Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Blue SN580 1TB PCIe 4.0 NVMe (4150 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Western Digital Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Blue SN580 1TB NVMe PCIe Gen 4.0')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 1TB PCIe 4.0 NVMe M.2 (5000 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 1TB PCIe 4.0 NVMe SSD')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial MX500 1TB 2.5-inch SATA III SSD (560 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial MX500 1TB 3D NAND SATA 2.5-Inch SSD')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Western Digital Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('WD Black SN770 1TB PCIe 4.0 NVMe')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Lexar India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lexar NM790 1TB PCIe 4.0 NVMe with Heatsink (7400 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Lexar India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lexar NM790 1TB PCIe Gen4 NVMe with Heatsink (7400MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Samsung Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 870 EVO 1TB SATA 2.5-Inch SSD')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Samsung Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 870 EVO 1TB 2.5-inch SATA III SSD (560 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Kingston Warranty (or 1600 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston KC3000 1TB PCIe 4.0 NVMe TLC (7000 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Kingston Warranty (or 1600 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston KC3000 1TB PCIe 4.0 NVMe M.2 SSD')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Western Digital Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('WD Black SN850X 1TB PCIe 4.0 Gaming NVMe (7300 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Western Digital Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Black SN850X 1TB PCIe Gen4 NVMe Gaming SSD')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 2TB PCIe 4.0 3D NAND NVMe SSD')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 2TB PCIe 4.0 NVMe M.2 (5000 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Western Digital Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Blue SN580 2TB NVMe PCIe Gen 4.0')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Western Digital Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Blue SN580 2TB PCIe 4.0 NVMe (4150 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Samsung Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 990 Pro 1TB PCIe 4.0 NVMe')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Lexar India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lexar NM790 2TB PCIe 4.0 NVMe without Heatsink (7400 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Lexar India Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lexar NM790 2TB PCIe Gen4 NVMe SSD (7400MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Samsung Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 870 EVO 2TB 2.5-Inch SATA SSD')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Samsung Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 870 EVO 2TB 2.5-inch SATA III SSD (560 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Kingston Warranty (or 1600 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston KC3000 2TB PCIe 4.0 NVMe TLC (7000 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Kingston Warranty (or 1600 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston KC3000 2TB PCIe 4.0 NVMe SSD')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial T700 1TB PCIe 5.0 Extreme NVMe (11,700 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Western Digital Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Black SN850X 2TB PCIe Gen4 NVMe Gaming SSD')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial T700 1TB PCIe Gen5 NVMe SSD (11,700 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Western Digital Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('WD Black SN850X 2TB PCIe 4.0 Gaming NVMe (7300 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Samsung Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 990 Pro 2TB PCIe 4.0 NVMe')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial T705 2TB PCIe 5.0 NVMe (14,500 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Western Digital Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('WD Black SN850X 4TB PCIe 4.0 Gaming NVMe (7300 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Western Digital Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Black SN850X 4TB PCIe Gen4 NVMe SSD')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Samsung Warranty (or 1200 TBW)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 990 Pro 4TB PCIe 4.0 NVMe')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial T705 4TB PCIe Gen5 NVMe with Heatsink (14,500 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = '5 Years Official Crucial Micron Warranty' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial T705 4TB PCIe 5.0 Flagship NVMe (14,500 MB/s)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Authentic Factory Sealed Retail Syringe' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair TM30 High-Performance Thermal Paste (3g)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Authentic Factory Sealed Packaging (Direct Arctic RMA)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic MX-4 High Performance Thermal Compound (4g)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Authentic Factory Sealed Verification Certificate (Thermal Grizzly)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermal Grizzly Kryonaut High Performance Paste (1g)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Authentic Factory Sealed Packaging (Direct Arctic RMA)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic MX-6 Extreme High Thermal Conductivity Paste with Spatula (4g)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Authentic Factory Sealed Syringe (Noctua Austria)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Noctua NT-H1 Hybrid Thermal Compound (3.5g)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Authentic Factory Sealed Syringe (Noctua Austria)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Noctua NT-H2 Pro-Grade Next-Gen Thermal Compound (3.5g with Cleaning Wipes)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Authentic Factory Sealed KPx Compound (Kingpin Cooling)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingpin Cooling KPx High Performance Thermal Compound (1.5g with Spreader)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Authentic Factory Sealed Verification Certificate (Thermal Grizzly)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermal Grizzly Conductonaut Liquid Metal Compound (1g, Conductive)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Authentic Factory Sealed Verification Certificate (Thermal Grizzly)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermal Grizzly Kryonaut Extreme Enthusiast Overclocking Paste (2g Pink Edition)')) AND (warranty IS NULL OR warranty = '');
UPDATE public.components SET warranty = 'Authentic Factory Sealed Verification Certificate (Thermal Grizzly)' WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermal Grizzly Kryonaut High Performance Paste (5.5g Value Syringe)')) AND (warranty IS NULL OR warranty = '');

-- 3. Idempotently insert any missing components (including LGA1851 motherboards)
INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Ant Esports ICE-112 Mid-Tower Mesh Case', 'case', 3199, 25, true, 'Ant Esports', '1 to 2 Years Official Brand Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid-Tower (4x Auto-RGB Fans)', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Ant Esports ICE-112 Mid-Tower Mesh Case'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Ant Esports ICE-112 Mid Tower Mesh', 'case', 3499, 14, true, 'Ant Esports', '1 to 2 Years Official Brand Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid Tower', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Ant Esports ICE-112 Mid Tower Mesh'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG Forge 120A Airflow Case (6x Auto-RGB Fans Included)', 'case', 3499, 20, true, 'MSI', '2 Years Official MSI Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid-Tower High-Airflow Mesh', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG Forge 120A Airflow Case (6x Auto-RGB Fans Included)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG Forge 120A Airflow with 6x Auto-RGB Fans', 'case', 3799, 16, true, 'MSI', '2 Years Official MSI Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid-Tower Mesh', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG Forge 120A Airflow with 6x Auto-RGB Fans'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool CC560 V2 ARGB High-Airflow Mid-Tower Case', 'case', 3899, 18, true, 'DeepCool', '1 to 2 Years Official Brand Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid-Tower Tempered Glass', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool CC560 V2 ARGB High-Airflow Mid-Tower Case'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Deepcool CC560 V2 ARGB Mid-Tower Tempered Glass', 'case', 3999, 15, true, 'DeepCool', '1 to 2 Years Official Brand Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid-Tower', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Deepcool CC560 V2 ARGB Mid-Tower Tempered Glass'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Montech AIR 903 MAX High-Airflow Case (4x 140mm PWM Fans)', 'case', 5899, 16, true, 'Montech', '1 to 2 Years Official Brand Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid-Tower High-Airflow', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Montech AIR 903 MAX High-Airflow Case (4x 140mm PWM Fans)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair 4000D Airflow Tempered Glass Mid-Tower', 'case', 6499, 15, true, 'Corsair', '2 Years Official Corsair Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid-Tower RapidRoute Mesh', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair 4000D Airflow Tempered Glass Mid-Tower'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair 4000D Airflow Tempered Glass', 'case', 7299, 10, true, 'Corsair', '2 Years Official Corsair Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid Tower', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair 4000D Airflow Tempered Glass'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT H5 Flow RGB Compact Mid-Tower (Tempered Glass)', 'case', 7999, 14, true, 'NZXT', '2 Years Official NZXT Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid-Tower Dedicated GPU Duct', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H5 Flow RGB Compact Mid-Tower (Tempered Glass)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Lian Li Lancool 216 RGB High-Airflow Mid-Tower (2x 160mm Fans)', 'case', 7999, 15, true, 'Lian Li', '2 Years Official Lian Li Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid-Tower High-Performance Mesh', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lian Li Lancool 216 RGB High-Airflow Mid-Tower (2x 160mm Fans)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Lian Li Lancool 216 RGB High Airflow', 'case', 8999, 12, true, 'Lian Li', '2 Years Official Lian Li Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid Tower', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lian Li Lancool 216 RGB High Airflow'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT H6 Flow Dual-Chamber Compact Panoramic Glass (Black)', 'case', 9999, 10, true, 'NZXT', '2 Years Official NZXT Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Dual-Chamber Mid-Tower', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H6 Flow Dual-Chamber Compact Panoramic Glass (Black)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Montech King 95 Pro Curved Panoramic Tempered Glass Showcase', 'case', 11499, 10, true, 'Montech', '1 to 2 Years Official Brand Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Dual-Chamber Curved Showcase (6x ARGB Fans)', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Montech King 95 Pro Curved Panoramic Tempered Glass Showcase'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT H6 Flow Dual-Chamber RGB Panoramic Glass Case', 'case', 11499, 12, true, 'NZXT', '2 Years Official NZXT Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Dual-Chamber Compact Glass', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H6 Flow Dual-Chamber RGB Panoramic Glass Case'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT H7 Flow (2024) High-Airflow Perforated Mid-Tower', 'case', 11999, 8, true, 'NZXT', '2 Years Official NZXT Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid-Tower E-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H7 Flow (2024) High-Airflow Perforated Mid-Tower'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Fractal Design North Mesh Walnut Mid-Tower (Real Wood Front)', 'case', 12999, 8, true, 'Fractal Design', '2 Years Official Fractal Design Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Architectural Wood-Accented Mid-Tower', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Fractal Design North Mesh Walnut Mid-Tower (Real Wood Front)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Montech King 95 Pro Curved Glass Panoramic Showcase (White)', 'case', 12999, 7, true, 'Montech', '1 to 2 Years Official Brand Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Dual-Chamber Curved Glass', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Montech King 95 Pro Curved Glass Panoramic Showcase (White)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair 5000D Core Airflow High-Airflow Tempered Glass', 'case', 13999, 9, true, 'Corsair', '2 Years Official Corsair Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Large Mid-Tower 360mm Multi-Mount', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair 5000D Core Airflow High-Airflow Tempered Glass'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Fractal Design North Mesh Charcoal Black (Real Oak Wood Slat Front)', 'case', 14499, 6, true, 'Fractal Design', '2 Years Official Fractal Design Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Designer Mid-Tower', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Fractal Design North Mesh Charcoal Black (Real Oak Wood Slat Front)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT H9 Flow Dual-Chamber Seamless Glass Showcase', 'case', 14999, 8, true, 'NZXT', '2 Years Official NZXT Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Dual-Chamber Panoramic Tempered Glass', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H9 Flow Dual-Chamber Seamless Glass Showcase'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Lian Li O11 Dynamic EVO RGB Dual-Chamber Showcase', 'case', 15499, 10, true, 'Lian Li', '2 Years Official Lian Li Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Dual-Chamber Reversible Glass Showcase', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lian Li O11 Dynamic EVO RGB Dual-Chamber Showcase'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT H9 Flow Dual-Chamber Glass', 'case', 15999, 6, true, 'NZXT', '2 Years Official NZXT Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Dual Chamber', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT H9 Flow Dual-Chamber Glass'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Lian Li O11 Dynamic EVO RGB Dual-Chamber', 'case', 17499, 6, true, 'Lian Li', '2 Years Official Lian Li Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Mid Tower', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lian Li O11 Dynamic EVO RGB Dual-Chamber'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'HYTE Y60 Panoramic 3-Piece Tempered Glass Case (PCIe 4.0 Riser)', 'case', 18999, 6, true, 'HYTE', '2 Years Official HYTE Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Panoramic Beveled Showcase with Riser', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('HYTE Y60 Panoramic 3-Piece Tempered Glass Case (PCIe 4.0 Riser)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair iCUE 5000T RGB Premium Mid-Tower with 208 Individually Addressable LEDs', 'case', 34999, 3, true, 'Corsair', '2 Years Official Corsair Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Premium Mid-Tower', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair iCUE 5000T RGB Premium Mid-Tower with 208 Individually Addressable LEDs'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'HYTE Y70 Touch 4K Integrated 14.1" Capacitive Display Showcase', 'case', 36999, 4, true, 'HYTE', '2 Years Official HYTE Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Flagship 4K Touchscreen Corner Showcase', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('HYTE Y70 Touch 4K Integrated 14.1" Capacitive Display Showcase'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'HYTE Y70 Touch Infinite with 4K Integrated Touchscreen', 'case', 38999, 3, true, 'HYTE', '2 Years Official HYTE Warranty', NULL, NULL, NULL, NULL, NULL, NULL, 'Panoramic Dual-Chamber 4K Display', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('HYTE Y70 Touch Infinite with 4K Integrated Touchscreen'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool AG300 Compact 3-Heatpipe Air Cooler', 'cooling', 1299, 20, true, 'DeepCool', '3 Years Official DeepCool Cooler Warranty', NULL, NULL, NULL, NULL, '150W TDP', NULL, 'Single Tower 92mm', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool AG300 Compact 3-Heatpipe Air Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool AG400 ARGB 120mm Single Tower CPU Cooler', 'cooling', 1899, 30, true, 'DeepCool', '3 Years Official DeepCool Cooler Warranty', 'Universal', NULL, NULL, NULL, NULL, NULL, 'Air Cooler (120mm)', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool AG400 ARGB 120mm Single Tower CPU Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool AG400 ARGB Tower Cooler', 'cooling', 2199, 18, true, 'DeepCool', '3 Years Official DeepCool Cooler Warranty', NULL, NULL, NULL, NULL, '220W TDP', NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool AG400 ARGB Tower Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool AK400 Digital Display Air Cooler', 'cooling', 2999, 22, true, 'DeepCool', '3 Years Official DeepCool Cooler Warranty', 'Universal', NULL, NULL, NULL, NULL, NULL, 'Air Cooler with LCD Temp Display', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool AK400 Digital Display Air Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Thermalright Peerless Assassin 120 SE ARGB Dual Tower Cooler', 'cooling', 3699, 25, true, 'Thermalright', '3 to 5 Years Official Thermalright Warranty', 'Universal', NULL, NULL, NULL, NULL, NULL, 'Dual-Tower Air Cooler (6 Heatpipes)', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermalright Peerless Assassin 120 SE ARGB Dual Tower Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Thermalright Peerless Assassin 120 SE Dual-Tower ARGB', 'cooling', 3799, 18, true, 'Thermalright', '3 to 5 Years Official Thermalright Warranty', NULL, NULL, NULL, NULL, '245W TDP', NULL, 'Dual-Tower 120mm', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermalright Peerless Assassin 120 SE Dual-Tower ARGB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Thermalright Phantom Spirit 120 EVO Dual Tower Cooler', 'cooling', 4499, 18, true, 'Thermalright', '3 to 5 Years Official Thermalright Warranty', 'Universal', NULL, NULL, NULL, NULL, NULL, 'Dual-Tower Air Cooler (7 Heatpipes)', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermalright Phantom Spirit 120 EVO Dual Tower Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Thermalright Phantom Spirit 120 EVO 7-Heatpipe Air Cooler', 'cooling', 4699, 14, true, 'Thermalright', '3 to 5 Years Official Thermalright Warranty', NULL, NULL, NULL, NULL, '280W TDP', NULL, 'Dual-Tower 120mm', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermalright Phantom Spirit 120 EVO 7-Heatpipe Air Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool LE520 240mm ARGB Liquid AIO Cooler', 'cooling', 4999, 16, true, 'DeepCool', '3 Years Official DeepCool Cooler Warranty', 'Universal', NULL, NULL, NULL, NULL, NULL, '240mm Liquid AIO', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool LE520 240mm ARGB Liquid AIO Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool AK620 Dual-Tower Cooler', 'cooling', 5699, 12, true, 'DeepCool', '3 Years Official DeepCool Cooler Warranty', NULL, NULL, NULL, NULL, '260W TDP', NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool AK620 Dual-Tower Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool AK620 Digital Dual-Tower Cooler with Real-Time Display', 'cooling', 5899, 15, true, 'DeepCool', '3 Years Official DeepCool Cooler Warranty', 'Universal', NULL, NULL, NULL, NULL, NULL, 'Dual-Tower with Real-Time Status Display', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool AK620 Digital Dual-Tower Cooler with Real-Time Display'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool LE520 240mm ARGB AIO Liquid', 'cooling', 5999, 10, true, 'DeepCool', '3 Years Official DeepCool Cooler Warranty', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool LE520 240mm ARGB AIO Liquid'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Arctic Liquid Freezer III 240 ARGB Liquid Cooler', 'cooling', 7499, 14, true, 'Arctic', '6 Years Official Arctic Manufacturer Warranty', 'Universal', NULL, NULL, NULL, NULL, NULL, '240mm Liquid AIO with VRM Fan', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic Liquid Freezer III 240 ARGB Liquid Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Arctic Liquid Freezer III 240 ARGB All-In-One Liquid Cooler', 'cooling', 8499, 12, true, 'Arctic', '6 Years Official Arctic Manufacturer Warranty', NULL, NULL, NULL, NULL, '300W TDP', NULL, '240mm AIO (38mm Radiator)', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic Liquid Freezer III 240 ARGB All-In-One Liquid Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool LT720 360mm High-Performance Liquid AIO Cooler', 'cooling', 8999, 12, true, 'DeepCool', '5 Years Official DeepCool Liquid AIO Warranty', 'Universal', NULL, NULL, NULL, NULL, NULL, '360mm Liquid AIO', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool LT720 360mm High-Performance Liquid AIO Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Arctic Liquid Freezer III 360 ARGB Liquid Cooler', 'cooling', 9499, 15, true, 'Arctic', '6 Years Official Arctic Manufacturer Warranty', 'Universal', NULL, NULL, NULL, NULL, NULL, '360mm Liquid AIO with VRM Fan', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic Liquid Freezer III 360 ARGB Liquid Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Noctua NH-D15 chromax.black Dual-Tower Elite Cooler', 'cooling', 9999, 10, true, 'Noctua', '6 Years Official Noctua Manufacturer Warranty', 'Universal', NULL, NULL, NULL, NULL, NULL, 'Dual-Tower 140mm Silent Air Cooler', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Noctua NH-D15 chromax.black Dual-Tower Elite Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Noctua NH-D15 Chromax.Black Dual-Tower Flagship Air Cooler', 'cooling', 9999, 8, true, 'Noctua', '6 Years Official Noctua Manufacturer Warranty', NULL, NULL, NULL, NULL, '250W TDP', NULL, 'Dual-Tower 140mm', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Noctua NH-D15 Chromax.Black Dual-Tower Flagship Air Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Arctic Liquid Freezer III 360 ARGB High-Performance AIO Cooler', 'cooling', 10499, 10, true, 'Arctic', '6 Years Official Arctic Manufacturer Warranty', NULL, NULL, NULL, NULL, '350W TDP', NULL, '360mm AIO', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic Liquid Freezer III 360 ARGB High-Performance AIO Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT Kraken 240 RGB Liquid Cooler with 1.54" LCD Display', 'cooling', 12499, 8, true, 'NZXT', '6 Years Official NZXT Warranty', 'Universal', NULL, NULL, NULL, NULL, NULL, '240mm Liquid AIO with LCD', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT Kraken 240 RGB Liquid Cooler with 1.54" LCD Display'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT Kraken 240 RGB High-Performance Liquid Cooler', 'cooling', 12499, 9, true, 'NZXT', '6 Years Official NZXT Warranty', NULL, NULL, NULL, NULL, '280W TDP', NULL, '240mm AIO with 1.54-inch Display', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT Kraken 240 RGB High-Performance Liquid Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair H150 RGB 360mm AIO Liquid', 'cooling', 13499, 8, true, 'Corsair', '5 Years Official Corsair Hydro/iCUE Warranty', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair H150 RGB 360mm AIO Liquid'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT Kraken 360 Elite RGB with 2.36" Wide-Angle LCD Display', 'cooling', 24999, 6, true, 'NZXT', '6 Years Official NZXT Warranty', 'Universal', NULL, NULL, NULL, NULL, NULL, '360mm Liquid AIO with Custom LCD GIF', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT Kraken 360 Elite RGB with 2.36" Wide-Angle LCD Display'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Lian Li Galahad II LCD 360mm ARGB Liquid Cooler', 'cooling', 24999, 4, true, 'Lian Li', '5 Years Official Lian Li Warranty', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lian Li Galahad II LCD 360mm ARGB Liquid Cooler'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NZXT Kraken Elite 360 RGB with 2.36-inch 60Hz LCD Screen', 'cooling', 26999, 6, true, 'NZXT', '6 Years Official NZXT Warranty', NULL, NULL, NULL, NULL, '350W TDP', NULL, '360mm AIO LCD Display', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NZXT Kraken Elite 360 RGB with 2.36-inch 60Hz LCD Screen'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Ryujin III 360 ARGB with 3.5-inch OLED Display', 'cooling', 32999, 4, true, 'ASUS', '5 Years Official ASUS ROG/TUF Warranty', NULL, NULL, NULL, NULL, '380W TDP', NULL, '360mm AIO OLED Screen', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Ryujin III 360 ARGB with 3.5-inch OLED Display'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Ryujin III 360 ARGB Liquid Cooler with 3.5" Full-Color LCD', 'cooling', 34999, 4, true, 'ASUS', '5 Years Official ASUS ROG/TUF Warranty', 'Universal', NULL, NULL, NULL, NULL, NULL, '360mm Asetek 8th Gen LCD AIO', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Ryujin III 360 ARGB Liquid Cooler with 3.5" Full-Color LCD'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Core i3-12100F (4 Cores, 8 Threads, 4.3GHz)', 'cpu', 6899, 15, true, 'Intel', '3 Years Official Intel Boxed Processor Warranty', 'LGA1700', NULL, NULL, NULL, '58W', NULL, NULL, 52, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i3-12100F (4 Cores, 8 Threads, 4.3GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Core i5-12400F (6 Cores, 12 Threads, 4.4GHz)', 'cpu', 9299, 22, true, 'Intel', '3 Years Official Intel Boxed Processor Warranty', 'LGA1700', NULL, NULL, NULL, '65W', NULL, NULL, 64, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i5-12400F (6 Cores, 12 Threads, 4.4GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 5 5600 (6 Cores, 12 Threads, 4.4GHz)', 'cpu', 9899, 20, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM4', NULL, NULL, NULL, '65W', NULL, NULL, 60, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 5 5600 (6 Cores, 12 Threads, 4.4GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 5 5600X', 'cpu', 13499, 15, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM4', NULL, NULL, NULL, '65W', NULL, NULL, 55, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 5 5600X'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Core i5-13400F (10 Cores, 16 Threads, 4.6GHz)', 'cpu', 16499, 14, true, 'Intel', '3 Years Official Intel Boxed Processor Warranty', 'LGA1700', NULL, NULL, NULL, '65W', NULL, NULL, 72, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i5-13400F (10 Cores, 16 Threads, 4.6GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 5 7600 (6 Cores, 12 Threads, 5.1GHz, Wraith Stealth)', 'cpu', 17499, 18, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '65W', NULL, NULL, 75, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 5 7600 (6 Cores, 12 Threads, 5.1GHz, Wraith Stealth)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Core i5-14400F (10 Cores, 16 Threads, 4.7GHz)', 'cpu', 17999, 12, true, 'Intel', '3 Years Official Intel Boxed Processor Warranty', 'LGA1700', NULL, NULL, NULL, '65W', NULL, NULL, 75, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i5-14400F (10 Cores, 16 Threads, 4.7GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 7 5700X3D (8 Cores, 16 Threads, 100MB Cache 3D V-Cache)', 'cpu', 18999, 14, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM4', NULL, NULL, NULL, '105W', NULL, NULL, 78, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 5700X3D (8 Cores, 16 Threads, 100MB Cache 3D V-Cache)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 5 7600', 'cpu', 18999, 12, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '65W', NULL, NULL, 66, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 5 7600'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 5 7600X (6 Cores, 12 Threads, 5.3GHz)', 'cpu', 19299, 15, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '105W', NULL, NULL, 80, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 5 7600X (6 Cores, 12 Threads, 5.3GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 5 7600X', 'cpu', 20999, 10, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '105W', NULL, NULL, 72, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 5 7600X'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 7 5800X3D (8 Cores, 16 Threads, 3D V-Cache)', 'cpu', 26999, 8, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM4', NULL, NULL, NULL, '105W', NULL, NULL, 82, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 5800X3D (8 Cores, 16 Threads, 3D V-Cache)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 7 7700X (8 Cores, 16 Threads, 5.4GHz)', 'cpu', 26999, 12, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '105W', NULL, NULL, 85, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 7700X (8 Cores, 16 Threads, 5.4GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Core i5-14600K (14 Cores, 20 Threads, 5.3GHz)', 'cpu', 27499, 10, true, 'Intel', '3 Years Official Intel Boxed Processor Warranty', 'LGA1700', NULL, NULL, NULL, '125W', NULL, NULL, 86, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i5-14600K (14 Cores, 20 Threads, 5.3GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Core Ultra 5 245K (14 Cores, 14 Threads, Arrow Lake, 5.2GHz)', 'cpu', 28999, 8, true, 'Intel', '3 Years Official Intel Boxed Processor Warranty', 'LGA1851', NULL, NULL, NULL, '125W', NULL, NULL, 88, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core Ultra 5 245K (14 Cores, 14 Threads, Arrow Lake, 5.2GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Core i5-14600K', 'cpu', 29499, 8, true, 'Intel', '3 Years Official Intel Boxed Processor Warranty', 'LGA1700', NULL, NULL, NULL, '125W', NULL, NULL, 77, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i5-14600K'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 7 7700X', 'cpu', 29999, 8, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '105W', NULL, NULL, 78, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 7700X'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 7 9700X (8 Cores, 16 Threads, Zen 5, 5.5GHz)', 'cpu', 31999, 10, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '65W', NULL, NULL, 91, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 9700X (8 Cores, 16 Threads, Zen 5, 5.5GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Core i7-14700K (20 Cores, 28 Threads, 5.6GHz)', 'cpu', 36999, 11, true, 'Intel', '3 Years Official Intel Boxed Processor Warranty', 'LGA1700', NULL, NULL, NULL, '125W', NULL, NULL, 91, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i7-14700K (20 Cores, 28 Threads, 5.6GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Core Ultra 7 265K (20 Cores, 20 Threads, Arrow Lake, 5.5GHz)', 'cpu', 37999, 7, true, 'Intel', '3 Years Official Intel Boxed Processor Warranty', 'LGA1851', NULL, NULL, NULL, '125W', NULL, NULL, 93, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core Ultra 7 265K (20 Cores, 20 Threads, Arrow Lake, 5.5GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Core i7-14700K', 'cpu', 38999, 7, true, 'Intel', '3 Years Official Intel Boxed Processor Warranty', 'LGA1700', NULL, NULL, NULL, '125W', NULL, NULL, 88, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i7-14700K'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 7 7800X3D (8 Cores, 16 Threads, 104MB 3D V-Cache)', 'cpu', 38999, 12, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '120W', NULL, NULL, 95, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 7800X3D (8 Cores, 16 Threads, 104MB 3D V-Cache)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 9 9900X (12 Cores, 24 Threads, Zen 5, 5.6GHz)', 'cpu', 41999, 8, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '120W', NULL, NULL, 92, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 9 9900X (12 Cores, 24 Threads, Zen 5, 5.6GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 7 9800X3D (8 Cores, 16 Threads, 2nd Gen 3D V-Cache, 5.2GHz)', 'cpu', 46999, 9, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '120W', NULL, NULL, 100, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 9800X3D (8 Cores, 16 Threads, 2nd Gen 3D V-Cache, 5.2GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 9 9900X', 'cpu', 46999, 5, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '120W', NULL, NULL, 88, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 9 9900X'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 7 7800X3D (3D V-Cache)', 'cpu', 48999, 6, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '120W', NULL, NULL, 95, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 7800X3D (3D V-Cache)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Core i9-14900K (24 Cores, 32 Threads, 6.0GHz Thermal Velocity)', 'cpu', 51999, 8, true, 'Intel', '3 Years Official Intel Boxed Processor Warranty', 'LGA1700', NULL, NULL, NULL, '125W', NULL, NULL, 94, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i9-14900K (24 Cores, 32 Threads, 6.0GHz Thermal Velocity)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Core i9-14900K', 'cpu', 54999, 5, true, 'Intel', '3 Years Official Intel Boxed Processor Warranty', 'LGA1700', NULL, NULL, NULL, '125W', NULL, NULL, 95, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core i9-14900K'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 9 9950X (16 Cores, 32 Threads, Zen 5, 5.7GHz)', 'cpu', 54999, 7, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '170W', NULL, NULL, 94, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 9 9950X (16 Cores, 32 Threads, Zen 5, 5.7GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 7 9800X3D (2nd Gen V-Cache)', 'cpu', 54999, 4, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '120W', NULL, NULL, 100, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 7 9800X3D (2nd Gen V-Cache)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Core Ultra 9 285K (24 Cores, 24 Threads, Arrow Lake, 5.7GHz)', 'cpu', 56999, 6, true, 'Intel', '3 Years Official Intel Boxed Processor Warranty', 'LGA1851', NULL, NULL, NULL, '125W', NULL, NULL, 96, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Core Ultra 9 285K (24 Cores, 24 Threads, Arrow Lake, 5.7GHz)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 9 9950X (16-Core Flagship)', 'cpu', 64999, 4, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '170W', NULL, NULL, 94, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 9 9950X (16-Core Flagship)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Ryzen 9 9950X3D (16 Cores, 32 Threads, Extreme V-Cache Gaming & Creator)', 'cpu', 69999, 5, true, 'AMD', '3 Years Official AMD Boxed Processor Warranty', 'AM5', NULL, NULL, NULL, '170W', NULL, NULL, 105, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Ryzen 9 9950X3D (16 Cores, 32 Threads, Extreme V-Cache Gaming & Creator)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ZOTAC Gaming GeForce RTX 3050 6GB GDDR6 Solo', 'gpu', 17499, 12, true, 'ZOTAC', '3 + 2 Years Extended Brand Warranty (Upon Online Registration)', NULL, NULL, '6GB GDDR6', NULL, '70W', NULL, 'Dual-Slot', 42, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 3050 6GB GDDR6 Solo'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASSRock AMD Radeon RX 6600 Challenger D 8GB', 'gpu', 19999, 10, true, 'ASRock', '3 Years Official ASRock India Warranty', NULL, NULL, '8GB GDDR6', NULL, '132W', NULL, 'Dual-Slot', 52, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASSRock AMD Radeon RX 6600 Challenger D 8GB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASRock AMD Radeon RX 6600 Challenger D 8GB', 'gpu', 19999, 10, true, 'ASRock', '3 Years Official ASRock India Warranty', NULL, NULL, '8GB GDDR6', NULL, '132W', NULL, 'Dual-Slot', 52, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock AMD Radeon RX 6600 Challenger D 8GB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASSRock AMD Radeon RX 7600 Challenger 8GB OC', 'gpu', 25499, 8, true, 'ASRock', '3 Years Official ASRock India Warranty', NULL, NULL, '8GB GDDR6', NULL, '165W', NULL, 'Dual-Slot', 60, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASSRock AMD Radeon RX 7600 Challenger 8GB OC'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASRock AMD Radeon RX 7600 Challenger 8GB OC', 'gpu', 25499, 8, true, 'ASRock', '3 Years Official ASRock India Warranty', NULL, NULL, '8GB GDDR6', NULL, '165W', NULL, 'Dual-Slot', 60, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock AMD Radeon RX 7600 Challenger 8GB OC'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Intel Arc A770 16GB GDDR6 Limited Edition', 'gpu', 28999, 6, true, 'Intel', '3 Years Official Intel Global Warranty', NULL, NULL, '16GB GDDR6', NULL, '225W', NULL, 'Dual-Slot', 64, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Intel Arc A770 16GB GDDR6 Limited Edition'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ZOTAC Gaming GeForce RTX 4060 8GB Twin Edge', 'gpu', 29499, 15, true, 'ZOTAC', '3 + 2 Years Extended Brand Warranty (Upon Online Registration)', NULL, NULL, '8GB GDDR6', NULL, '115W', NULL, 'Dual-Slot', 62, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4060 8GB Twin Edge'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NVIDIA GeForce RTX 4060 8GB', 'gpu', 31499, 14, true, 'NVIDIA', '3 Years Official NVIDIA Founders Warranty', NULL, NULL, '8GB GDDR6', NULL, '115W', NULL, NULL, 38, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 4060 8GB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Sapphire Pulse AMD Radeon RX 7600 XT 16GB OC', 'gpu', 33499, 9, true, 'Sapphire', '3 Years Official Sapphire India Warranty', NULL, NULL, '16GB GDDR6', NULL, '190W', NULL, 'Dual-Slot', 66, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pulse AMD Radeon RX 7600 XT 16GB OC'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Sapphire Pulse AMD Radeon RX 7700 XT 12GB Gaming', 'gpu', 41999, 8, true, 'Sapphire', '3 Years Official Sapphire India Warranty', NULL, NULL, '12GB GDDR6', NULL, '245W', NULL, '2.5-Slot', 76, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pulse AMD Radeon RX 7700 XT 12GB Gaming'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NVIDIA GeForce RTX 4060 Ti 8GB', 'gpu', 41999, 10, true, 'NVIDIA', '3 Years Official NVIDIA Founders Warranty', NULL, NULL, '8GB GDDR6', NULL, '160W', NULL, NULL, 48, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 4060 Ti 8GB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ZOTAC Gaming GeForce RTX 4060 Ti 16GB Twin Edge', 'gpu', 46999, 7, true, 'ZOTAC', '3 + 2 Years Extended Brand Warranty (Upon Online Registration)', NULL, NULL, '16GB GDDR6', NULL, '165W', NULL, 'Dual-Slot', 74, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4060 Ti 16GB Twin Edge'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Sapphire Pulse AMD Radeon RX 7800 XT 16GB Gaming', 'gpu', 49999, 8, true, 'Sapphire', '3 Years Official Sapphire India Warranty', NULL, NULL, '16GB GDDR6', NULL, '263W', NULL, '2.5-Slot', 82, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pulse AMD Radeon RX 7800 XT 16GB Gaming'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Radeon RX 7800 XT 16GB', 'gpu', 53999, 8, true, 'AMD', '3 Years Official AMD Radeon Warranty', NULL, NULL, '16GB GDDR6', NULL, '263W', NULL, NULL, 66, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Radeon RX 7800 XT 16GB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Sapphire Pure AMD Radeon RX 7900 GRE 16GB OC', 'gpu', 54999, 6, true, 'Sapphire', '3 Years Official Sapphire India Warranty', NULL, NULL, '16GB GDDR6', NULL, '260W', NULL, '2.5-Slot', 84, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pure AMD Radeon RX 7900 GRE 16GB OC'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Sapphire Pure AMD Radeon RX 7900 GRE 16GB White', 'gpu', 54999, 6, true, 'Sapphire', '3 Years Official Sapphire India Warranty', NULL, NULL, '16GB GDDR6', NULL, '260W', NULL, 'Triple-Fan', 84, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pure AMD Radeon RX 7900 GRE 16GB White'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ZOTAC Gaming GeForce RTX 4070 Super 12GB Twin Edge', 'gpu', 59999, 10, true, 'ZOTAC', '3 + 2 Years Extended Brand Warranty (Upon Online Registration)', NULL, NULL, '12GB GDDR6X', NULL, '220W', NULL, 'Dual-Slot', 83, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4070 Super 12GB Twin Edge'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NVIDIA GeForce RTX 4070 Super 12GB', 'gpu', 64999, 9, true, 'NVIDIA', '3 Years Official NVIDIA Founders Warranty', NULL, NULL, '12GB GDDR6X', NULL, '220W', NULL, NULL, 68, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 4070 Super 12GB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Sapphire Pulse AMD Radeon RX 7900 XT 20GB', 'gpu', 72999, 5, true, 'Sapphire', '3 Years Official Sapphire India Warranty', NULL, NULL, '20GB GDDR6', NULL, '315W', NULL, 'Triple-Fan', 89, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pulse AMD Radeon RX 7900 XT 20GB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Sapphire Pulse AMD Radeon RX 7900 XT 20GB Gaming', 'gpu', 72999, 5, true, 'Sapphire', '3 Years Official Sapphire India Warranty', NULL, NULL, '20GB GDDR6', NULL, '315W', NULL, 'Triple-Slot', 89, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Pulse AMD Radeon RX 7900 XT 20GB Gaming'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NVIDIA GeForce RTX 5070 12GB GDDR7', 'gpu', 74999, 7, true, 'NVIDIA', '3 Years Official NVIDIA Founders Warranty', NULL, NULL, '12GB GDDR7', NULL, '250W', NULL, NULL, 72, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 5070 12GB GDDR7'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ZOTAC Gaming GeForce RTX 4070 Ti Super 16GB Trinity Black', 'gpu', 82499, 6, true, 'ZOTAC', '3 + 2 Years Extended Brand Warranty (Upon Online Registration)', NULL, NULL, '16GB GDDR6X', NULL, '285W', NULL, '2.5-Slot', 90, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4070 Ti Super 16GB Trinity Black'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ZOTAC Gaming GeForce RTX 4070 Ti Super 16GB Trinity', 'gpu', 82499, 6, true, 'ZOTAC', '3 + 2 Years Extended Brand Warranty (Upon Online Registration)', NULL, NULL, '16GB GDDR6X', NULL, '285W', NULL, 'Triple-Fan', 91, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4070 Ti Super 16GB Trinity'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NVIDIA GeForce RTX 4070 Ti Super 16GB', 'gpu', 86999, 6, true, 'NVIDIA', '3 Years Official NVIDIA Founders Warranty', NULL, NULL, '16GB GDDR6X', NULL, '285W', NULL, NULL, 76, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 4070 Ti Super 16GB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Sapphire Nitro+ AMD Radeon RX 7900 XTX 24GB Vapor-X', 'gpu', 97999, 4, true, 'Sapphire', '3 Years Official Sapphire India Warranty', NULL, NULL, '24GB GDDR6', NULL, '355W', NULL, 'Triple-Slot', 94, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Sapphire Nitro+ AMD Radeon RX 7900 XTX 24GB Vapor-X'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'AMD Radeon RX 7900 XTX 24GB', 'gpu', 99999, 4, true, 'AMD', '3 Years Official AMD Radeon Warranty', NULL, NULL, '24GB GDDR6', NULL, '355W', NULL, NULL, 86, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('AMD Radeon RX 7900 XTX 24GB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ZOTAC Gaming GeForce RTX 4080 Super 16GB Trinity OC', 'gpu', 104999, 5, true, 'ZOTAC', '3 + 2 Years Extended Brand Warranty (Upon Online Registration)', NULL, NULL, '16GB GDDR6X', NULL, '320W', NULL, 'Triple-Slot', 94, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 4080 Super 16GB Trinity OC'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS TUF Gaming GeForce RTX 4080 Super 16GB OC', 'gpu', 104999, 5, true, 'ASUS', '3 Years Official ASUS India Warranty', NULL, NULL, '16GB GDDR6X', NULL, '320W', NULL, '3.2-Slot', 95, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS TUF Gaming GeForce RTX 4080 Super 16GB OC'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NVIDIA GeForce RTX 4080 Super 16GB', 'gpu', 114999, 5, true, 'NVIDIA', '3 Years Official NVIDIA Founders Warranty', NULL, NULL, '16GB GDDR6X', NULL, '320W', NULL, NULL, 86, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 4080 Super 16GB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ZOTAC Gaming GeForce RTX 5080 16GB GDDR7 Solid OC', 'gpu', 124999, 4, true, 'ZOTAC', '3 + 2 Years Extended Brand Warranty (Upon Online Registration)', NULL, NULL, '16GB GDDR7', NULL, '360W', NULL, 'Triple-Slot', 97, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ZOTAC Gaming GeForce RTX 5080 16GB GDDR7 Solid OC'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI GeForce RTX 5080 16GB GDDR7 Suprim Liquid', 'gpu', 124999, 4, true, 'MSI', '3 Years Official MSI India Warranty', NULL, NULL, '16GB GDDR7', NULL, '380W', NULL, '240mm AIO Hybrid', 98, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI GeForce RTX 5080 16GB GDDR7 Suprim Liquid'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NVIDIA GeForce RTX 5080 16GB GDDR7', 'gpu', 195000, 4, true, 'NVIDIA', '3 Years Official NVIDIA Founders Warranty', NULL, NULL, '16GB GDDR7', NULL, '360W', NULL, NULL, 91, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 5080 16GB GDDR7'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Strix GeForce RTX 4090 24GB GDDR6X OC Edition', 'gpu', 219999, 3, true, 'ASUS', '3 Years Official ASUS India Warranty', NULL, NULL, '24GB GDDR6X', NULL, '450W', NULL, '3.5-Slot', 100, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix GeForce RTX 4090 24GB GDDR6X OC Edition'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Strix GeForce RTX 4090 24GB White Edition', 'gpu', 219999, 3, true, 'ASUS', '3 Years Official ASUS India Warranty', NULL, NULL, '24GB GDDR6X', NULL, '450W', NULL, '3.5-Slot', 99, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix GeForce RTX 4090 24GB White Edition'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NVIDIA GeForce RTX 4090 24GB', 'gpu', 245000, 3, true, 'NVIDIA', '3 Years Official NVIDIA Founders Warranty', NULL, NULL, '24GB GDDR6X', NULL, '450W', NULL, NULL, 94, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 4090 24GB'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Astral GeForce RTX 5090 32GB GDDR7 Liquid Extreme', 'gpu', 289999, 2, true, 'ASUS', '3 Years Official ASUS India Warranty', NULL, NULL, '32GB GDDR7', NULL, '575W', NULL, '3.5-Slot', 110, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Astral GeForce RTX 5090 32GB GDDR7 Liquid Extreme'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'NVIDIA GeForce RTX 5090 32GB GDDR7 (Asus Astral / Titan Edition)', 'gpu', 1300000, 2, true, 'NVIDIA', '3 Years Official NVIDIA Founders Warranty', NULL, NULL, '32GB GDDR7', NULL, '575W', NULL, NULL, 100, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('NVIDIA GeForce RTX 5090 32GB GDDR7 (Asus Astral / Titan Edition)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI A520M-A PRO', 'motherboard', 4499, 15, true, 'MSI', '3 Years Official MSI India Warranty', 'AM4', 'A520', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI A520M-A PRO'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASRock B450M-HDV R4.0 Micro-ATX (AM4)', 'motherboard', 4899, 15, true, 'ASRock', '3 Years Official ASRock India Warranty', 'AM4', 'B450', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock B450M-HDV R4.0 Micro-ATX (AM4)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASRock B450M-HDV R4.0', 'motherboard', 4899, 12, true, 'ASRock', '3 Years Official ASRock India Warranty', 'AM4', 'B450', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock B450M-HDV R4.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI PRO H610M-E DDR4', 'motherboard', 5699, 16, true, 'MSI', '3 Years Official MSI India Warranty', 'LGA1700', 'H610', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI PRO H610M-E DDR4'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI PRO H610M-E DDR4 Micro-ATX (LGA1700)', 'motherboard', 5999, 18, true, 'MSI', '3 Years Official MSI India Warranty', 'LGA1700', 'H610', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI PRO H610M-E DDR4 Micro-ATX (LGA1700)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS Prime B550M-K', 'motherboard', 7899, 14, true, 'ASUS', '3 Years Official ASUS India Warranty', 'AM4', 'B550', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS Prime B550M-K'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS Prime B550M-K Micro-ATX (AM4)', 'motherboard', 8499, 12, true, 'ASUS', '3 Years Official ASUS India Warranty', 'AM4', 'B550', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS Prime B550M-K Micro-ATX (AM4)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI PRO B760M-P DDR4', 'motherboard', 8999, 14, true, 'MSI', '3 Years Official MSI India Warranty', 'LGA1700', 'B760', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI PRO B760M-P DDR4'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASRock B650M-HDV/M.2', 'motherboard', 9999, 15, true, 'ASRock', '3 Years Official ASRock India Warranty', 'AM5', 'B650', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock B650M-HDV/M.2'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASRock B650M HDV/M.2 DDR5 Micro-ATX (AM5)', 'motherboard', 10999, 14, true, 'ASRock', '3 Years Official ASRock India Warranty', 'AM5', 'B650', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock B650M HDV/M.2 DDR5 Micro-ATX (AM5)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI Pro B650M-P DDR5', 'motherboard', 11499, 14, true, 'MSI', '3 Years Official MSI India Warranty', 'AM5', 'B650', NULL, NULL, NULL, NULL, 'mATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI Pro B650M-P DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI B760M Bomber WiFi DDR5 Micro-ATX (LGA1700)', 'motherboard', 11999, 10, true, 'MSI', '3 Years Official MSI India Warranty', 'LGA1700', 'B760', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI B760M Bomber WiFi DDR5 Micro-ATX (LGA1700)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI B550 Gaming Plus', 'motherboard', 12499, 8, true, 'MSI', '3 Years Official MSI India Warranty', 'AM4', 'B550', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI B550 Gaming Plus'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Gigabyte B760M DS3H AX DDR5 WiFi', 'motherboard', 13499, 11, true, 'Gigabyte', '3 Years Official Gigabyte India Warranty', 'LGA1700', 'B760', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte B760M DS3H AX DDR5 WiFi'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG B550 TOMAHAWK MAX WIFI', 'motherboard', 14999, 9, true, 'MSI', '3 Years Official MSI India Warranty', 'AM4', 'B550', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG B550 TOMAHAWK MAX WIFI'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Gigabyte B650 Gaming X AX WiFi DDR5', 'motherboard', 14999, 12, true, 'Gigabyte', '3 Years Official Gigabyte India Warranty', 'AM5', 'B650', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte B650 Gaming X AX WiFi DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASRock B860M Pro RS WiFi DDR5', 'motherboard', 15499, 8, true, 'ASRock', '3 Years Official ASRock India Warranty', 'LGA1851', 'B860', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock B860M Pro RS WiFi DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI B650 Gaming Plus WiFi', 'motherboard', 16499, 8, true, 'MSI', '3 Years Official MSI India Warranty', 'AM5', 'B650', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI B650 Gaming Plus WiFi'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Gigabyte B860M AORUS ELITE AX DDR5', 'motherboard', 16999, 9, true, 'Gigabyte', '3 Years Official Gigabyte India Warranty', 'LGA1851', 'B860', NULL, NULL, NULL, NULL, 'Micro-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte B860M AORUS ELITE AX DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG B760 Tomahawk WiFi DDR5', 'motherboard', 18499, 9, true, 'MSI', '3 Years Official MSI India Warranty', 'LGA1700', 'B760', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG B760 Tomahawk WiFi DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Gigabyte B650 Gaming X AX WiFi DDR5 (AM5)', 'motherboard', 18499, 9, true, 'Gigabyte', '3 Years Official Gigabyte India Warranty', 'AM5', 'B650', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte B650 Gaming X AX WiFi DDR5 (AM5)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG B650 Tomahawk WiFi', 'motherboard', 18999, 11, true, 'MSI', '3 Years Official MSI India Warranty', 'AM5', 'B650', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG B650 Tomahawk WiFi'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG B860 TOMAHAWK WIFI DDR5', 'motherboard', 19999, 7, true, 'MSI', '3 Years Official MSI India Warranty', 'LGA1851', 'B860', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG B860 TOMAHAWK WIFI DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG B760 Tomahawk WiFi', 'motherboard', 20999, 8, true, 'MSI', '3 Years Official MSI India Warranty', 'LGA1700', 'B760', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG B760 Tomahawk WiFi'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI PRO Z790-P WiFi DDR5', 'motherboard', 20999, 8, true, 'MSI', '3 Years Official MSI India Warranty', 'LGA1700', 'Z790', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI PRO Z790-P WiFi DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Strix B650-A Gaming WiFi', 'motherboard', 21999, 8, true, 'ASUS', '3 Years Official ASUS India Warranty', 'AM5', 'B650', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix B650-A Gaming WiFi'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS TUF Gaming B650-Plus WiFi', 'motherboard', 21999, 10, true, 'ASUS', '3 Years Official ASUS India Warranty', 'AM5', 'B650', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS TUF Gaming B650-Plus WiFi'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASRock Z890 Pro RS WiFi DDR5', 'motherboard', 22999, 8, true, 'ASRock', '3 Years Official ASRock India Warranty', 'LGA1851', 'Z890', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASRock Z890 Pro RS WiFi DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Strix B650-A Gaming WiFi White Edition (AM5)', 'motherboard', 23999, 7, true, 'ASUS', '3 Years Official ASUS India Warranty', 'AM5', 'B650', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix B650-A Gaming WiFi White Edition (AM5)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Gigabyte Z890 EAGLE AX DDR5', 'motherboard', 23999, 7, true, 'Gigabyte', '3 Years Official Gigabyte India Warranty', 'LGA1851', 'Z890', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte Z890 EAGLE AX DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI PRO Z890-P WiFi DDR5', 'motherboard', 24999, 6, true, 'MSI', '3 Years Official MSI India Warranty', 'LGA1851', 'Z890', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI PRO Z890-P WiFi DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Gigabyte X670 AORUS Elite AX DDR5', 'motherboard', 25499, 6, true, 'Gigabyte', '3 Years Official Gigabyte India Warranty', 'AM5', 'X670', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte X670 AORUS Elite AX DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Gigabyte Z890 AORUS ELITE AX DDR5', 'motherboard', 29999, 6, true, 'Gigabyte', '3 Years Official Gigabyte India Warranty', 'LGA1851', 'Z890', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Gigabyte Z890 AORUS ELITE AX DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG X670E TOMAHAWK WIFI', 'motherboard', 29999, 7, true, 'MSI', '3 Years Official MSI India Warranty', 'AM5', 'X670E', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG X670E TOMAHAWK WIFI'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG X670E Tomahawk WiFi (AM5 PCIe 5.0)', 'motherboard', 29999, 6, true, 'MSI', '3 Years Official MSI India Warranty', 'AM5', 'X670E', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG X670E Tomahawk WiFi (AM5 PCIe 5.0)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG Z890 TOMAHAWK WIFI DDR5', 'motherboard', 31499, 6, true, 'MSI', '3 Years Official MSI India Warranty', 'LGA1851', 'Z890', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG Z890 TOMAHAWK WIFI DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS TUF Gaming Z890-PLUS WiFi', 'motherboard', 31999, 5, true, 'ASUS', '3 Years Official ASUS India Warranty', 'LGA1851', 'Z890', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS TUF Gaming Z890-PLUS WiFi'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Strix Z890-A Gaming WiFi DDR5', 'motherboard', 43999, 4, true, 'ASUS', '3 Years Official ASUS India Warranty', 'LGA1851', 'Z890', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix Z890-A Gaming WiFi DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Strix Z790-E Gaming WiFi II', 'motherboard', 44999, 5, true, 'ASUS', '3 Years Official ASUS India Warranty', 'LGA1700', 'Z790', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix Z790-E Gaming WiFi II'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Strix X870E-E Gaming WiFi', 'motherboard', 49999, 4, true, 'ASUS', '3 Years Official ASUS India Warranty', 'AM5', 'X870E', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix X870E-E Gaming WiFi'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Strix Z890-E Gaming WiFi DDR5', 'motherboard', 54999, 3, true, 'ASUS', '3 Years Official ASUS India Warranty', 'LGA1851', 'Z890', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Strix Z890-E Gaming WiFi DDR5'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Crosshair X670E Hero', 'motherboard', 59999, 4, true, 'ASUS', '3 Years Official ASUS India Warranty', 'AM5', 'X670E', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Crosshair X670E Hero'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Maximus Z790 Dark Hero', 'motherboard', 64999, 3, true, 'ASUS', '3 Years Official ASUS India Warranty', 'LGA1700', 'Z790', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Maximus Z790 Dark Hero'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Maximus Z790 Dark Hero (LGA1700 Flagship)', 'motherboard', 64999, 4, true, 'ASUS', '3 Years Official ASUS India Warranty', 'LGA1700', 'Z790', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Maximus Z790 Dark Hero (LGA1700 Flagship)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Maximus Z890 Hero', 'motherboard', 69999, 3, true, 'ASUS', '3 Years Official ASUS India Warranty', 'LGA1851', 'Z890', NULL, NULL, NULL, NULL, 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Maximus Z890 Hero'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MEG X870E GODLIKE Flagship WiFi 7 (AM5 Ultra)', 'motherboard', 109999, 2, true, 'MSI', '3 Years Official MSI India Warranty', 'AM5', 'X870E', NULL, NULL, NULL, NULL, 'E-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MEG X870E GODLIKE Flagship WiFi 7 (AM5 Ultra)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MEG X870E GODLIKE Flagship PCIe 5.0', 'motherboard', 109999, 2, true, 'MSI', '3 Years Official MSI India Warranty', 'AM5', 'X870E', NULL, NULL, NULL, NULL, 'E-ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MEG X870E GODLIKE Flagship PCIe 5.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool PK550D 550W 80 Plus Bronze Power Supply', 'psu', 3499, 20, true, 'DeepCool', '5 Years Official DeepCool Warranty', NULL, NULL, NULL, NULL, '550W', '80 Plus Bronze', 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool PK550D 550W 80 Plus Bronze Power Supply'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool PK550D 550W 80+ Bronze Power Supply', 'psu', 3499, 20, true, 'DeepCool', '5 Years Official DeepCool Warranty', NULL, NULL, NULL, NULL, '550W', '80+ Bronze', 'ATX Non-Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool PK550D 550W 80+ Bronze Power Supply'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG A650BN 650W 80 Plus Bronze Power Supply', 'psu', 4899, 25, true, 'MSI', '5 Years Official MSI MAG Warranty', NULL, NULL, NULL, NULL, '650W', '80 Plus Bronze', 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A650BN 650W 80 Plus Bronze Power Supply'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG A650BN 650W 80+ Bronze Gaming PSU', 'psu', 4899, 18, true, 'MSI', '5 Years Official MSI MAG Warranty', NULL, NULL, NULL, NULL, '650W', '80+ Bronze', 'ATX Non-Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A650BN 650W 80+ Bronze Gaming PSU'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Cooler Master MWE 650W 80+ Bronze', 'psu', 5499, 15, true, 'Cooler Master', '5 Years Official Cooler Master Warranty', NULL, NULL, NULL, NULL, '650W', '80+ Bronze', NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Cooler Master MWE 650W 80+ Bronze'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Cooler Master MWE 750W 80+ Bronze V2 230V', 'psu', 6499, 15, true, 'Cooler Master', '5 Years Official Cooler Master Warranty', NULL, NULL, NULL, NULL, '750W', '80+ Bronze', 'ATX Non-Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Cooler Master MWE 750W 80+ Bronze V2 230V'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Cooler Master MWE 750W V2 Bronze', 'psu', 6499, 18, true, 'Cooler Master', '5 Years Official Cooler Master Warranty', NULL, NULL, NULL, NULL, '750W', '80 Plus Bronze', 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Cooler Master MWE 750W V2 Bronze'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool PM750D 750W 80 Plus Gold Power Supply', 'psu', 6899, 15, true, 'DeepCool', '5 to 10 Years Official DeepCool Warranty', NULL, NULL, NULL, NULL, '750W', '80 Plus Gold', 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool PM750D 750W 80 Plus Gold Power Supply'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'DeepCool PM750D 750W 80+ Gold Non-Modular', 'psu', 6899, 12, true, 'DeepCool', '5 to 10 Years Official DeepCool Warranty', NULL, NULL, NULL, NULL, '750W', '80+ Gold', 'ATX Non-Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('DeepCool PM750D 750W 80+ Gold Non-Modular'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG A750GL PCIE5 750W 80+ Gold Fully Modular ATX 3.0', 'psu', 7899, 14, true, 'MSI', '5 Years Official MSI MAG Warranty', NULL, NULL, NULL, NULL, '750W', '80+ Gold', 'ATX 3.0 Modular (12VHPWR)', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A750GL PCIE5 750W 80+ Gold Fully Modular ATX 3.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG A750GL PCIE5 750W ATX 3.0 80 Plus Gold Modular', 'psu', 7899, 20, true, 'MSI', '5 Years Official MSI MAG Warranty', NULL, NULL, NULL, NULL, '750W', '80 Plus Gold', 'ATX 3.0 PCIe 5.0', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A750GL PCIE5 750W ATX 3.0 80 Plus Gold Modular'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG A850GL PCIE5 850W ATX 3.0 80 Plus Gold Modular', 'psu', 8999, 22, true, 'MSI', '5 Years Official MSI MAG Warranty', NULL, NULL, NULL, NULL, '850W', '80 Plus Gold', 'ATX 3.0 PCIe 5.0', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A850GL PCIE5 850W ATX 3.0 80 Plus Gold Modular'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'MSI MAG A850GL PCIE5 850W 80+ Gold Fully Modular ATX 3.0', 'psu', 8999, 16, true, 'MSI', '5 Years Official MSI MAG Warranty', NULL, NULL, NULL, NULL, '850W', '80+ Gold', 'ATX 3.0 Modular (12VHPWR)', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('MSI MAG A850GL PCIE5 850W 80+ Gold Fully Modular ATX 3.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair RM750e 750W ATX 3.0 Gold', 'psu', 9999, 14, true, 'Corsair', '10 Years Official Corsair Warranty', NULL, NULL, NULL, NULL, '750W', '80+ Gold', NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair RM750e 750W ATX 3.0 Gold'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Seasonic Focus GX-750 750W 80+ Gold Modular', 'psu', 10499, 10, true, 'Seasonic', '10 Years Official Seasonic Global Warranty', NULL, NULL, NULL, NULL, '750W', '80+ Gold', 'ATX Fully Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Focus GX-750 750W 80+ Gold Modular'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Seasonic Focus GX-750 750W 80 Plus Gold Modular', 'psu', 10499, 10, true, 'Seasonic', '10 Years Official Seasonic Global Warranty', NULL, NULL, NULL, NULL, '750W', '80 Plus Gold', 'ATX', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Focus GX-750 750W 80 Plus Gold Modular'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'be quiet! Pure Power 12 M 850W ATX 3.0 80 Plus Gold Modular', 'psu', 11499, 12, true, 'be quiet!', '5 to 10 Years Official be quiet! Warranty', NULL, NULL, NULL, NULL, '850W', '80 Plus Gold', 'ATX 3.0 PCIe 5.0', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('be quiet! Pure Power 12 M 850W ATX 3.0 80 Plus Gold Modular'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'be quiet! Pure Power 12 M 850W 80+ Gold ATX 3.0 Modular', 'psu', 11499, 8, true, 'be quiet!', '5 to 10 Years Official be quiet! Warranty', NULL, NULL, NULL, NULL, '850W', '80+ Gold', 'ATX 3.0 Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('be quiet! Pure Power 12 M 850W 80+ Gold ATX 3.0 Modular'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair RM850e 850W ATX 3.0 Gold', 'psu', 11999, 10, true, 'Corsair', '10 Years Official Corsair Warranty', NULL, NULL, NULL, NULL, '850W', '80+ Gold', NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair RM850e 850W ATX 3.0 Gold'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Seasonic Focus GX-850 850W ATX 3.0 PCIe 5.0 Gold', 'psu', 12999, 8, true, 'Seasonic', '10 Years Official Seasonic Global Warranty', NULL, NULL, NULL, NULL, '850W', '80+ Gold', 'ATX 3.0 Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Focus GX-850 850W ATX 3.0 PCIe 5.0 Gold'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Seasonic Focus GX-850 ATX 3.0 PCIe 5.0 850W Gold Modular', 'psu', 12999, 14, true, 'Seasonic', '10 Years Official Seasonic Global Warranty', NULL, NULL, NULL, NULL, '850W', '80 Plus Gold', 'ATX 3.0 PCIe 5.0', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Focus GX-850 ATX 3.0 PCIe 5.0 850W Gold Modular'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Thermaltake Toughpower GF3 1000W 80+ Gold ATX 3.0', 'psu', 14999, 7, true, 'Thermaltake', '5 to 10 Years Official Thermaltake Warranty', NULL, NULL, NULL, NULL, '1000W', '80+ Gold', 'ATX 3.0 Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermaltake Toughpower GF3 1000W 80+ Gold ATX 3.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Thermaltake Toughpower GF3 1000W 80 Plus Gold ATX 3.0 PCIe 5.0', 'psu', 14999, 9, true, 'Thermaltake', '5 to 10 Years Official Thermaltake Warranty', NULL, NULL, NULL, NULL, '1000W', '80 Plus Gold', 'ATX 3.0 PCIe 5.0', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermaltake Toughpower GF3 1000W 80 Plus Gold ATX 3.0 PCIe 5.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair RM1000x 1000W ATX 3.0 Gold', 'psu', 17999, 8, true, 'Corsair', '10 Years Official Corsair Warranty', NULL, NULL, NULL, NULL, '1000W', '80+ Gold', NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair RM1000x 1000W ATX 3.0 Gold'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair HX1000i 1000W 80 Plus Platinum Fully Modular ATX 3.0', 'psu', 21999, 6, true, 'Corsair', '10 Years Official Corsair Warranty', NULL, NULL, NULL, NULL, '1000W', '80 Plus Platinum', 'ATX 3.0 PCIe 5.0', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair HX1000i 1000W 80 Plus Platinum Fully Modular ATX 3.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair HX1000i 1000W 80+ Platinum Fully Modular ATX 3.0', 'psu', 21999, 5, true, 'Corsair', '10 Years Official Corsair Warranty', NULL, NULL, NULL, NULL, '1000W', '80+ Platinum', 'ATX 3.0 Modular', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair HX1000i 1000W 80+ Platinum Fully Modular ATX 3.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'ASUS ROG Thor 1200W Platinum II OLED ATX 3.0', 'psu', 29999, 3, true, 'ASUS', '10 Years Official ASUS ROG/TUF Warranty', NULL, NULL, NULL, NULL, '1200W', '80+ Platinum', NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('ASUS ROG Thor 1200W Platinum II OLED ATX 3.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Seasonic Prime TX-1300 1300W 80+ Titanium ATX 3.0', 'psu', 38999, 3, true, 'Seasonic', '10 Years Official Seasonic Global Warranty', NULL, NULL, NULL, NULL, '1300W', '80+ Titanium', 'ATX 3.0 Ultra-High Efficiency', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Prime TX-1300 1300W 80+ Titanium ATX 3.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Seasonic Prime TX-1300 ATX 3.0 Titanium 1300W Fully Modular', 'psu', 38999, 4, true, 'Seasonic', '10 Years Official Seasonic Global Warranty', NULL, NULL, NULL, NULL, '1300W', '80 Plus Titanium', 'ATX 3.0 PCIe 5.0', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Prime TX-1300 ATX 3.0 Titanium 1300W Fully Modular'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Seasonic Prime TX-1600 ATX 3.0 Titanium 1600W Flagship Modular', 'psu', 45999, 3, true, 'Seasonic', '10 Years Official Seasonic Global Warranty', NULL, NULL, NULL, NULL, '1600W', '80 Plus Titanium', 'ATX 3.0 PCIe 5.0', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Prime TX-1600 ATX 3.0 Titanium 1600W Flagship Modular'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Seasonic Prime TX-1600 1600W 80+ Titanium ATX 3.0 Flagship', 'psu', 45999, 2, true, 'Seasonic', '10 Years Official Seasonic Global Warranty', NULL, NULL, NULL, NULL, '1600W', '80+ Titanium', 'ATX 3.0 Titanium', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Seasonic Prime TX-1600 1600W 80+ Titanium ATX 3.0 Flagship'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston Fury Beast 8GB DDR4 3200MHz', 'ram', 1899, 35, true, 'Kingston', 'Limited Lifetime Kingston Fury Warranty', NULL, NULL, '8GB', '3200MHz DDR4', NULL, NULL, 'DIMM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston Fury Beast 8GB DDR4 3200MHz'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston Fury Beast 8GB DDR4 3200MHz CL16', 'ram', 1899, 30, true, 'Kingston', 'Limited Lifetime Kingston Fury Warranty', NULL, NULL, '8GB', '3200MHz CL16', NULL, NULL, NULL, 40, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston Fury Beast 8GB DDR4 3200MHz CL16'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair Vengeance LPX 16GB (2x8GB) DDR4 3200MHz', 'ram', 3499, 14, true, 'Corsair', '10 Years / Limited Lifetime Corsair Warranty', NULL, NULL, '16GB (2x8GB)', '3200MHz', NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Vengeance LPX 16GB (2x8GB) DDR4 3200MHz'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'G.Skill Ripjaws V 16GB (2x8GB) DDR4 3600MHz CL18', 'ram', 3899, 25, true, 'G.Skill', 'Limited Lifetime G.Skill Manufacturer Warranty', NULL, NULL, '16GB (2x8GB)', '3600MHz CL18', NULL, NULL, NULL, 50, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Ripjaws V 16GB (2x8GB) DDR4 3600MHz CL18'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'TeamGroup T-Force Delta RGB 16GB (2x8GB) DDR4 3600MHz White', 'ram', 4299, 18, true, 'TeamGroup', 'Limited Lifetime TeamGroup Warranty', NULL, NULL, '16GB (2x8GB)', '3600MHz CL18', NULL, NULL, NULL, 52, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('TeamGroup T-Force Delta RGB 16GB (2x8GB) DDR4 3600MHz White'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'TeamGroup T-Force Delta RGB 16GB (2x8GB) DDR4 3600MHz', 'ram', 4299, 24, true, 'TeamGroup', 'Limited Lifetime TeamGroup Warranty', NULL, NULL, '16GB (2x8GB)', '3600MHz DDR4', NULL, NULL, 'DIMM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('TeamGroup T-Force Delta RGB 16GB (2x8GB) DDR4 3600MHz'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston Fury Beast 16GB DDR5 5600MHz', 'ram', 5199, 25, true, 'Kingston', 'Limited Lifetime Kingston Fury Warranty', NULL, NULL, '16GB', '5600MHz', NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston Fury Beast 16GB DDR5 5600MHz'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair Vengeance LPX 32GB (2x16GB) DDR4 3200MHz', 'ram', 6499, 9, true, 'Corsair', '10 Years / Limited Lifetime Corsair Warranty', NULL, NULL, '32GB (2x16GB)', '3200MHz', NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Vengeance LPX 32GB (2x16GB) DDR4 3200MHz'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'G.Skill Ripjaws V 32GB (2x16GB) DDR4 3600MHz CL18', 'ram', 6999, 20, true, 'G.Skill', 'Limited Lifetime G.Skill Manufacturer Warranty', NULL, NULL, '32GB (2x16GB)', '3600MHz CL18', NULL, NULL, NULL, 65, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Ripjaws V 32GB (2x16GB) DDR4 3600MHz CL18'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial Pro 32GB (2x16GB) DDR5 5600MHz CL46', 'ram', 8299, 25, true, 'Crucial', 'Limited Lifetime Crucial Micron Warranty', NULL, NULL, '32GB (2x16GB)', '5600MHz DDR5', NULL, NULL, 'DIMM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial Pro 32GB (2x16GB) DDR5 5600MHz CL46'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial Pro 32GB (2x16GB) DDR5 5600MHz CL46 Plug-and-Play', 'ram', 8299, 16, true, 'Crucial', 'Limited Lifetime Crucial Micron Warranty', NULL, NULL, '32GB (2x16GB)', '5600MHz', NULL, NULL, NULL, 72, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial Pro 32GB (2x16GB) DDR5 5600MHz CL46 Plug-and-Play'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair Vengeance 32GB (2x16GB) DDR5 6000MHz', 'ram', 10499, 18, true, 'Corsair', '10 Years / Limited Lifetime Corsair Warranty', NULL, NULL, '32GB (2x16GB)', '6000MHz CL30', NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Vengeance 32GB (2x16GB) DDR5 6000MHz'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'TeamGroup T-Force Delta RGB 32GB (2x16GB) DDR5 6000MHz CL30', 'ram', 10999, 22, true, 'TeamGroup', 'Limited Lifetime TeamGroup Warranty', NULL, NULL, '32GB (2x16GB)', '6000MHz DDR5', NULL, NULL, 'DIMM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('TeamGroup T-Force Delta RGB 32GB (2x16GB) DDR5 6000MHz CL30'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'TeamGroup T-Force Delta RGB 32GB (2x16GB) DDR5 6000MHz CL30 Black', 'ram', 10999, 15, true, 'TeamGroup', 'Limited Lifetime TeamGroup Warranty', NULL, NULL, '32GB (2x16GB)', '6000MHz CL30', NULL, NULL, NULL, 85, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('TeamGroup T-Force Delta RGB 32GB (2x16GB) DDR5 6000MHz CL30 Black'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'G.Skill Trident Z5 Neo RGB 32GB DDR5 6000MHz', 'ram', 12499, 12, true, 'G.Skill', 'Limited Lifetime G.Skill Manufacturer Warranty', NULL, NULL, '32GB (2x16GB)', '6000MHz CL30 EXPO', NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Trident Z5 Neo RGB 32GB DDR5 6000MHz'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston Fury Renegade RGB 32GB (2x16GB) DDR5 6400MHz CL32', 'ram', 13999, 10, true, 'Kingston', 'Limited Lifetime Kingston Fury Warranty', NULL, NULL, '32GB (2x16GB)', '6400MHz CL32', NULL, NULL, NULL, 90, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston Fury Renegade RGB 32GB (2x16GB) DDR5 6400MHz CL32'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair Dominator Titanium RGB 32GB (2x16GB) DDR5 6000MHz CL30 Gray', 'ram', 17499, 8, true, 'Corsair', '10 Years / Limited Lifetime Corsair Warranty', NULL, NULL, '32GB (2x16GB)', '6000MHz CL30', NULL, NULL, NULL, 92, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Dominator Titanium RGB 32GB (2x16GB) DDR5 6000MHz CL30 Gray'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair Dominator Titanium RGB 32GB (2x16GB) DDR5 6000MHz CL30', 'ram', 17499, 12, true, 'Corsair', '10 Years / Limited Lifetime Corsair Warranty', NULL, NULL, '32GB (2x16GB)', '6000MHz DDR5', NULL, NULL, 'DIMM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Dominator Titanium RGB 32GB (2x16GB) DDR5 6000MHz CL30'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'G.Skill Trident Z5 Royal 32GB (2x16GB) DDR5 7200MHz CL34 Gold', 'ram', 19999, 8, true, 'G.Skill', 'Limited Lifetime G.Skill Manufacturer Warranty', NULL, NULL, '32GB (2x16GB)', '7200MHz DDR5', NULL, NULL, 'DIMM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Trident Z5 Royal 32GB (2x16GB) DDR5 7200MHz CL34 Gold'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'G.Skill Trident Z5 Royal Gold 32GB (2x16GB) DDR5 7200MHz CL34', 'ram', 19999, 6, true, 'G.Skill', 'Limited Lifetime G.Skill Manufacturer Warranty', NULL, NULL, '32GB (2x16GB)', '7200MHz CL34', NULL, NULL, NULL, 96, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Trident Z5 Royal Gold 32GB (2x16GB) DDR5 7200MHz CL34'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair Vengeance 64GB (2x32GB) DDR5 6000MHz', 'ram', 21999, 6, true, 'Corsair', '10 Years / Limited Lifetime Corsair Warranty', NULL, NULL, '64GB (2x32GB)', '6000MHz CL30', NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Vengeance 64GB (2x32GB) DDR5 6000MHz'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'G.Skill Trident Z5 RGB 64GB (2x32GB) DDR5 6400MHz CL32 Black', 'ram', 23999, 8, true, 'G.Skill', 'Limited Lifetime G.Skill Manufacturer Warranty', NULL, NULL, '64GB (2x32GB)', '6400MHz CL32', NULL, NULL, NULL, 95, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Trident Z5 RGB 64GB (2x32GB) DDR5 6400MHz CL32 Black'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'G.Skill Trident Z5 RGB 64GB (2x32GB) DDR5 6400MHz CL32', 'ram', 23999, 10, true, 'G.Skill', 'Limited Lifetime G.Skill Manufacturer Warranty', NULL, NULL, '64GB (2x32GB)', '6400MHz DDR5', NULL, NULL, 'DIMM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Trident Z5 RGB 64GB (2x32GB) DDR5 6400MHz CL32'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair Dominator Titanium RGB 64GB (2x32GB) DDR5 6000MHz CL30 White', 'ram', 26999, 6, true, 'Corsair', '10 Years / Limited Lifetime Corsair Warranty', NULL, NULL, '64GB (2x32GB)', '6000MHz CL30', NULL, NULL, NULL, 97, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Dominator Titanium RGB 64GB (2x32GB) DDR5 6000MHz CL30 White'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair Dominator Titanium RGB 64GB (2x32GB) DDR5 6000MHz CL30', 'ram', 26999, 8, true, 'Corsair', '10 Years / Limited Lifetime Corsair Warranty', NULL, NULL, '64GB (2x32GB)', '6000MHz DDR5', NULL, NULL, 'DIMM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Dominator Titanium RGB 64GB (2x32GB) DDR5 6000MHz CL30'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'G.Skill Ripjaws S5 128GB (4x32GB) DDR5 6000MHz Titan Kit', 'ram', 46999, 4, true, 'G.Skill', 'Limited Lifetime G.Skill Manufacturer Warranty', NULL, NULL, '128GB', '6000MHz', NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('G.Skill Ripjaws S5 128GB (4x32GB) DDR5 6000MHz Titan Kit'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair Vengeance 192GB (4x48GB) DDR5 5200MHz Workstation Kit', 'ram', 68999, 3, true, 'Corsair', '10 Years / Limited Lifetime Corsair Warranty', NULL, NULL, '192GB (4x48GB)', '5200MHz', NULL, NULL, NULL, 99, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair Vengeance 192GB (4x48GB) DDR5 5200MHz Workstation Kit'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston NV2 500GB PCIe 4.0 NVMe M.2 (3500 MB/s)', 'storage', 3499, 25, true, 'Kingston', '3 Years Official Kingston Warranty (or 320 TBW)', NULL, NULL, '500GB', '3500 MB/s', NULL, NULL, 'M.2 2280', 65, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston NV2 500GB PCIe 4.0 NVMe M.2 (3500 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston NV2 500GB PCIe 4.0 NVMe SSD (3500MB/s)', 'storage', 3499, 25, true, 'Kingston', '3 Years Official Kingston Warranty (or 320 TBW)', NULL, NULL, '500GB', '3500 MB/s', NULL, NULL, 'M.2 2280', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston NV2 500GB PCIe 4.0 NVMe SSD (3500MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial P3 Plus 500GB PCIe 4.0 NVMe M.2 (4700 MB/s)', 'storage', 3799, 20, true, 'Crucial', '5 Years Official Crucial Micron Warranty', NULL, NULL, '500GB', '4700 MB/s', NULL, NULL, 'M.2 2280', 70, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 500GB PCIe 4.0 NVMe M.2 (4700 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial P3 Plus 500GB PCIe 4.0 3D NAND NVMe SSD', 'storage', 3799, 20, true, 'Crucial', '5 Years Official Crucial Micron Warranty', NULL, NULL, '500GB', '4700 MB/s', NULL, NULL, 'M.2 2280', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 500GB PCIe 4.0 3D NAND NVMe SSD'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Western Digital Blue SN580 1TB PCIe 4.0 NVMe (4150 MB/s)', 'storage', 5899, 30, true, 'Western Digital', '5 Years Official Western Digital Warranty (or 1200 TBW)', NULL, NULL, '1TB', '4150 MB/s', NULL, NULL, 'M.2 2280', 75, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Blue SN580 1TB PCIe 4.0 NVMe (4150 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Western Digital Blue SN580 1TB NVMe PCIe Gen 4.0', 'storage', 5899, 30, true, 'Western Digital', '5 Years Official Western Digital Warranty (or 1200 TBW)', NULL, NULL, '1TB', '4150 MB/s', NULL, NULL, 'M.2 2280', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Blue SN580 1TB NVMe PCIe Gen 4.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial P3 Plus 1TB PCIe 4.0 NVMe M.2 (5000 MB/s)', 'storage', 5999, 25, true, 'Crucial', '5 Years Official Crucial Micron Warranty', NULL, NULL, '1TB', '5000 MB/s', NULL, NULL, 'M.2 2280', 78, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 1TB PCIe 4.0 NVMe M.2 (5000 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial P3 Plus 1TB PCIe 4.0 NVMe SSD', 'storage', 5999, 25, true, 'Crucial', '5 Years Official Crucial Micron Warranty', NULL, NULL, '1TB', '5000 MB/s', NULL, NULL, 'M.2 2280', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 1TB PCIe 4.0 NVMe SSD'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial MX500 1TB 2.5-inch SATA III SSD (560 MB/s)', 'storage', 6499, 15, true, 'Crucial', '5 Years Official Crucial Micron Warranty', NULL, NULL, '1TB', '560 MB/s', NULL, NULL, '2.5-inch SATA', 50, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial MX500 1TB 2.5-inch SATA III SSD (560 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial MX500 1TB 3D NAND SATA 2.5-Inch SSD', 'storage', 6499, 14, true, 'Crucial', '5 Years Official Crucial Micron Warranty', NULL, NULL, '1TB', '560 MB/s', NULL, NULL, '2.5-inch SATA', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial MX500 1TB 3D NAND SATA 2.5-Inch SSD'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'WD Black SN770 1TB PCIe 4.0 NVMe', 'storage', 7299, 20, true, 'Western Digital', '5 Years Official Western Digital Warranty (or 1200 TBW)', NULL, NULL, '1TB', '5150 MB/s', NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('WD Black SN770 1TB PCIe 4.0 NVMe'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Lexar NM790 1TB PCIe 4.0 NVMe with Heatsink (7400 MB/s)', 'storage', 7899, 18, true, 'Lexar', '5 Years Official Lexar India Warranty', NULL, NULL, '1TB', '7400 MB/s', NULL, NULL, 'M.2 2280', 88, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lexar NM790 1TB PCIe 4.0 NVMe with Heatsink (7400 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Lexar NM790 1TB PCIe Gen4 NVMe with Heatsink (7400MB/s)', 'storage', 7899, 18, true, 'Lexar', '5 Years Official Lexar India Warranty', NULL, NULL, '1TB', '7400 MB/s', NULL, NULL, 'M.2 2280', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lexar NM790 1TB PCIe Gen4 NVMe with Heatsink (7400MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Samsung 870 EVO 1TB SATA 2.5-Inch SSD', 'storage', 7999, 12, true, 'Samsung', '5 Years Official Samsung Warranty (or 1200 TBW)', NULL, NULL, '1TB', '560 MB/s', NULL, NULL, '2.5-inch SATA', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 870 EVO 1TB SATA 2.5-Inch SSD'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Samsung 870 EVO 1TB 2.5-inch SATA III SSD (560 MB/s)', 'storage', 7999, 12, true, 'Samsung', '5 Years Official Samsung Warranty (or 1200 TBW)', NULL, NULL, '1TB', '560 MB/s', NULL, NULL, '2.5-inch SATA', 52, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 870 EVO 1TB 2.5-inch SATA III SSD (560 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston KC3000 1TB PCIe 4.0 NVMe TLC (7000 MB/s)', 'storage', 8799, 15, true, 'Kingston', '5 Years Official Kingston Warranty (or 1600 TBW)', NULL, NULL, '1TB', '7000 MB/s', NULL, NULL, 'M.2 2280', 89, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston KC3000 1TB PCIe 4.0 NVMe TLC (7000 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston KC3000 1TB PCIe 4.0 NVMe M.2 SSD', 'storage', 8799, 15, true, 'Kingston', '5 Years Official Kingston Warranty (or 1600 TBW)', NULL, NULL, '1TB', '7000 MB/s', NULL, NULL, 'M.2 2280', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston KC3000 1TB PCIe 4.0 NVMe M.2 SSD'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'WD Black SN850X 1TB PCIe 4.0 Gaming NVMe (7300 MB/s)', 'storage', 8999, 16, true, 'Western Digital', '5 Years Official Western Digital Warranty (or 1200 TBW)', NULL, NULL, '1TB', '7300 MB/s', NULL, NULL, 'M.2 2280', 92, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('WD Black SN850X 1TB PCIe 4.0 Gaming NVMe (7300 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Western Digital Black SN850X 1TB PCIe Gen4 NVMe Gaming SSD', 'storage', 8999, 20, true, 'Western Digital', '5 Years Official Western Digital Warranty (or 1200 TBW)', NULL, NULL, '1TB', '7300 MB/s', NULL, NULL, 'M.2 2280', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Black SN850X 1TB PCIe Gen4 NVMe Gaming SSD'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial P3 Plus 2TB PCIe 4.0 3D NAND NVMe SSD', 'storage', 10999, 18, true, 'Crucial', '5 Years Official Crucial Micron Warranty', NULL, NULL, '2TB', '5000 MB/s', NULL, NULL, 'M.2 2280', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 2TB PCIe 4.0 3D NAND NVMe SSD'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial P3 Plus 2TB PCIe 4.0 NVMe M.2 (5000 MB/s)', 'storage', 10999, 14, true, 'Crucial', '5 Years Official Crucial Micron Warranty', NULL, NULL, '2TB', '5000 MB/s', NULL, NULL, 'M.2 2280', 82, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial P3 Plus 2TB PCIe 4.0 NVMe M.2 (5000 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Western Digital Blue SN580 2TB NVMe PCIe Gen 4.0', 'storage', 11499, 16, true, 'Western Digital', '5 Years Official Western Digital Warranty (or 1200 TBW)', NULL, NULL, '2TB', '4150 MB/s', NULL, NULL, 'M.2 2280', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Blue SN580 2TB NVMe PCIe Gen 4.0'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Western Digital Blue SN580 2TB PCIe 4.0 NVMe (4150 MB/s)', 'storage', 11499, 15, true, 'Western Digital', '5 Years Official Western Digital Warranty (or 1200 TBW)', NULL, NULL, '2TB', '4150 MB/s', NULL, NULL, 'M.2 2280', 80, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Blue SN580 2TB PCIe 4.0 NVMe (4150 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Samsung 990 Pro 1TB PCIe 4.0 NVMe', 'storage', 11499, 15, true, 'Samsung', '5 Years Official Samsung Warranty (or 1200 TBW)', NULL, NULL, '1TB', '7450 MB/s', NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 990 Pro 1TB PCIe 4.0 NVMe'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Lexar NM790 2TB PCIe 4.0 NVMe without Heatsink (7400 MB/s)', 'storage', 13899, 12, true, 'Lexar', '5 Years Official Lexar India Warranty', NULL, NULL, '2TB', '7400 MB/s', NULL, NULL, 'M.2 2280', 91, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lexar NM790 2TB PCIe 4.0 NVMe without Heatsink (7400 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Lexar NM790 2TB PCIe Gen4 NVMe SSD (7400MB/s)', 'storage', 13899, 14, true, 'Lexar', '5 Years Official Lexar India Warranty', NULL, NULL, '2TB', '7400 MB/s', NULL, NULL, 'M.2 2280', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Lexar NM790 2TB PCIe Gen4 NVMe SSD (7400MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Samsung 870 EVO 2TB 2.5-Inch SATA SSD', 'storage', 14999, 10, true, 'Samsung', '5 Years Official Samsung Warranty (or 1200 TBW)', NULL, NULL, '2TB', '560 MB/s', NULL, NULL, '2.5-inch SATA', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 870 EVO 2TB 2.5-Inch SATA SSD'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Samsung 870 EVO 2TB 2.5-inch SATA III SSD (560 MB/s)', 'storage', 14999, 8, true, 'Samsung', '5 Years Official Samsung Warranty (or 1200 TBW)', NULL, NULL, '2TB', '560 MB/s', NULL, NULL, '2.5-inch SATA', 55, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 870 EVO 2TB 2.5-inch SATA III SSD (560 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston KC3000 2TB PCIe 4.0 NVMe TLC (7000 MB/s)', 'storage', 15499, 10, true, 'Kingston', '5 Years Official Kingston Warranty (or 1600 TBW)', NULL, NULL, '2TB', '7000 MB/s', NULL, NULL, 'M.2 2280', 92, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston KC3000 2TB PCIe 4.0 NVMe TLC (7000 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingston KC3000 2TB PCIe 4.0 NVMe SSD', 'storage', 15499, 12, true, 'Kingston', '5 Years Official Kingston Warranty (or 1600 TBW)', NULL, NULL, '2TB', '7000 MB/s', NULL, NULL, 'M.2 2280', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingston KC3000 2TB PCIe 4.0 NVMe SSD'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial T700 1TB PCIe 5.0 Extreme NVMe (11,700 MB/s)', 'storage', 16999, 8, true, 'Crucial', '5 Years Official Crucial Micron Warranty', NULL, NULL, '1TB', '11700 MB/s', NULL, NULL, 'M.2 2280 (Gen5)', 97, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial T700 1TB PCIe 5.0 Extreme NVMe (11,700 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Western Digital Black SN850X 2TB PCIe Gen4 NVMe Gaming SSD', 'storage', 16999, 15, true, 'Western Digital', '5 Years Official Western Digital Warranty (or 1200 TBW)', NULL, NULL, '2TB', '7300 MB/s', NULL, NULL, 'M.2 2280', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Black SN850X 2TB PCIe Gen4 NVMe Gaming SSD'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial T700 1TB PCIe Gen5 NVMe SSD (11,700 MB/s)', 'storage', 16999, 8, true, 'Crucial', '5 Years Official Crucial Micron Warranty', NULL, NULL, '1TB', '11700 MB/s', NULL, NULL, 'M.2 2280 Gen5', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial T700 1TB PCIe Gen5 NVMe SSD (11,700 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'WD Black SN850X 2TB PCIe 4.0 Gaming NVMe (7300 MB/s)', 'storage', 16999, 12, true, 'Western Digital', '5 Years Official Western Digital Warranty (or 1200 TBW)', NULL, NULL, '2TB', '7300 MB/s', NULL, NULL, 'M.2 2280', 95, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('WD Black SN850X 2TB PCIe 4.0 Gaming NVMe (7300 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Samsung 990 Pro 2TB PCIe 4.0 NVMe', 'storage', 19499, 12, true, 'Samsung', '5 Years Official Samsung Warranty (or 1200 TBW)', NULL, NULL, '2TB', '7450 MB/s', NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 990 Pro 2TB PCIe 4.0 NVMe'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial T705 2TB PCIe 5.0 NVMe (14,500 MB/s)', 'storage', 31999, 5, true, 'Crucial', '5 Years Official Crucial Micron Warranty', NULL, NULL, '2TB', '14500 MB/s', NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial T705 2TB PCIe 5.0 NVMe (14,500 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'WD Black SN850X 4TB PCIe 4.0 Gaming NVMe (7300 MB/s)', 'storage', 34999, 5, true, 'Western Digital', '5 Years Official Western Digital Warranty (or 1200 TBW)', NULL, NULL, '4TB', '7300 MB/s', NULL, NULL, 'M.2 2280', 98, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('WD Black SN850X 4TB PCIe 4.0 Gaming NVMe (7300 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Western Digital Black SN850X 4TB PCIe Gen4 NVMe SSD', 'storage', 34999, 6, true, 'Western Digital', '5 Years Official Western Digital Warranty (or 1200 TBW)', NULL, NULL, '4TB', '7300 MB/s', NULL, NULL, 'M.2 2280', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Western Digital Black SN850X 4TB PCIe Gen4 NVMe SSD'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Samsung 990 Pro 4TB PCIe 4.0 NVMe', 'storage', 38999, 5, true, 'Samsung', '5 Years Official Samsung Warranty (or 1200 TBW)', NULL, NULL, '4TB', '7450 MB/s', NULL, NULL, NULL, NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Samsung 990 Pro 4TB PCIe 4.0 NVMe'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial T705 4TB PCIe Gen5 NVMe with Heatsink (14,500 MB/s)', 'storage', 58999, 4, true, 'Crucial', '5 Years Official Crucial Micron Warranty', NULL, NULL, '4TB', '14500 MB/s', NULL, NULL, 'M.2 2280 Gen5', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial T705 4TB PCIe Gen5 NVMe with Heatsink (14,500 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Crucial T705 4TB PCIe 5.0 Flagship NVMe (14,500 MB/s)', 'storage', 58999, 4, true, 'Crucial', '5 Years Official Crucial Micron Warranty', NULL, NULL, '4TB', '14500 MB/s', NULL, NULL, 'M.2 2280 (Gen5)', 100, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Crucial T705 4TB PCIe 5.0 Flagship NVMe (14,500 MB/s)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Corsair TM30 High-Performance Thermal Paste (3g)', 'thermal_paste', 449, 40, true, 'Corsair', 'Authentic Factory Sealed Retail Syringe', NULL, NULL, '3g', '3.8 W/mK', NULL, NULL, 'Zinc Oxide TIM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Corsair TM30 High-Performance Thermal Paste (3g)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Arctic MX-4 High Performance Thermal Compound (4g)', 'thermal_paste', 499, 50, true, 'Arctic', 'Authentic Factory Sealed Packaging (Direct Arctic RMA)', NULL, NULL, '4g', '8.5 W/mK', NULL, NULL, 'Carbon Micro-particle TIM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic MX-4 High Performance Thermal Compound (4g)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Thermal Grizzly Kryonaut High Performance Paste (1g)', 'thermal_paste', 649, 35, true, 'Thermal Grizzly', 'Authentic Factory Sealed Verification Certificate (Thermal Grizzly)', NULL, NULL, '1g', '12.5 W/mK', NULL, NULL, 'Overclocking TIM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermal Grizzly Kryonaut High Performance Paste (1g)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Arctic MX-6 Extreme High Thermal Conductivity Paste with Spatula (4g)', 'thermal_paste', 699, 45, true, 'Arctic', 'Authentic Factory Sealed Packaging (Direct Arctic RMA)', NULL, NULL, '4g', 'Ultra-High Viscosity', NULL, NULL, 'Enthusiast Non-Conductive TIM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Arctic MX-6 Extreme High Thermal Conductivity Paste with Spatula (4g)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Noctua NT-H1 Hybrid Thermal Compound (3.5g)', 'thermal_paste', 799, 30, true, 'Noctua', 'Authentic Factory Sealed Syringe (Noctua Austria)', NULL, NULL, '3.5g', 'Low Thermal Resistance', NULL, NULL, 'Hybrid Micro-particle Compound', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Noctua NT-H1 Hybrid Thermal Compound (3.5g)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Noctua NT-H2 Pro-Grade Next-Gen Thermal Compound (3.5g with Cleaning Wipes)', 'thermal_paste', 1099, 25, true, 'Noctua', 'Authentic Factory Sealed Syringe (Noctua Austria)', NULL, NULL, '3.5g', 'Extreme Sub-Zero Ready', NULL, NULL, 'Metal-Oxide Nanoparticle TIM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Noctua NT-H2 Pro-Grade Next-Gen Thermal Compound (3.5g with Cleaning Wipes)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Kingpin Cooling KPx High Performance Thermal Compound (1.5g with Spreader)', 'thermal_paste', 1199, 20, true, 'Kingpin Cooling', 'Authentic Factory Sealed KPx Compound (Kingpin Cooling)', NULL, NULL, '1.5g', '14.0 W/mK', NULL, NULL, 'Elite Overclocking Grease', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Kingpin Cooling KPx High Performance Thermal Compound (1.5g with Spreader)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Thermal Grizzly Conductonaut Liquid Metal Compound (1g, Conductive)', 'thermal_paste', 1299, 15, true, 'Thermal Grizzly', 'Authentic Factory Sealed Verification Certificate (Thermal Grizzly)', NULL, NULL, '1g', '73.0 W/mK', NULL, NULL, 'Liquid Metal Alloy (Delid / Direct-Die)', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermal Grizzly Conductonaut Liquid Metal Compound (1g, Conductive)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Thermal Grizzly Kryonaut Extreme Enthusiast Overclocking Paste (2g Pink Edition)', 'thermal_paste', 1499, 18, true, 'Thermal Grizzly', 'Authentic Factory Sealed Verification Certificate (Thermal Grizzly)', NULL, NULL, '2g', '14.2 W/mK', NULL, NULL, 'Nano-Aluminum Oxide TIM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermal Grizzly Kryonaut Extreme Enthusiast Overclocking Paste (2g Pink Edition)'))
);

INSERT INTO public.components (
  name, category, price, stock, active, brand, warranty, socket, chipset, capacity, speed, wattage, efficiency, form_factor, benchmark_score, image_url
) SELECT
  'Thermal Grizzly Kryonaut High Performance Paste (5.5g Value Syringe)', 'thermal_paste', 1899, 16, true, 'Thermal Grizzly', 'Authentic Factory Sealed Verification Certificate (Thermal Grizzly)', NULL, NULL, '5.5g', '12.5 W/mK', NULL, NULL, 'Bulk Syringe TIM', NULL, NULL
WHERE NOT EXISTS (
  SELECT 1 FROM public.components WHERE LOWER(TRIM(name)) = LOWER(TRIM('Thermal Grizzly Kryonaut High Performance Paste (5.5g Value Syringe)'))
);

