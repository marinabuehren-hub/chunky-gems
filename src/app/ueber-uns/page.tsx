import Image from "next/image";
import { brand } from "@/lib/content";

export const metadata = { title: "Über uns" };

export default function AboutPage() {
  return (
    <main>
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Über uns</p>
            <h1>Schmuck aus einer kleinen Werkstatt, nicht aus anonymer Serienfertigung.</h1>
            <p>{brand.founder} gründete {brand.name} aus dem Wunsch heraus, Schmuckstücke zu schaffen, die schwerer wiegen als Trends: Erinnerungen, Gesten, kleine Rituale.</p>
            <p>Die Preisgestaltung folgt dem sichtbaren Aufwand: Entwurf, Materialauswahl, Handarbeit, Politur, Verpackung und persönliche Beratung.</p>
          </div>
          <Image className="card" src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=85" alt="Schmuckwerkstatt mit Werkzeugen" width={900} height={720} />
        </div>
      </section>
      <section className="section soft">
        <div className="container grid">
          {["Bewusste Materialien", "Kleine Serien", "Faire Handarbeit", "Reparatur statt Wegwerfen"].map((item) => (
            <div className="notice" key={item}><h3>{item}</h3><p>Ein Kernwert, der Einkauf, Fertigung und Service im Alltag prägt.</p></div>
          ))}
        </div>
      </section>
    </main>
  );
}
