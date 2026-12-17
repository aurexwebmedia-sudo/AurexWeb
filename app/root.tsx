import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";

import { isLocale } from "~/lib/i18n/types";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  {
    rel: "preload",
    href: "/fonts/TrajanPro3-Regular.woff2",
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const maybeLang = pathname.split("/")[1];
  const lang = isLocale(maybeLang) ? maybeLang : "en";
  const dir = lang === "ar" ? "rtl" : "ltr";
  const isAdmin = pathname.startsWith("/admin");

  return (
    <html lang={lang} dir={dir} className={isAdmin ? undefined : "dark"}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content={isAdmin ? "#f9f7f2" : "#0a0a0a"} />
        <Meta />
        <Links />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:rounded-sm focus:bg-gold focus:px-4 focus:py-2 focus:text-surface-dark focus:outline-none"
        >
          {lang === "ar" ? "تخطي إلى المحتوى" : "Skip to content"}
        </a>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Something went wrong";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="mx-auto max-w-3xl px-5 py-24">
      <h1 className="font-display text-5xl text-foreground">{message}</h1>
      <p className="mt-4 text-foreground/65">{details}</p>
      {stack ? (
        <pre className="mt-6 overflow-x-auto rounded-sm bg-muted p-4 text-sm">
          <code>{stack}</code>
        </pre>
      ) : null}
    </main>
  );
}
