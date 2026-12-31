import { defineHandler } from "void";
import { requireAuth } from "../../../../../../middleware/auth";

export const POST = defineHandler(requireAuth, async () => {
  return c.json({});
});

export const DELETE = defineHandler(requireAuth, async () => {
  return c.json({});
});
