const MIN_SUBMIT_MS = 3_000;
const WINDOW_15M_MS = 15 * 60 * 1000;
const WINDOW_1H_MS = 60 * 60 * 1000;
const MAX_ATTEMPTS_15M = 8;
const MAX_ATTEMPTS_1H = 20;

const URL_PATTERN = /https?:\/\/[^\s]+|www\.[^\s]+/gi;
const attemptsByIp = new Map<string, number[]>();

export function getClientIp(request: Request): string | null {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = request.headers.get("x-forwarded-for");
  const firstHop = forwarded?.split(",")[0]?.trim();
  if (firstHop) return firstHop;

  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || null;
}

export function readBotSignals(formData: FormData): {
  website: string;
  startedAt: number | null;
} {
  const website = String(formData.get("website") ?? "").trim();
  const rawStartedAt = String(formData.get("startedAt") ?? "").trim();
  const startedAt = rawStartedAt ? Number(rawStartedAt) : NaN;

  return {
    website,
    startedAt: Number.isFinite(startedAt) ? startedAt : null,
  };
}

function pruneAttempts(ip: string, now: number): number[] {
  const recent = (attemptsByIp.get(ip) ?? []).filter(
    (ts) => now - ts < WINDOW_1H_MS,
  );
  if (recent.length === 0) attemptsByIp.delete(ip);
  else attemptsByIp.set(ip, recent);
  return recent;
}

function isRateLimited(ip: string | null): boolean {
  if (!ip) return false;
  const now = Date.now();
  const recent = pruneAttempts(ip, now);
  const last15m = recent.filter((ts) => now - ts < WINDOW_15M_MS).length;
  return last15m >= MAX_ATTEMPTS_15M || recent.length >= MAX_ATTEMPTS_1H;
}

function recordLeadAttempt(ip: string | null) {
  if (!ip) return;
  const now = Date.now();
  const recent = pruneAttempts(ip, now);
  recent.push(now);
  attemptsByIp.set(ip, recent);
}

export function isJunkMessage(message?: string): boolean {
  const text = message?.trim();
  if (!text) return false;

  const urls = text.match(URL_PATTERN) ?? [];
  const distinctUrls = new Set(
    urls.map((url) => url.toLowerCase().replace(/[),.;:]+$/, "")),
  );
  if (distinctUrls.size >= 3) return true;

  const urlChars = urls.reduce((total, url) => total + url.length, 0);
  if (urlChars / text.length >= 0.5) return true;
  if (/(.)\1{9,}/.test(text)) return true;

  const compact = text.replace(/\s+/g, "");
  if (/(.{3,12})\1{3,}/.test(compact)) return true;

  return false;
}

/** Soft bot checks that should silently succeed (honeypot / timing / junk). */
export function isSilentBotLead({
  formData,
  message,
}: {
  formData: FormData;
  message?: string;
}): boolean {
  const { website, startedAt } = readBotSignals(formData);
  if (website) return true;
  // Allow missing startedAt (no-JS) — only reject suspiciously fast submits.
  if (startedAt != null && Date.now() - startedAt < MIN_SUBMIT_MS) return true;
  if (isJunkMessage(message)) return true;
  return false;
}

export function checkLeadRateLimit(request: Request): boolean {
  return isRateLimited(getClientIp(request));
}

export function recordSuccessfulLeadAttempt(request: Request) {
  recordLeadAttempt(getClientIp(request));
}
