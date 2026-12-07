export function formatPrice(amount: number, lang: "bn" | "en") {
  const formatted = new Intl.NumberFormat(lang === "bn" ? "en-BD" : "en-BD").format(amount);
  return `৳ ${formatted}`;
}

export function formatPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11) return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  return phone;
}

export function whatsappLink(whatsapp: string, text: string) {
  const digits = whatsapp.replace(/\D/g, "");
  const withCountry = digits.startsWith("880") ? digits : digits.startsWith("0") ? `88${digits}` : digits;
  return `https://wa.me/${withCountry}?text=${encodeURIComponent(text)}`;
}

export function telLink(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `tel:+88${digits.startsWith("0") ? digits : digits}`;
}

export function timeAgo(iso: string, lang: "bn" | "en") {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const diff = Math.max(0, Date.now() - then);
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);
  if (lang === "bn") {
    if (mins < 1) return "এইমাত্র";
    if (mins < 60) return `${mins} মিনিট আগে`;
    if (hours < 24) return `${hours} ঘণ্টা আগে`;
    if (days === 1) return "গতকাল";
    if (days < 30) return `${days} দিন আগে`;
    return `${Math.floor(days / 30)} মাস আগে`;
  }
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  if (hours < 24) return `${hours} hr ago`;
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  return `${Math.floor(days / 30)} mo ago`;
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || "ad";
}

export function productTitle(product: { title: string; title_bn: string }, lang: "bn" | "en") {
  return lang === "bn" ? product.title_bn || product.title : product.title;
}

export function productDesc(
  product: { description: string; description_bn: string },
  lang: "bn" | "en",
) {
  return lang === "bn" ? product.description_bn || product.description : product.description;
}
