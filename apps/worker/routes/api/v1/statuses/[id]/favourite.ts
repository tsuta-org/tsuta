import { defineHandler } from "void";
import { db, eq, and } from "void/db";
import { likes } from "@schema";
import { requireAuth } from "../../../../../middleware/auth";

export const POST = defineHandler(requireAuth, async (c) => {
  const auth = c.get("auth");
  const userId = auth.userId!;
  const postId = c.req.param("id");

  const existing = await db
    .select()
    .from(likes)
    .where(and(eq(likes.userId, userId), eq(likes.postId, postId)))
    .get();

  if (!existing) {
    const id = crypto.randomUUID();
    await db.insert(likes).values({ id, userId, postId }).run();
  }

  return c.json({ favourited: true });
});
