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
          <p className="kicker">{t(ui.contact.title, locale)}</p>
          <h1 className="mt-5 font-display text-4xl text-foreground md:text-6xl">
            {t(ui.contact.title, locale)}
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/65">
            {t(ui.contact.intro, locale)}
          </p>
        </Reveal>

        <Reveal delayMs={80}>
          {success ? (
            <div
              className="rounded-sm border border-gold/40 bg-card p-8"
              role="status"
              aria-live="polite"
            >
              <p className="font-display text-2xl uppercase tracking-[0.08em] text-foreground">
                {t(ui.contact.success, locale)}
              </p>
            </div>
          ) : (
            <Form method="post" className="space-y-5" noValidate>
              <LeadBotFields />
              <Field
                label={t(ui.contact.name, locale)}
                name="name"
                autoComplete="name"
                required
                requiredLabel={t(ui.contact.required, locale)}
                error={errors?.name}
              />
              <Field
                label={t(ui.contact.email, locale)}
                name="email"
                type="email"
                autoComplete="email"
                required
                requiredLabel={t(ui.contact.required, locale)}
                error={errors?.email}
              />
              <Field
                label={t(ui.contact.organisation, locale)}
                name="organisation"
                autoComplete="organization"
                optionalLabel={t(ui.contact.optional, locale)}
                error={errors?.organisation}
              />
              <label className="block" htmlFor="contact-message">
                <span className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
                  {t(ui.contact.message, locale)}
                  <span className="ms-2 text-gold">
                    {t(ui.contact.required, locale)}
                  </span>
                </span>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={6}
                  aria-required="true"
                  aria-invalid={errors?.message ? true : undefined}
                  aria-describedby={
                    errors?.message ? "contact-message-error" : undefined
                  }
                  className="mt-2 w-full rounded-sm border border-border bg-card px-4 py-3 text-base text-foreground outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/50"
                />
                {errors?.message ? (
                  <span
                    id="contact-message-error"
                    className="mt-1 block text-xs text-destructive"
                    role="alert"
                  >
                    {errors.message}
                  </span>
                ) : null}
              </label>
              {errors?.form ? (
                <p className="text-sm text-destructive" role="alert">
                  {errors.form}
                </p>
              ) : null}
              <Button type="submit" disabled={submitting} variant="default" size="lg">
                {submitting
                  ? t(ui.cta.sending, locale)
                  : t(ui.cta.sendMessage, locale)}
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
  autoComplete,
  required,
  requiredLabel,
  optionalLabel,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  requiredLabel?: string;
  optionalLabel?: string;
  error?: string;
}) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;

  return (
    <label className="block" htmlFor={id}>
      <span className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
        {label}
        {required && requiredLabel ? (
          <span className="ms-2 text-gold">{requiredLabel}</span>
        ) : null}
        {!required && optionalLabel ? (
          <span className="ms-2 text-muted-foreground">{optionalLabel}</span>
        ) : null}
      </span>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-required={required ? true : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="mt-2 w-full rounded-sm border border-border bg-card px-4 py-3 text-base text-foreground outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/50"
      />
      {error ? (
        <span id={errorId} className="mt-1 block text-xs text-destructive" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
