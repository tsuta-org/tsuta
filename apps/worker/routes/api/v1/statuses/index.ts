import { defineHandler } from "void";
import { db, desc, eq } from "void/db";
import { posts } from "@schema";
import { requireAuth } from "../../../../middleware/auth";

export const GET = defineHandler(async () => {
  const result = await db.select().from(posts).orderBy(desc(posts.createdAt)).limit(20).all();
  return result;
});

export const POST = defineHandler(requireAuth, async (c) => {
  const auth = c.get("auth");
  const body = await c.req.json().catch(() => ({}));
  const { status } = body as { status?: string };

  if (!status || status.trim() === "") {
    return c.json(
      { success: false, error: { code: "BAD_REQUEST", message: "status required" } },
      400,
    );
  }

  const id = crypto.randomUUID();
  await db.insert(posts).values({ id, authorId: auth.userId, content: status }).run();

  const post = await db.select().from(posts).where(eq(posts.id, id)).get();
  return c.json(post, 201);
});
