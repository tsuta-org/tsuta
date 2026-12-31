import { defineHandler } from "void";
import { db, eq, and } from "void/db";
import { follows } from "@schema";
import { requireAuth } from "../../../../../middleware/auth";

export const POST = defineHandler(requireAuth, async (c) => {
  const auth = c.get("auth");
  const userId = auth.userId!;
  const targetId = c.req.param("id");

  if (userId === targetId) {
    return c.json(
      { success: false, error: { code: "BAD_REQUEST", message: "cannot follow yourself" } },
      400,
    );
  }

  const existing = await db
    .select()
    .from(follows)
    .where(and(eq(follows.followerId, userId), eq(follows.followingId, targetId)))
    .get();

  if (existing) {
    return c.json({ following: true });
  }

  const id = crypto.randomUUID();
  await db.insert(follows).values({ id, followerId: userId, followingId: targetId }).run();
  return c.json({ following: true });
});
