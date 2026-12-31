import { defineHandler } from "void";
import { db, eq, and } from "void/db";
import { follows } from "@schema";
import { requireAuth } from "../../../../../middleware/auth";

export const POST = defineHandler(requireAuth, async (c) => {
  const auth = c.get("auth");
  const userId = auth.userId!;
  const targetId = c.req.param("id");

  await db
    .delete(follows)
    .where(and(eq(follows.followerId, userId), eq(follows.followingId, targetId)))
    .run();

  return c.json({ following: false });
});
