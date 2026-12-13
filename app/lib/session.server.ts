import { createCookieSessionStorage, redirect } from "react-router";

function resolveSessionSecret() {
  const secret = process.env.SESSION_SECRET?.trim();
  if (secret) return secret;

  const isProd =
    process.env.NODE_ENV === "production" ||
    process.env.DEPLOY_TARGET === "cloudflare" ||
    process.env.VERCEL === "1";

  if (isProd) {
    throw new Error("SESSION_SECRET must be set in production");
  }

  return "dev-session-secret-aurex";
}

function cookieSecure() {
  if (process.env.NODE_ENV === "production") return true;
  if (process.env.VERCEL === "1") return true;
  const siteUrl = process.env.SITE_URL?.trim() ?? "";
  return siteUrl.startsWith("https://");
}

type SessionStorage = ReturnType<typeof createCookieSessionStorage>;

let sessionStorageSingleton: SessionStorage | undefined;

/** Lazy so marketing routes don't crash at module load when SESSION_SECRET is unset. */
function getSessionStorage(): SessionStorage {
  if (!sessionStorageSingleton) {
    sessionStorageSingleton = createCookieSessionStorage({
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
  }
  return sessionStorageSingleton;
}

export const sessionStorage = new Proxy({} as SessionStorage, {
  get(_target, prop, receiver) {
    const value = Reflect.get(getSessionStorage(), prop, receiver);
    return typeof value === "function"
      ? value.bind(getSessionStorage())
      : value;
  },
});

export async function getSession(request: Request) {
  return getSessionStorage().getSession(request.headers.get("Cookie"));
}

export async function commitSession(
  session: Awaited<ReturnType<typeof getSession>>,
) {
  return getSessionStorage().commitSession(session);
}

export async function destroySession(
  session: Awaited<ReturnType<typeof getSession>>,
) {
  return getSessionStorage().destroySession(session);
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
  const session = await getSessionStorage().getSession();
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
