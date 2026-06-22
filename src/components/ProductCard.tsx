import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { Product, formatPrice } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <Link href={`/produkt/${product.slug}`}>
        <Image className="product-img" src={product.image} alt={product.name} width={700} height={875} />
      </Link>
      <div className="card-body">
        <p className="meta">{product.category} · {product.material}</p>
        <h3><Link href={`/produkt/${product.slug}`}>{product.name}</Link></h3>
        <p>{product.description}</p>
        <p className="price">{formatPrice(product.price)}</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button className="btn gold" type="button"><ShoppingBag size={16} /> In den Warenkorb</button>
          <button className="btn secondary" type="button" aria-label="Zur Wunschliste"><Heart size={16} /></button>
        </div>
      </div>
    </article>
  );
}
