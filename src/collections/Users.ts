import type { CollectionConfig } from "payload";
import { isAdmin } from "./access";

export const Users: CollectionConfig = {
  slug: "users",
  auth: {
    tokenExpiration: 7200,
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000
  },
  admin: { useAsTitle: "email" },
  access: { create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "support",
      options: [
        { label: "Administrator", value: "administrator" },
        { label: "Content Manager", value: "content-manager" },
        { label: "Versand", value: "shipping" },
        { label: "Support", value: "support" }
      ]
    },
    { name: "twoFactorEnabled", type: "checkbox", label: "2FA aktiviert", admin: { description: "Vor Livegang mit SSO/2FA-Provider erzwingen." } }
  ]
};
