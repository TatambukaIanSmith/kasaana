// Domain Model for Kasaana Single-Drink Manufacturing Plant

export type NavSection =
  | "overview"
  | "batches"
  | "inventory"
  | "orders"
  | "quality"
  | "settings";

export type Severity = "critical" | "warning" | "watch";

export interface RawIngredient {
  id: string;
  name: string;
  category: "Concentrate" | "Base" | "Packaging";
  currentStock: string;
  reorderPoint: string;
  daysLeft: number;
  severity: Severity;
  supplier: string;
}

export interface PackFormatStock {
  sku: string;
  label: string;
  volumePerUnit: string;
  casesInStock: number;
  dailyDemand: number;
  fillPercent: number;
}

export interface ProductionBatch {
  batchId: string;
  line: string;
  targetFormat: string;
  liters: number;
  stage: "Blending" | "Carbonation" | "Bottling" | "QC Hold" | "Released";
  progress: number;
  brix: string;
  ph: string;
  operator: string;
  eta: string;
}

export interface DistributorOrder {
  id: string;
  distributor: string;
  region: string;
  packMix: string;
  totalCases: number;
  liters: number;
  amount: number;
  status: "Dispatched" | "Processing" | "QC Hold" | "Pending";
  date: string;
}

export const RAW_INGREDIENTS: RawIngredient[] = [
  {
    id: "ING-01",
    name: "Kasaana Botanical Extract (Hibiscus-Ginger)",
    category: "Concentrate",
    currentStock: "140 L",
    reorderPoint: "400 L",
    daysLeft: 1.8,
    severity: "critical",
    supplier: "Highland Botanicals Ltd",
  },
  {
    id: "ING-02",
    name: "500ml Amber Glass Bottles",
    category: "Packaging",
    currentStock: "11,200 units",
    reorderPoint: "25,000 units",
    daysLeft: 3.4,
    severity: "warning",
    supplier: "East Africa Glassworks",
  },
  {
    id: "ING-03",
    name: "Kasaana Embossed Crown Caps",
    category: "Packaging",
    currentStock: "38,000 units",
    reorderPoint: "50,000 units",
    daysLeft: 5.5,
    severity: "watch",
    supplier: "CrownSeal Packaging",
  },
  {
    id: "ING-04",
    name: "Food-Grade CO₂ Cylinders",
    category: "Base",
    currentStock: "680 kg",
    reorderPoint: "1,000 kg",
    daysLeft: 4.2,
    severity: "warning",
    supplier: "CryoGas Industrial",
  },
];

export const PACK_FORMATS: PackFormatStock[] = [
  {
    sku: "KAS-330C",
    label: "Kasaana Original · 330ml Slim Can",
    volumePerUnit: "24 cans / case",
    casesInStock: 1840,
    dailyDemand: 310,
    fillPercent: 82,
  },
  {
    sku: "KAS-500G",
    label: "Kasaana Craft · 500ml Amber Glass",
    volumePerUnit: "12 bottles / crate",
    casesInStock: 920,
    dailyDemand: 245,
    fillPercent: 48,
  },
  {
    sku: "KAS-1000",
    label: "Kasaana Reserve · 1L Sharing Bottle",
    volumePerUnit: "6 bottles / case",
    casesInStock: 610,
    dailyDemand: 95,
    fillPercent: 68,
  },
];

export const ACTIVE_BATCHES: ProductionBatch[] = [
  {
    batchId: "KSN-2025-089",
    line: "Line A · High-Speed Canner",
    targetFormat: "330ml Slim Can (24-Pk)",
    liters: 12000,
    stage: "Bottling",
    progress: 76,
    brix: "11.4° Bx",
    ph: "3.42",
    operator: "M. Namukasa",
    eta: "1h 20m",
  },
  {
    batchId: "KSN-2025-090",
    line: "Line B · Glass Bottling",
    targetFormat: "500ml Amber Glass (12-Pk)",
    liters: 8500,
    stage: "Carbonation",
    progress: 44,
    brix: "11.5° Bx",
    ph: "3.40",
    operator: "D. Ochieng",
    eta: "3h 45m",
  },
  {
    batchId: "KSN-2025-088",
    line: "Tank 02 · Cold Bright",
    targetFormat: "1L Sharing Bottle",
    liters: 6000,
    stage: "QC Hold",
    progress: 92,
    brix: "11.3° Bx",
    ph: "3.41",
    operator: "S. Kigozi",
    eta: "Lab Sign-off",
  },
];

export const RECENT_ORDERS: DistributorOrder[] = [
  {
    id: "ORD-8841",
    distributor: "Savannah Metro Distributors",
    region: "Central Hub",
    packMix: "180 × 330ml · 90 × 500ml",
    totalCases: 270,
    liters: 1965,
    amount: 6480,
    status: "Dispatched",
    date: "Today, 09:40",
  },
  {
    id: "ORD-8840",
    distributor: "Kivu Hospitality Group",
    region: "West Corridor",
    packMix: "140 × 500ml · 60 × 1L",
    totalCases: 200,
    liters: 1200,
    amount: 5120,
    status: "Processing",
    date: "Today, 08:15",
  },
  {
    id: "ORD-8839",
    distributor: "Apex Supermarkets Chain",
    region: "Metro North",
    packMix: "320 × 330ml · 80 × 1L",
    totalCases: 400,
    liters: 3014,
    amount: 9350,
    status: "Dispatched",
    date: "Yesterday",
  },
  {
    id: "ORD-8838",
    distributor: "Horizon Nightlife & Lounges",
    region: "Downtown",
    packMix: "110 × 500ml Amber",
    totalCases: 110,
    liters: 660,
    amount: 2970,
    status: "QC Hold",
    date: "Yesterday",
  },
  {
    id: "ORD-8837",
    distributor: "Lakeview Wholesale Depot",
    region: "Southern Port",
    packMix: "250 × 330ml · 100 × 500ml",
    totalCases: 350,
    liters: 2580,
    amount: 8240,
    status: "Pending",
    date: "2 days ago",
  },
];

export const WEEKLY_OUTPUT = [
  { day: "Mon", produced: 16200, dispatched: 14800 },
  { day: "Tue", produced: 17900, dispatched: 16400 },
  { day: "Wed", produced: 15400, dispatched: 17100 },
  { day: "Thu", produced: 19200, dispatched: 18500 },
  { day: "Fri", produced: 21000, dispatched: 19800 },
  { day: "Sat", produced: 18450, dispatched: 17200 },
  { day: "Sun", produced: 12600, dispatched: 11900 },
];
