// lib/ready-pcs-data.ts
// Single source of truth for Zen PCs Ready-to-Ship systems

export interface ReadyPCSeed {
  id: number;
  name: string;
  price: number;
  badge: string | null;
  image: string | null;
  specs: string[];
  active: boolean;
}

export const MASTER_READY_PCS: ReadyPCSeed[] = [
  {
    id: 1,
    name: "Zen Starter",
    price: 74999,
    badge: "Best Value",
    image: "/images/pcs/zen-starter.png",
    specs: ["Ryzen 5 7600", "RTX 4060 8GB", "16GB DDR5 5600MHz", "1TB Gen 4 NVMe SSD"],
    active: true,
  },
  {
    id: 2,
    name: "Zen Pro",
    price: 124999,
    badge: "Best Seller",
    image: "/images/pcs/zen-pro.png",
    specs: ["Ryzen 7 7800X3D", "RTX 4070 Super", "32GB DDR5 6000MHz", "2TB Gen 4 NVMe SSD"],
    active: true,
  },
  {
    id: 5,
    name: "Zen Horizon",
    price: 349999,
    badge: "4K Sweet Spot",
    image: "/images/pcs/zen-horizon.png",
    specs: ["Ryzen 7 7800X3D", "GeForce RTX 5080 16GB GDDR7", "32GB DDR5 6000MHz EXPO", "2TB Gen 4 NVMe SSD"],
    active: true,
  },
  {
    id: 3,
    name: "Zen Ultra",
    price: 949999,
    badge: "Flagship 4K",
    image: "/images/pcs/zen-ultra.png",
    specs: ["Ryzen 9 9900X", "RTX 4090 24GB", "64GB DDR5 RAM", "4TB Gen 5 NVMe SSD"],
    active: true,
  },
  {
    id: 4,
    name: "Zen Apex",
    price: 1499999,
    badge: "Apex Sovereign",
    image: "/images/pcs/zen-apex.png",
    specs: ["Ryzen 9 9950X", "Asus Astral RTX 5090", "128GB DDR5 RAM", "4TB PCIe 5.0 NVMe"],
    active: true,
  },
];
