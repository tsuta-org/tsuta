import { defineHandler } from "void";
import { db, eq, and } from "void/db";
import { likes } from "@schema";
import { requireAuth } from "../../../../../middleware/auth";

export const POST = defineHandler(requireAuth, async (c) => {
  const auth = c.get("auth");
  const userId = auth.userId!;
  const postId = c.req.param("id");

  await db
    .delete(likes)
    .where(and(eq(likes.userId, userId), eq(likes.postId, postId)))
    .run();

  return c.json({ favourited: false });
});
