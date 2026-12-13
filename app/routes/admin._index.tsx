import { Link } from "react-router";

import { isDatabaseConfigured, prisma } from "~/lib/db.server";

import type { Route } from "./+types/admin._index";

export async function loader() {
  if (!isDatabaseConfigured()) {
    return { leads: 0, insights: 0, published: 0, db: false };
  }

  try {
    const [leads, insights, published] = await Promise.all([
      prisma.lead.count(),
      prisma.insightPost.count(),
      prisma.insightPost.count({ where: { published: true } }),
    ]);
    return { leads, insights, published, db: true };
  } catch {
    return { leads: 0, insights: 0, published: 0, db: false };
  }
}

export default function AdminHome({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      <h1 className="font-sans font-semibold text-4xl">Overview</h1>
      {!loaderData.db ? (
        <p className="mt-4 text-sm text-ink/60">
          Database is not connected. Set DATABASE_URL and run{" "}
          <code className="rounded bg-muted px-1">npm run db:push</code>.
        </p>
      ) : null}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat label="Leads" value={loaderData.leads} to="/admin/leads" />
        <Stat label="Insights" value={loaderData.insights} to="/admin/insights" />
        <Stat
          label="Published"
          value={loaderData.published}
          to="/admin/insights"
        />
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  to,
}: {
  label: string;
  value: number;
  to: string;
}) {
  return (
    <Link
      to={to}
      className="rounded-sm border border-border bg-[#faf8f5] p-5 transition-colors hover:border-gold/50"
    >
      <p className="text-xs tracking-[0.18em] text-ink/45 uppercase">{label}</p>
      <p className="mt-3 font-sans font-semibold text-4xl">{value}</p>
    </Link>
  );
}
