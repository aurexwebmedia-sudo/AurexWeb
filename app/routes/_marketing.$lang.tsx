import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router";

import { Footer } from "~/components/layout/Footer";
import { Header } from "~/components/layout/Header";
import { isLocale } from "~/lib/i18n/types";

import type { Route } from "./+types/_marketing.$lang";

export function loader({ params }: Route.LoaderArgs) {
  if (!isLocale(params.lang)) {
    throw new Response("Not Found", { status: 404 });
  }
  return { locale: params.lang };
}

export default function LocaleLayout({ loaderData }: Route.ComponentProps) {
  const { locale } = loaderData;
  const mainRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    mainRef.current?.focus({ preventScroll: true });
  }, [location.pathname]);

  return (
    <div className="flex min-h-dvh flex-col" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <Header locale={locale} />
      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1 outline-none"
      >
        <Outlet />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
