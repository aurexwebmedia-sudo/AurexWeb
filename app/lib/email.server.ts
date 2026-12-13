import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export function getLeadNotificationRecipients(): string[] {
  const raw = process.env.LEAD_NOTIFICATION_EMAIL?.trim();
  if (!raw) return [];
  return [
    ...new Set(
      raw
        .split(",")
        .map((email) => email.trim())
        .filter(Boolean),
    ),
  ];
}

export async function sendContactEmail(payload: {
  name: string;
  email: string;
  organisation?: string;
  message: string;
  locale?: string;
}) {
  if (!resend) {
    console.warn("[email] skipped contact notify: RESEND_API_KEY is not set");
    return;
  }

  const to = getLeadNotificationRecipients();
  if (to.length === 0) {
    console.warn("[email] skipped contact notify: LEAD_NOTIFICATION_EMAIL empty");
    return;
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Aurex Advisors <onboarding@resend.dev>";

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: payload.email,
    subject: `New enquiry from ${payload.name}`,
    text: [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Organisation: ${payload.organisation || "—"}`,
      `Locale: ${payload.locale || "—"}`,
      "",
      payload.message,
    ].join("\n"),
  });

  if (error) {
    console.error("[email] contact notify failed:", error.message);
    throw new Error(error.message);
  }
}
