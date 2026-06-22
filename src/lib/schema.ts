import { brand } from "./content";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: brand.name,
    url: process.env.NEXT_PUBLIC_SITE_URL,
    email: brand.email,
    sameAs: [brand.instagram]
  };
}

export function productSchema(product: { name: string; description: string; price: number; image: string; stock: number }) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "EUR",
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
    }
  };
}
