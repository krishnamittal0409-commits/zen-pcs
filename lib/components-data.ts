// lib/components-data.ts
// Authentic, current Indian retail market components and prices (verified across MDComputers, Vedant, PrimeABGB)

export interface NewComponentSeed {
  name: string;
  category: "cpu" | "gpu" | "motherboard" | "ram" | "storage" | "psu" | "cooling" | "case" | "thermal_paste";
  price: number;
  stock: number;
  active: boolean;
  brand: string;
  warranty: string;
  socket?: string | null;
  chipset?: string | null;
  capacity?: string | null;
  speed?: string | null;
  wattage?: string | null;
  efficiency?: string | null;
  form_factor?: string | null;
  image_url?: string | null;
  benchmark_score?: number | null;
}

export function resolveComponentWarranty(comp?: {
  warranty?: string | null;
  category?: string | null;
  brand?: string | null;
  name?: string | null;
}): string {
  if (comp?.warranty && comp.warranty.trim()) {
    return comp.warranty.trim();
  }

  const brand = (comp?.brand || "").toLowerCase();
  const name = (comp?.name || "").toLowerCase();
  const category = (comp?.category || "").toLowerCase();

  if (category === "gpu") {
    if (brand.includes("zotac")) return "3 + 2 Years Extended Brand Warranty (Upon Online Registration)";
    if (brand.includes("asus")) return "3 Years Official ASUS India Warranty";
    if (brand.includes("msi")) return "3 Years Official MSI India Warranty";
    if (brand.includes("gigabyte")) return "3 Years Official Gigabyte India Warranty";
    if (brand.includes("sapphire")) return "3 Years Official Sapphire India Warranty";
    if (brand.includes("asrock")) return "3 Years Official ASRock India Warranty";
    if (brand.includes("intel")) return "3 Years Official Intel Global Warranty";
    return "3 Years Official Brand Warranty";
  }

  if (category === "cpu") {
    if (brand.includes("amd")) return "3 Years Official AMD Boxed Processor Warranty";
    if (brand.includes("intel")) return "3 Years Official Intel Boxed Processor Warranty";
    return "3 Years Official Manufacturer Warranty";
  }

  if (category === "motherboard") {
    if (brand.includes("asus")) return "3 Years Official ASUS India Warranty";
    if (brand.includes("msi")) return "3 Years Official MSI India Warranty";
    if (brand.includes("gigabyte")) return "3 Years Official Gigabyte India Warranty";
    if (brand.includes("asrock")) return "3 Years Official ASRock India Warranty";
    return "3 Years Official Motherboard Warranty";
  }

  if (category === "ram") {
    if (brand.includes("corsair")) return "10 Years / Limited Lifetime Corsair Warranty";
    if (brand.includes("g.skill")) return "Limited Lifetime G.Skill Manufacturer Warranty";
    if (brand.includes("kingston")) return "Limited Lifetime Kingston Fury Warranty";
    if (brand.includes("teamgroup")) return "Limited Lifetime TeamGroup Warranty";
    if (brand.includes("crucial")) return "Limited Lifetime Crucial Micron Warranty";
    return "Limited Lifetime Brand Warranty";
  }

  if (category === "storage") {
    if (name.includes("barracuda")) return "2 Years Official Seagate India Warranty";
    if (name.includes("nv2")) return "3 Years Official Kingston Warranty (or 320 TBW)";
    if (brand.includes("samsung")) return "5 Years Official Samsung Warranty (or 1200 TBW)";
    if (brand.includes("western digital") || brand.includes("wd")) return "5 Years Official Western Digital Warranty (or 1200 TBW)";
    if (brand.includes("crucial")) return "5 Years Official Crucial Micron Warranty";
    if (brand.includes("kingston")) return "5 Years Official Kingston Warranty (or 1600 TBW)";
    return "5 Years Official Brand Warranty";
  }

  if (category === "psu") {
    if (brand.includes("seasonic")) return "10 Years Official Seasonic Global Warranty";
    if (brand.includes("corsair")) {
      if (name.includes("rm") || name.includes("shift")) return "10 Years Official Corsair Warranty";
      return "5 Years Official Corsair Warranty";
    }
    if (brand.includes("cooler master")) return "5 Years Official Cooler Master Warranty";
    if (brand.includes("msi")) return "5 Years Official MSI MAG Warranty";
    if (brand.includes("deepcool")) {
      if (name.includes("pn") || name.includes("pm")) return "5 to 10 Years Official DeepCool Warranty";
      return "5 Years Official DeepCool Warranty";
    }
    return "5 to 10 Years Official Brand Warranty";
  }

  if (category === "cooling") {
    if (brand.includes("noctua")) return "6 Years Official Noctua Manufacturer Warranty";
    if (brand.includes("arctic")) return "6 Years Official Arctic Manufacturer Warranty";
    if (brand.includes("nzxt")) return "6 Years Official NZXT Warranty";
    if (brand.includes("lian li")) return "5 Years Official Lian Li Warranty";
    if (brand.includes("deepcool")) {
      if (name.includes("360") || name.includes("ls") || name.includes("lt") || name.includes("mystique")) {
        return "5 Years Official DeepCool Liquid AIO Warranty";
      }
      return "3 Years Official DeepCool Cooler Warranty";
    }
    return "3 to 6 Years Official Brand Warranty";
  }

  if (category === "case") {
    if (brand.includes("lian li")) return "2 Years Official Lian Li Warranty";
    if (brand.includes("nzxt")) return "2 Years Official NZXT Warranty";
    if (brand.includes("corsair")) return "2 Years Official Corsair Warranty";
    if (brand.includes("fractal")) return "2 Years Official Fractal Design Warranty";
    return "1 to 2 Years Official Brand Warranty";
  }

  if (category === "thermal_paste") {
    if (brand.includes("thermal grizzly")) return "Authentic Factory Sealed Verification Certificate (Thermal Grizzly)";
    if (brand.includes("arctic")) return "Authentic Factory Sealed Packaging (Direct Arctic RMA)";
    if (brand.includes("noctua")) return "Authentic Factory Sealed Syringe (Noctua Austria)";
    return "Authentic Factory Sealed Retail Syringe";
  }

  return "Official Brand Manufacturer Warranty";
}

export const AUTHENTIC_COMPONENTS: NewComponentSeed[] = [
  {
    "name": "ZOTAC Gaming GeForce RTX 3050 6GB GDDR6 Solo",
    "category": "gpu",
    "price": 17499,
    "stock": 12,
    "active": true,
    "brand": "ZOTAC",
    "capacity": "6GB GDDR6",
    "wattage": "70W",
    "benchmark_score": 42,
    "form_factor": "Dual-Slot",
    "warranty": "3 + 2 Years Extended Brand Warranty (Upon Online Registration)"
  },
  {
    "name": "ASRock AMD Radeon RX 6600 Challenger D 8GB",
    "category": "gpu",
    "price": 19999,
    "stock": 10,
    "active": true,
    "brand": "ASRock",
    "capacity": "8GB GDDR6",
    "wattage": "132W",
    "benchmark_score": 52,
    "form_factor": "Dual-Slot",
    "warranty": "3 Years Official ASRock India Warranty"
  },
  {
    "name": "ASRock AMD Radeon RX 7600 Challenger 8GB OC",
    "category": "gpu",
    "price": 25499,
    "stock": 8,
    "active": true,
    "brand": "ASRock",
    "capacity": "8GB GDDR6",
    "wattage": "165W",
    "benchmark_score": 60,
    "form_factor": "Dual-Slot",
    "warranty": "3 Years Official ASRock India Warranty"
  },
  {
    "name": "Intel Arc A770 16GB GDDR6 Limited Edition",
    "category": "gpu",
    "price": 28999,
    "stock": 6,
    "active": true,
    "brand": "Intel",
    "capacity": "16GB GDDR6",
    "wattage": "225W",
    "benchmark_score": 64,
    "form_factor": "Dual-Slot",
    "warranty": "3 Years Official Intel Global Warranty"
  },
  {
    "name": "ZOTAC Gaming GeForce RTX 4060 8GB Twin Edge",
    "category": "gpu",
    "price": 29499,
    "stock": 15,
    "active": true,
    "brand": "ZOTAC",
    "capacity": "8GB GDDR6",
    "wattage": "115W",
    "benchmark_score": 62,
    "form_factor": "Dual-Slot",
    "warranty": "3 + 2 Years Extended Brand Warranty (Upon Online Registration)"
  },
  {
    "name": "Sapphire Pulse AMD Radeon RX 7600 XT 16GB OC",
    "category": "gpu",
    "price": 33499,
    "stock": 9,
    "active": true,
    "brand": "Sapphire",
    "capacity": "16GB GDDR6",
    "wattage": "190W",
    "benchmark_score": 66,
    "form_factor": "Dual-Slot",
    "warranty": "3 Years Official Sapphire India Warranty"
  },
  {
    "name": "Sapphire Pulse AMD Radeon RX 7700 XT 12GB Gaming",
    "category": "gpu",
    "price": 41999,
    "stock": 8,
    "active": true,
    "brand": "Sapphire",
    "capacity": "12GB GDDR6",
    "wattage": "245W",
    "benchmark_score": 76,
    "form_factor": "2.5-Slot",
    "warranty": "3 Years Official Sapphire India Warranty"
  },
  {
    "name": "ZOTAC Gaming GeForce RTX 4060 Ti 16GB Twin Edge",
    "category": "gpu",
    "price": 46999,
    "stock": 7,
    "active": true,
    "brand": "ZOTAC",
    "capacity": "16GB GDDR6",
    "wattage": "165W",
    "benchmark_score": 74,
    "form_factor": "Dual-Slot",
    "warranty": "3 + 2 Years Extended Brand Warranty (Upon Online Registration)"
  },
  {
    "name": "Sapphire Pulse AMD Radeon RX 7800 XT 16GB Gaming",
    "category": "gpu",
    "price": 49999,
    "stock": 8,
    "active": true,
    "brand": "Sapphire",
    "capacity": "16GB GDDR6",
    "wattage": "263W",
    "benchmark_score": 82,
    "form_factor": "2.5-Slot",
    "warranty": "3 Years Official Sapphire India Warranty"
  },
  {
    "name": "Sapphire Pure AMD Radeon RX 7900 GRE 16GB OC",
    "category": "gpu",
    "price": 54999,
    "stock": 6,
    "active": true,
    "brand": "Sapphire",
    "capacity": "16GB GDDR6",
    "wattage": "260W",
    "benchmark_score": 84,
    "form_factor": "2.5-Slot",
    "warranty": "3 Years Official Sapphire India Warranty"
  },
  {
    "name": "ZOTAC Gaming GeForce RTX 4070 Super 12GB Twin Edge",
    "category": "gpu",
    "price": 59999,
    "stock": 10,
    "active": true,
    "brand": "ZOTAC",
    "capacity": "12GB GDDR6X",
    "wattage": "220W",
    "benchmark_score": 83,
    "form_factor": "Dual-Slot",
    "warranty": "3 + 2 Years Extended Brand Warranty (Upon Online Registration)"
  },
  {
    "name": "Sapphire Pulse AMD Radeon RX 7900 XT 20GB Gaming",
    "category": "gpu",
    "price": 72999,
    "stock": 5,
    "active": true,
    "brand": "Sapphire",
    "capacity": "20GB GDDR6",
    "wattage": "315W",
    "benchmark_score": 89,
    "form_factor": "Triple-Slot",
    "warranty": "3 Years Official Sapphire India Warranty"
  },
  {
    "name": "ZOTAC Gaming GeForce RTX 4070 Ti Super 16GB Trinity Black",
    "category": "gpu",
    "price": 82499,
    "stock": 6,
    "active": true,
    "brand": "ZOTAC",
    "capacity": "16GB GDDR6X",
    "wattage": "285W",
    "benchmark_score": 90,
    "form_factor": "2.5-Slot",
    "warranty": "3 + 2 Years Extended Brand Warranty (Upon Online Registration)"
  },
  {
    "name": "Sapphire Nitro+ AMD Radeon RX 7900 XTX 24GB Vapor-X",
    "category": "gpu",
    "price": 97999,
    "stock": 4,
    "active": true,
    "brand": "Sapphire",
    "capacity": "24GB GDDR6",
    "wattage": "355W",
    "benchmark_score": 95,
    "form_factor": "Triple-Slot",
    "warranty": "3 Years Official Sapphire India Warranty"
  },
  {
    "name": "ZOTAC Gaming GeForce RTX 4080 Super 16GB Trinity OC",
    "category": "gpu",
    "price": 104999,
    "stock": 5,
    "active": true,
    "brand": "ZOTAC",
    "capacity": "16GB GDDR6X",
    "wattage": "320W",
    "benchmark_score": 94,
    "form_factor": "Triple-Slot",
    "warranty": "3 + 2 Years Extended Brand Warranty (Upon Online Registration)"
  },
  {
    "name": "ZOTAC Gaming GeForce RTX 5080 16GB GDDR7 Solid OC",
    "category": "gpu",
    "price": 124999,
    "stock": 4,
    "active": true,
    "brand": "ZOTAC",
    "capacity": "16GB GDDR7",
    "wattage": "360W",
    "benchmark_score": 97,
    "form_factor": "Triple-Slot",
    "warranty": "3 + 2 Years Extended Brand Warranty (Upon Online Registration)"
  },
  {
    "name": "ASUS ROG Strix GeForce RTX 4090 24GB GDDR6X OC Edition",
    "category": "gpu",
    "price": 219999,
    "stock": 3,
    "active": true,
    "brand": "ASUS",
    "capacity": "24GB GDDR6X",
    "wattage": "450W",
    "benchmark_score": 100,
    "form_factor": "3.5-Slot",
    "warranty": "3 Years Official ASUS India Warranty"
  },
  {
    "name": "ASUS ROG Astral GeForce RTX 5090 32GB GDDR7 Liquid Extreme",
    "category": "gpu",
    "price": 289999,
    "stock": 2,
    "active": true,
    "brand": "ASUS",
    "capacity": "32GB GDDR7",
    "wattage": "575W",
    "benchmark_score": 110,
    "form_factor": "3.5-Slot",
    "warranty": "3 Years Official ASUS India Warranty"
  },
  {
    "name": "AMD Ryzen 5 5600 (6 Cores, 12 Threads, 4.4GHz)",
    "category": "cpu",
    "price": 9899,
    "stock": 20,
    "active": true,
    "brand": "AMD",
    "socket": "AM4",
    "wattage": "65W",
    "benchmark_score": 60,
    "warranty": "3 Years Official AMD Boxed Processor Warranty"
  },
  {
    "name": "AMD Ryzen 7 5700X3D (8 Cores, 16 Threads, 100MB Cache 3D V-Cache)",
    "category": "cpu",
    "price": 18999,
    "stock": 14,
    "active": true,
    "brand": "AMD",
    "socket": "AM4",
    "wattage": "105W",
    "benchmark_score": 78,
    "warranty": "3 Years Official AMD Boxed Processor Warranty"
  },
  {
    "name": "AMD Ryzen 7 5800X3D (8 Cores, 16 Threads, 3D V-Cache)",
    "category": "cpu",
    "price": 26999,
    "stock": 8,
    "active": true,
    "brand": "AMD",
    "socket": "AM4",
    "wattage": "105W",
    "benchmark_score": 82,
    "warranty": "3 Years Official AMD Boxed Processor Warranty"
  },
  {
    "name": "AMD Ryzen 5 7600 (6 Cores, 12 Threads, 5.1GHz, Wraith Stealth)",
    "category": "cpu",
    "price": 17499,
    "stock": 18,
    "active": true,
    "brand": "AMD",
    "socket": "AM5",
    "wattage": "65W",
    "benchmark_score": 75,
    "warranty": "3 Years Official AMD Boxed Processor Warranty"
  },
  {
    "name": "AMD Ryzen 5 7600X (6 Cores, 12 Threads, 5.3GHz)",
    "category": "cpu",
    "price": 19299,
    "stock": 15,
    "active": true,
    "brand": "AMD",
    "socket": "AM5",
    "wattage": "105W",
    "benchmark_score": 80,
    "warranty": "3 Years Official AMD Boxed Processor Warranty"
  },
  {
    "name": "AMD Ryzen 7 7700X (8 Cores, 16 Threads, 5.4GHz)",
    "category": "cpu",
    "price": 26999,
    "stock": 12,
    "active": true,
    "brand": "AMD",
    "socket": "AM5",
    "wattage": "105W",
    "benchmark_score": 85,
    "warranty": "3 Years Official AMD Boxed Processor Warranty"
  },
  {
    "name": "AMD Ryzen 7 9700X (8 Cores, 16 Threads, Zen 5, 5.5GHz)",
    "category": "cpu",
    "price": 31999,
    "stock": 10,
    "active": true,
    "brand": "AMD",
    "socket": "AM5",
    "wattage": "65W",
    "benchmark_score": 91,
    "warranty": "3 Years Official AMD Boxed Processor Warranty"
  },
  {
    "name": "AMD Ryzen 7 7800X3D (8 Cores, 16 Threads, 104MB 3D V-Cache)",
    "category": "cpu",
    "price": 38999,
    "stock": 12,
    "active": true,
    "brand": "AMD",
    "socket": "AM5",
    "wattage": "120W",
    "benchmark_score": 95,
    "warranty": "3 Years Official AMD Boxed Processor Warranty"
  },
  {
    "name": "AMD Ryzen 9 9900X (12 Cores, 24 Threads, Zen 5, 5.6GHz)",
    "category": "cpu",
    "price": 41999,
    "stock": 8,
    "active": true,
    "brand": "AMD",
    "socket": "AM5",
    "wattage": "120W",
    "benchmark_score": 92,
    "warranty": "3 Years Official AMD Boxed Processor Warranty"
  },
  {
    "name": "AMD Ryzen 7 9800X3D (8 Cores, 16 Threads, 2nd Gen 3D V-Cache, 5.2GHz)",
    "category": "cpu",
    "price": 46999,
    "stock": 9,
    "active": true,
    "brand": "AMD",
    "socket": "AM5",
    "wattage": "120W",
    "benchmark_score": 100,
    "warranty": "3 Years Official AMD Boxed Processor Warranty"
  },
  {
    "name": "AMD Ryzen 9 9950X (16 Cores, 32 Threads, Zen 5, 5.7GHz)",
    "category": "cpu",
    "price": 54999,
    "stock": 7,
    "active": true,
    "brand": "AMD",
    "socket": "AM5",
    "wattage": "170W",
    "benchmark_score": 94,
    "warranty": "3 Years Official AMD Boxed Processor Warranty"
  },
  {
    "name": "AMD Ryzen 9 9950X3D (16 Cores, 32 Threads, Extreme V-Cache Gaming & Creator)",
    "category": "cpu",
    "price": 69999,
    "stock": 5,
    "active": true,
    "brand": "AMD",
    "socket": "AM5",
    "wattage": "170W",
    "benchmark_score": 105,
    "warranty": "3 Years Official AMD Boxed Processor Warranty"
  },
  {
    "name": "Intel Core i3-12100F (4 Cores, 8 Threads, 4.3GHz)",
    "category": "cpu",
    "price": 6899,
    "stock": 15,
    "active": true,
    "brand": "Intel",
    "socket": "LGA1700",
    "wattage": "58W",
    "benchmark_score": 52,
    "warranty": "3 Years Official Intel Boxed Processor Warranty"
  },
  {
    "name": "Intel Core i5-12400F (6 Cores, 12 Threads, 4.4GHz)",
    "category": "cpu",
    "price": 9299,
    "stock": 22,
    "active": true,
    "brand": "Intel",
    "socket": "LGA1700",
    "wattage": "65W",
    "benchmark_score": 64,
    "warranty": "3 Years Official Intel Boxed Processor Warranty"
  },
  {
    "name": "Intel Core i5-13400F (10 Cores, 16 Threads, 4.6GHz)",
    "category": "cpu",
    "price": 16499,
    "stock": 14,
    "active": true,
    "brand": "Intel",
    "socket": "LGA1700",
    "wattage": "65W",
    "benchmark_score": 72,
    "warranty": "3 Years Official Intel Boxed Processor Warranty"
  },
  {
    "name": "Intel Core i5-14400F (10 Cores, 16 Threads, 4.7GHz)",
    "category": "cpu",
    "price": 17999,
    "stock": 12,
    "active": true,
    "brand": "Intel",
    "socket": "LGA1700",
    "wattage": "65W",
    "benchmark_score": 75,
    "warranty": "3 Years Official Intel Boxed Processor Warranty"
  },
  {
    "name": "Intel Core i5-14600K (14 Cores, 20 Threads, 5.3GHz)",
    "category": "cpu",
    "price": 27499,
    "stock": 10,
    "active": true,
    "brand": "Intel",
    "socket": "LGA1700",
    "wattage": "125W",
    "benchmark_score": 86,
    "warranty": "3 Years Official Intel Boxed Processor Warranty"
  },
  {
    "name": "Intel Core i7-14700K (20 Cores, 28 Threads, 5.6GHz)",
    "category": "cpu",
    "price": 36999,
    "stock": 11,
    "active": true,
    "brand": "Intel",
    "socket": "LGA1700",
    "wattage": "125W",
    "benchmark_score": 91,
    "warranty": "3 Years Official Intel Boxed Processor Warranty"
  },
  {
    "name": "Intel Core i9-14900K (24 Cores, 32 Threads, 6.0GHz Thermal Velocity)",
    "category": "cpu",
    "price": 51999,
    "stock": 8,
    "active": true,
    "brand": "Intel",
    "socket": "LGA1700",
    "wattage": "125W",
    "benchmark_score": 94,
    "warranty": "3 Years Official Intel Boxed Processor Warranty"
  },
  {
    "name": "Intel Core Ultra 5 245K (14 Cores, 14 Threads, Arrow Lake, 5.2GHz)",
    "category": "cpu",
    "price": 28999,
    "stock": 8,
    "active": true,
    "brand": "Intel",
    "socket": "LGA1851",
    "wattage": "125W",
    "benchmark_score": 88,
    "warranty": "3 Years Official Intel Boxed Processor Warranty"
  },
  {
    "name": "Intel Core Ultra 7 265K (20 Cores, 20 Threads, Arrow Lake, 5.5GHz)",
    "category": "cpu",
    "price": 37999,
    "stock": 7,
    "active": true,
    "brand": "Intel",
    "socket": "LGA1851",
    "wattage": "125W",
    "benchmark_score": 93,
    "warranty": "3 Years Official Intel Boxed Processor Warranty"
  },
  {
    "name": "Intel Core Ultra 9 285K (24 Cores, 24 Threads, Arrow Lake, 5.7GHz)",
    "category": "cpu",
    "price": 56999,
    "stock": 6,
    "active": true,
    "brand": "Intel",
    "socket": "LGA1851",
    "wattage": "125W",
    "benchmark_score": 96,
    "warranty": "3 Years Official Intel Boxed Processor Warranty"
  },
  {
    "name": "MSI A520M-A PRO",
    "category": "motherboard",
    "price": 4499,
    "stock": 15,
    "active": true,
    "brand": "MSI",
    "socket": "AM4",
    "chipset": "A520",
    "form_factor": "Micro-ATX",
    "warranty": "3 Years Official MSI India Warranty"
  },
  {
    "name": "ASRock B450M-HDV R4.0",
    "category": "motherboard",
    "price": 4899,
    "stock": 12,
    "active": true,
    "brand": "ASRock",
    "socket": "AM4",
    "chipset": "B450",
    "form_factor": "Micro-ATX",
    "warranty": "3 Years Official ASRock India Warranty"
  },
  {
    "name": "ASUS Prime B550M-K",
    "category": "motherboard",
    "price": 7899,
    "stock": 14,
    "active": true,
    "brand": "ASUS",
    "socket": "AM4",
    "chipset": "B550",
    "form_factor": "Micro-ATX",
    "warranty": "3 Years Official ASUS India Warranty"
  },
  {
    "name": "MSI MAG B550 TOMAHAWK MAX WIFI",
    "category": "motherboard",
    "price": 14999,
    "stock": 9,
    "active": true,
    "brand": "MSI",
    "socket": "AM4",
    "chipset": "B550",
    "form_factor": "ATX",
    "warranty": "3 Years Official MSI India Warranty"
  },
  {
    "name": "ASRock B650M-HDV/M.2",
    "category": "motherboard",
    "price": 9999,
    "stock": 15,
    "active": true,
    "brand": "ASRock",
    "socket": "AM5",
    "chipset": "B650",
    "form_factor": "Micro-ATX",
    "warranty": "3 Years Official ASRock India Warranty"
  },
  {
    "name": "MSI PRO B650M-P DDR5",
    "category": "motherboard",
    "price": 10499,
    "stock": 18,
    "active": true,
    "brand": "MSI",
    "socket": "AM5",
    "chipset": "B650",
    "form_factor": "Micro-ATX",
    "warranty": "3 Years Official MSI India Warranty"
  },
  {
    "name": "Gigabyte B650 Gaming X AX WiFi DDR5",
    "category": "motherboard",
    "price": 14999,
    "stock": 12,
    "active": true,
    "brand": "Gigabyte",
    "socket": "AM5",
    "chipset": "B650",
    "form_factor": "ATX",
    "warranty": "3 Years Official Gigabyte India Warranty"
  },
  {
    "name": "MSI MAG B650 Tomahawk WiFi",
    "category": "motherboard",
    "price": 18999,
    "stock": 11,
    "active": true,
    "brand": "MSI",
    "socket": "AM5",
    "chipset": "B650",
    "form_factor": "ATX",
    "warranty": "3 Years Official MSI India Warranty"
  },
  {
    "name": "ASUS ROG Strix B650-A Gaming WiFi",
    "category": "motherboard",
    "price": 21999,
    "stock": 8,
    "active": true,
    "brand": "ASUS",
    "socket": "AM5",
    "chipset": "B650",
    "form_factor": "ATX",
    "warranty": "3 Years Official ASUS India Warranty"
  },
  {
    "name": "Gigabyte X670 AORUS Elite AX DDR5",
    "category": "motherboard",
    "price": 25499,
    "stock": 6,
    "active": true,
    "brand": "Gigabyte",
    "socket": "AM5",
    "chipset": "X670",
    "form_factor": "ATX",
    "warranty": "3 Years Official Gigabyte India Warranty"
  },
  {
    "name": "MSI MAG X670E TOMAHAWK WIFI",
    "category": "motherboard",
    "price": 29999,
    "stock": 7,
    "active": true,
    "brand": "MSI",
    "socket": "AM5",
    "chipset": "X670E",
    "form_factor": "ATX",
    "warranty": "3 Years Official MSI India Warranty"
  },
  {
    "name": "ASUS ROG Crosshair X670E Hero",
    "category": "motherboard",
    "price": 59999,
    "stock": 4,
    "active": true,
    "brand": "ASUS",
    "socket": "AM5",
    "chipset": "X670E",
    "form_factor": "ATX",
    "warranty": "3 Years Official ASUS India Warranty"
  },
  {
    "name": "MSI MEG X870E GODLIKE Flagship PCIe 5.0",
    "category": "motherboard",
    "price": 109999,
    "stock": 2,
    "active": true,
    "brand": "MSI",
    "socket": "AM5",
    "chipset": "X870E",
    "form_factor": "E-ATX",
    "warranty": "3 Years Official MSI India Warranty"
  },
  {
    "name": "MSI PRO H610M-E DDR4",
    "category": "motherboard",
    "price": 5699,
    "stock": 16,
    "active": true,
    "brand": "MSI",
    "socket": "LGA1700",
    "chipset": "H610",
    "form_factor": "Micro-ATX",
    "warranty": "3 Years Official MSI India Warranty"
  },
  {
    "name": "MSI PRO B760M-P DDR4",
    "category": "motherboard",
    "price": 8999,
    "stock": 14,
    "active": true,
    "brand": "MSI",
    "socket": "LGA1700",
    "chipset": "B760",
    "form_factor": "Micro-ATX",
    "warranty": "3 Years Official MSI India Warranty"
  },
  {
    "name": "Gigabyte B760M DS3H AX DDR5 WiFi",
    "category": "motherboard",
    "price": 13499,
    "stock": 11,
    "active": true,
    "brand": "Gigabyte",
    "socket": "LGA1700",
    "chipset": "B760",
    "form_factor": "Micro-ATX",
    "warranty": "3 Years Official Gigabyte India Warranty"
  },
  {
    "name": "MSI MAG B760 Tomahawk WiFi DDR5",
    "category": "motherboard",
    "price": 18499,
    "stock": 9,
    "active": true,
    "brand": "MSI",
    "socket": "LGA1700",
    "chipset": "B760",
    "form_factor": "ATX",
    "warranty": "3 Years Official MSI India Warranty"
  },
  {
    "name": "MSI PRO Z790-P WiFi DDR5",
    "category": "motherboard",
    "price": 20999,
    "stock": 8,
    "active": true,
    "brand": "MSI",
    "socket": "LGA1700",
    "chipset": "Z790",
    "form_factor": "ATX",
    "warranty": "3 Years Official MSI India Warranty"
  },
  {
    "name": "ASUS ROG Strix Z790-E Gaming WiFi II",
    "category": "motherboard",
    "price": 44999,
    "stock": 5,
    "active": true,
    "brand": "ASUS",
    "socket": "LGA1700",
    "chipset": "Z790",
    "form_factor": "ATX",
    "warranty": "3 Years Official ASUS India Warranty"
  },
  {
    "name": "ASUS ROG Maximus Z790 Dark Hero",
    "category": "motherboard",
    "price": 64999,
    "stock": 3,
    "active": true,
    "brand": "ASUS",
    "socket": "LGA1700",
    "chipset": "Z790",
    "form_factor": "ATX",
    "warranty": "3 Years Official ASUS India Warranty"
  },
  {
    "name": "MSI PRO Z890-P WiFi DDR5",
    "category": "motherboard",
    "price": 24999,
    "stock": 6,
    "active": true,
    "brand": "MSI",
    "socket": "LGA1851",
    "chipset": "Z890",
    "form_factor": "ATX",
    "warranty": "3 Years Official MSI India Warranty"
  },
  {
    "name": "ASUS TUF Gaming Z890-PLUS WiFi",
    "category": "motherboard",
    "price": 31999,
    "stock": 5,
    "active": true,
    "brand": "ASUS",
    "socket": "LGA1851",
    "chipset": "Z890",
    "form_factor": "ATX",
    "warranty": "3 Years Official ASUS India Warranty"
  },
  {
    "name": "ASUS ROG Maximus Z890 Hero",
    "category": "motherboard",
    "price": 69999,
    "stock": 3,
    "active": true,
    "brand": "ASUS",
    "socket": "LGA1851",
    "chipset": "Z890",
    "form_factor": "ATX",
    "warranty": "3 Years Official ASUS India Warranty"
  },
  {
    "name": "ASRock B860M Pro RS WiFi DDR5",
    "category": "motherboard",
    "price": 15499,
    "stock": 8,
    "active": true,
    "brand": "ASRock",
    "socket": "LGA1851",
    "chipset": "B860",
    "form_factor": "Micro-ATX",
    "warranty": "3 Years Official ASRock India Warranty"
  },
  {
    "name": "Gigabyte B860M AORUS ELITE AX DDR5",
    "category": "motherboard",
    "price": 16999,
    "stock": 9,
    "active": true,
    "brand": "Gigabyte",
    "socket": "LGA1851",
    "chipset": "B860",
    "form_factor": "Micro-ATX",
    "warranty": "3 Years Official Gigabyte India Warranty"
  },
  {
    "name": "MSI MAG B860 TOMAHAWK WIFI DDR5",
    "category": "motherboard",
    "price": 19999,
    "stock": 7,
    "active": true,
    "brand": "MSI",
    "socket": "LGA1851",
    "chipset": "B860",
    "form_factor": "ATX",
    "warranty": "3 Years Official MSI India Warranty"
  },
  {
    "name": "ASRock Z890 Pro RS WiFi DDR5",
    "category": "motherboard",
    "price": 22999,
    "stock": 8,
    "active": true,
    "brand": "ASRock",
    "socket": "LGA1851",
    "chipset": "Z890",
    "form_factor": "ATX",
    "warranty": "3 Years Official ASRock India Warranty"
  },
  {
    "name": "Gigabyte Z890 EAGLE AX DDR5",
    "category": "motherboard",
    "price": 23999,
    "stock": 7,
    "active": true,
    "brand": "Gigabyte",
    "socket": "LGA1851",
    "chipset": "Z890",
    "form_factor": "ATX",
    "warranty": "3 Years Official Gigabyte India Warranty"
  },
  {
    "name": "Gigabyte Z890 AORUS ELITE AX DDR5",
    "category": "motherboard",
    "price": 29999,
    "stock": 6,
    "active": true,
    "brand": "Gigabyte",
    "socket": "LGA1851",
    "chipset": "Z890",
    "form_factor": "ATX",
    "warranty": "3 Years Official Gigabyte India Warranty"
  },
  {
    "name": "MSI MAG Z890 TOMAHAWK WIFI DDR5",
    "category": "motherboard",
    "price": 31499,
    "stock": 6,
    "active": true,
    "brand": "MSI",
    "socket": "LGA1851",
    "chipset": "Z890",
    "form_factor": "ATX",
    "warranty": "3 Years Official MSI India Warranty"
  },
  {
    "name": "ASUS ROG Strix Z890-A Gaming WiFi DDR5",
    "category": "motherboard",
    "price": 43999,
    "stock": 4,
    "active": true,
    "brand": "ASUS",
    "socket": "LGA1851",
    "chipset": "Z890",
    "form_factor": "ATX",
    "warranty": "3 Years Official ASUS India Warranty"
  },
  {
    "name": "ASUS ROG Strix Z890-E Gaming WiFi DDR5",
    "category": "motherboard",
    "price": 54999,
    "stock": 3,
    "active": true,
    "brand": "ASUS",
    "socket": "LGA1851",
    "chipset": "Z890",
    "form_factor": "ATX",
    "warranty": "3 Years Official ASUS India Warranty"
  },
  {
    "name": "Kingston NV2 500GB PCIe 4.0 NVMe SSD (3500MB/s)",
    "category": "storage",
    "price": 3499,
    "stock": 25,
    "active": true,
    "brand": "Kingston",
    "capacity": "500GB",
    "form_factor": "M.2 2280",
    "speed": "3500 MB/s",
    "warranty": "3 Years Official Kingston Warranty (or 320 TBW)"
  },
  {
    "name": "Crucial P3 Plus 500GB PCIe 4.0 3D NAND NVMe SSD",
    "category": "storage",
    "price": 3799,
    "stock": 20,
    "active": true,
    "brand": "Crucial",
    "capacity": "500GB",
    "form_factor": "M.2 2280",
    "speed": "4700 MB/s",
    "warranty": "5 Years Official Crucial Micron Warranty"
  },
  {
    "name": "Western Digital Blue SN580 1TB NVMe PCIe Gen 4.0",
    "category": "storage",
    "price": 5899,
    "stock": 30,
    "active": true,
    "brand": "Western Digital",
    "capacity": "1TB",
    "form_factor": "M.2 2280",
    "speed": "4150 MB/s",
    "warranty": "5 Years Official Western Digital Warranty (or 1200 TBW)"
  },
  {
    "name": "Crucial P3 Plus 1TB PCIe 4.0 NVMe SSD",
    "category": "storage",
    "price": 5999,
    "stock": 25,
    "active": true,
    "brand": "Crucial",
    "capacity": "1TB",
    "form_factor": "M.2 2280",
    "speed": "5000 MB/s",
    "warranty": "5 Years Official Crucial Micron Warranty"
  },
  {
    "name": "Crucial MX500 1TB 3D NAND SATA 2.5-Inch SSD",
    "category": "storage",
    "price": 6499,
    "stock": 14,
    "active": true,
    "brand": "Crucial",
    "capacity": "1TB",
    "form_factor": "2.5-inch SATA",
    "speed": "560 MB/s",
    "warranty": "5 Years Official Crucial Micron Warranty"
  },
  {
    "name": "Lexar NM790 1TB PCIe Gen4 NVMe with Heatsink (7400MB/s)",
    "category": "storage",
    "price": 7899,
    "stock": 18,
    "active": true,
    "brand": "Lexar",
    "capacity": "1TB",
    "form_factor": "M.2 2280",
    "speed": "7400 MB/s",
    "warranty": "5 Years Official Brand Warranty"
  },
  {
    "name": "Samsung 870 EVO 1TB SATA 2.5-Inch SSD",
    "category": "storage",
    "price": 7999,
    "stock": 12,
    "active": true,
    "brand": "Samsung",
    "capacity": "1TB",
    "form_factor": "2.5-inch SATA",
    "speed": "560 MB/s",
    "warranty": "5 Years Official Samsung Warranty (or 1200 TBW)"
  },
  {
    "name": "Kingston KC3000 1TB PCIe 4.0 NVMe M.2 SSD",
    "category": "storage",
    "price": 8799,
    "stock": 15,
    "active": true,
    "brand": "Kingston",
    "capacity": "1TB",
    "form_factor": "M.2 2280",
    "speed": "7000 MB/s",
    "warranty": "5 Years Official Kingston Warranty (or 1600 TBW)"
  },
  {
    "name": "Western Digital Black SN850X 1TB PCIe Gen4 NVMe Gaming SSD",
    "category": "storage",
    "price": 8999,
    "stock": 20,
    "active": true,
    "brand": "Western Digital",
    "capacity": "1TB",
    "form_factor": "M.2 2280",
    "speed": "7300 MB/s",
    "warranty": "5 Years Official Western Digital Warranty (or 1200 TBW)"
  },
  {
    "name": "Crucial P3 Plus 2TB PCIe 4.0 3D NAND NVMe SSD",
    "category": "storage",
    "price": 10999,
    "stock": 18,
    "active": true,
    "brand": "Crucial",
    "capacity": "2TB",
    "form_factor": "M.2 2280",
    "speed": "5000 MB/s",
    "warranty": "5 Years Official Crucial Micron Warranty"
  },
  {
    "name": "Western Digital Blue SN580 2TB NVMe PCIe Gen 4.0",
    "category": "storage",
    "price": 11499,
    "stock": 16,
    "active": true,
    "brand": "Western Digital",
    "capacity": "2TB",
    "form_factor": "M.2 2280",
    "speed": "4150 MB/s",
    "warranty": "5 Years Official Western Digital Warranty (or 1200 TBW)"
  },
  {
    "name": "Lexar NM790 2TB PCIe Gen4 NVMe SSD (7400MB/s)",
    "category": "storage",
    "price": 13899,
    "stock": 14,
    "active": true,
    "brand": "Lexar",
    "capacity": "2TB",
    "form_factor": "M.2 2280",
    "speed": "7400 MB/s",
    "warranty": "5 Years Official Brand Warranty"
  },
  {
    "name": "Samsung 870 EVO 2TB 2.5-Inch SATA SSD",
    "category": "storage",
    "price": 14999,
    "stock": 10,
    "active": true,
    "brand": "Samsung",
    "capacity": "2TB",
    "form_factor": "2.5-inch SATA",
    "speed": "560 MB/s",
    "warranty": "5 Years Official Samsung Warranty (or 1200 TBW)"
  },
  {
    "name": "Kingston KC3000 2TB PCIe 4.0 NVMe SSD",
    "category": "storage",
    "price": 15499,
    "stock": 12,
    "active": true,
    "brand": "Kingston",
    "capacity": "2TB",
    "form_factor": "M.2 2280",
    "speed": "7000 MB/s",
    "warranty": "5 Years Official Kingston Warranty (or 1600 TBW)"
  },
  {
    "name": "Western Digital Black SN850X 2TB PCIe Gen4 NVMe Gaming SSD",
    "category": "storage",
    "price": 16999,
    "stock": 15,
    "active": true,
    "brand": "Western Digital",
    "capacity": "2TB",
    "form_factor": "M.2 2280",
    "speed": "7300 MB/s",
    "warranty": "5 Years Official Western Digital Warranty (or 1200 TBW)"
  },
  {
    "name": "Crucial T700 1TB PCIe Gen5 NVMe SSD (11,700 MB/s)",
    "category": "storage",
    "price": 16999,
    "stock": 8,
    "active": true,
    "brand": "Crucial",
    "capacity": "1TB",
    "form_factor": "M.2 2280 Gen5",
    "speed": "11700 MB/s",
    "warranty": "5 Years Official Crucial Micron Warranty"
  },
  {
    "name": "Western Digital Black SN850X 4TB PCIe Gen4 NVMe SSD",
    "category": "storage",
    "price": 34999,
    "stock": 6,
    "active": true,
    "brand": "Western Digital",
    "capacity": "4TB",
    "form_factor": "M.2 2280",
    "speed": "7300 MB/s",
    "warranty": "5 Years Official Western Digital Warranty (or 1200 TBW)"
  },
  {
    "name": "Crucial T705 4TB PCIe Gen5 NVMe with Heatsink (14,500 MB/s)",
    "category": "storage",
    "price": 58999,
    "stock": 4,
    "active": true,
    "brand": "Crucial",
    "capacity": "4TB",
    "form_factor": "M.2 2280 Gen5",
    "speed": "14500 MB/s",
    "warranty": "5 Years Official Crucial Micron Warranty"
  },
  {
    "name": "DeepCool PK550D 550W 80 Plus Bronze Power Supply",
    "category": "psu",
    "price": 3499,
    "stock": 20,
    "active": true,
    "brand": "DeepCool",
    "wattage": "550W",
    "efficiency": "80 Plus Bronze",
    "form_factor": "ATX",
    "warranty": "5 Years Official DeepCool Warranty"
  },
  {
    "name": "MSI MAG A650BN 650W 80 Plus Bronze Power Supply",
    "category": "psu",
    "price": 4899,
    "stock": 25,
    "active": true,
    "brand": "MSI",
    "wattage": "650W",
    "efficiency": "80 Plus Bronze",
    "form_factor": "ATX",
    "warranty": "5 Years Official MSI MAG Warranty"
  },
  {
    "name": "Cooler Master MWE 750W V2 Bronze",
    "category": "psu",
    "price": 6499,
    "stock": 18,
    "active": true,
    "brand": "Cooler Master",
    "wattage": "750W",
    "efficiency": "80 Plus Bronze",
    "form_factor": "ATX",
    "warranty": "5 Years Official Cooler Master Warranty"
  },
  {
    "name": "DeepCool PM750D 750W 80 Plus Gold Power Supply",
    "category": "psu",
    "price": 6899,
    "stock": 15,
    "active": true,
    "brand": "DeepCool",
    "wattage": "750W",
    "efficiency": "80 Plus Gold",
    "form_factor": "ATX",
    "warranty": "5 to 10 Years Official DeepCool Warranty"
  },
  {
    "name": "MSI MAG A750GL PCIE5 750W ATX 3.0 80 Plus Gold Modular",
    "category": "psu",
    "price": 7899,
    "stock": 20,
    "active": true,
    "brand": "MSI",
    "wattage": "750W",
    "efficiency": "80 Plus Gold",
    "form_factor": "ATX 3.0 PCIe 5.0",
    "warranty": "5 Years Official MSI MAG Warranty"
  },
  {
    "name": "MSI MAG A850GL PCIE5 850W ATX 3.0 80 Plus Gold Modular",
    "category": "psu",
    "price": 8999,
    "stock": 22,
    "active": true,
    "brand": "MSI",
    "wattage": "850W",
    "efficiency": "80 Plus Gold",
    "form_factor": "ATX 3.0 PCIe 5.0",
    "warranty": "5 Years Official MSI MAG Warranty"
  },
  {
    "name": "Seasonic Focus GX-750 750W 80 Plus Gold Modular",
    "category": "psu",
    "price": 10499,
    "stock": 10,
    "active": true,
    "brand": "Seasonic",
    "wattage": "750W",
    "efficiency": "80 Plus Gold",
    "form_factor": "ATX",
    "warranty": "10 Years Official Seasonic Global Warranty"
  },
  {
    "name": "be quiet! Pure Power 12 M 850W ATX 3.0 80 Plus Gold Modular",
    "category": "psu",
    "price": 11499,
    "stock": 12,
    "active": true,
    "brand": "be quiet!",
    "wattage": "850W",
    "efficiency": "80 Plus Gold",
    "form_factor": "ATX 3.0 PCIe 5.0",
    "warranty": "5 to 10 Years Official Brand Warranty"
  },
  {
    "name": "Seasonic Focus GX-850 ATX 3.0 PCIe 5.0 850W Gold Modular",
    "category": "psu",
    "price": 12999,
    "stock": 14,
    "active": true,
    "brand": "Seasonic",
    "wattage": "850W",
    "efficiency": "80 Plus Gold",
    "form_factor": "ATX 3.0 PCIe 5.0",
    "warranty": "10 Years Official Seasonic Global Warranty"
  },
  {
    "name": "Thermaltake Toughpower GF3 1000W 80 Plus Gold ATX 3.0 PCIe 5.0",
    "category": "psu",
    "price": 14999,
    "stock": 9,
    "active": true,
    "brand": "Thermaltake",
    "wattage": "1000W",
    "efficiency": "80 Plus Gold",
    "form_factor": "ATX 3.0 PCIe 5.0",
    "warranty": "5 to 10 Years Official Brand Warranty"
  },
  {
    "name": "Corsair HX1000i 1000W 80 Plus Platinum Fully Modular ATX 3.0",
    "category": "psu",
    "price": 21999,
    "stock": 6,
    "active": true,
    "brand": "Corsair",
    "wattage": "1000W",
    "efficiency": "80 Plus Platinum",
    "form_factor": "ATX 3.0 PCIe 5.0",
    "warranty": "5 Years Official Corsair Warranty"
  },
  {
    "name": "Seasonic Prime TX-1300 ATX 3.0 Titanium 1300W Fully Modular",
    "category": "psu",
    "price": 38999,
    "stock": 4,
    "active": true,
    "brand": "Seasonic",
    "wattage": "1300W",
    "efficiency": "80 Plus Titanium",
    "form_factor": "ATX 3.0 PCIe 5.0",
    "warranty": "10 Years Official Seasonic Global Warranty"
  },
  {
    "name": "Seasonic Prime TX-1600 ATX 3.0 Titanium 1600W Flagship Modular",
    "category": "psu",
    "price": 45999,
    "stock": 3,
    "active": true,
    "brand": "Seasonic",
    "wattage": "1600W",
    "efficiency": "80 Plus Titanium",
    "form_factor": "ATX 3.0 PCIe 5.0",
    "warranty": "10 Years Official Seasonic Global Warranty"
  },
  {
    "name": "Kingston Fury Beast 8GB DDR4 3200MHz",
    "category": "ram",
    "price": 1899,
    "stock": 35,
    "active": true,
    "brand": "Kingston",
    "capacity": "8GB",
    "speed": "3200MHz DDR4",
    "form_factor": "DIMM",
    "warranty": "Limited Lifetime Kingston Fury Warranty"
  },
  {
    "name": "G.Skill Ripjaws V 16GB (2x8GB) DDR4 3600MHz CL18",
    "category": "ram",
    "price": 3899,
    "stock": 30,
    "active": true,
    "brand": "G.Skill",
    "capacity": "16GB (2x8GB)",
    "speed": "3600MHz DDR4",
    "form_factor": "DIMM",
    "warranty": "Limited Lifetime G.Skill Manufacturer Warranty"
  },
  {
    "name": "TeamGroup T-Force Delta RGB 16GB (2x8GB) DDR4 3600MHz",
    "category": "ram",
    "price": 4299,
    "stock": 24,
    "active": true,
    "brand": "TeamGroup",
    "capacity": "16GB (2x8GB)",
    "speed": "3600MHz DDR4",
    "form_factor": "DIMM",
    "warranty": "Limited Lifetime TeamGroup Warranty"
  },
  {
    "name": "G.Skill Ripjaws V 32GB (2x16GB) DDR4 3600MHz CL18",
    "category": "ram",
    "price": 6999,
    "stock": 20,
    "active": true,
    "brand": "G.Skill",
    "capacity": "32GB (2x16GB)",
    "speed": "3600MHz DDR4",
    "form_factor": "DIMM",
    "warranty": "Limited Lifetime G.Skill Manufacturer Warranty"
  },
  {
    "name": "Crucial Pro 32GB (2x16GB) DDR5 5600MHz CL46",
    "category": "ram",
    "price": 8299,
    "stock": 25,
    "active": true,
    "brand": "Crucial",
    "capacity": "32GB (2x16GB)",
    "speed": "5600MHz DDR5",
    "form_factor": "DIMM",
    "warranty": "Limited Lifetime Crucial Micron Warranty"
  },
  {
    "name": "TeamGroup T-Force Delta RGB 32GB (2x16GB) DDR5 6000MHz CL30",
    "category": "ram",
    "price": 10999,
    "stock": 22,
    "active": true,
    "brand": "TeamGroup",
    "capacity": "32GB (2x16GB)",
    "speed": "6000MHz DDR5",
    "form_factor": "DIMM",
    "warranty": "Limited Lifetime TeamGroup Warranty"
  },
  {
    "name": "Kingston Fury Renegade RGB 32GB (2x16GB) DDR5 6400MHz CL32",
    "category": "ram",
    "price": 13999,
    "stock": 18,
    "active": true,
    "brand": "Kingston",
    "capacity": "32GB (2x16GB)",
    "speed": "6400MHz DDR5",
    "form_factor": "DIMM",
    "warranty": "Limited Lifetime Kingston Fury Warranty"
  },
  {
    "name": "Corsair Dominator Titanium RGB 32GB (2x16GB) DDR5 6000MHz CL30",
    "category": "ram",
    "price": 17499,
    "stock": 12,
    "active": true,
    "brand": "Corsair",
    "capacity": "32GB (2x16GB)",
    "speed": "6000MHz DDR5",
    "form_factor": "DIMM",
    "warranty": "10 Years / Limited Lifetime Corsair Warranty"
  },
  {
    "name": "G.Skill Trident Z5 Royal 32GB (2x16GB) DDR5 7200MHz CL34 Gold",
    "category": "ram",
    "price": 19999,
    "stock": 8,
    "active": true,
    "brand": "G.Skill",
    "capacity": "32GB (2x16GB)",
    "speed": "7200MHz DDR5",
    "form_factor": "DIMM",
    "warranty": "Limited Lifetime G.Skill Manufacturer Warranty"
  },
  {
    "name": "G.Skill Trident Z5 RGB 64GB (2x32GB) DDR5 6400MHz CL32",
    "category": "ram",
    "price": 23999,
    "stock": 10,
    "active": true,
    "brand": "G.Skill",
    "capacity": "64GB (2x32GB)",
    "speed": "6400MHz DDR5",
    "form_factor": "DIMM",
    "warranty": "Limited Lifetime G.Skill Manufacturer Warranty"
  },
  {
    "name": "Corsair Dominator Titanium RGB 64GB (2x32GB) DDR5 6000MHz CL30",
    "category": "ram",
    "price": 26999,
    "stock": 8,
    "active": true,
    "brand": "Corsair",
    "capacity": "64GB (2x32GB)",
    "speed": "6000MHz DDR5",
    "form_factor": "DIMM",
    "warranty": "10 Years / Limited Lifetime Corsair Warranty"
  },
  {
    "name": "Corsair Vengeance 192GB (4x48GB) DDR5 5200MHz Workstation Kit",
    "category": "ram",
    "price": 68999,
    "stock": 4,
    "active": true,
    "brand": "Corsair",
    "capacity": "192GB (4x48GB)",
    "speed": "5200MHz DDR5",
    "form_factor": "DIMM",
    "warranty": "10 Years / Limited Lifetime Corsair Warranty"
  },
  {
    "name": "DeepCool AG300 Compact 3-Heatpipe Air Cooler",
    "category": "cooling",
    "price": 1199,
    "stock": 20,
    "active": true,
    "brand": "DeepCool",
    "form_factor": "Air Cooler (Single Tower)",
    "socket": "Universal",
    "warranty": "3 Years Official DeepCool Cooler Warranty"
  },
  {
    "name": "DeepCool AG400 ARGB 120mm Single Tower CPU Cooler",
    "category": "cooling",
    "price": 1899,
    "stock": 30,
    "active": true,
    "brand": "DeepCool",
    "form_factor": "Air Cooler (120mm)",
    "socket": "Universal",
    "warranty": "3 Years Official DeepCool Cooler Warranty"
  },
  {
    "name": "DeepCool AK400 Digital Display Air Cooler",
    "category": "cooling",
    "price": 2999,
    "stock": 22,
    "active": true,
    "brand": "DeepCool",
    "form_factor": "Air Cooler with LCD Temp Display",
    "socket": "Universal",
    "warranty": "3 Years Official DeepCool Cooler Warranty"
  },
  {
    "name": "Thermalright Peerless Assassin 120 SE ARGB Dual Tower Cooler",
    "category": "cooling",
    "price": 3699,
    "stock": 25,
    "active": true,
    "brand": "Thermalright",
    "form_factor": "Dual-Tower Air Cooler (6 Heatpipes)",
    "socket": "Universal",
    "warranty": "3 to 6 Years Official Brand Warranty"
  },
  {
    "name": "Thermalright Phantom Spirit 120 EVO Dual Tower Cooler",
    "category": "cooling",
    "price": 4499,
    "stock": 18,
    "active": true,
    "brand": "Thermalright",
    "form_factor": "Dual-Tower Air Cooler (7 Heatpipes)",
    "socket": "Universal",
    "warranty": "3 to 6 Years Official Brand Warranty"
  },
  {
    "name": "DeepCool LE520 240mm ARGB Liquid AIO Cooler",
    "category": "cooling",
    "price": 4999,
    "stock": 16,
    "active": true,
    "brand": "DeepCool",
    "form_factor": "240mm Liquid AIO",
    "socket": "Universal",
    "warranty": "3 Years Official DeepCool Cooler Warranty"
  },
  {
    "name": "DeepCool AK620 Digital Dual-Tower Cooler with Real-Time Display",
    "category": "cooling",
    "price": 5899,
    "stock": 15,
    "active": true,
    "brand": "DeepCool",
    "form_factor": "Dual-Tower with Real-Time Status Display",
    "socket": "Universal",
    "warranty": "3 Years Official DeepCool Cooler Warranty"
  },
  {
    "name": "Arctic Liquid Freezer III 240 ARGB Liquid Cooler",
    "category": "cooling",
    "price": 7499,
    "stock": 14,
    "active": true,
    "brand": "Arctic",
    "form_factor": "240mm Liquid AIO with VRM Fan",
    "socket": "Universal",
    "warranty": "6 Years Official Arctic Manufacturer Warranty"
  },
  {
    "name": "DeepCool LT720 360mm High-Performance Liquid AIO Cooler",
    "category": "cooling",
    "price": 8999,
    "stock": 12,
    "active": true,
    "brand": "DeepCool",
    "form_factor": "360mm Liquid AIO",
    "socket": "Universal",
    "warranty": "5 Years Official DeepCool Liquid AIO Warranty"
  },
  {
    "name": "Arctic Liquid Freezer III 360 ARGB Liquid Cooler",
    "category": "cooling",
    "price": 9499,
    "stock": 15,
    "active": true,
    "brand": "Arctic",
    "form_factor": "360mm Liquid AIO with VRM Fan",
    "socket": "Universal",
    "warranty": "6 Years Official Arctic Manufacturer Warranty"
  },
  {
    "name": "Noctua NH-D15 chromax.black Dual-Tower Elite Cooler",
    "category": "cooling",
    "price": 9999,
    "stock": 10,
    "active": true,
    "brand": "Noctua",
    "form_factor": "Dual-Tower 140mm Silent Air Cooler",
    "socket": "Universal",
    "warranty": "6 Years Official Noctua Manufacturer Warranty"
  },
  {
    "name": "NZXT Kraken 240 RGB Liquid Cooler with 1.54\" LCD Display",
    "category": "cooling",
    "price": 12499,
    "stock": 8,
    "active": true,
    "brand": "NZXT",
    "form_factor": "240mm Liquid AIO with LCD",
    "socket": "Universal",
    "warranty": "6 Years Official NZXT Warranty"
  },
  {
    "name": "NZXT Kraken 360 Elite RGB with 2.36\" Wide-Angle LCD Display",
    "category": "cooling",
    "price": 24999,
    "stock": 6,
    "active": true,
    "brand": "NZXT",
    "form_factor": "360mm Liquid AIO with Custom LCD GIF",
    "socket": "Universal",
    "warranty": "6 Years Official NZXT Warranty"
  },
  {
    "name": "ASUS ROG Ryujin III 360 ARGB Liquid Cooler with 3.5\" Full-Color LCD",
    "category": "cooling",
    "price": 34999,
    "stock": 4,
    "active": true,
    "brand": "ASUS",
    "form_factor": "360mm Asetek 8th Gen LCD AIO",
    "socket": "Universal",
    "warranty": "3 to 6 Years Official Brand Warranty"
  },
  {
    "name": "Ant Esports ICE-112 Mid-Tower Mesh Case",
    "category": "case",
    "price": 3199,
    "stock": 25,
    "active": true,
    "brand": "Ant Esports",
    "form_factor": "Mid-Tower (4x Auto-RGB Fans)",
    "warranty": "1 to 2 Years Official Brand Warranty"
  },
  {
    "name": "MSI MAG Forge 120A Airflow Case (6x Auto-RGB Fans Included)",
    "category": "case",
    "price": 3499,
    "stock": 20,
    "active": true,
    "brand": "MSI",
    "form_factor": "Mid-Tower High-Airflow Mesh",
    "warranty": "1 to 2 Years Official Brand Warranty"
  },
  {
    "name": "DeepCool CC560 V2 ARGB High-Airflow Mid-Tower Case",
    "category": "case",
    "price": 3899,
    "stock": 18,
    "active": true,
    "brand": "DeepCool",
    "form_factor": "Mid-Tower Tempered Glass",
    "warranty": "1 to 2 Years Official Brand Warranty"
  },
  {
    "name": "Montech AIR 903 MAX High-Airflow Case (4x 140mm PWM Fans)",
    "category": "case",
    "price": 5899,
    "stock": 16,
    "active": true,
    "brand": "Montech",
    "form_factor": "Mid-Tower High-Airflow",
    "warranty": "1 to 2 Years Official Brand Warranty"
  },
  {
    "name": "Corsair 4000D Airflow Tempered Glass Mid-Tower",
    "category": "case",
    "price": 6499,
    "stock": 15,
    "active": true,
    "brand": "Corsair",
    "form_factor": "Mid-Tower RapidRoute Mesh",
    "warranty": "2 Years Official Corsair Warranty"
  },
  {
    "name": "NZXT H5 Flow RGB Compact Mid-Tower (Tempered Glass)",
    "category": "case",
    "price": 7999,
    "stock": 14,
    "active": true,
    "brand": "NZXT",
    "form_factor": "Mid-Tower Dedicated GPU Duct",
    "warranty": "2 Years Official NZXT Warranty"
  },
  {
    "name": "Lian Li Lancool 216 RGB High-Airflow Mid-Tower (2x 160mm Fans)",
    "category": "case",
    "price": 7999,
    "stock": 15,
    "active": true,
    "brand": "Lian Li",
    "form_factor": "Mid-Tower High-Performance Mesh",
    "warranty": "2 Years Official Lian Li Warranty"
  },
  {
    "name": "NZXT H6 Flow Dual-Chamber RGB Panoramic Glass Case",
    "category": "case",
    "price": 11499,
    "stock": 12,
    "active": true,
    "brand": "NZXT",
    "form_factor": "Dual-Chamber Compact Glass",
    "warranty": "2 Years Official NZXT Warranty"
  },
  {
    "name": "Montech King 95 Pro Curved Panoramic Tempered Glass Showcase",
    "category": "case",
    "price": 11499,
    "stock": 10,
    "active": true,
    "brand": "Montech",
    "form_factor": "Dual-Chamber Curved Showcase (6x ARGB Fans)",
    "warranty": "1 to 2 Years Official Brand Warranty"
  },
  {
    "name": "Fractal Design North Mesh Walnut Mid-Tower (Real Wood Front)",
    "category": "case",
    "price": 12999,
    "stock": 8,
    "active": true,
    "brand": "Fractal Design",
    "form_factor": "Architectural Wood-Accented Mid-Tower",
    "warranty": "2 Years Official Fractal Design Warranty"
  },
  {
    "name": "Corsair 5000D Core Airflow High-Airflow Tempered Glass",
    "category": "case",
    "price": 13999,
    "stock": 9,
    "active": true,
    "brand": "Corsair",
    "form_factor": "Large Mid-Tower 360mm Multi-Mount",
    "warranty": "2 Years Official Corsair Warranty"
  },
  {
    "name": "NZXT H9 Flow Dual-Chamber Seamless Glass Showcase",
    "category": "case",
    "price": 14999,
    "stock": 8,
    "active": true,
    "brand": "NZXT",
    "form_factor": "Dual-Chamber Panoramic Tempered Glass",
    "warranty": "2 Years Official NZXT Warranty"
  },
  {
    "name": "Lian Li O11 Dynamic EVO RGB Dual-Chamber Showcase",
    "category": "case",
    "price": 15499,
    "stock": 10,
    "active": true,
    "brand": "Lian Li",
    "form_factor": "Dual-Chamber Reversible Glass Showcase",
    "warranty": "2 Years Official Lian Li Warranty"
  },
  {
    "name": "HYTE Y60 Panoramic 3-Piece Tempered Glass Case (PCIe 4.0 Riser)",
    "category": "case",
    "price": 18999,
    "stock": 6,
    "active": true,
    "brand": "HYTE",
    "form_factor": "Panoramic Beveled Showcase with Riser",
    "warranty": "1 to 2 Years Official Brand Warranty"
  },
  {
    "name": "HYTE Y70 Touch 4K Integrated 14.1\" Capacitive Display Showcase",
    "category": "case",
    "price": 36999,
    "stock": 4,
    "active": true,
    "brand": "HYTE",
    "form_factor": "Flagship 4K Touchscreen Corner Showcase",
    "warranty": "1 to 2 Years Official Brand Warranty"
  },
  {
    "name": "Corsair TM30 High-Performance Thermal Paste (3g)",
    "category": "thermal_paste",
    "price": 449,
    "stock": 40,
    "active": true,
    "brand": "Corsair",
    "capacity": "3g",
    "form_factor": "Zinc Oxide TIM",
    "speed": "3.8 W/mK",
    "warranty": "Authentic Factory Sealed Retail Syringe"
  },
  {
    "name": "Arctic MX-4 High Performance Thermal Compound (4g)",
    "category": "thermal_paste",
    "price": 499,
    "stock": 50,
    "active": true,
    "brand": "Arctic",
    "capacity": "4g",
    "form_factor": "Carbon Micro-particle TIM",
    "speed": "8.5 W/mK",
    "warranty": "Authentic Factory Sealed Packaging (Direct Arctic RMA)"
  },
  {
    "name": "Thermal Grizzly Kryonaut High Performance Paste (1g)",
    "category": "thermal_paste",
    "price": 649,
    "stock": 35,
    "active": true,
    "brand": "Thermal Grizzly",
    "capacity": "1g",
    "form_factor": "Overclocking TIM",
    "speed": "12.5 W/mK",
    "warranty": "Authentic Factory Sealed Verification Certificate (Thermal Grizzly)"
  },
  {
    "name": "Arctic MX-6 Extreme High Thermal Conductivity Paste with Spatula (4g)",
    "category": "thermal_paste",
    "price": 699,
    "stock": 45,
    "active": true,
    "brand": "Arctic",
    "capacity": "4g",
    "form_factor": "Enthusiast Non-Conductive TIM",
    "speed": "Ultra-High Viscosity",
    "warranty": "Authentic Factory Sealed Packaging (Direct Arctic RMA)"
  },
  {
    "name": "Noctua NT-H1 Hybrid Thermal Compound (3.5g)",
    "category": "thermal_paste",
    "price": 799,
    "stock": 30,
    "active": true,
    "brand": "Noctua",
    "capacity": "3.5g",
    "form_factor": "Hybrid Micro-particle Compound",
    "speed": "Low Thermal Resistance",
    "warranty": "Authentic Factory Sealed Syringe (Noctua Austria)"
  },
  {
    "name": "Noctua NT-H2 Pro-Grade Next-Gen Thermal Compound (3.5g with Cleaning Wipes)",
    "category": "thermal_paste",
    "price": 1099,
    "stock": 25,
    "active": true,
    "brand": "Noctua",
    "capacity": "3.5g",
    "form_factor": "Metal-Oxide Nanoparticle TIM",
    "speed": "Extreme Sub-Zero Ready",
    "warranty": "Authentic Factory Sealed Syringe (Noctua Austria)"
  },
  {
    "name": "Kingpin Cooling KPx High Performance Thermal Compound (1.5g with Spreader)",
    "category": "thermal_paste",
    "price": 1199,
    "stock": 20,
    "active": true,
    "brand": "Kingpin Cooling",
    "capacity": "1.5g",
    "form_factor": "Elite Overclocking Grease",
    "speed": "14.0 W/mK",
    "warranty": "Authentic Factory Sealed Retail Syringe"
  },
  {
    "name": "Thermal Grizzly Conductonaut Liquid Metal Compound (1g, Conductive)",
    "category": "thermal_paste",
    "price": 1299,
    "stock": 15,
    "active": true,
    "brand": "Thermal Grizzly",
    "capacity": "1g",
    "form_factor": "Liquid Metal Alloy (Delid / Direct-Die)",
    "speed": "73.0 W/mK",
    "warranty": "Authentic Factory Sealed Verification Certificate (Thermal Grizzly)"
  },
  {
    "name": "Thermal Grizzly Kryonaut Extreme Enthusiast Overclocking Paste (2g Pink Edition)",
    "category": "thermal_paste",
    "price": 1499,
    "stock": 18,
    "active": true,
    "brand": "Thermal Grizzly",
    "capacity": "2g",
    "form_factor": "Nano-Aluminum Oxide TIM",
    "speed": "14.2 W/mK",
    "warranty": "Authentic Factory Sealed Verification Certificate (Thermal Grizzly)"
  },
  {
    "name": "Thermal Grizzly Kryonaut High Performance Paste (5.5g Value Syringe)",
    "category": "thermal_paste",
    "price": 1899,
    "stock": 16,
    "active": true,
    "brand": "Thermal Grizzly",
    "capacity": "5.5g",
    "form_factor": "Bulk Syringe TIM",
    "speed": "12.5 W/mK",
    "warranty": "Authentic Factory Sealed Verification Certificate (Thermal Grizzly)"
  }
];
