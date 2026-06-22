import type { CollectionConfig } from "payload";
import { canEditContent } from "./access";

export const Products: CollectionConfig = {
  slug: "products",
  admin: { useAsTitle: "name", defaultColumns: ["name", "price", "stock", "status"] },
  access: { create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "status", type: "select", defaultValue: "draft", options: ["draft", "published"] },
    { name: "category", type: "relationship", relationTo: "categories", required: true },
    { name: "images", type: "upload", relationTo: "media", hasMany: true, required: true },
    { name: "description", type: "richText", required: true },
    { name: "material", type: "text", required: true },
    { name: "color", type: "text" },
    { name: "collection", type: "text" },
    { name: "sizes", type: "textarea" },
    { name: "care", type: "textarea" },
    { name: "deliveryTime", type: "text", defaultValue: "2-4 Werktage" },
    { name: "price", type: "number", required: true, min: 0 },
    { name: "stock", type: "number", required: true, min: 0 },
    { name: "stripePriceId", type: "text" },
    { name: "isBestseller", type: "checkbox" },
    { name: "isNew", type: "checkbox" },
    { name: "seoTitle", type: "text" },
    { name: "seoDescription", type: "textarea" }
  ]
};
