export const metadata = { title: "Warenkorb" };

export default function CartPage() {
  return (
    <main className="section">
      <div className="container">
        <p className="eyebrow">Warenkorb</p>
        <h1>Deine Auswahl</h1>
        <div className="notice">
          <p>Der Warenkorb ist für lokale Speicherung vorbereitet. Im CMS-Betrieb werden Produktvarianten, Versandkosten und Steuern serverseitig validiert.</p>
          <a className="btn gold" href="/checkout">Zur Kasse</a>
        </div>
      </div>
    </main>
  );
}
