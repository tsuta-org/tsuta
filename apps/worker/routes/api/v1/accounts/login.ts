import { defineHandler } from "void";
import { db, eq } from "void/db";
import { users } from "@schema";
import { successResponse } from "@tsuta/core";
import { setCookie } from "hono/cookie";
import { sessions } from "../../../../middleware/auth";

export const POST = defineHandler(async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const { username } = body as { username?: string };

  if (!username) {
    return c.json(
      { success: false, error: { code: "BAD_REQUEST", message: "username required" } },
      400,
    );
  }

  const user = await db.select().from(users).where(eq(users.username, username)).get();
  if (!user) {
    return c.json(
      { success: false, error: { code: "BAD_REQUEST", message: "user not found" } },
      400,
    );
  }

  const token = crypto.randomUUID();
  sessions.set(token, { userId: user.id, username });
  setCookie(c, "token", token, {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return c.json(successResponse({ token, user }));
});
