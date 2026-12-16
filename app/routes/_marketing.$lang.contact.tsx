import { Form, useNavigation } from "react-router";

import { Reveal } from "~/components/animations/Reveal";
import { FaqSection } from "~/components/home/FaqSection";
import { LeadBotFields } from "~/components/leads/LeadBotFields";
import { Button } from "~/components/ui/button";
import { ui } from "~/lib/i18n/ui";
import { isLocale, t } from "~/lib/i18n/types";
import { saveContactLead } from "~/lib/leads.server";
import { pageMeta } from "~/lib/seo";

import type { Route } from "./+types/_marketing.$lang.contact";

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.lang) ? params.lang : "en";
  return pageMeta({
    locale,
    title: t(ui.contact.title, locale),
    description: t(ui.contact.intro, locale),
    path: "contact",
  });
}

export function loader({ params }: Route.LoaderArgs) {
  if (!isLocale(params.lang)) throw new Response("Not Found", { status: 404 });
  return { locale: params.lang };
}

export async function action({ request, params }: Route.ActionArgs) {
  if (!isLocale(params.lang)) throw new Response("Not Found", { status: 404 });
  const formData = await request.formData();
  formData.set("locale", params.lang);
  formData.set("source", "contact-form");
  return saveContactLead(formData, request);
}

export default function ContactPage({
  loaderData,
  actionData,
}: Route.ComponentProps) {
  const { locale } = loaderData;
  const navigation = useNavigation();
  const submitting = navigation.state === "submitting";
  const success = actionData && "success" in actionData && actionData.success;
  const errors: Record<string, string> | undefined =
    actionData && "errors" in actionData
      ? (actionData.errors as Record<string, string>)
      : undefined;

  return (
    <div className="pt-[var(--site-header-height)]">
      <section className="mx-auto grid max-w-7xl gap-16 px-5 py-20 md:grid-cols-[1fr_1.1fr] md:px-8 md:py-28">
        <Reveal>
          <p className="text-[0.7rem] tracking-[0.32em] text-foreground/45 uppercase">
            {t(ui.contact.title, locale)}
          </p>
          <h1 className="mt-5 font-display text-4xl text-foreground md:text-6xl">
            {t(ui.contact.title, locale)}
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/65">
            {t(ui.contact.intro, locale)}
          </p>
        </Reveal>

        <Reveal delayMs={80}>
          {success ? (
            <div className="rounded-sm border border-gold/40 bg-card p-8">
              <p className="font-sans font-semibold text-2xl text-foreground">
                {t(ui.contact.success, locale)}
              </p>
            </div>
          ) : (
            <Form method="post" className="space-y-5">
              <LeadBotFields />
              <Field
                label={t(ui.contact.name, locale)}
                name="name"
                required
                error={errors?.name}
              />
              <Field
                label={t(ui.contact.email, locale)}
                name="email"
                type="email"
                required
                error={errors?.email}
              />
              <Field
                label={t(ui.contact.organisation, locale)}
                name="organisation"
                error={errors?.organisation}
              />
              <label className="block">
                <span className="text-xs tracking-[0.18em] text-foreground/55 uppercase">
                  {t(ui.contact.message, locale)}
                </span>
                <textarea
                  name="message"
                  required
                  rows={6}
                  className="mt-2 w-full rounded-sm border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-gold"
                />
                {errors?.message ? (
                  <span className="mt-1 block text-xs text-destructive">
                    {errors.message}
                  </span>
                ) : null}
              </label>
              {errors?.form ? (
                <p className="text-sm text-destructive">{errors.form}</p>
              ) : null}
              <Button type="submit" disabled={submitting} variant="default" size="lg">
                {t(ui.cta.sendMessage, locale)}
              </Button>
            </Form>
          )}
        </Reveal>
      </section>

      <FaqSection locale={locale} />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs tracking-[0.18em] text-foreground/55 uppercase">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-sm border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-gold"
      />
      {error ? (
        <span className="mt-1 block text-xs text-destructive">{error}</span>
      ) : null}
    </label>
  );
}
