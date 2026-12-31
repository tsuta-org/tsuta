import { defineHandler } from "void";
import { requireAuth } from "../../../../middleware/auth";

export const GET = defineHandler(requireAuth, async (c) => {
  return c.json({});
});
