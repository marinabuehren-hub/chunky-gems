import fs from "node:fs/promises";
import path from "node:path";

const [, , inputFile] = process.argv;

const apiUrl = process.env.IMPORT_API_URL || "http://localhost:3000";
const email = process.env.IMPORT_ADMIN_EMAIL;
const password = process.env.IMPORT_ADMIN_PASSWORD;

if (!inputFile || !email || !password) {
  console.error("Usage: IMPORT_ADMIN_EMAIL=... IMPORT_ADMIN_PASSWORD=... node scripts/import-products.mjs docs/data/products-import-template.csv");
  process.exit(1);
}

const required = ["name", "slug", "category", "price", "stock", "material", "description"];

function parseCsv(text) {
  const rows = [];
  let cell = "";
  let row = [];
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];

    if (char === '"' && quoted && next === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(cell);
      if (row.some((value) => value.trim())) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }

  const [headers, ...dataRows] = rows;
  return dataRows.map((values) =>
    Object.fromEntries(headers.map((header, index) => [header.trim(), values[index]?.trim() || ""]))
  );
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function request(route, options = {}) {
  const response = await fetch(`${apiUrl}${route}`, options);
  const text = await response.text();
  const body = text ? JSON.parse(text) : {};

  if (!response.ok) {
    throw new Error(`${options.method || "GET"} ${route} failed: ${response.status} ${JSON.stringify(body)}`);
  }

  return body;
}

async function login() {
  const body = await request("/api/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  return body.token;
}

async function findBySlug(collection, slug, token) {
  const result = await request(`/api/${collection}?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`, {
    headers: { Authorization: `JWT ${token}` }
  });
  return result.docs?.[0];
}

async function upsertCategory(name, token) {
  const slug = slugify(name);
  const existing = await findBySlug("categories", slug, token);
  if (existing) return existing;

  return request("/api/categories", {
    method: "POST",
    headers: { Authorization: `JWT ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ name, slug })
  });
}

async function uploadImage(imageUrl, alt, token) {
  if (!imageUrl) return null;

  const imageResponse = await fetch(imageUrl);
  if (!imageResponse.ok) throw new Error(`Image download failed: ${imageUrl}`);

  const bytes = await imageResponse.arrayBuffer();
  const extension = path.extname(new URL(imageUrl).pathname) || ".jpg";
  const file = new File([bytes], `${slugify(alt)}${extension}`, {
    type: imageResponse.headers.get("content-type") || "image/jpeg"
  });

  const form = new FormData();
  form.append("file", file);
  form.append("_payload", JSON.stringify({ alt }));

  const media = await request("/api/media", {
    method: "POST",
    headers: { Authorization: `JWT ${token}` },
    body: form
  });
  return media.doc?.id || media.id;
}

async function upsertProduct(row, token) {
  for (const field of required) {
    if (!row[field]) throw new Error(`Missing required field "${field}" for product "${row.name || row.slug}"`);
  }

  const existing = await findBySlug("products", row.slug, token);
  const category = await upsertCategory(row.category, token);
  const imageUrls = row.imageUrls ? row.imageUrls.split("|").map((url) => url.trim()).filter(Boolean) : [];
  const imageIds = [];

  for (const imageUrl of imageUrls) {
    const id = await uploadImage(imageUrl, row.alt || row.name, token);
    if (id) imageIds.push(id);
  }

  const payload = {
    name: row.name,
    slug: row.slug,
    status: row.status || "published",
    category: category.id,
    images: imageIds,
    description: [
      {
        children: [{ text: row.description }],
        type: "paragraph",
        version: 1
      }
    ],
    material: row.material,
    color: row.color,
    collection: row.collection,
    sizes: row.sizes,
    care: row.care,
    deliveryTime: row.deliveryTime || "2-4 Werktage",
    price: Number(row.price),
    stock: Number(row.stock),
    stripePriceId: row.stripePriceId,
    isBestseller: row.isBestseller === "true",
    isNew: row.isNew === "true",
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription
  };

  const route = existing ? `/api/products/${existing.id}` : "/api/products";
  const method = existing ? "PATCH" : "POST";

  return request(route, {
    method,
    headers: { Authorization: `JWT ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}

const text = await fs.readFile(inputFile, "utf8");
const rows = inputFile.endsWith(".json") ? JSON.parse(text) : parseCsv(text);
const token = await login();

for (const row of rows) {
  const product = await upsertProduct(row, token);
  console.log(`Imported: ${product.doc?.name || product.name || row.name}`);
}

console.log(`Done. Imported ${rows.length} product(s).`);
