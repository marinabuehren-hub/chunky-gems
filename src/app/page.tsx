import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";
import { brand } from "@/lib/content";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">Atelier-Schmuck aus bewusster Handarbeit</p>
          <h1>{brand.claim}</h1>
          <p>Organische Formen, ehrliche Materialien und Schmuckstücke, die nicht nach Masse aussehen, sondern nach Momenten.</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
            <Link className="btn gold" href="/shop">Kollektion entdecken</Link>
            <Link className="btn secondary" href="/individuelle-anfertigungen">Sonderwunsch anfragen</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Markenbotschaft</p>
            <h2>Luxus, der nahbar bleibt.</h2>
            <p>Chunky Gems fertigt Schmuck für Menschen, die Wert auf Persönlichkeit, Herkunft und Handwerk legen. Kleine Serien, sorgfältige Oberflächen und transparente Materialien machen jedes Stück besonders.</p>
          </div>
          <Image className="card" src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=85" alt="Handgefertigter Goldschmuck auf hellem Stoff" width={900} height={720} />
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">Bestseller</p>
          <h2>Oft verliebt, selten verfügbar</h2>
          <div className="grid">{products.filter((p) => p.isBestseller).map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Neuheiten</p>
          <h2>Frisch aus dem Atelier</h2>
          <div className="grid">{products.filter((p) => p.isNew).map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        </div>
      </section>

      <section className="section soft">
        <div className="container split">
          <div>
            <p className="eyebrow">Handwerksprozess</p>
            <h2>Vom ersten Wachsmodell bis zur letzten Politur.</h2>
            <p>Jedes Stück beginnt mit einer Skizze, wird geformt, gegossen, gefeilt und von Hand veredelt. Kleine Unregelmäßigkeiten sind keine Fehler, sondern die Signatur echter Handarbeit.</p>
          </div>
          <div className="notice">
            <h3>Kundenstimmen</h3>
            <p>„Man sieht und spürt sofort, dass dieses Stück nicht anonym produziert wurde. Die Verpackung war wunderschön und die Beratung unglaublich herzlich.“</p>
            <p className="meta">Verifizierter Kauf</p>
          </div>
        </div>
      </section>
    </main>
  );
}
