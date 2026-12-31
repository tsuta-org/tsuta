import { defineHandler } from "void";
import { requireAuth } from "../../../../middleware/auth";

export const GET = defineHandler(requireAuth, async () => {
  return [];
});

export const POST = defineHandler(requireAuth, async (c) => {
  const body = await c.req.json().catch(() => ({}));
  return c.json(
    {
      id: crypto.randomUUID(),
      title: (body as { title?: string }).title || "New List",
    },
    201,
  );
});
