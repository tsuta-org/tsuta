import { defineHandler } from "void";

export const POST = defineHandler(async (c) => {
  const body = await c.req.json().catch(() => ({}));
  return c.json(
    {
      id: "1",
      name: (body as { client_name?: string }).client_name || "app",
      website: null,
      redirect_uri:
        (body as { redirect_uris?: string; redirect_uri?: string }).redirect_uris ||
        (body as { redirect_uri?: string }).redirect_uri ||
        null,
      client_id: crypto.randomUUID(),
      client_secret: crypto.randomUUID(),
      vapid_key: null,
    },
    200,
  );
});
