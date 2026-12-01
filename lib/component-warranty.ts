// lib/component-warranty.ts
// Resolves official manufacturer / OEM warranty text for individual components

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
    if (brand.includes("amd")) return "3 Years Official AMD Radeon Warranty";
    if (brand.includes("nvidia")) return "3 Years Official NVIDIA Founders Warranty";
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
    if (name.includes("barracuda") || brand.includes("seagate")) return "2 Years Official Seagate India Warranty";
    if (name.includes("nv2")) return "3 Years Official Kingston Warranty (or 320 TBW)";
    if (brand.includes("samsung")) return "5 Years Official Samsung Warranty (or 1200 TBW)";
    if (brand.includes("western digital") || brand.includes("wd")) return "5 Years Official Western Digital Warranty (or 1200 TBW)";
    if (brand.includes("crucial")) return "5 Years Official Crucial Micron Warranty";
    if (brand.includes("kingston")) return "5 Years Official Kingston Warranty (or 1600 TBW)";
    if (brand.includes("lexar")) return "5 Years Official Lexar India Warranty";
    return "5 Years Official Brand Warranty";
  }

  if (category === "psu") {
    if (brand.includes("seasonic")) return "10 Years Official Seasonic Global Warranty";
    if (brand.includes("corsair")) {
      if (name.includes("rm") || name.includes("shift") || name.includes("hx") || name.includes("ax")) return "10 Years Official Corsair Warranty";
      return "5 Years Official Corsair Warranty";
    }
    if (brand.includes("asus")) return "10 Years Official ASUS ROG/TUF Warranty";
    if (brand.includes("be quiet!")) return "5 to 10 Years Official be quiet! Warranty";
    if (brand.includes("thermaltake")) return "5 to 10 Years Official Thermaltake Warranty";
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
    if (brand.includes("corsair")) return "5 Years Official Corsair Hydro/iCUE Warranty";
    if (brand.includes("lian li")) return "5 Years Official Lian Li Warranty";
    if (brand.includes("asus")) return "5 Years Official ASUS ROG/TUF Warranty";
    if (brand.includes("thermalright")) return "3 to 5 Years Official Thermalright Warranty";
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
    if (brand.includes("hyte")) return "2 Years Official HYTE Warranty";
    if (brand.includes("msi")) return "2 Years Official MSI Warranty";
    return "1 to 2 Years Official Brand Warranty";
  }

  if (category === "thermal_paste") {
    if (brand.includes("thermal grizzly")) return "Authentic Factory Sealed Verification Certificate (Thermal Grizzly)";
    if (brand.includes("arctic")) return "Authentic Factory Sealed Packaging (Direct Arctic RMA)";
    if (brand.includes("noctua")) return "Authentic Factory Sealed Syringe (Noctua Austria)";
    if (brand.includes("kingpin")) return "Authentic Factory Sealed KPx Compound (Kingpin Cooling)";
    return "Authentic Factory Sealed Retail Syringe";
  }

  return "Official Brand Manufacturer Warranty";
}
