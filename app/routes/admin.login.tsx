import { Form, redirect, useNavigation } from "react-router";

import { Button } from "~/components/ui/button";
import {
  createUserSession,
  getUserId,
  verifyLogin,
} from "~/lib/auth.server";
import { DatabaseError } from "~/lib/db.server";

import type { Route } from "./+types/admin.login";

export async function loader({ request }: Route.LoaderArgs) {
  const userId = await getUserId(request);
  if (userId) throw redirect("/admin");
  return null;
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  try {
    const user = await verifyLogin(email, password);
    if (!user) {
      return { error: "Invalid email or password." };
    }
    return createUserSession(user.id, "/admin");
  } catch (error) {
    if (error instanceof DatabaseError) {
      return {
        error:
          error.code === "DATABASE_NOT_CONFIGURED"
            ? "Database is not configured."
            : "Unable to reach the database.",
      };
    }
    throw error;
  }
}

export default function AdminLogin({ actionData }: Route.ComponentProps) {
  const navigation = useNavigation();
  const submitting = navigation.state === "submitting";

  return (
    <div className="flex min-h-dvh items-center justify-center bg-surface-dark px-5">
      <div className="w-full max-w-md rounded-sm border border-white/10 bg-[#121212] p-8 text-stone">
        <p className="text-[0.7rem] tracking-[0.28em] text-gold uppercase">
          Aurex Advisors
        </p>
        <h1 className="mt-3 font-sans font-semibold text-3xl text-stone">Admin sign in</h1>
        <Form method="post" className="mt-8 space-y-4">
          <label className="block">
            <span className="text-xs tracking-[0.16em] text-stone/55 uppercase">
              Email
            </span>
            <input
              name="email"
              type="email"
              required
              className="mt-2 w-full rounded-sm border border-white/15 bg-black/40 px-3 py-2.5 text-sm outline-none focus:border-gold"
            />
          </label>
          <label className="block">
            <span className="text-xs tracking-[0.16em] text-stone/55 uppercase">
              Password
            </span>
            <input
              name="password"
              type="password"
              required
              className="mt-2 w-full rounded-sm border border-white/15 bg-black/40 px-3 py-2.5 text-sm outline-none focus:border-gold"
            />
          </label>
          {actionData?.error ? (
            <p className="text-sm text-red-300">{actionData.error}</p>
          ) : null}
          <Button type="submit" disabled={submitting} variant="darkGold" size="lg">
            Sign in
          </Button>
        </Form>
      </div>
    </div>
  );
}
