import { faqs, brand } from "@/lib/content";

export const metadata = { title: "Kontakt" };

export default function ContactPage() {
  return (
    <main className="section">
      <div className="container split">
        <div>
          <p className="eyebrow">Kontakt</p>
          <h1>Wir beraten dich persönlich.</h1>
          <p>E-Mail: <a href={`mailto:${brand.email}`}>{brand.email}</a></p>
          <p>Instagram: <a href={brand.instagram}>@chunkygems</a></p>
          <form className="form" action="/api/contact" method="post">
            <input className="field" name="name" placeholder="Name" required />
            <input className="field" name="email" type="email" placeholder="E-Mail" required />
            <textarea className="field" name="message" placeholder="Nachricht" required />
            <button className="btn gold" type="submit">Nachricht senden</button>
          </form>
        </div>
        <div>
          <h2>FAQ</h2>
          {faqs.map(([q, a]) => <div className="notice" style={{ marginBottom: 12 }} key={q}><h3>{q}</h3><p>{a}</p></div>)}
        </div>
      </div>
    </main>
  );
}
