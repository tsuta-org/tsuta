import { defineHandler } from "void";
import { db, eq, and } from "void/db";
import { blocks } from "@schema";
import { requireAuth } from "../../../../../middleware/auth";

export const POST = defineHandler(requireAuth, async (c) => {
  const auth = c.get("auth");
  const userId = auth.userId!;
  const targetId = c.req.param("id");

  await db
    .delete(blocks)
    .where(and(eq(blocks.blockerId, userId), eq(blocks.blockedId, targetId)))
    .run();

  return c.json({ blocking: false });
});
