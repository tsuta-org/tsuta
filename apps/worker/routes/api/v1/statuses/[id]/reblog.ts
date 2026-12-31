import { defineHandler } from "void";
import { db, eq, and } from "void/db";
import { reblogs } from "@schema";
import { requireAuth } from "../../../../../middleware/auth";

export const POST = defineHandler(requireAuth, async (c) => {
  const auth = c.get("auth");
  const userId = auth.userId!;
  const postId = c.req.param("id");

  const existing = await db
    .select()
    .from(reblogs)
    .where(and(eq(reblogs.userId, userId), eq(reblogs.postId, postId)))
    .get();

  if (!existing) {
    const id = crypto.randomUUID();
    await db.insert(reblogs).values({ id, userId, postId }).run();
  }

  return c.json({ reblogged: true });
});
