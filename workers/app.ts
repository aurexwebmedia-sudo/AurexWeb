import "./polyfills";

import { createRequestHandler } from "react-router";

const ENV_KEYS = [
  "DATABASE_URL",
  "SESSION_SECRET",
  "SITE_URL",
  "RESEND_API_KEY",
  "RESEND_FROM_EMAIL",
  "LEAD_NOTIFICATION_EMAIL",
  "ADMIN_EMAIL",
  "ADMIN_PASSWORD",
] as const;

type WorkerEnv = Record<(typeof ENV_KEYS)[number], string | undefined>;

function readEnvString(value: unknown): string | undefined {
  if (typeof value === "string" && value.length > 0) return value;
  return undefined;
}

function syncProcessEnv(bindings: WorkerEnv) {
  for (const key of ENV_KEYS) {
    const value = readEnvString(bindings[key]);
    if (value) process.env[key] = value;
  }
}

const requestHandler = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE,
);

export default {
  async fetch(
    request: Request,
    env: WorkerEnv,
    ctx: { waitUntil(promise: Promise<unknown>): void },
  ) {
    syncProcessEnv(env);
    const databaseUrl = readEnvString(env.DATABASE_URL) ?? process.env.DATABASE_URL;
    const { runWithRequestDb } = await import("../app/lib/db.server");
    return runWithRequestDb(databaseUrl, () =>
      requestHandler(request, { cloudflare: { env, ctx } }),
    );
  },
};
