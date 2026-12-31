import { defineHandler } from "void";
import { db, eq } from "void/db";
import { users } from "@schema";
import { successResponse } from "@tsuta/core";

export const POST = defineHandler(async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const { username, displayName } = body as { username?: string; displayName?: string };

  if (!username) {
    return c.json(
      { success: false, error: { code: "BAD_REQUEST", message: "username required" } },
      400,
    );
  }

  const existing = await db.select().from(users).where(eq(users.username, username)).get();
  if (existing) {
    return c.json(
      { success: false, error: { code: "BAD_REQUEST", message: "username already taken" } },
      400,
    );
  }

  const count = await db.select().from(users).all();
  const isAdmin = count.length === 0;

  const id = crypto.randomUUID();
  await db
    .insert(users)
    .values({ id, username, displayName: displayName || username, isAdmin })
    .run();

  return c.json(
    successResponse({ id, username, displayName: displayName || username, isAdmin }),
    201,
  );
});
