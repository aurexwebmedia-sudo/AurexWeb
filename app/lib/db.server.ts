import { AsyncLocalStorage } from "node:async_hooks";

import { PrismaClient } from "@prisma/client";
import { PrismaNeonHTTP } from "@prisma/adapter-neon";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const requestDb = new AsyncLocalStorage<PrismaClient>();

declare global {
  // eslint-disable-next-line no-var
  var __aurex_db__: PrismaClient | undefined;
  // eslint-disable-next-line no-var
  var __aurex_db_url__: string | undefined;
  // eslint-disable-next-line no-var
  var __aurex_db_pool__: pg.Pool | undefined;
}

let requestDatabaseUrl: string | undefined;

export function resolveDatabaseUrl(url = process.env.DATABASE_URL) {
  if (!url) return url;
  if (!url.includes(".neon.tech") || url.includes("-pooler")) return url;
  return url.replace(/(@ep-[^.]+)\./, "$1-pooler.");
}

function readBoundDatabaseUrl(): string | undefined {
  return requestDatabaseUrl?.trim() || process.env.DATABASE_URL?.trim();
}

export function isDatabaseConfigured() {
  return Boolean(readBoundDatabaseUrl());
}

export class DatabaseError extends Error {
  code: "DATABASE_NOT_CONFIGURED" | "DATABASE_UNAVAILABLE";

  constructor(code: DatabaseError["code"]) {
    super(code);
    this.code = code;
  }
}

function isNeonDatabaseUrl(url: string) {
  return url.includes(".neon.tech");
}

function createPgPrismaClient(connectionString: string): PrismaClient {
  const url = resolveDatabaseUrl(connectionString);
  if (!url) throw new Error("DATABASE_URL is not configured");

  if (!global.__aurex_db_pool__ || global.__aurex_db_url__ !== url) {
    global.__aurex_db_pool__ = new pg.Pool({
      connectionString: url,
      ssl: url.includes("sslmode=require")
        ? { rejectUnauthorized: false }
        : undefined,
    });
  }

  return new PrismaClient({ adapter: new PrismaPg(global.__aurex_db_pool__) });
}

function createPrismaClient(connectionString: string): PrismaClient {
  const url = resolveDatabaseUrl(connectionString);
  if (!url) throw new Error("DATABASE_URL is not configured");

  if (isNeonDatabaseUrl(url)) {
    return new PrismaClient({ adapter: new PrismaNeonHTTP(url, {}) });
  }

  return createPgPrismaClient(url);
}

function getOrCreateClient(url: string): PrismaClient {
  if (!global.__aurex_db__ || global.__aurex_db_url__ !== url) {
    global.__aurex_db__ = createPrismaClient(url);
    global.__aurex_db_url__ = url;
  }
  return global.__aurex_db__;
}

function getClient(): PrismaClient {
  const fromRequest = requestDb.getStore();
  if (fromRequest) return fromRequest;

  const url = readBoundDatabaseUrl();
  if (!url) throw new Error("DATABASE_URL is not configured");
  return getOrCreateClient(url);
}

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const client = getClient();
    const value = Reflect.get(client, prop, receiver);
    return typeof value === "function" ? value.bind(client) : value;
  },
});

/** Bind request-scoped URL and reuse a process/isolate singleton Prisma client. */
export async function runWithRequestDb<T>(
  databaseUrl: string | undefined,
  fn: () => Promise<T>,
) {
  const previous = requestDatabaseUrl;
  const url = databaseUrl?.trim() || undefined;
  requestDatabaseUrl = url;

  try {
    if (!url) return await fn();
    const client = getOrCreateClient(url);
    return await requestDb.run(client, fn);
  } finally {
    requestDatabaseUrl = previous;
  }
}
