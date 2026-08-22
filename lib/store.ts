import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { CheckoutInput, CollabInput, LeadInput } from "@/lib/validation";
import { getProduct } from "@/lib/catalog";

type StoreFile = "leads.json" | "collabs.json" | "orders.json";

function dataDir() {
  return path.join(process.cwd(), "data");
}

function safeFile(name: StoreFile) {
  return path.join(dataDir(), name);
}

async function readJson<T>(name: StoreFile, fallback: T): Promise<T> {
  try {
    const raw = await readFile(safeFile(name), "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(name: StoreFile, value: unknown) {
  await mkdir(dataDir(), { recursive: true });
  await writeFile(safeFile(name), JSON.stringify(value, null, 2), "utf8");
}

export type LeadRecord = LeadInput & { id: string; createdAt: string };
export type CollabRecord = CollabInput & { id: string; createdAt: string };
export type OrderRecord = {
  id: string;
  createdAt: string;
  email: string;
  totalCents: number;
  items: Array<{
    slug: string;
    name: string;
    qty: number;
    size?: string;
    color?: string;
    unitCents: number;
  }>;
  status: "recorded" | "paid";
};

export async function addLead(input: LeadInput) {
  const rows = await readJson<LeadRecord[]>("leads.json", []);
  const existing = rows.find((row) => row.email === input.email && row.source === input.source);
  if (existing) {
    return { lead: existing, created: false };
  }
  const lead: LeadRecord = {
    ...input,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };
  rows.push(lead);
  await writeJson("leads.json", rows);
  return { lead, created: true };
}

export async function addCollab(input: CollabInput) {
  const rows = await readJson<CollabRecord[]>("collabs.json", []);
  const row: CollabRecord = {
    ...input,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };
  rows.push(row);
  await writeJson("collabs.json", rows);
  return row;
}

export async function addOrder(input: CheckoutInput) {
  const items = input.items.map((item) => {
    const product = getProduct(item.slug);
    if (!product) {
      throw new Error("unknown_product");
    }
    return {
      slug: product.slug,
      name: product.name,
      qty: item.qty,
      size: item.size,
      color: item.color,
      unitCents: product.priceCents,
    };
  });

  const totalCents = items.reduce((sum, item) => sum + item.unitCents * item.qty, 0);
  const order: OrderRecord = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    email: input.email,
    totalCents,
    items,
    status: "recorded",
  };

  const rows = await readJson<OrderRecord[]>("orders.json", []);
  rows.push(order);
  await writeJson("orders.json", rows);
  return order;
}

export async function counts() {
  const [leads, collabs, orders] = await Promise.all([
    readJson<LeadRecord[]>("leads.json", []),
    readJson<CollabRecord[]>("collabs.json", []),
    readJson<OrderRecord[]>("orders.json", []),
  ]);
  return {
    leads: leads.length,
    collabs: collabs.length,
    orders: orders.length,
  };
}
