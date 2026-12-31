import { defineHandler } from "void";
import { db, eq, and } from "void/db";
import { blocks } from "@schema";
import { requireAuth } from "../../../../../middleware/auth";

export const POST = defineHandler(requireAuth, async (c) => {
  const auth = c.get("auth");
  const userId = auth.userId!;
  const targetId = c.req.param("id");

  const existing = await db
    .select()
    .from(blocks)
    .where(and(eq(blocks.blockerId, userId), eq(blocks.blockedId, targetId)))
    .get();

  if (!existing) {
    const id = crypto.randomUUID();
    await db.insert(blocks).values({ id, blockerId: userId, blockedId: targetId }).run();
  }

  return c.json({ blocking: true });
});
