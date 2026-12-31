import { defineHandler } from "void";
import { db, eq } from "void/db";
import { posts } from "@schema";

export const GET = defineHandler(async (c) => {
  const id = c.req.param("id");
  const post = await db.select().from(posts).where(eq(posts.id, id)).get();
  if (!post) {
    return c.json({ error: "not found" }, 404);
  }
  return c.json(post);
});
