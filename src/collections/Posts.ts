import type { CollectionConfig } from "payload";
import { canEditContent } from "./access";

export const Posts: CollectionConfig = {
  slug: "posts",
  admin: { useAsTitle: "title" },
  access: { create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "excerpt", type: "textarea", required: true },
    { name: "heroImage", type: "upload", relationTo: "media" },
    { name: "content", type: "richText", required: true },
    { name: "publishedAt", type: "date" },
    { name: "seoTitle", type: "text" },
    { name: "seoDescription", type: "textarea" }
  ]
};
