import { defineHandler } from "void";
import { storage } from "void/storage";

export const GET = defineHandler(async (c) => {
  const id = c.req.param("id");
  const object = await storage.get(`media/${id}`);
  if (!object) {
    return c.json({ error: "not found" }, 404);
  }
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  return new Response(object.body, { headers });
});
