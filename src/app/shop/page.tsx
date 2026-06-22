import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <main className="section">
      <div className="container">
        <p className="eyebrow">Shop</p>
        <h1>Handgemachte Schmuckstücke</h1>
        <p>Filter und Sortierung sind vorbereitet und werden im CMS-gestützten Betrieb dynamisch aus Produktdaten befüllt.</p>
        <div className="toolbar" aria-label="Produktfilter">
          <select aria-label="Kategorie"><option>Alle Kategorien</option><option>Ringe</option><option>Halsketten</option><option>Ohrringe</option><option>Armbänder</option></select>
          <select aria-label="Material"><option>Alle Materialien</option><option>Silber</option><option>Gold</option><option>Perlen</option></select>
          <select aria-label="Preis"><option>Alle Preise</option><option>Bis 100 EUR</option><option>100-200 EUR</option><option>Ab 200 EUR</option></select>
          <select aria-label="Sortierung"><option>Neueste</option><option>Beliebteste</option><option>Preis aufsteigend</option><option>Preis absteigend</option></select>
        </div>
        <div className="grid">{products.map((product) => <ProductCard key={product.slug} product={product} />)}</div>
      </div>
    </main>
  );
}
