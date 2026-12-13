import { redirect } from "react-router";

import { InsightForm } from "~/components/admin/InsightForm";
import { requireAdmin } from "~/lib/auth.server";
import { prisma } from "~/lib/db.server";
import { sanitizeInsightHtml } from "~/lib/sanitize.server";
import { slugify } from "~/lib/utils";

import type { Route } from "./+types/admin.insights.new";

export async function action({ request }: Route.ActionArgs) {
  const user = await requireAdmin(request);
  const formData = await request.formData();
  const titleEn = String(formData.get("titleEn") ?? "").trim();
  const titleAr = String(formData.get("titleAr") ?? "").trim();
  const excerptEn = String(formData.get("excerptEn") ?? "").trim();
  const excerptAr = String(formData.get("excerptAr") ?? "").trim();
  const contentEn = String(formData.get("contentEn") ?? "").trim();
  const contentAr = String(formData.get("contentAr") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const published = formData.get("published") === "on";

  if (!titleEn || !contentEn) {
    return { error: "English title and content are required." };
  }

  const slug = slugify(slugInput || titleEn);
  const post = await prisma.insightPost.create({
    data: {
      slug,
      titleEn,
      titleAr: titleAr || null,
      excerptEn: excerptEn || null,
      excerptAr: excerptAr || null,
      contentEn: sanitizeInsightHtml(contentEn),
      contentAr: contentAr ? sanitizeInsightHtml(contentAr) : null,
      published,
      publishedAt: published ? new Date() : null,
      authorId: user.id,
    },
  });

  throw redirect(`/admin/insights/${post.id}/edit`);
}

export default function NewInsight({ actionData }: Route.ComponentProps) {
  return (
    <div>
      <h1 className="font-sans font-semibold text-4xl">New insight</h1>
      <InsightForm error={actionData?.error} />
    </div>
  );
}
