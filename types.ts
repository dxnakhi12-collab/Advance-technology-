export const CATEGORIES = [
  { id: "laptop", icon: "laptop" },
  { id: "used", icon: "used" },
  { id: "gaming", icon: "gaming" },
  { id: "accessory", icon: "accessory" },
  { id: "parts", icon: "parts" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const CONDITIONS = ["new", "used", "refurbished"] as const;
export type ConditionId = (typeof CONDITIONS)[number];

export const STATUSES = ["active", "sold", "hidden"] as const;
export type StatusId = (typeof STATUSES)[number];

export const SORTS = ["new", "price_asc", "price_desc"] as const;
export type SortId = (typeof SORTS)[number];

export const BRANDS = [
  "HP",
  "Dell",
  "Lenovo",
  "Apple",
  "ASUS",
  "Acer",
  "WD",
  "Kingston",
  "Logitech",
  "ATG",
] as const;

export type Product = {
  id: number;
  slug: string;
  title: string;
  title_bn: string;
  description: string;
  description_bn: string;
  price: number;
  original_price: number | null;
  category: string;
  brand: string;
  condition: string;
  ram: string | null;
  storage: string | null;
  processor: string | null;
  display: string | null;
  gpu: string | null;
  location: string;
  featured: boolean;
  negotiable: boolean;
  status: string;
  image_url: string;
  created_at: string;
  updated_at: string;
};

export type ShopSettings = {
  phone: string;
  whatsapp: string;
  address_en: string;
  address_bn: string;
  hours_en: string;
  hours_bn: string;
  tagline_en: string;
  tagline_bn: string;
};

export type ProductInput = {
  title: string;
  title_bn: string;
  description: string;
  description_bn: string;
  price: number;
  original_price: number | null;
  category: string;
  brand: string;
  condition: string;
  ram: string;
  storage: string;
  processor: string;
  display: string;
  gpu: string;
  location: string;
  featured: boolean;
  negotiable: boolean;
  status: string;
  image_url: string;
};

export const PRODUCT_IMAGES = [
  "/products/elitebook.jpg",
  "/products/latitude.jpg",
  "/products/thinkpad.jpg",
  "/products/macbook.jpg",
  "/products/tuf.jpg",
  "/products/aspire.jpg",
  "/products/pavilion.jpg",
  "/products/xps.jpg",
  "/products/backpack.jpg",
  "/products/ssd.jpg",
  "/products/mouse.jpg",
  "/products/ram.jpg",
] as const;

export type ListFilter = {
  q?: string;
  category?: string;
  brand?: string;
  condition?: string;
  sort?: SortId;
};
