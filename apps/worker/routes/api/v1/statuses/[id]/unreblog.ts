import { defineHandler } from "void";
import { db, eq, and } from "void/db";
import { reblogs } from "@schema";
import { requireAuth } from "../../../../../middleware/auth";

export const POST = defineHandler(requireAuth, async (c) => {
  const auth = c.get("auth");
  const userId = auth.userId!;
  const postId = c.req.param("id");

  await db
    .delete(reblogs)
    .where(and(eq(reblogs.userId, userId), eq(reblogs.postId, postId)))
    .run();

  return c.json({ reblogged: false });
});
