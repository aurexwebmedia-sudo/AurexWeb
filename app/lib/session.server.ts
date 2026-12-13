import { createCookieSessionStorage, redirect } from "react-router";

function resolveSessionSecret() {
  const secret = process.env.SESSION_SECRET?.trim();
  if (secret) return secret;

  const isProd =
    process.env.NODE_ENV === "production" ||
    process.env.DEPLOY_TARGET === "cloudflare";

  if (isProd) {
    throw new Error("SESSION_SECRET must be set in production");
  }

  return "dev-session-secret-aurex";
}

function cookieSecure() {
  if (process.env.NODE_ENV === "production") return true;
  const siteUrl = process.env.SITE_URL?.trim() ?? "";
  return siteUrl.startsWith("https://");
}

export const sessionStorage = createCookieSessionStorage({
  cookie: {
    name: "__aurex_session",
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secrets: [resolveSessionSecret()],
    secure: cookieSecure(),
    maxAge: 60 * 60 * 24 * 7,
  },
});

export async function getSession(request: Request) {
  return sessionStorage.getSession(request.headers.get("Cookie"));
}

export async function commitSession(
  session: Awaited<ReturnType<typeof getSession>>,
) {
  return sessionStorage.commitSession(session);
}

export async function destroySession(
  session: Awaited<ReturnType<typeof getSession>>,
) {
  return sessionStorage.destroySession(session);
}

export async function getUserId(request: Request) {
  const session = await getSession(request);
  const userId = session.get("userId") as string | undefined;
  return userId ?? null;
}

export async function requireUserId(
  request: Request,
  redirectTo = "/admin/login",
) {
  const userId = await getUserId(request);
  if (!userId) throw redirect(redirectTo);
  return userId;
}

export async function createUserSession(userId: string, redirectTo = "/admin") {
  const session = await sessionStorage.getSession();
  session.set("userId", userId);
  return redirect(redirectTo, {
    headers: { "Set-Cookie": await commitSession(session) },
  });
}

export async function logout(request: Request) {
  const session = await getSession(request);
  return redirect("/admin/login", {
    headers: { "Set-Cookie": await destroySession(session) },
  });
}
