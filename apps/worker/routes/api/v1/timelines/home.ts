import { defineHandler } from "void";
import { db, desc } from "void/db";
import { posts } from "@schema";
import { requireAuth } from "../../../../middleware/auth";

export const GET = defineHandler(requireAuth, async () => {
  const result = await db.select().from(posts).orderBy(desc(posts.createdAt)).limit(40).all();
  return result;
});
