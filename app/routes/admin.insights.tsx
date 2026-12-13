import { Link } from "react-router";

import { isDatabaseConfigured, prisma } from "~/lib/db.server";

import type { Route } from "./+types/admin.insights";

export async function loader() {
  if (!isDatabaseConfigured()) return { posts: [] as Awaited<ReturnType<typeof loadPosts>> };
  try {
    return { posts: await loadPosts() };
  } catch {
    return { posts: [] as Awaited<ReturnType<typeof loadPosts>> };
  }
}

async function loadPosts() {
  return prisma.insightPost.findMany({
    orderBy: { updatedAt: "desc" },
  });
}

export default function AdminInsights({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-sans font-semibold text-4xl">Insights</h1>
        <Link
          to="/admin/insights/new"
          className="rounded-sm border border-ink bg-ink px-4 py-2 text-sm text-stone"
        >
          New insight
        </Link>
      </div>
      <div className="mt-8 space-y-3">
        {loaderData.posts.length === 0 ? (
          <p className="text-sm text-ink/55">No insights yet.</p>
        ) : (
          loaderData.posts.map((post) => (
            <Link
              key={post.id}
              to={`/admin/insights/${post.id}/edit`}
              className="flex items-center justify-between gap-4 rounded-sm border border-border bg-[#faf8f5] px-5 py-4 hover:border-gold/50"
            >
              <div>
                <p className="font-medium">{post.titleEn}</p>
                <p className="text-xs text-ink/45">/{post.slug}</p>
              </div>
              <span
                className={
                  post.published
                    ? "text-xs tracking-wide text-emerald-700 uppercase"
                    : "text-xs tracking-wide text-ink/40 uppercase"
                }
              >
                {post.published ? "Published" : "Draft"}
              </span>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
