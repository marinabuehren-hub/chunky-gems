import { MetadataRoute } from "next";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://www.chunkygems.example";
  const pages = ["", "/shop", "/ueber-uns", "/individuelle-anfertigungen", "/kontakt", "/blog", "/warenkorb", "/checkout"];
  return [
    ...pages.map((path) => ({ url: `${base}${path}`, lastModified: new Date() })),
    ...products.map((product) => ({ url: `${base}/produkt/${product.slug}`, lastModified: new Date() }))
  ];
}
