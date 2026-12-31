import { defineHandler } from "void";
import { db, eq, and } from "void/db";
import { mutes } from "@schema";
import { requireAuth } from "../../../../../middleware/auth";

export const POST = defineHandler(requireAuth, async (c) => {
  const auth = c.get("auth");
  const userId = auth.userId!;
  const targetId = c.req.param("id");

  const existing = await db
    .select()
    .from(mutes)
    .where(and(eq(mutes.muterId, userId), eq(mutes.mutedId, targetId)))
    .get();

  if (!existing) {
    const id = crypto.randomUUID();
    await db.insert(mutes).values({ id, muterId: userId, mutedId: targetId }).run();
  }

  return c.json({ muting: true });
});
