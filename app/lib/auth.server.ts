import bcrypt from "bcryptjs";

import { DatabaseError, prisma } from "~/lib/db.server";
import {
  createUserSession,
  getUserId,
  logout,
  requireUserId,
} from "~/lib/session.server";

export { createUserSession, getUserId, logout, requireUserId };

export async function verifyLogin(email: string, password: string) {
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user?.passwordHash) return null;
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return null;
    return user;
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "DATABASE_URL is not configured"
    ) {
      throw new DatabaseError("DATABASE_NOT_CONFIGURED");
    }
    throw new DatabaseError("DATABASE_UNAVAILABLE");
  }
}

export async function requireAdmin(request: Request) {
  const userId = await requireUserId(request);
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Response("Unauthorized", { status: 401 });
  return user;
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}
