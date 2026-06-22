import type { CollectionConfig } from "payload";
import { canEditContent } from "./access";

export const Categories: CollectionConfig = {
  slug: "categories",
  admin: { useAsTitle: "name" },
  access: { create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true }
  ]
};
