import Image from "next/image";
import { notFound } from "next/navigation";
import { productSchema } from "@/lib/schema";
import { formatPrice, products } from "@/lib/products";

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return {};
  return { title: product.name, description: product.description, openGraph: { images: [product.image] } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <main className="section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema(product)) }} />
      <div className="container split">
        <div>
          <Image className="card product-img" src={product.image} alt={product.name} width={1000} height={1250} priority />
          <p className="meta" style={{ marginTop: 12 }}>Zoomfähige Galerie: weitere Bilder und 360° Medien können im CMS ergänzt werden.</p>
        </div>
        <div>
          <p className="eyebrow">{product.category} · {product.collection}</p>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <p className="price" style={{ fontSize: 24 }}>{formatPrice(product.price)}</p>
          <p className="meta">{product.stock > 0 ? `${product.stock} auf Lager` : "Nicht verfügbar"} · Lieferzeit: {product.delivery}</p>
          <button className="btn gold" type="button">In den Warenkorb</button>
          <div className="notice" style={{ marginTop: 24 }}>
            <h3>Details</h3>
            <p><strong>Material:</strong> {product.material}</p>
            <p><strong>Größen:</strong> {product.sizes}</p>
            <p><strong>Pflege:</strong> {product.care}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
