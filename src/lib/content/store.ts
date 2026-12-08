import { neon } from "@neondatabase/serverless";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  applyOctober2026PriceIncrease,
  aquariumPriceListDate,
  type Product,
} from "../catalog";
import {
  contentKeys,
  contentSchemas,
  type ContentKey,
  type SiteContent,
} from "./schema";
import {
  decemberAquariumProducts,
  decemberAquariumPriceListDate,
  seedContent,
} from "./seed";

const catalogRevisionKey = "catalog_revision";

function applyDecemberCatalog(products: Product[]) {
  const updates = new Map(decemberAquariumProducts.map((p) => [p.slug, p]));
  const existing = products.map((product) => {
    const update = updates.get(product.slug);
    if (!update || product.categoryId !== update.categoryId) return product;
    updates.delete(product.slug);
    if (product.priceListDate !== aquariumPriceListDate) return product;
    const thickness = update.specifications["Cam kalınlığı"];
    return {
      ...product,
      description: product.description.replace("Cam kalınlığı, stok", "Stok"),
      price: update.price,
      priceListDate: update.priceListDate,
      specifications: { ...product.specifications, "Cam kalınlığı": thickness },
      variants: product.variants.map((variant) => {
        const option = update.variants.find((v) => v.id === variant.id);
        return option
          ? {
              ...variant,
              price: option.price,
              specifications: {
                ...variant.specifications,
                "Cam kalınlığı": thickness,
              },
            }
          : variant;
      }),
    };
  });
  const additions = [...updates.values()].filter(
    (update) =>
      !existing.some(
        (p) =>
          p.id === update.id || p.sku === update.sku || p.slug === update.slug,
      ),
  );
  return [...existing, ...additions];
}

export type StoreKind = "database" | "file" | "seed";

function databaseUrl() {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
}

// Vercel's filesystem is read-only, so without a database the site serves the
// seed content there; locally a JSON file keeps the panel fully usable.
export function storeKind(): StoreKind {
  const forced = process.env.CONTENT_STORE;
  if (forced === "seed" || forced === "file") return forced;
  if (databaseUrl()) return "database";
  return process.env.VERCEL ? "seed" : "file";
}

function dataDir() {
  // Runtime-only location; keep the bundler from tracing the whole project.
  return path.resolve(
    /* turbopackIgnore: true */ process.cwd(),
    process.env.CONTENT_DATA_DIR || ".data",
  );
}

// Vercel connects Blob either with a read-write token or, for newer stores, a
// store id that @vercel/blob pairs with the deployment's OIDC token.
export function blobConfigured() {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID,
  );
}

export function localUploadsDir() {
  return path.join(dataDir(), "uploads");
}

function contentFile() {
  return path.join(dataDir(), "content.json");
}

let tableReady: Promise<unknown> | null = null;

async function ensureTable() {
  tableReady ??= neon(databaseUrl())`
    create table if not exists site_content (
      key text primary key,
      value jsonb not null,
      updated_at timestamptz not null default now()
    )
  `.catch((error) => {
    tableReady = null;
    throw error;
  });
  await tableReady;
}

async function readRaw(): Promise<Partial<Record<string, unknown>>> {
  const kind = storeKind();
  if (kind === "database") {
    await ensureTable();
    const rows = (await neon(databaseUrl())`
      select key, value from site_content
    `) as { key: string; value: unknown }[];
    return Object.fromEntries(rows.map((row) => [row.key, row.value]));
  }
  if (kind === "file") {
    try {
      return JSON.parse(await readFile(contentFile(), "utf8"));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
      throw error;
    }
  }
  return {};
}

export async function readSiteContent(): Promise<SiteContent> {
  const raw = await readRaw();
  const content: Record<string, unknown> = seedContent();
  for (const key of contentKeys) {
    if (raw[key] === undefined) continue;
    const parsed = contentSchemas[key].safeParse(raw[key]);
    if (parsed.success) content[key] = parsed.data;
    else
      console.error(
        `Kayıtlı "${key}" içeriği geçersiz; varsayılan içerik kullanılıyor.`,
        parsed.error.issues,
      );
  }
  content.products = applyOctober2026PriceIncrease(
    contentSchemas.products.parse(content.products),
  );
  if (
    raw.products !== undefined &&
    raw[catalogRevisionKey] !== decemberAquariumPriceListDate
  )
    content.products = applyDecemberCatalog(content.products as Product[]);
  return content as SiteContent;
}

export async function writeSiteContent<K extends ContentKey>(
  key: K,
  value: SiteContent[K],
) {
  const data = contentSchemas[key].parse(value);
  const revision = key === "products" ? decemberAquariumPriceListDate : null;
  const kind = storeKind();
  if (kind === "database") {
    await ensureTable();
    await neon(databaseUrl())`
      insert into site_content (key, value, updated_at)
      select entry.key, entry.value, now()
      from jsonb_each(${JSON.stringify({
        [key]: data,
        ...(revision && { [catalogRevisionKey]: revision }),
      })}::jsonb) as entry
      on conflict (key) do update set value = excluded.value, updated_at = now()
    `;
    return;
  }
  if (kind === "file") {
    await mkdir(dataDir(), { recursive: true });
    const current = await readRaw();
    const temporary = `${contentFile()}.${process.pid}.tmp`;
    await writeFile(
      temporary,
      JSON.stringify(
        {
          ...current,
          [key]: data,
          ...(revision && { [catalogRevisionKey]: revision }),
        },
        null,
        2,
      ),
    );
    await rename(temporary, contentFile());
    return;
  }
  throw new Error(
    "Veritabanı bağlı olmadığı için kaydedilemedi. Vercel'de Neon veritabanını projeye bağlayın.",
  );
}
