import { isDatabaseConfigured, prisma } from "~/lib/db.server";
import type { Locale } from "~/lib/i18n/types";
import { sanitizeInsightHtml } from "~/lib/sanitize.server";

export type InsightListItem = {
  slug: string;
  title: string;
  excerpt: string | null;
  publishedAt: Date | null;
};

export async function getPublishedInsights(
  locale: Locale,
  take = 12,
): Promise<InsightListItem[]> {
  if (!isDatabaseConfigured()) return [];

  try {
    const posts = await prisma.insightPost.findMany({
      where: { published: true },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take,
    });

    return posts.map((post) => ({
      slug: post.slug,
      title:
        locale === "ar" && post.titleAr?.trim()
          ? post.titleAr
          : post.titleEn,
      excerpt:
        locale === "ar" && post.excerptAr?.trim()
          ? post.excerptAr
          : post.excerptEn,
      publishedAt: post.publishedAt,
    }));
  } catch {
    return [];
  }
}

export async function getInsightBySlug(slug: string, locale: Locale) {
  if (!isDatabaseConfigured()) return null;

  try {
    const post = await prisma.insightPost.findFirst({
      where: { slug, published: true },
    });
    if (!post) return null;

    return {
      slug: post.slug,
      title:
        locale === "ar" && post.titleAr?.trim()
          ? post.titleAr
          : post.titleEn,
      excerpt:
        locale === "ar" && post.excerptAr?.trim()
          ? post.excerptAr
          : post.excerptEn,
      content: sanitizeInsightHtml(
        locale === "ar" && post.contentAr?.trim()
          ? post.contentAr
          : post.contentEn,
      ),
      publishedAt: post.publishedAt,
      metaTitle: post.metaTitle,
      metaDescription: post.metaDescription,
    };
  } catch {
    return null;
  }
}
