import { defineHandler } from "void";

export const GET = defineHandler(async (_c) => {
  return c.json({ accounts: [], statuses: [], hashtags: [] });
});
