import { defineHandler } from "void";
import { requireAuth } from "../../../../middleware/auth";
import { storage } from "void/storage";

export const POST = defineHandler(requireAuth, async (c) => {
  const body = await c.req.parseBody();
  const file = body.file;

  if (!file || typeof file === "string") {
    return c.json({ error: "file required" }, 400);
  }

  const arrayBuffer = await file.arrayBuffer();
  const id = crypto.randomUUID();
  const contentType = file.type || "application/octet-stream";

  const key = `media/${id}`;
  await storage.put(key, arrayBuffer, {
    httpMetadata: { contentType },
  });

  const url = new URL(c.req.url);
  return c.json(
    {
      id,
      type: "image",
      url: `${url.origin}/media/${id}`,
      preview_url: `${url.origin}/media/${id}`,
    },
    200,
  );
});
