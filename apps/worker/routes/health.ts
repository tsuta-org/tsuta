import { defineHandler } from "void";

export const GET = defineHandler(async (c) => {
  return c.json({ success: true, data: { status: "healthy" } });
});
