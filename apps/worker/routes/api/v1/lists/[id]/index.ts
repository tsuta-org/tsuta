import { defineHandler } from "void";
import { requireAuth } from "../../../../../middleware/auth";

export const GET = defineHandler(requireAuth, async (c) => {
  return c.json({ id: c.req.param("id"), title: "List" });
});

export const PUT = defineHandler(requireAuth, async (c) => {
  return c.json({ id: c.req.param("id"), title: "Updated List" });
});

export const DELETE = defineHandler(requireAuth, async () => {
  return c.json({});
});
