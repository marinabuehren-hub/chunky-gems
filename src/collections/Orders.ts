import type { CollectionConfig } from "payload";
import { canShip, canSupport, isAdmin } from "./access";

export const Orders: CollectionConfig = {
  slug: "orders",
  admin: { useAsTitle: "orderNumber", defaultColumns: ["orderNumber", "status", "total", "createdAt"] },
  access: { read: canSupport, create: isAdmin, update: canShip, delete: isAdmin },
  fields: [
    { name: "orderNumber", type: "text", required: true, unique: true },
    { name: "customerEmail", type: "email", required: true },
    { name: "status", type: "select", required: true, defaultValue: "paid", options: ["pending", "paid", "packed", "shipped", "cancelled", "refunded"] },
    { name: "items", type: "array", fields: [{ name: "product", type: "relationship", relationTo: "products" }, { name: "quantity", type: "number" }, { name: "price", type: "number" }] },
    { name: "total", type: "number", required: true },
    { name: "trackingNumber", type: "text" },
    { name: "invoiceUrl", type: "text" }
  ]
};
