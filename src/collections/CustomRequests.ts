import type { CollectionConfig } from "payload";
import { canSupport, isAdmin } from "./access";

export const CustomRequests: CollectionConfig = {
  slug: "custom-requests",
  admin: { useAsTitle: "name", defaultColumns: ["name", "email", "budget", "status"] },
  access: { read: canSupport, create: () => true, update: canSupport, delete: isAdmin },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "email", type: "email", required: true },
    { name: "phone", type: "text" },
    { name: "description", type: "textarea", required: true },
    { name: "budget", type: "text" },
    { name: "preferredDate", type: "text" },
    { name: "references", type: "upload", relationTo: "media", hasMany: true },
    { name: "status", type: "select", defaultValue: "new", options: ["new", "quoted", "in-production", "completed", "declined"] }
  ]
};
