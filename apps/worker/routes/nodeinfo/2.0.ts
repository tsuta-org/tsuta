import { defineHandler } from "void";

export const GET = defineHandler(async () => {
  return c.json({
    version: "2.0",
    software: {
      name: "tsuta",
      version: "0.0.0",
    },
    protocols: ["activitypub"],
    services: {
      inbound: [],
      outbound: [],
    },
    usage: {
      users: { total: 0 },
      localPosts: 0,
    },
    openRegistrations: true,
  });
});
