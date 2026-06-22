import { buildConfig } from "payload";
import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { Users } from "./src/collections/Users";
import { Media } from "./src/collections/Media";
import { Products } from "./src/collections/Products";
import { Categories } from "./src/collections/Categories";
import { Orders } from "./src/collections/Orders";
import { CustomRequests } from "./src/collections/CustomRequests";
import { Posts } from "./src/collections/Posts";

export default buildConfig({
  admin: { user: Users.slug, meta: { titleSuffix: " · Chunky Gems Admin" } },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "development-secret-change-me",
  db: mongooseAdapter({ url: process.env.DATABASE_URI || "mongodb://127.0.0.1:27017/chunkygems" }),
  collections: [Users, Media, Categories, Products, Orders, CustomRequests, Posts],
  typescript: { outputFile: "payload-types.ts" },
  cors: [process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"],
  csrf: [process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"]
});
