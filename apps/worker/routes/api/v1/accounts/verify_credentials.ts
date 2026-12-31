import { defineHandler } from "void";
import { requireAuth } from "../../../../middleware/auth";

export const GET = defineHandler(requireAuth, async (c) => {
  const auth = c.get("auth");
  return c.json({ id: auth.userId, username: "user" });
});
