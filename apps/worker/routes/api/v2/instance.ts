import { defineHandler } from "void";

export const GET = defineHandler(async (c) => {
  return c.json({
    domain: "tsuta.local",
    title: "Tsuta",
    version: "0.0.0",
  });
});
