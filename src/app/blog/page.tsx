export const metadata = { title: "Blog" };

const posts = [
  ["Schmuckpflege: So bleibt Vergoldung lange schön", "Pflegehinweise für Alltag, Lagerung und Reinigung."],
  ["Vom Entwurf zum Lieblingsstück", "Ein Blick hinter die Kulissen des Herstellungsprozesses."],
  ["Neue Kollektion: Moonlit", "Zarte Formen, helle Oberflächen und ruhige Details."]
];

export default function BlogPage() {
  return (
    <main className="section">
      <div className="container">
        <p className="eyebrow">Journal</p>
        <h1>Pflege, Prozesse und Geschichten</h1>
        <div className="grid">{posts.map(([title, text]) => <article className="card" key={title}><div className="card-body"><h3>{title}</h3><p>{text}</p><a className="btn secondary" href="#">Lesen</a></div></article>)}</div>
      </div>
    </main>
  );
}
