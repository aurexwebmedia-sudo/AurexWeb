import { data } from "react-router";
import { z } from "zod";

import { isDatabaseConfigured, prisma } from "~/lib/db.server";
import { sendContactEmail } from "~/lib/email.server";
import { ui } from "~/lib/i18n/ui";
import { isLocale, t } from "~/lib/i18n/types";
import {
  checkLeadRateLimit,
  isSilentBotLead,
  recordSuccessfulLeadAttempt,
} from "~/lib/lead-bot-guard.server";

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  organisation: z.string().optional(),
  message: z.string().min(10),
  locale: z.string().optional(),
  source: z.string().optional(),
});

export async function saveContactLead(formData: FormData, request: Request) {
  const raw = Object.fromEntries(formData);
  const localeParam = String(raw.locale ?? "");
  const locale = isLocale(localeParam) ? localeParam : "en";
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key !== "string" || errors[key]) continue;
      if (key === "name") errors[key] = t(ui.contact.nameError, locale);
      else if (key === "email") errors[key] = t(ui.contact.emailError, locale);
      else if (key === "message") errors[key] = t(ui.contact.messageError, locale);
      else errors[key] = issue.message;
    }
    return data({ errors }, { status: 400 });
  }

  // After validation: soft bots look successful; hard rate limit returns error.
  if (
    isSilentBotLead({
      formData,
      message: parsed.data.message,
    })
  ) {
    return data({ success: true });
  }

  if (checkLeadRateLimit(request)) {
    return data(
      { errors: { form: t(ui.contact.rateLimited, locale) } },
      { status: 429 },
    );
  }

  const d = parsed.data;

  if (!isDatabaseConfigured()) {
    await sendContactEmail(d).catch((error) => {
      console.error("[leads] contact email failed:", error);
    });
    recordSuccessfulLeadAttempt(request);
    return data({ success: true });
  }

  try {
    await prisma.lead.create({
      data: {
        name: d.name,
        email: d.email,
        organisation: d.organisation,
        message: d.message,
        locale: d.locale,
        source: d.source ?? "contact-form",
      },
    });

    await sendContactEmail(d).catch((error) => {
      console.error("[leads] contact email failed:", error);
    });

    recordSuccessfulLeadAttempt(request);
    return data({ success: true });
  } catch {
    return data(
      {
        errors: {
          form: t(ui.contact.submitFailed, locale),
        },
      },
      { status: 500 },
    );
  }
}
