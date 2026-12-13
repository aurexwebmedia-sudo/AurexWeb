import { Outlet } from "react-router";

import { AdminLayout } from "~/components/admin/AdminLayout";
import { requireAdmin } from "~/lib/auth.server";

import type { Route } from "./+types/admin";

export async function loader({ request }: Route.LoaderArgs) {
  const user = await requireAdmin(request);
  return { email: user.email };
}

export default function AdminShell({ loaderData }: Route.ComponentProps) {
  return (
    <AdminLayout email={loaderData.email}>
      <Outlet />
    </AdminLayout>
  );
}
