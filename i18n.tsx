import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "bn" | "en";

const STORAGE_KEY = "atg-lang";

const bn = {
  shopName: "Advance Technology Gazipur",
  shopShort: "ATG",
  location: "গাজীপুর",
  locationFull: "জয়দেবপুর, গাজীপুর",
  searchPlaceholder: "গাজীপুরে ল্যাপটপ, গেমিং, অ্যাকসেসরিজ খুঁজুন",
  postAd: "বিজ্ঞাপন দিন",
  allAds: "সব বিজ্ঞাপন",
  categories: "ক্যাটাগরি",
  featured: "ফিচার্ড বিজ্ঞাপন",
  fresh: "তাজা বিজ্ঞাপন",
  seeAll: "সবগুলো দেখুন",
  call: "কল করুন",
  whatsapp: "WhatsApp",
  chatSeller: "বিক্রেতার সাথে চ্যাট",
  member: "ATG শপ",
  memberSince: "২০১৮ থেকে গাজীপুরে",
  posted: "পোস্ট করা হয়েছে",
  negotiable: "দাম আলোচনাসাপেক্ষ",
  condition: "কন্ডিশন",
  brand: "ব্র্যান্ড",
  category: "ক্যাটাগরি",
  specs: "স্পেসিফিকেশন",
  description: "বিবরণ",
  similar: "এরকম আরও",
  filters: "ফিল্টার",
  sort: "সাজান",
  sortNew: "নতুন আগে",
  sortPriceAsc: "কম দাম",
  sortPriceDesc: "বেশি দাম",
  price: "দাম",
  minPrice: "সর্বনিম্ন",
  maxPrice: "সর্বোচ্চ",
  apply: "আপ্লাই",
  reset: "রিসেট",
  results: "টি বিজ্ঞাপন",
  empty: "কোনো বিজ্ঞাপন পাওয়া যায়নি",
  emptyHint: "ফিল্টার বদলে আবার খুঁজে দেখুন, অথবা সব বিজ্ঞাপন দেখুন।",
  safetyTitle: "নিরাপদ কেনাবেচা",
  safety1: "দোকানে এসে ল্যাপটপ চালিয়ে দেখে নিন।",
  safety2: "অগ্রিম পেমেন্ট এড়িয়ে চলুন।",
  safety3: "ওয়াারেন্টি ও বক্স আছে কিনা নিশ্চিত হোন।",
  about: "আমাদের সম্পর্কে",
  contact: "যোগাযোগ",
  hours: "সময়",
  address: "ঠিকানা",
  admin: "অ্যাডমিন",
  footerBlurb:
    "গাজীপুরের বিশ্বস্ত ল্যাপটপ শপ। নতুন-পুরনো ল্যাপটপ, গেমিং পিসি ও অ্যাকসেসরিজ — ওয়ারেন্টিসহ।",
  buyUsed: "পুরনো ল্যাপটপ কিনে নিই",
  delivery: "গাজীপুর জেলায় হোম ডেলিভারি",
  warranty: "ওয়ারেন্টি ও সার্ভিস",
  whyUs: "কেন ATG?",
  why1Title: "চেক করা স্টক",
  why1: "প্রতিটি ল্যাপটপ ব্যাটারি, ডিসপ্লে ও কিবোর্ড চেক করে লিস্ট হয়।",
  why2Title: "ফেয়ার প্রাইস",
  why2: "বাজারদর দেখে দাম — আলোচনা করা যায়।",
  why3Title: "লোকাল সাপোর্ট",
  why3: "জয়দেবপুর চৌরাস্তায় শপ, পরেও সার্ভিস পাবেন।",
  cat_laptop: "নতুন ল্যাপটপ",
  cat_used: "ব্যবহৃত ল্যাপটপ",
  cat_gaming: "গেমিং",
  cat_accessory: "অ্যাকসেসরিজ",
  cat_parts: "পার্টস",
  cond_new: "নতুন",
  cond_used: "ব্যবহৃত",
  cond_refurbished: "রিফারবিশড",
  status_active: "চলমান",
  status_sold: "বিক্রি হয়ে গেছে",
  status_hidden: "লুকানো",
  ram: "RAM",
  storage: "স্টোরেজ",
  processor: "প্রসেসর",
  display: "ডিসপ্লে",
  gpu: "গ্রাফিক্স",
  sold: "সোল্ড",
  featuredBadge: "ফিচার্ড",
  loginTitle: "দোকান কন্ট্রোল",
  loginHint: "শুধু দোকান মালিকের জন্য। পিন দিয়ে প্রোডাক্ট যোগ, দাম বদল ও স্টক ম্যানেজ করুন।",
  pin: "অ্যাডমিন পিন",
  pinPlaceholder: "পিন লিখুন",
  defaultPinHint: "ডিফল্ট পিন: atg2026 — সেটিংস থেকে এখনই বদলে নিন।",
  enter: "ঢুকুন",
  wrongPin: "পিন ভুল",
  logout: "লগ আউট",
  dashboard: "ড্যাশবোর্ড",
  products: "প্রোডাক্ট",
  shopSettings: "শপ সেটিংস",
  addProduct: "নতুন বিজ্ঞাপন",
  editProduct: "বিজ্ঞাপন এডিট",
  save: "সেভ করুন",
  saving: "সেভ হচ্ছে…",
  delete: "ডিলিট",
  markSold: "সোল্ড মার্ক",
  markActive: "আবার চালু",
  totalAds: "মোট বিজ্ঞাপন",
  activeAds: "চলমান",
  soldAds: "বিক্রিত",
  stockValue: "স্টক ভ্যালু",
  changePin: "পিন বদলান",
  oldPin: "পুরনো পিন",
  newPin: "নতুন পিন",
  phone: "ফোন",
  whatsappNo: "WhatsApp নম্বর",
  tagline: "ট্যাগলাইন",
  saved: "সেভ হয়েছে",
  required: "আবশ্যক",
  titleEn: "টাইটেল (ইংরেজি)",
  titleBn: "টাইটেল (বাংলা)",
  descEn: "বিবরণ (ইংরেজি)",
  descBn: "বিবরণ (বাংলা)",
  image: "ছবি",
  pickImage: "ক্যাটালগ ছবি বেছে নিন",
  orUrl: "অথবা ছবির লিংক",
  back: "ফিরে যান",
  notFound: "বিজ্ঞাপনটি পাওয়া যায়নি",
  home: "হোম",
  browse: "ব্রাউজ",
  confirmDelete: "এই বিজ্ঞাপন মুছে ফেলবেন?",
  language: "EN",
  all: "সব",
  fromOwner: "বিক্রেতা",
  forSale: "বিক্রয়",
  adsInGazipur: "গাজীপুরে ল্যাপটপ",
  findIn: "খুঁজুন",
  seeStock: "স্টক দেখুন",
  off: "ছাড়",
};

const en: typeof bn = {
  shopName: "Advance Technology Gazipur",
  shopShort: "ATG",
  location: "Gazipur",
  locationFull: "Joydebpur, Gazipur",
  searchPlaceholder: "Search laptops, gaming PCs, accessories in Gazipur",
  postAd: "Post your ad",
  allAds: "All ads",
  categories: "Categories",
  featured: "Featured ads",
  fresh: "Fresh recommendations",
  seeAll: "See all",
  call: "Call",
  whatsapp: "WhatsApp",
  chatSeller: "Chat with seller",
  member: "ATG Shop",
  memberSince: "In Gazipur since 2018",
  posted: "Posted",
  negotiable: "Negotiable",
  condition: "Condition",
  brand: "Brand",
  category: "Category",
  specs: "Specifications",
  description: "Description",
  similar: "Similar ads",
  filters: "Filters",
  sort: "Sort",
  sortNew: "Newest",
  sortPriceAsc: "Price: low",
  sortPriceDesc: "Price: high",
  price: "Price",
  minPrice: "Min",
  maxPrice: "Max",
  apply: "Apply",
  reset: "Reset",
  results: "ads",
  empty: "No ads found",
  emptyHint: "Try a different filter, or browse all ads.",
  safetyTitle: "Stay safe",
  safety1: "Visit the shop and test the laptop before paying.",
  safety2: "Avoid full advance payments.",
  safety3: "Check warranty, charger and battery health.",
  about: "About",
  contact: "Contact",
  hours: "Hours",
  address: "Address",
  admin: "Admin",
  footerBlurb:
    "Gazipur’s trusted laptop shop. New and used laptops, gaming PCs and accessories — with service support.",
  buyUsed: "We buy used laptops",
  delivery: "Home delivery in Gazipur",
  warranty: "Warranty & service",
  whyUs: "Why ATG?",
  why1Title: "Checked stock",
  why1: "Every laptop is listed after battery, display and keyboard checks.",
  why2Title: "Fair prices",
  why2: "Priced to the local market — and negotiable.",
  why3Title: "Local support",
  why3: "Shop at Joydebpur Chowrasta. Service after you buy.",
  cat_laptop: "New laptops",
  cat_used: "Used laptops",
  cat_gaming: "Gaming",
  cat_accessory: "Accessories",
  cat_parts: "Parts",
  cond_new: "New",
  cond_used: "Used",
  cond_refurbished: "Refurbished",
  status_active: "Active",
  status_sold: "Sold",
  status_hidden: "Hidden",
  ram: "RAM",
  storage: "Storage",
  processor: "Processor",
  display: "Display",
  gpu: "Graphics",
  sold: "Sold",
  featuredBadge: "Featured",
  loginTitle: "Shop control",
  loginHint: "Owners only. Use your PIN to add products, change prices and manage stock.",
  pin: "Admin PIN",
  pinPlaceholder: "Enter PIN",
  defaultPinHint: "Default PIN: atg2026 — change it in settings right away.",
  enter: "Enter",
  wrongPin: "Wrong PIN",
  logout: "Log out",
  dashboard: "Dashboard",
  products: "Products",
  shopSettings: "Shop settings",
  addProduct: "New ad",
  editProduct: "Edit ad",
  save: "Save",
  saving: "Saving…",
  delete: "Delete",
  markSold: "Mark sold",
  markActive: "Relist",
  totalAds: "Total ads",
  activeAds: "Active",
  soldAds: "Sold",
  stockValue: "Stock value",
  changePin: "Change PIN",
  oldPin: "Current PIN",
  newPin: "New PIN",
  phone: "Phone",
  whatsappNo: "WhatsApp number",
  tagline: "Tagline",
  saved: "Saved",
  required: "Required",
  titleEn: "Title (English)",
  titleBn: "Title (Bangla)",
  descEn: "Description (English)",
  descBn: "Description (Bangla)",
  image: "Photo",
  pickImage: "Pick a catalog photo",
  orUrl: "Or paste an image URL",
  back: "Back",
  notFound: "This ad was not found",
  home: "Home",
  browse: "Browse",
  confirmDelete: "Delete this ad?",
  language: "বাং",
  all: "All",
  fromOwner: "Seller",
  forSale: "For sale",
  adsInGazipur: "Laptops in Gazipur",
  findIn: "Find",
  seeStock: "See the stock",
  off: "off",
};

const dictionaries = { bn, en };

type I18n = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: typeof bn;
};

const LanguageContext = createContext<I18n | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("bn");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "bn" || stored === "en") setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = useMemo<I18n>(
    () => ({ lang, setLang, t: dictionaries[lang] }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}

export function catLabel(t: typeof bn, id: string) {
  if (id === "laptop") return t.cat_laptop;
  if (id === "used") return t.cat_used;
  if (id === "gaming") return t.cat_gaming;
  if (id === "accessory") return t.cat_accessory;
  if (id === "parts") return t.cat_parts;
  return id;
}

export function condLabel(t: typeof bn, id: string) {
  if (id === "new") return t.cond_new;
  if (id === "used") return t.cond_used;
  if (id === "refurbished") return t.cond_refurbished;
  return id;
}

export function statusLabel(t: typeof bn, id: string) {
  if (id === "active") return t.status_active;
  if (id === "sold") return t.status_sold;
  if (id === "hidden") return t.status_hidden;
  return id;
}
