import { Form } from "react-router";

import { isDatabaseConfigured, prisma } from "~/lib/db.server";

import type { Route } from "./+types/admin.leads";

export async function loader() {
  if (!isDatabaseConfigured()) return { leads: [] as Awaited<ReturnType<typeof loadLeads>> };
  try {
    return { leads: await loadLeads() };
  } catch {
    return { leads: [] as Awaited<ReturnType<typeof loadLeads>> };
  }
}

async function loadLeads() {
  return prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });
}

const LEAD_STATUSES = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "CONVERTED",
  "CLOSED",
] as const;

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !status) return null;
  if (!LEAD_STATUSES.includes(status as (typeof LEAD_STATUSES)[number])) {
    return { error: "Invalid status" };
  }
  if (!isDatabaseConfigured()) return null;
  await prisma.lead.update({
    where: { id },
    data: { status: status as (typeof LEAD_STATUSES)[number] },
  });
  return null;
}

export default function AdminLeads({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      <h1 className="font-sans font-semibold text-4xl">Leads</h1>
      <div className="mt-8 space-y-4">
        {loaderData.leads.length === 0 ? (
          <p className="text-sm text-ink/55">No leads yet.</p>
        ) : (
          loaderData.leads.map((lead) => (
            <article
              key={lead.id}
              className="rounded-sm border border-border bg-[#faf8f5] p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-medium">{lead.name}</h2>
                  <p className="text-sm text-ink/60">{lead.email}</p>
                  {lead.organisation ? (
                    <p className="text-sm text-ink/50">{lead.organisation}</p>
                  ) : null}
                </div>
                <Form method="post" className="flex items-center gap-2">
                  <input type="hidden" name="id" value={lead.id} />
                  <select
                    name="status"
                    defaultValue={lead.status}
                    className="rounded-sm border border-border bg-white px-2 py-1 text-sm"
                  >
                    {["NEW", "CONTACTED", "QUALIFIED", "CONVERTED", "CLOSED"].map(
                      (status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ),
                    )}
                  </select>
                  <button
                    type="submit"
                    className="rounded-sm border border-border px-3 py-1 text-sm hover:border-ink"
                  >
                    Update
                  </button>
                </Form>
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-ink/70">
                {lead.message}
              </p>
              <p className="mt-3 text-xs text-ink/40">
                {new Date(lead.createdAt).toLocaleString()}
                {lead.locale ? ` · ${lead.locale}` : ""}
              </p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
