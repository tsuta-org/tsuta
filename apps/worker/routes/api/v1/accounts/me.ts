import { defineHandler } from "void";
import { requireAuth } from "../../../../middleware/auth";
import { successResponse } from "@tsuta/core";

export const GET = defineHandler(requireAuth, async (c) => {
  const auth = c.get("auth");
  return c.json(successResponse({ userId: auth.userId }));
});
