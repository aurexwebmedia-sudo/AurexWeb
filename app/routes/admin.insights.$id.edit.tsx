import { Form, redirect } from "react-router";

import { InsightForm } from "~/components/admin/InsightForm";
import { requireAdmin } from "~/lib/auth.server";
import { prisma } from "~/lib/db.server";
import { sanitizeInsightHtml } from "~/lib/sanitize.server";
import { slugify } from "~/lib/utils";

import type { Route } from "./+types/admin.insights.$id.edit";

export async function loader({ params, request }: Route.LoaderArgs) {
  await requireAdmin(request);
  const post = await prisma.insightPost.findUnique({
    where: { id: params.id },
  });
  if (!post) throw new Response("Not Found", { status: 404 });
  return { post };
}

export async function action({ request, params }: Route.ActionArgs) {
  await requireAdmin(request);
  const formData = await request.formData();
  const intent = String(formData.get("intent") ?? "save");

  if (intent === "delete") {
    await prisma.insightPost.delete({ where: { id: params.id } });
    throw redirect("/admin/insights");
  }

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

  const existing = await prisma.insightPost.findUnique({
    where: { id: params.id },
  });
  if (!existing) throw new Response("Not Found", { status: 404 });

  await prisma.insightPost.update({
    where: { id: params.id },
    data: {
      slug: slugify(slugInput || titleEn),
      titleEn,
      titleAr: titleAr || null,
      excerptEn: excerptEn || null,
      excerptAr: excerptAr || null,
      contentEn: sanitizeInsightHtml(contentEn),
      contentAr: contentAr ? sanitizeInsightHtml(contentAr) : null,
      published,
      publishedAt: published ? (existing.publishedAt ?? new Date()) : null,
    },
  });

  return { saved: true };
}

export default function EditInsight({
  loaderData,
  actionData,
}: Route.ComponentProps) {
  const { post } = loaderData;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-sans font-semibold text-4xl">Edit insight</h1>
        <Form method="post">
          <input type="hidden" name="intent" value="delete" />
          <button
            type="submit"
            className="text-sm text-destructive hover:underline"
            onClick={(event) => {
              if (!confirm("Delete this insight?")) event.preventDefault();
            }}
          >
            Delete
          </button>
        </Form>
      </div>
      {actionData && "saved" in actionData ? (
        <p className="mt-4 text-sm text-emerald-700">Saved.</p>
      ) : null}
      <InsightForm
        error={
          actionData && "error" in actionData ? actionData.error : undefined
        }
        defaults={post}
      />
    </div>
  );
}
