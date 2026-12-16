import { promises as fs } from "fs";
import path from "path";
import type { BulkDatabase } from "@/types/bulk-order";

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_PATH = path.join(DATA_DIR, "bulk-orders.json");

const emptyDb = (): BulkDatabase => ({
  memberships: {},
  enquiries: [],
  quotations: [],
  notes: [],
  payments: [],
  orders: [],
});

async function ensureDb(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.writeFile(DB_PATH, JSON.stringify(emptyDb(), null, 2), "utf8");
  }
}

export async function readBulkDb(): Promise<BulkDatabase> {
  await ensureDb();
  const raw = await fs.readFile(DB_PATH, "utf8");
  try {
    const parsed = JSON.parse(raw) as BulkDatabase;
    return {
      memberships: parsed.memberships ?? {},
      enquiries: parsed.enquiries ?? [],
      quotations: parsed.quotations ?? [],
      notes: parsed.notes ?? [],
      payments: parsed.payments ?? [],
      orders: parsed.orders ?? [],
    };
  } catch {
    return emptyDb();
  }
}

export async function writeBulkDb(db: BulkDatabase): Promise<void> {
  await ensureDb();
  const tmp = `${DB_PATH}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(tmp, DB_PATH);
}

export async function updateBulkDb<T = void>(
  mutator: (db: BulkDatabase) => T | Promise<T>,
): Promise<T extends void ? BulkDatabase : T> {
  const db = await readBulkDb();
  const result = await mutator(db);
  await writeBulkDb(db);
  return (result === undefined ? db : result) as T extends void ? BulkDatabase : T;
}

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}
