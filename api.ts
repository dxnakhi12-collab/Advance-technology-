import { createServerFn } from "@tanstack/react-start";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";
import { getSql } from "@/lib/db";
import { slugify } from "./format";
import type { Product, ShopSettings } from "./types";

const productSelect = `
  id, slug, title, title_bn, description, description_bn, price, original_price,
  category, brand, condition, ram, storage, processor, display, gpu, location,
  featured, negotiable, status, image_url,
  created_at::text as created_at, updated_at::text as updated_at
`;

function asProduct(row: Product): Product {
  return {
    ...row,
    price: Number(row.price),
    original_price: row.original_price === null ? null : Number(row.original_price),
    featured: Boolean(row.featured),
    negotiable: Boolean(row.negotiable),
  };
}

async function assertPin(pin: string) {
  const sql = await getSql();
  const rows = await sql<{ admin_pin: string }>`
    select admin_pin from shop_settings where id = 1
  `;
  if (!rows[0] || rows[0].admin_pin !== pin) {
    throw new Error("INVALID_PIN");
  }
}

const filterSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  brand: z.string().optional(),
  condition: z.string().optional(),
  sort: z.enum(["new", "price_asc", "price_desc"]).optional(),
});

export const listProducts = createServerFn({ method: "GET" })
  .validator((data: unknown) => filterSchema.parse(data ?? {}))
  .handler(async ({ data }) => {
    const sql = await getSql();
    const clauses = ["status = 'active'"];
    const params: unknown[] = [];
    let i = 1;

    if (data.q?.trim()) {
      clauses.push(
        `(title ilike $${i} or title_bn ilike $${i} or brand ilike $${i} or description ilike $${i})`,
      );
      params.push(`%${data.q.trim()}%`);
      i += 1;
    }
    if (data.category) {
      clauses.push(`category = $${i}`);
      params.push(data.category);
      i += 1;
    }
    if (data.brand) {
      clauses.push(`brand = $${i}`);
      params.push(data.brand);
      i += 1;
    }
    if (data.condition) {
      clauses.push(`condition = $${i}`);
      params.push(data.condition);
      i += 1;
    }

    const order =
      data.sort === "price_asc"
        ? "price asc, created_at desc"
        : data.sort === "price_desc"
          ? "price desc, created_at desc"
          : "featured desc, created_at desc";

    const text = `select ${productSelect} from products where ${clauses.join(" and ")} order by ${order}`;
    const rows = await sql.query<Product>(text, params);
    return rows.map(asProduct);
  });

export const getHomeData = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await getSql();
  const featured = await sql.query<Product>(
    `select ${productSelect} from products where status = 'active' and featured = true order by created_at desc limit 8`,
  );
  const latest = await sql.query<Product>(
    `select ${productSelect} from products where status = 'active' order by created_at desc limit 12`,
  );
  const settings = await sql<ShopSettings>`
    select phone, whatsapp, address_en, address_bn, hours_en, hours_bn, tagline_en, tagline_bn
    from shop_settings where id = 1
  `;
  const brands = await sql<{ brand: string }>`
    select distinct brand from products where status = 'active' order by brand
  `;
  return {
    featured: featured.map(asProduct),
    latest: latest.map(asProduct),
    settings: settings[0] ?? null,
    brands: brands.map((b) => b.brand),
  };
});

export const getProduct = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string() }))
  .handler(async ({ data }) => {
    const sql = await getSql();
    const rows = await sql.query<Product>(
      `select ${productSelect} from products where slug = $1 limit 1`,
      [data.slug],
    );
    const product = rows[0];
    if (!product) throw notFound();
    const similar = await sql.query<Product>(
      `select ${productSelect} from products
       where status = 'active' and slug <> $1 and (category = $2 or brand = $3)
       order by featured desc, created_at desc limit 4`,
      [product.slug, product.category, product.brand],
    );
    const settings = await sql<ShopSettings>`
      select phone, whatsapp, address_en, address_bn, hours_en, hours_bn, tagline_en, tagline_bn
      from shop_settings where id = 1
    `;
    return {
      product: asProduct(product),
      similar: similar.map(asProduct),
      settings: settings[0] ?? null,
    };
  });

export const getSettings = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await getSql();
  const settings = await sql<ShopSettings>`
    select phone, whatsapp, address_en, address_bn, hours_en, hours_bn, tagline_en, tagline_bn
    from shop_settings where id = 1
  `;
  return settings[0] ?? null;
});

export const verifyPin = createServerFn({ method: "POST" })
  .validator(z.object({ pin: z.string().min(1) }))
  .handler(async ({ data }) => {
    await assertPin(data.pin);
    return { ok: true as const };
  });

export const listAdminProducts = createServerFn({ method: "POST" })
  .validator(z.object({ pin: z.string().min(1) }))
  .handler(async ({ data }) => {
    await assertPin(data.pin);
    const sql = await getSql();
    const rows = await sql.query<Product>(
      `select ${productSelect} from products order by created_at desc`,
    );
    const products = rows.map(asProduct);
    const active = products.filter((p) => p.status === "active");
    const sold = products.filter((p) => p.status === "sold");
    return {
      products,
      stats: {
        total: products.length,
        active: active.length,
        sold: sold.length,
        stockValue: active.reduce((sum, p) => sum + p.price, 0),
      },
    };
  });

const productInputSchema = z.object({
  title: z.string().min(2),
  title_bn: z.string().min(2),
  description: z.string().min(8),
  description_bn: z.string().min(8),
  price: z.number().int().positive(),
  original_price: z.number().int().positive().nullable(),
  category: z.string().min(1),
  brand: z.string().min(1),
  condition: z.string().min(1),
  ram: z.string(),
  storage: z.string(),
  processor: z.string(),
  display: z.string(),
  gpu: z.string(),
  location: z.string().min(2),
  featured: z.boolean(),
  negotiable: z.boolean(),
  status: z.string().min(1),
  image_url: z.string().min(1),
});

export const createProduct = createServerFn({ method: "POST" })
  .validator(z.object({ pin: z.string().min(1), product: productInputSchema }))
  .handler(async ({ data }) => {
    await assertPin(data.pin);
    const sql = await getSql();
    const p = data.product;
    let slug = slugify(p.title);
    const clash = await sql<{ id: number }>`select id from products where slug = ${slug} limit 1`;
    if (clash[0]) slug = `${slug}-${Date.now().toString(36)}`;
    const rows = await sql.query<Product>(
      `insert into products (
        slug, title, title_bn, description, description_bn, price, original_price,
        category, brand, condition, ram, storage, processor, display, gpu, location,
        featured, negotiable, status, image_url
      ) values (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20
      ) returning ${productSelect}`,
      [
        slug,
        p.title,
        p.title_bn,
        p.description,
        p.description_bn,
        p.price,
        p.original_price,
        p.category,
        p.brand,
        p.condition,
        p.ram || null,
        p.storage || null,
        p.processor || null,
        p.display || null,
        p.gpu || null,
        p.location,
        p.featured,
        p.negotiable,
        p.status,
        p.image_url,
      ],
    );
    return asProduct(rows[0]);
  });

export const updateProduct = createServerFn({ method: "POST" })
  .validator(
    z.object({
      pin: z.string().min(1),
      id: z.number().int(),
      product: productInputSchema,
    }),
  )
  .handler(async ({ data }) => {
    await assertPin(data.pin);
    const sql = await getSql();
    const p = data.product;
    const rows = await sql.query<Product>(
      `update products set
        title = $1, title_bn = $2, description = $3, description_bn = $4,
        price = $5, original_price = $6, category = $7, brand = $8, condition = $9,
        ram = $10, storage = $11, processor = $12, display = $13, gpu = $14,
        location = $15, featured = $16, negotiable = $17, status = $18, image_url = $19,
        updated_at = now()
      where id = $20
      returning ${productSelect}`,
      [
        p.title,
        p.title_bn,
        p.description,
        p.description_bn,
        p.price,
        p.original_price,
        p.category,
        p.brand,
        p.condition,
        p.ram || null,
        p.storage || null,
        p.processor || null,
        p.display || null,
        p.gpu || null,
        p.location,
        p.featured,
        p.negotiable,
        p.status,
        p.image_url,
        data.id,
      ],
    );
    if (!rows[0]) throw new Error("NOT_FOUND");
    return asProduct(rows[0]);
  });

export const setProductStatus = createServerFn({ method: "POST" })
  .validator(
    z.object({
      pin: z.string().min(1),
      id: z.number().int(),
      status: z.enum(["active", "sold", "hidden"]),
    }),
  )
  .handler(async ({ data }) => {
    await assertPin(data.pin);
    const sql = await getSql();
    await sql.query(
      `update products set status = $1, updated_at = now() where id = $2`,
      [data.status, data.id],
    );
    return { ok: true as const };
  });

export const deleteProduct = createServerFn({ method: "POST" })
  .validator(z.object({ pin: z.string().min(1), id: z.number().int() }))
  .handler(async ({ data }) => {
    await assertPin(data.pin);
    const sql = await getSql();
    await sql.query(`delete from products where id = $1`, [data.id]);
    return { ok: true as const };
  });

export const getAdminProduct = createServerFn({ method: "POST" })
  .validator(z.object({ pin: z.string().min(1), id: z.number().int() }))
  .handler(async ({ data }) => {
    await assertPin(data.pin);
    const sql = await getSql();
    const rows = await sql.query<Product>(
      `select ${productSelect} from products where id = $1 limit 1`,
      [data.id],
    );
    if (!rows[0]) throw new Error("NOT_FOUND");
    return asProduct(rows[0]);
  });

const settingsInput = z.object({
  phone: z.string().min(8),
  whatsapp: z.string().min(8),
  address_en: z.string().min(4),
  address_bn: z.string().min(4),
  hours_en: z.string().min(4),
  hours_bn: z.string().min(4),
  tagline_en: z.string().min(4),
  tagline_bn: z.string().min(4),
});

export const updateSettings = createServerFn({ method: "POST" })
  .validator(z.object({ pin: z.string().min(1), settings: settingsInput }))
  .handler(async ({ data }) => {
    await assertPin(data.pin);
    const sql = await getSql();
    const s = data.settings;
    await sql.query(
      `update shop_settings set
        phone = $1, whatsapp = $2, address_en = $3, address_bn = $4,
        hours_en = $5, hours_bn = $6, tagline_en = $7, tagline_bn = $8,
        updated_at = now()
      where id = 1`,
      [s.phone, s.whatsapp, s.address_en, s.address_bn, s.hours_en, s.hours_bn, s.tagline_en, s.tagline_bn],
    );
    return { ok: true as const };
  });

export const changePin = createServerFn({ method: "POST" })
  .validator(
    z.object({
      pin: z.string().min(1),
      newPin: z.string().min(4).max(32),
    }),
  )
  .handler(async ({ data }) => {
    await assertPin(data.pin);
    const sql = await getSql();
    await sql.query(`update shop_settings set admin_pin = $1, updated_at = now() where id = 1`, [
      data.newPin,
    ]);
    return { ok: true as const };
  });
