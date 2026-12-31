import { defineHandler } from "void";
import { db, desc } from "void/db";
import { posts } from "@schema";

export const GET = defineHandler(async () => {
  const result = await db.select().from(posts).orderBy(desc(posts.createdAt)).limit(40).all();
  return result;
});
