// scripts/build-pcpp-catalog.mjs
// Builds a clean, realistic 2026 Indian-priced PCPartPicker-scale catalog (<= 10 years old)
// into chunked JSON files under public/data/pcpp/ for 1-click Admin Supabase import.

import fs from "fs";
import path from "path";

const SCRATCH_PCPP =
  process.env.PCPP_DIR ||
  "C:/Users/krish/.gemini/antigravity/brain/b74fd8de-b94e-4044-99f2-184d048e3c5c/scratch/pcpp";

const OUT_DIR = path.resolve(process.cwd(), "public/data/pcpp");
const CHUNK_SIZE = 1000;

const MODERN_CPU_ARCHS = new Set([
  "Zen 5",
  "Zen 4",
  "Zen 3",
  "Zen 2",
  "Zen+",
  "Zen",
  "Arrow Lake",
  "Raptor Lake Refresh",
  "Raptor Lake",
  "Alder Lake",
  "Rocket Lake",
  "Comet Lake",
  "Coffee Lake Refresh",
  "Coffee Lake",
  "Kaby Lake",
  "Skylake",
  "Cascade Lake",
]);

const MODERN_SOCKETS = new Set([
  "AM5",
  "AM4",
  "LGA1851",
  "LGA1700",
  "LGA1200",
  "LGA1151",
  "LGA2066",
  "sTRX4",
  "sTR4",
]);

const MODERN_GPU_RE =
  /(RTX\s*(20|30|40|50)|GTX\s*1[06]\d{2}|GTX\s*TITAN\s*(X|Xp)|TITAN\s*(X|Xp|V|RTX)|GT\s*1030|Radeon\s*RX\s*(4\d{2}|5\d{2}|5\d{3}|6\d{3}|7\d{3}|9\d{3})|RX\s*Vega|Radeon\s*VII|Arc\s*[AB]\d{3}|Radeon\s*Pro\s*(W[567]|WX)|Quadro\s*(P\d+|RTX|GV100)|RTX\s*(A\d{3,4}|\d{4}\s*Ada))/i;

function roundIndianPrice(rawInr) {
  const safe = Math.max(299, Math.round(rawInr));
  if (safe < 2000) return Math.round(safe / 50) * 50 - 1;
  if (safe < 15000) return Math.round(safe / 100) * 100 - 1;
  if (safe < 60000) return Math.round(safe / 500) * 500 - 1;
  return Math.round(safe / 1000) * 1000 - 1;
}

function makeMrpAndCost(price) {
  const mrpRaw = price * 1.16;
  const mrp = Math.max(price + 100, roundIndianPrice(mrpRaw));
  const cost_price = Math.round(price * 0.875);
  return { mrp, cost_price };
}

function extractBrand(name) {
  const n = name.trim();
  const known = [
    ["ASUS ROG", "ASUS"],
    ["ASUS TUF", "ASUS"],
    ["Asus", "ASUS"],
    ["ASRock", "ASRock"],
    ["MSI", "MSI"],
    ["Gigabyte", "Gigabyte"],
    ["GIGABYTE", "Gigabyte"],
    ["AORUS", "Gigabyte"],
    ["Sapphire", "Sapphire"],
    ["PowerColor", "PowerColor"],
    ["XFX", "XFX"],
    ["Zotac", "ZOTAC"],
    ["ZOTAC", "ZOTAC"],
    ["PNY", "PNY"],
    ["Palit", "Palit"],
    ["Gainward", "Gainward"],
    ["Inno3D", "Inno3D"],
    ["GALAX", "GALAX"],
    ["Colorful", "Colorful"],
    ["EVGA", "EVGA"],
    ["NVIDIA", "NVIDIA"],
    ["AMD", "AMD"],
    ["Intel", "Intel"],
    ["Corsair", "Corsair"],
    ["G.Skill", "G.Skill"],
    ["Kingston", "Kingston"],
    ["Crucial", "Crucial"],
    ["TeamGroup", "TeamGroup"],
    ["TEAMGROUP", "TeamGroup"],
    ["Patriot", "Patriot"],
    ["ADATA", "ADATA"],
    ["Lexar", "Lexar"],
    ["Samsung", "Samsung"],
    ["Western Digital", "Western Digital"],
    ["WD", "Western Digital"],
    ["Seagate", "Seagate"],
    ["Sabrent", "Sabrent"],
    ["Solidigm", "Solidigm"],
    ["SK Hynix", "SK Hynix"],
    ["DeepCool", "DeepCool"],
    ["Deepcool", "DeepCool"],
    ["NZXT", "NZXT"],
    ["Lian Li", "Lian Li"],
    ["Fractal Design", "Fractal Design"],
    ["Cooler Master", "Cooler Master"],
    ["be quiet!", "be quiet!"],
    ["Seasonic", "Seasonic"],
    ["Thermaltake", "Thermaltake"],
    ["Montech", "Montech"],
    ["Phanteks", "Phanteks"],
    ["HYTE", "HYTE"],
    ["Thermalright", "Thermalright"],
    ["Noctua", "Noctua"],
    ["ARCTIC", "Arctic"],
    ["Arctic", "Arctic"],
    ["Thermal Grizzly", "Thermal Grizzly"],
    ["SilverStone", "SilverStone"],
    ["FSP", "FSP"],
    ["Super Flower", "Super Flower"],
    ["Antec", "Antec"],
    ["Cougar", "Cougar"],
  ];
  for (const [prefix, brand] of known) {
    if (n.toLowerCase().startsWith(prefix.toLowerCase())) return brand;
  }
  return n.split(/\s+/)[0] || "Generic";
}

function estimateCpuSocket(name, arch) {
  const n = name.toLowerCase();
  if (/ryzen\s+[579]\s+(7|8|9)\d{3}|epyc\s+4/.test(n) || arch === "Zen 4" || arch === "Zen 5") return "AM5";
  if (/ryzen|athlon/.test(n) || arch?.startsWith("Zen")) return "AM4";
  if (/ultra\s+[579]\s+2\d{2}/.test(n) || arch === "Arrow Lake") return "LGA1851";
  if (/i[3579]-1[234]\d{2}/.test(n) || arch === "Alder Lake" || arch === "Raptor Lake" || arch === "Raptor Lake Refresh") {
    return "LGA1700";
  }
  if (/i[3579]-1[01]\d{2}/.test(n) || arch === "Comet Lake" || arch === "Rocket Lake") return "LGA1200";
  if (/i[3579]-[6789]\d{2}/.test(n) || arch === "Skylake" || arch === "Kaby Lake" || arch?.includes("Coffee Lake")) {
    return "LGA1151";
  }
  if (arch === "Cascade Lake") return "LGA2066";
  return null;
}

function estimateCpuInr(item) {
  if (item.price && item.price > 0) {
    return roundIndianPrice(item.price * 104);
  }
  const n = item.name.toLowerCase();
  if (/9950x3d|285k/.test(n)) return 64999;
  if (/9950x|9900x3d|14900k/.test(n)) return 54999;
  if (/9800x3d|7950x3d/.test(n)) return 46999;
  if (/7800x3d|14700k|265k|9900x|7900x/.test(n)) return 36999;
  if (/9700x|7700x|14600k|245k|13700k/.test(n)) return 27999;
  if (/9600x|7600x|7600|14400|13600|5800x3d|5700x3d/.test(n)) return 18999;
  if (/5600|12400|13400/.test(n)) return 11499;
  const cores = item.core_count || 6;
  return roundIndianPrice(Math.max(70, cores * 28) * 105);
}

function estimateCpuScore(item) {
  const n = item.name.toLowerCase();
  if (/9950x3d/.test(n)) return 99;
  if (/9800x3d/.test(n)) return 97;
  if (/7950x3d|9950x|285k|14900k/.test(n)) return 95;
  if (/7800x3d|9900x|14700k|265k/.test(n)) return 91;
  if (/9700x|7700x|14600k|245k/.test(n)) return 82;
  if (/9600x|7600|5800x3d|5700x3d/.test(n)) return 74;
  if (/5600|12400|13400|14400/.test(n)) return 62;
  const cores = item.core_count || 6;
  const clock = item.boost_clock || item.core_clock || 4.0;
  return Math.min(94, Math.max(30, Math.round(cores * 3.5 + clock * 7)));
}

function estimateGpuInfo(item) {
  const cs = (item.chipset || "").toLowerCase();
  const nm = item.name.toLowerCase();
  const isPremiumAib = /(rog|strix|astral|suprim|aorus|nitro\+|red devil|ftw3|amp extreme|lightning|liquid|white)/i.test(nm);
  const aibMult = isPremiumAib ? 1.12 : 1.0;

  const tiers = [
    [/rtx 5090/, 274999, 100, 575],
    [/rtx 5080/, 124999, 93, 360],
    [/rtx 5070 ti/, 89999, 88, 300],
    [/rtx 5070/, 64999, 80, 250],
    [/rtx 5060 ti/, 48999, 71, 180],
    [/rtx 5060/, 34999, 64, 150],
    [/rtx 4090/, 214999, 96, 450],
    [/rtx 4080 super|rtx 4080/, 104999, 89, 320],
    [/rtx 4070 ti super|rtx 4070 ti/, 81999, 84, 285],
    [/rtx 4070 super/, 61999, 79, 220],
    [/rtx 4070/, 54999, 75, 200],
    [/rtx 4060 ti/, 41999, 67, 165],
    [/rtx 4060/, 29499, 61, 115],
    [/rx 9070 xt/, 84999, 86, 304],
    [/rx 9070/, 66999, 79, 220],
    [/rx 9060 xt/, 39999, 68, 175],
    [/rx 9060/, 31999, 62, 150],
    [/rx 7900 xtx/, 97999, 89, 355],
    [/rx 7900 xt/, 72999, 83, 315],
    [/rx 7900 gre/, 54999, 77, 260],
    [/rx 7800 xt/, 49999, 74, 263],
    [/rx 7700 xt/, 41999, 70, 245],
    [/rx 7600 xt/, 33499, 62, 190],
    [/rx 7600/, 25499, 57, 165],
    [/rtx 3090/, 114999, 83, 350],
    [/rtx 3080/, 69999, 76, 320],
    [/rtx 3070/, 44999, 68, 220],
    [/rtx 3060 ti/, 32999, 63, 200],
    [/rtx 3060/, 26999, 56, 170],
    [/rtx 3050/, 17999, 43, 115],
    [/rx 6950|rx 6900/, 64999, 77, 300],
    [/rx 6800/, 47999, 70, 250],
    [/rx 6750|rx 6700/, 34999, 64, 230],
    [/rx 6650|rx 6600/, 20999, 52, 132],
    [/arc b580/, 27999, 63, 190],
    [/arc a770/, 28999, 61, 225],
    [/arc a750/, 21999, 55, 225],
    [/gtx 1660/, 18999, 44, 125],
    [/gtx 1650/, 13999, 36, 75],
    [/gtx 1080/, 34999, 58, 180],
    [/gtx 1070/, 24999, 50, 150],
    [/gtx 1060/, 15999, 41, 120],
  ];

  for (const [re, baseInr, score, tdp] of tiers) {
    if (re.test(cs) || re.test(nm)) {
      let price = roundIndianPrice(baseInr * aibMult);
      if (item.price && item.price > 0 && item.price < 5000) {
        const usdInr = roundIndianPrice(item.price * 108);
        // Clamp against wildly stale PCPP entries while preserving real AIB variation
        if (usdInr >= baseInr * 0.7 && usdInr <= baseInr * 1.45) {
          price = usdInr;
        }
      }
      return { price, score, tdp };
    }
  }

  const vram = item.memory || 8;
  const fallbackInr =
    item.price && item.price > 0 && item.price < 5000
      ? roundIndianPrice(item.price * 106)
      : roundIndianPrice(vram * 4200 + 8000);
  return {
    price: fallbackInr,
    score: Math.min(90, Math.max(32, 32 + vram * 3)),
    tdp: Math.min(350, Math.max(75, 90 + vram * 14)),
  };
}

function normalizeMoboFormFactor(ff) {
  const s = (ff || "ATX").toLowerCase();
  if (s.includes("eatx") || s.includes("e-atx") || s.includes("xl") || s.includes("ssi") || s.includes("hptx")) {
    return "E-ATX";
  }
  if (s.includes("micro") || s.includes("matx") || s.includes("flex")) return "Micro-ATX";
  if (s.includes("mini") || s.includes("itx") || s.includes("dtx")) return "Mini-ITX";
  return "ATX";
}

function normalizeCaseFormFactor(type, name) {
  const s = `${type || ""} ${name || ""}`.toLowerCase();
  if (s.includes("e-atx") || s.includes("eatx") || s.includes("full tower") || s.includes("super tower")) {
    return "ATX Full Tower (Supports E-ATX / ATX / Micro-ATX / Mini-ITX)";
  }
  if (s.includes("mini itx") || s.includes("mini-itx")) {
    return "Mini-ITX Tower (Supports Mini-ITX)";
  }
  if (s.includes("microatx") || s.includes("micro-atx") || s.includes("half tower")) {
    return "Micro-ATX Mini Tower (Supports Micro-ATX / Mini-ITX)";
  }
  if (s.includes("htpc")) {
    return "HTPC Compact (Supports Micro-ATX / Mini-ITX)";
  }
  return "ATX Mid Tower (Supports ATX / Micro-ATX / Mini-ITX)";
}

function estimateMoboInr(item) {
  if (item.price && item.price > 0) return roundIndianPrice(item.price * 106);
  const n = item.name.toLowerCase();
  if (/godlike|meg |maximus|crosshair|extreme/.test(n)) return 59999;
  if (/x870e|z890|z790|x670e|rog strix|aorus master/.test(n)) return 32999;
  if (/x870|x670|b850|b650e|b860|z690|tomahawk/.test(n)) return 21999;
  if (/b650|b760|b550|b660/.test(n)) return 13499;
  return 7999;
}

function estimateRamInr(item) {
  const gen = item.speed?.[0] || 4;
  const mhz = item.speed?.[1] || (gen === 5 ? 6000 : 3200);
  const count = item.modules?.[0] || 2;
  const perStick = item.modules?.[1] || 16;
  const totalGb = count * perStick;

  // Enforce realistic 2026 Indian market floor rates for DDR4 / DDR5 capacities
  const floorInr =
    gen >= 5
      ? totalGb >= 192
        ? 92999
        : totalGb >= 128
        ? 62999
        : totalGb >= 96
        ? 44999
        : totalGb >= 64
        ? 25999
        : totalGb >= 48
        ? 18999
        : totalGb >= 32
        ? mhz >= 6400
          ? 12999
          : 9999
        : 5299
      : totalGb >= 128
      ? 34999
      : totalGb >= 64
      ? 14999
      : totalGb >= 32
      ? 6999
      : totalGb >= 16
      ? 3699
      : 1999;

  if (item.price && item.price > 0) {
    const usdInr = roundIndianPrice(item.price * 108);
    return Math.max(floorInr, usdInr);
  }
  return roundIndianPrice(floorInr * (mhz >= 6400 ? 1.15 : 1.0));
}

function estimateStorageInr(item) {
  if (item.price && item.price > 0) return roundIndianPrice(item.price * 105);
  const gb = item.capacity || 1000;
  const isGen5 = /5\.0/.test(item.interface || "");
  const perTb = item.type === "SSD" ? (isGen5 ? 14000 : 6200) : 2600;
  return roundIndianPrice(Math.max(1999, (gb / 1000) * perTb));
}

function estimatePsuInr(item) {
  if (item.price && item.price > 0) return roundIndianPrice(item.price * 106);
  const w = item.wattage || 650;
  const eff = (item.efficiency || "bronze").toLowerCase();
  const mult = eff.includes("titanium") ? 28 : eff.includes("platinum") ? 19 : eff.includes("gold") ? 13 : 8.5;
  return roundIndianPrice(Math.max(3299, w * mult));
}

function estimateCoolerInr(item) {
  if (item.price && item.price > 0) return roundIndianPrice(item.price * 106);
  if (item.size >= 360) return 11999;
  if (item.size >= 240) return 7999;
  return 3499;
}

function estimateCaseInr(item) {
  if (item.price && item.price > 0) return roundIndianPrice(item.price * 108);
  const t = (item.type || "").toLowerCase();
  if (t.includes("full")) return 15999;
  if (t.includes("mid")) return 6999;
  return 5499;
}

function buildRow(base) {
  const safePrice = Math.max(1, Math.round(Number(base.price) || 999));
  const { mrp, cost_price } = makeMrpAndCost(safePrice);
  const safeScore =
    base.benchmark_score !== null && base.benchmark_score !== undefined
      ? Math.round(Number(base.benchmark_score))
      : null;

  return {
    name: base.name.slice(0, 220),
    category: base.category,
    price: safePrice,
    mrp: Math.round(mrp),
    cost_price: Math.round(cost_price),
    stock: Math.round(base.stock ?? 10),
    active: true,
    brand: base.brand || extractBrand(base.name),
    socket: base.socket || null,
    chipset: base.chipset || null,
    capacity: base.capacity || null,
    speed: base.speed || null,
    wattage: base.wattage || null,
    efficiency: base.efficiency || null,
    form_factor: base.form_factor || null,
    benchmark_score: safeScore,
    image_url: null,
  };
}

function main() {
  const load = (k) => JSON.parse(fs.readFileSync(path.join(SCRATCH_PCPP, `${k}.json`), "utf8"));
  const seenNames = new Set();
  const rows = [];

  const pushUnique = (row) => {
    const key = row.name.trim().toLowerCase();
    if (!key || seenNames.has(key)) return;
    seenNames.add(key);
    rows.push(row);
  };

  // 1. CPUs (2016+)
  for (const c of load("cpu")) {
    if (!MODERN_CPU_ARCHS.has(c.microarchitecture)) continue;
    const socket = estimateCpuSocket(c.name, c.microarchitecture);
    pushUnique(
      buildRow({
        name: c.name,
        category: "cpu",
        price: estimateCpuInr(c),
        socket,
        wattage: c.tdp ? `${c.tdp}W` : null,
        speed: c.boost_clock ? `${c.boost_clock} GHz` : c.core_clock ? `${c.core_clock} GHz` : null,
        capacity: c.core_count ? `${c.core_count} Cores` : null,
        benchmark_score: estimateCpuScore(c),
        stock: 12,
      })
    );
  }

  // Flagship Zen 5 Dual 3D V-Cache chip (April 2026 release)
  pushUnique(
    buildRow({
      name: "AMD Ryzen 9 9950X3D2 (16 Cores, 32 Threads, Dual 3D V-Cache, 5.6GHz)",
      category: "cpu",
      price: 95999,
      brand: "AMD",
      socket: "AM5",
      capacity: "16 Cores (208MB Cache)",
      speed: "5.6 GHz",
      wattage: "200W",
      benchmark_score: 100,
      stock: 6,
    })
  );

  // 2. Motherboards (modern sockets)
  for (const m of load("motherboard")) {
    if (!MODERN_SOCKETS.has(m.socket)) continue;
    const ff = normalizeMoboFormFactor(m.form_factor);
    const fullName = m.name.toLowerCase().includes(m.socket.toLowerCase())
      ? m.name
      : `${m.name} (${m.socket} ${ff})`;
    pushUnique(
      buildRow({
        name: fullName,
        category: "motherboard",
        price: estimateMoboInr(m),
        socket: m.socket,
        form_factor: ff,
        capacity: m.max_memory ? `Up to ${m.max_memory}GB` : null,
        stock: 10,
      })
    );
  }

  // 3. RAM (DDR4 & DDR5)
  for (const r of load("memory")) {
    if (!Array.isArray(r.speed) || r.speed[0] < 4) continue;
    const gen = `DDR${r.speed[0]}`;
    const mhz = r.speed[1] ? `${r.speed[1]}MHz` : "";
    const mods = Array.isArray(r.modules) ? `${r.modules[0]}x${r.modules[1]}GB` : "";
    const cl = r.cas_latency ? `CL${r.cas_latency}` : "";
    const color = r.color && !r.name.toLowerCase().includes(r.color.toLowerCase()) ? r.color : "";
    const fullName = [r.name, mods ? `(${mods})` : "", gen, mhz, cl, color].filter(Boolean).join(" ").trim();
    pushUnique(
      buildRow({
        name: fullName,
        category: "ram",
        price: estimateRamInr(r),
        capacity: Array.isArray(r.modules) ? `${r.modules[0] * r.modules[1]}GB (${mods})` : null,
        speed: `${gen} ${mhz}`.trim(),
        form_factor: "DIMM",
        stock: 15,
      })
    );
  }

  // 4. GPUs (2016+ whitelist & AIB editions including RX 9000 / RTX 5000)
  for (const g of load("video-card")) {
    if (!MODERN_GPU_RE.test(`${g.chipset || ""} ${g.name}`)) continue;
    const { price, score, tdp } = estimateGpuInfo(g);
    const fullName =
      g.chipset && !g.name.toLowerCase().includes(g.chipset.toLowerCase().replace("geforce ", "").replace("radeon ", ""))
        ? `${g.name} (${g.chipset})`
        : g.name;
    const variantName = g.color && seenNames.has(fullName.toLowerCase()) ? `${fullName} - ${g.color}` : fullName;
    pushUnique(
      buildRow({
        name: variantName,
        category: "gpu",
        price,
        chipset: g.chipset || null,
        capacity: g.memory ? `${g.memory}GB VRAM` : null,
        wattage: `${tdp}W`,
        form_factor: g.length ? `${g.length}mm` : "Dual/Triple-Slot",
        benchmark_score: score,
        stock: 8,
      })
    );
  }

  // Ensure flagship RX 9000 & RTX 50-series edition cards are also cleanly represented
  const extraEditions = [
    ["ASUS TUF Gaming AMD Radeon RX 9070 XT 16GB OC Edition", "gpu", 94999, "ASUS", null, "Radeon RX 9070 XT", "16GB GDDR6", "304W", null, "3.1-Slot", 87],
    ["PowerColor Red Devil AMD Radeon RX 9070 XT 16GB", "gpu", 92999, "PowerColor", null, "Radeon RX 9070 XT", "16GB GDDR6", "304W", null, "3-Slot", 87],
    ["Sapphire Nitro+ AMD Radeon RX 9070 XT 16GB OC", "gpu", 96999, "Sapphire", null, "Radeon RX 9070 XT", "16GB GDDR6", "304W", null, "3.2-Slot", 88],
    ["XFX Mercury AMD Radeon RX 9070 XT Magnetic Air 16GB", "gpu", 91999, "XFX", null, "Radeon RX 9070 XT", "16GB GDDR6", "304W", null, "3.2-Slot", 87],
    ["Sapphire Pure AMD Radeon RX 9070 16GB White OC", "gpu", 71999, "Sapphire", null, "Radeon RX 9070", "16GB GDDR6", "220W", null, "2.5-Slot", 80],
    ["ASUS Prime AMD Radeon RX 9060 XT 16GB OC", "gpu", 43999, "ASUS", null, "Radeon RX 9060 XT", "16GB GDDR6", "175W", null, "2.5-Slot", 69],
    ["NVIDIA GeForce RTX 5090 Founders Edition 32GB GDDR7", "gpu", 249999, "NVIDIA", null, "GeForce RTX 5090", "32GB GDDR7", "575W", null, "Dual-Slot", 100],
    ["MSI GeForce RTX 5090 32G SUPRIM SOC GDDR7", "gpu", 314999, "MSI", null, "GeForce RTX 5090", "32GB GDDR7", "575W", null, "3.5-Slot", 100],
    ["Gigabyte AORUS GeForce RTX 5090 MASTER 32G GDDR7", "gpu", 309999, "Gigabyte", null, "GeForce RTX 5090", "32GB GDDR7", "575W", null, "3.5-Slot", 100],
  ];
  for (const [name, category, price, brand, socket, chipset, capacity, wattage, efficiency, form_factor, benchmark_score] of extraEditions) {
    pushUnique(buildRow({ name, category, price, brand, socket, chipset, capacity, wattage, efficiency, form_factor, benchmark_score, stock: 6 }));
  }

  // 5. Storage
  for (const d of load("internal-hard-drive")) {
    if (d.type !== "SSD" && ((d.capacity || 0) < 1000 || /SAS/i.test(d.interface || ""))) continue;
    const capStr = d.capacity >= 1000 ? `${(d.capacity / 1000).toFixed(d.capacity % 1000 === 0 ? 0 : 1)}TB` : `${d.capacity}GB`;
    const fullName = [d.name, capStr, d.interface || d.type].filter(Boolean).join(" ").trim();
    pushUnique(
      buildRow({
        name: fullName,
        category: "storage",
        price: estimateStorageInr(d),
        capacity: capStr,
        speed: d.interface || d.type,
        form_factor: d.form_factor || "M.2-2280",
        stock: 20,
      })
    );
  }

  // 6. PSUs
  for (const p of load("power-supply")) {
    if (!p.wattage || p.wattage < 400 || /AT\b|TFX|Flex/i.test(p.type || "")) continue;
    const fullName = `${p.name} ${p.wattage}W${p.efficiency ? ` 80+ ${p.efficiency}` : ""}`.trim();
    pushUnique(
      buildRow({
        name: fullName,
        category: "psu",
        price: estimatePsuInr(p),
        wattage: `${p.wattage}W`,
        efficiency: p.efficiency || "Bronze",
        form_factor: p.type || "ATX",
        stock: 14,
      })
    );
  }

  // 7. Coolers
  for (const cl of load("cpu-cooler")) {
    const sizeLabel = cl.size ? `${cl.size}mm Liquid AIO` : "Air Cooler";
    const fullName = cl.color && !cl.name.toLowerCase().includes(cl.color.toLowerCase()) ? `${cl.name} (${cl.color})` : cl.name;
    pushUnique(
      buildRow({
        name: fullName,
        category: "cooling",
        price: estimateCoolerInr(cl),
        socket: "Universal",
        form_factor: sizeLabel,
        stock: 12,
      })
    );
  }

  // 8. Cases (with normalized Motherboard-support form_factor!)
  for (const cs of load("case")) {
    const ff = normalizeCaseFormFactor(cs.type, cs.name);
    const fullName = cs.color && !cs.name.toLowerCase().includes(cs.color.toLowerCase()) ? `${cs.name} (${cs.color})` : cs.name;
    pushUnique(
      buildRow({
        name: fullName,
        category: "case",
        price: estimateCaseInr(cs),
        form_factor: ff,
        stock: 10,
      })
    );
  }

  // 9. Thermal Paste
  for (const tp of load("thermal-paste")) {
    pushUnique(
      buildRow({
        name: tp.amount ? `${tp.name} (${tp.amount}g)` : tp.name,
        category: "thermal_paste",
        price: tp.price && tp.price > 0 ? roundIndianPrice(tp.price * 105) : 699,
        form_factor: "TIM Compound",
        stock: 30,
      })
    );
  }

  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const chunks = [];
  for (let i = 0; i < rows.length; i += CHUNK_SIZE) {
    const slice = rows.slice(i, i + CHUNK_SIZE);
    const fileName = `chunk-${String(chunks.length).padStart(2, "0")}.json`;
    fs.writeFileSync(path.join(OUT_DIR, fileName), JSON.stringify(slice));
    chunks.push({ file: fileName, count: slice.length });
  }

  const byCategory = {};
  for (const r of rows) byCategory[r.category] = (byCategory[r.category] || 0) + 1;

  const manifest = {
    generatedAt: new Date().toISOString(),
    total: rows.length,
    chunkSize: CHUNK_SIZE,
    chunks,
    byCategory,
  };
  fs.writeFileSync(path.join(OUT_DIR, "manifest.json"), JSON.stringify(manifest, null, 2));

  console.log("Built PCPartPicker catalog:", manifest.total, "unique 2016+ parts in", chunks.length, "chunks");
  console.log("By category:", byCategory);
}

main();
