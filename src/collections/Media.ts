import type { CollectionConfig } from "payload";
import { canEditContent } from "./access";

export const Media: CollectionConfig = {
  slug: "media",
  upload: {
    imageSizes: [
      { name: "card", width: 700, height: 875, crop: "center" },
      { name: "hero", width: 1800, height: 1200, crop: "center" }
    ],
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"]
  },
  access: { create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [{ name: "alt", type: "text", required: true, label: "Alt-Text für SEO und Barrierefreiheit" }]
};
