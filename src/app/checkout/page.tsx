export const metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <main className="section">
      <div className="container">
        <p className="eyebrow">Checkout</p>
        <h1>Sicher bezahlen</h1>
        <form className="form" action="/api/checkout" method="post">
          <input className="field" name="email" type="email" placeholder="E-Mail" required />
          <input className="field" name="name" placeholder="Vollständiger Name" required />
          <input className="field" name="address" placeholder="Adresse" required />
          <select className="field" name="paymentProvider"><option>Stripe</option><option>PayPal</option><option>Kreditkarte</option><option>Apple Pay</option><option>Google Pay</option></select>
          <button className="btn gold" type="submit">Bestellung prüfen und bezahlen</button>
        </form>
      </div>
    </main>
  );
}
