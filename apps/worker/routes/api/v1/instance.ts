import { defineHandler } from "void";

export const GET = defineHandler(async (c) => {
  return c.json({
    uri: "tsuta.local",
    title: "Tsuta",
    description: "A lightweight federated social network",
    version: "0.0.0",
    urls: {},
    stats: { user_count: 0, status_count: 0, domain_count: 0 },
    thumbnail: null,
    languages: ["en"],
    registrations: true,
    approval_required: false,
    invites_enabled: false,
    configuration: {
      statuses: { max_characters: 500, max_media_attachments: 4 },
      media_attachments: {
        supported_mime_types: ["image/jpeg", "image/png", "image/gif"],
        image_size_limit: 10485760,
      },
    },
  });
});
