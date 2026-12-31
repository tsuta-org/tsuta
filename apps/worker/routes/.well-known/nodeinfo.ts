import { defineHandler } from "void";

export const GET = defineHandler(async () => {
  return c.json({
    links: [
      {
        rel: "http://nodeinfo.diaspora.software/ns/schema/2.0",
        href: "https://tsuta.local/nodeinfo/2.0",
      },
    ],
  });
});
