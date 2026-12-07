create table if not exists shop_settings (
  id integer primary key,
  phone text not null,
  whatsapp text not null,
  address_en text not null,
  address_bn text not null,
  hours_en text not null,
  hours_bn text not null,
  tagline_en text not null,
  tagline_bn text not null,
  admin_pin text not null,
  updated_at timestamptz not null default now(),
  constraint shop_settings_singleton check (id = 1)
);

insert into shop_settings (
  id, phone, whatsapp, address_en, address_bn, hours_en, hours_bn, tagline_en, tagline_bn, admin_pin
) values (
  1,
  '01711223344',
  '8801711223344',
  'Chowrasta, Joydebpur, Gazipur',
  'চৌরাস্তা, জয়দেবপুর, গাজীপুর',
  'Sat–Thu 10:00 AM – 9:00 PM',
  'শনি–বৃহস্পতি সকাল ১০টা – রাত ৯টা',
  'Gazipur’s trusted laptop shop',
  'গাজীপুরের বিশ্বস্ত ল্যাপটপ শপ',
  'atg2026'
) on conflict (id) do nothing;

create table if not exists products (
  id serial primary key,
  slug text not null unique,
  title text not null,
  title_bn text not null,
  description text not null,
  description_bn text not null,
  price integer not null,
  original_price integer,
  category text not null,
  brand text not null,
  condition text not null,
  ram text,
  storage text,
  processor text,
  display text,
  gpu text,
  location text not null default 'Joydebpur, Gazipur',
  featured boolean not null default false,
  negotiable boolean not null default true,
  status text not null default 'active',
  image_url text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_status_idx on products (status, created_at desc);
create index if not exists products_category_idx on products (category);
create index if not exists products_brand_idx on products (brand);

insert into products (
  slug, title, title_bn, description, description_bn, price, original_price,
  category, brand, condition, ram, storage, processor, display, gpu, location,
  featured, negotiable, status, image_url, created_at
)
select * from (
  values
  (
    'hp-elitebook-840-g8',
    'HP EliteBook 840 G8 — i5 11th, 16GB, 256GB',
    'এইচপি এলিটবুক ৮৪০ জি৮ — আই৫ ১১থ, ১৬জিবি, ২৫৬জিবি',
    'Corporate-used EliteBook in excellent condition. Battery holds 4–5 hours, keyboard and display checked in-shop. Includes charger. 7-day replacement warranty.',
    'কর্পোরেট ইউজড এলিটবুক, খুব ভালো কন্ডিশন। ব্যাটারি ৪–৫ ঘণ্টা চলে। কিবোর্ড-ডিসপ্লে শপে চেক করা। চার্জার সহ। ৭ দিন রিপ্লেসমেন্ট ওয়ারেন্টি।',
    48000, 56000, 'used', 'HP', 'used', '16GB DDR4', '256GB NVMe SSD',
    'Intel Core i5-1135G7', '14" FHD IPS', 'Intel Iris Xe',
    'Joydebpur, Gazipur', true, true, 'active', '/products/elitebook.jpg',
    now() - interval '2 hours'
  ),
  (
    'dell-latitude-5420',
    'Dell Latitude 5420 — i5 11th, 8GB, 256GB',
    'ডেল ল্যাটিটিউড ৫৪২০ — আই৫ ১১থ, ৮জিবি, ২৫৬জিবি',
    'Lightweight office laptop, freshly formatted with Windows 11. SSD is fast, body has light desk marks only. Charger included.',
    'হালকা অফিস ল্যাপটপ, উইন্ডোজ ১১ ফ্রেশ ইনস্টল। এসএসডি ফাস্ট, বডিতে হালকা দাগ। চার্জার আছে।',
    39000, 45000, 'used', 'Dell', 'used', '8GB DDR4', '256GB SSD',
    'Intel Core i5-1135G7', '14" FHD', 'Intel UHD',
    'Joydebpur, Gazipur', true, true, 'active', '/products/latitude.jpg',
    now() - interval '5 hours'
  ),
  (
    'lenovo-thinkpad-t14-g2',
    'Lenovo ThinkPad T14 Gen 2 — i7, 16GB, 512GB',
    'লেনোভো থিংকপ্যাড টি১৪ জেন ২ — আই৭, ১৬জিবি, ৫১২জিবি',
    'Classic ThinkPad keyboard, i7 power, 512GB SSD. Ideal for developers and accounts work. Battery ~4 hours. Test before you buy.',
    'ক্লাসিক থিংকপ্যাড কিবোর্ড, আই৭ পাওয়ার, ৫১২জিবি এসএসডি। ডেভেলপার ও হিসাবের কাজের জন্য চমৎকার। ব্যাটারি প্রায় ৪ ঘণ্টা।',
    58000, 67000, 'used', 'Lenovo', 'used', '16GB DDR4', '512GB NVMe',
    'Intel Core i7-1165G7', '14" FHD', 'Intel Iris Xe',
    'Joydebpur, Gazipur', true, true, 'active', '/products/thinkpad.jpg',
    now() - interval '1 day'
  ),
  (
    'macbook-air-m2-8-256',
    'MacBook Air M2 13" — 8GB, 256GB (2022)',
    'ম্যাকবুক এয়ার এম২ ১৩" — ৮জিবি, ২৫৬জিবি (২০২২)',
    'Clean Midnight-style Air, battery cycle count under 120. Charger included. No dents. Great for students and design work.',
    'পরিষ্কার ম্যাকবুক এয়ার, ব্যাটারি সাইকেল ১২০ এর নিচে। চার্জার সহ, ডেন্ট নেই। স্টুডেন্ট ও ডিজাইন কাজের জন্য দারুণ।',
    98000, 115000, 'used', 'Apple', 'used', '8GB', '256GB SSD',
    'Apple M2', '13.6" Liquid Retina', '8-core GPU',
    'Joydebpur, Gazipur', true, true, 'active', '/products/macbook.jpg',
    now() - interval '8 hours'
  ),
  (
    'asus-tuf-f15-i5-rtx2050',
    'ASUS TUF Gaming F15 — i5 12th, RTX 2050, 16GB',
    'আসুস টাফ গেমিং এফ১৫ — আই৫ ১২থ, আরটিএক্স ২০৫০, ১৬জিবি',
    'Brand new sealed TUF. 144Hz display, RTX 2050 for Free Fire, Valorant, GTA. 2-year service warranty through ATG.',
    'ব্র্যান্ড নিউ সিলড টাফ। ১৪৪Hz ডিসপ্লে, ফ্রি ফায়ার-ভ্যালোরেন্ট-জিটিএ চলবে। এটিজি দিয়ে ২ বছর সার্ভিস ওয়ারেন্টি।',
    128000, 138000, 'gaming', 'ASUS', 'new', '16GB DDR4', '512GB NVMe',
    'Intel Core i5-12500H', '15.6" FHD 144Hz', 'NVIDIA RTX 2050 4GB',
    'Joydebpur, Gazipur', true, false, 'active', '/products/tuf.jpg',
    now() - interval '3 hours'
  ),
  (
    'acer-aspire-5-i5-12th',
    'Acer Aspire 5 — i5 12th, 8GB, 512GB',
    'এসার অ্যাসপায়ার ৫ — আই৫ ১২থ, ৮জিবি, ৫১২জিবি',
    'New student laptop. Fast 12th gen, 512GB SSD, full-size keyboard. RAM can be upgraded to 16GB in our shop for a small fee.',
    'নতুন স্টুডেন্ট ল্যাপটপ। ১২থ জেন ফাস্ট, ৫১২জিবি এসএসডি। আমাদের শপে অল্প খরচে ১৬জিবি RAM আপগ্রেড করা যায়।',
    72000, 78000, 'laptop', 'Acer', 'new', '8GB DDR4', '512GB SSD',
    'Intel Core i5-1235U', '15.6" FHD', 'Intel Iris Xe',
    'Joydebpur, Gazipur', false, true, 'active', '/products/aspire.jpg',
    now() - interval '12 hours'
  ),
  (
    'hp-pavilion-15-ryzen5',
    'HP Pavilion 15 — Ryzen 5, 8GB, 512GB',
    'এইচপি প্যাভিলিয়ন ১৫ — রাইজেন ৫, ৮জিবি, ৫১২জিবি',
    'New Pavilion, silver finish. Everyday work, Zoom classes and light photo editing. Official adapter in box.',
    'নতুন প্যাভিলিয়ন, সিলভার ফিনিশ। দৈনন্দিন কাজ, জুম ক্লাস ও হালকা ফটো এডিটিং। বক্সে অফিসিয়াল অ্যাডাপ্টার।',
    74500, 82000, 'laptop', 'HP', 'new', '8GB DDR4', '512GB SSD',
    'AMD Ryzen 5 5500U', '15.6" FHD', 'Radeon Graphics',
    'Joydebpur, Gazipur', false, true, 'active', '/products/pavilion.jpg',
    now() - interval '18 hours'
  ),
  (
    'dell-xps-13-9310',
    'Dell XPS 13 9310 — i7 11th, 16GB, 512GB',
    'ডেল এক্সপিএস ১৩ ৯৩১০ — আই৭ ১১থ, ১৬জিবি, ৫১২জিবি',
    'Premium ultrabook, almost-new body. InfinityEdge display, thunderbolt ports. Tiny hairline on the lid — priced accordingly.',
    'প্রিমিয়াম আলট্রাবুক, প্রায় নতুন বডি। ইনফিনিটিএজ ডিসপ্লে, থান্ডারবোল্ট পোর্ট। লিডে হালকা দাগ — তাই দাম কম।',
    82000, 95000, 'used', 'Dell', 'used', '16GB LPDDR4x', '512GB NVMe',
    'Intel Core i7-1185G7', '13.4" FHD+', 'Intel Iris Xe',
    'Joydebpur, Gazipur', false, true, 'active', '/products/xps.jpg',
    now() - interval '2 days'
  ),
  (
    'laptop-backpack-15-6',
    'Water-resistant 15.6" laptop backpack',
    'ওয়াটার রেজিস্ট্যান্ট ১৫.৬" ল্যাপটপ ব্যাকপ্যাক',
    'Padded sleeve, USB pass-through, rain flap. Fits every 15.6" we sell. Black only.',
    'প্যাডেড স্লিভ, ইউএসবি পাস-থ্রু, রেইন ফ্ল্যাপ। আমাদের সব ১৫.৬" ল্যাপটপে বসবে। কালো কালার।',
    1850, 2200, 'accessory', 'ATG', 'new', null, null,
    null, null, null,
    'Joydebpur, Gazipur', false, false, 'active', '/products/backpack.jpg',
    now() - interval '4 hours'
  ),
  (
    'wd-sn570-512gb-nvme',
    'WD 512GB NVMe SSD — laptop upgrade',
    'ডব্লিউডি ৫১২জিবি এনভিএমই এসএসডি — ল্যাপটপ আপগ্রেড',
    'We can install it in your laptop the same day. Old drive cloned on request. 3-year brand warranty.',
    'একই দিনে আপনার ল্যাপটপে বসিয়ে দিই। চাইলে পুরনো ড্রাইভ ক্লোন। ৩ বছর ব্র্যান্ড ওয়ারেন্টি।',
    4200, 4900, 'parts', 'WD', 'new', null, '512GB NVMe',
    null, null, null,
    'Joydebpur, Gazipur', false, false, 'active', '/products/ssd.jpg',
    now() - interval '6 hours'
  ),
  (
    'wireless-mouse-silent',
    'Silent wireless mouse — 2.4GHz',
    'সাইলেন্ট ওয়্যারলেস মাউস — ২.৪ গিগাহার্জ',
    'Quiet click, compact, USB receiver in the box. Good for office cubicles and late-night work.',
    'চুপচাপ ক্লিক, কমপ্যাক্ট, বক্সে ইউএসবি রিসিভার। অফিস ও রাতের কাজের জন্য ভালো।',
    650, 850, 'accessory', 'Logitech', 'new', null, null,
    null, null, null,
    'Joydebpur, Gazipur', false, false, 'active', '/products/mouse.jpg',
    now() - interval '1 day'
  ),
  (
    'kingston-16gb-ddr4-3200',
    'Kingston 16GB DDR4 3200 laptop RAM',
    'কিংস্টন ১৬জিবি ডিডিআর৪ ৩২০০ ল্যাপটপ র‍্যাম',
    'SODIMM laptop RAM. We test compatibility before you pay. Installation free with any ATG laptop.',
    'সোডিম ল্যাপটপ র‍্যাম। টাকা দেওয়ার আগে কম্প্যাটিবিলিটি চেক। এটিজি ল্যাপটপের সাথে ফ্রি ইনস্টল।',
    3800, 4300, 'parts', 'Kingston', 'new', '16GB DDR4 3200', null,
    null, null, null,
    'Joydebpur, Gazipur', false, true, 'active', '/products/ram.jpg',
    now() - interval '9 hours'
  )
) as v(
  slug, title, title_bn, description, description_bn, price, original_price,
  category, brand, condition, ram, storage, processor, display, gpu, location,
  featured, negotiable, status, image_url, created_at
)
where not exists (select 1 from products limit 1);
