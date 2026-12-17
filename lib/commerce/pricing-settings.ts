import { promises as fs } from "fs";
import path from "path";
import {
  defaultPricingSettings,
  type PricingSettings,
} from "@/data/pricing";
import { normalizeInternationalMultiplier } from "@/lib/commerce/merchandise-pricing";

const DATA_DIR = path.join(process.cwd(), ".data");
const SETTINGS_PATH = path.join(DATA_DIR, "pricing-settings.json");

async function ensureSettings(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(SETTINGS_PATH);
  } catch {
    await fs.writeFile(
      SETTINGS_PATH,
      JSON.stringify(defaultPricingSettings(), null, 2),
      "utf8",
    );
  }
}

export async function readPricingSettings(): Promise<PricingSettings> {
  await ensureSettings();
  try {
    const raw = await fs.readFile(SETTINGS_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<PricingSettings>;
    return {
      internationalMultiplier: normalizeInternationalMultiplier(
        parsed.internationalMultiplier,
      ),
      updatedAt:
        typeof parsed.updatedAt === "string"
          ? parsed.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    return defaultPricingSettings();
  }
}

export async function writePricingSettings(
  next: Pick<PricingSettings, "internationalMultiplier">,
): Promise<PricingSettings> {
  const settings: PricingSettings = {
    internationalMultiplier: normalizeInternationalMultiplier(
      next.internationalMultiplier,
    ),
    updatedAt: new Date().toISOString(),
  };
  await ensureSettings();
  const tmp = `${SETTINGS_PATH}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(settings, null, 2), "utf8");
  await fs.rename(tmp, SETTINGS_PATH);
  return settings;
}
