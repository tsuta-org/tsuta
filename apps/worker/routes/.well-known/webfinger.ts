import { defineHandler } from "void";

export const GET = defineHandler(async (c) => {
  const resource = c.req.query("resource");
  if (!resource) {
    return c.json({ error: "resource required" }, 400);
  }
  return c.json({
    subject: resource,
    links: [
      {
        rel: "self",
        type: "application/activity+json",
        href: `https://tsuta.local/users/${resource.split(":").pop()}`,
      },
    ],
  });
});
