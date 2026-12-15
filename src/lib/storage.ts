import fs from "fs/promises";
import path from "path";

const SUPABASE_URL =
  process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_KEY);
}

async function ensureWritableDir(): Promise<string> {
  const localDir = path.join(process.cwd(), "data");
  try {
    await fs.mkdir(localDir, { recursive: true });
    await fs.access(localDir, fs.constants.W_OK);
    return localDir;
  } catch {
    const tmpDir = path.join("/tmp", "rabindra-sah-data");
    await fs.mkdir(tmpDir, { recursive: true });
    return tmpDir;
  }
}

export async function readStore<T>(key: string, defaultValue: T): Promise<T> {
  // 1. Prefer Supabase PostgreSQL REST API when configured
  if (SUPABASE_URL && SUPABASE_KEY) {
    try {
      const base = SUPABASE_URL.replace(/\/+$/, "");
      const res = await fetch(
        `${base}/rest/v1/site_store?key=eq.${encodeURIComponent(key)}&select=value`,
        {
          headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`,
          },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as Array<{ value?: T }>;
        if (Array.isArray(rows) && rows.length > 0 && rows[0]?.value !== undefined) {
          return rows[0].value as T;
        }
      }
    } catch {
      // Fallback if transient error or table not initialized yet
    }
  }

  // 2. Alternative KV/Redis REST in serverless production if configured
  if (KV_URL && KV_TOKEN) {
    try {
      const res = await fetch(`${KV_URL}/get/${encodeURIComponent(key)}`, {
        headers: { Authorization: `Bearer ${KV_TOKEN}` },
        cache: "no-store",
      });
      if (res.ok) {
        const json = (await res.json()) as { result?: string | null };
        if (json.result) {
          return JSON.parse(json.result) as T;
        }
      }
    } catch {
      // Fallback below
    }
  }

  // 3. Local JSON persistence fallback
  const dirsToCheck = [
    path.join(process.cwd(), "data"),
    path.join("/tmp", "rabindra-sah-data"),
  ];
  for (const dir of dirsToCheck) {
    try {
      const filePath = path.join(dir, `${key}.json`);
      const content = await fs.readFile(filePath, "utf-8");
      return JSON.parse(content) as T;
    } catch {
      // Try next
    }
  }

  return defaultValue;
}

export async function writeStore<T>(key: string, value: T): Promise<void> {
  // 1. Supabase PostgreSQL REST upsert
  if (SUPABASE_URL && SUPABASE_KEY) {
    const base = SUPABASE_URL.replace(/\/+$/, "");
    const res = await fetch(`${base}/rest/v1/site_store`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates",
      },
      body: JSON.stringify({
        key,
        value,
        updated_at: new Date().toISOString(),
      }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Supabase store write failed (${res.status}): ${text}`);
    }
    return;
  }

  // 2. Alternative KV/Redis REST
  const serialized = JSON.stringify(value, null, 2);
  if (KV_URL && KV_TOKEN) {
    const res = await fetch(`${KV_URL}/set/${encodeURIComponent(key)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${KV_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(serialized),
    });
    if (!res.ok) {
      throw new Error(`KV store write failed (${res.status})`);
    }
    return;
  }

  // 3. Local filesystem fallback
  const dir = await ensureWritableDir();
  const filePath = path.join(dir, `${key}.json`);
  await fs.writeFile(filePath, serialized, "utf-8");
}

export function getStorageMode(): "supabase" | "kv-rest" | "filesystem" {
  if (SUPABASE_URL && SUPABASE_KEY) return "supabase";
  if (KV_URL && KV_TOKEN) return "kv-rest";
  return "filesystem";
}
