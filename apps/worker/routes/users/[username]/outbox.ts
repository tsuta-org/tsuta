import { defineHandler } from "void";

export const GET = defineHandler(async (c) => {
  return c.json(
    {
      "@context": "https://www.w3.org/ns/activitystreams",
      id: `https://tsuta.local/users/${c.req.param("username")}/outbox`,
      type: "OrderedCollection",
      totalItems: 0,
      orderedItems: [],
    },
    200,
    {
      "Content-Type": "application/activity+json",
    },
  );
});
