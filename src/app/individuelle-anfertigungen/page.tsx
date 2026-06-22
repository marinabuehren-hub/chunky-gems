export const metadata = { title: "Individuelle Anfertigungen" };

export default function CustomOrderPage() {
  return (
    <main className="section">
      <div className="container">
        <p className="eyebrow">Sonderanfertigungen</p>
        <h1>Ein Schmuckstück nach deiner Vorstellung.</h1>
        <p>Beschreibe Anlass, Stil, Budget und Wunschdatum. Referenzbilder können nach dem ersten Kontakt sicher ausgetauscht oder als URLs ergänzt werden.</p>
        <form className="form" action="/api/custom-order" method="post">
          <input className="field" name="name" placeholder="Name" required />
          <input className="field" name="email" type="email" placeholder="E-Mail" required />
          <input className="field" name="phone" placeholder="Telefon" />
          <textarea className="field" name="description" placeholder="Beschreibung deiner Idee" required />
          <input className="field" name="budget" placeholder="Budgetrahmen" required />
          <input className="field" name="preferredDate" placeholder="Terminwunsch" />
          <button className="btn gold" type="submit">Anfrage senden</button>
        </form>
      </div>
    </main>
  );
}
