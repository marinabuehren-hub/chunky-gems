export type Product = {
  slug: string;
  name: string;
  category: "Ringe" | "Halsketten" | "Ohrringe" | "Armbänder" | "Sonderkollektionen";
  price: number;
  material: string;
  color: string;
  collection: string;
  stock: number;
  isNew?: boolean;
  isBestseller?: boolean;
  description: string;
  care: string;
  sizes: string;
  delivery: string;
  image: string;
};

export const products: Product[] = [
  {
    slug: "aurora-ring",
    name: "Aurora Ring",
    category: "Ringe",
    price: 189,
    material: "Recyceltes 925 Silber, vergoldet",
    color: "Gold",
    collection: "Atelier Essentials",
    stock: 7,
    isBestseller: true,
    description: "Ein von Hand geformter Statement-Ring mit sanfter, organischer Oberfläche.",
    care: "Mit weichem Tuch reinigen, trocken lagern, Kontakt mit Parfum vermeiden.",
    sizes: "EU 50-60, Zwischengrößen als Sonderanfertigung.",
    delivery: "2-4 Werktage, Sondergrößen 10-14 Werktage.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "luna-kette",
    name: "Luna Kette",
    category: "Halsketten",
    price: 149,
    material: "925 Silber",
    color: "Silber",
    collection: "Moonlit",
    stock: 12,
    isNew: true,
    description: "Feine Halskette mit handpoliertem Anhänger und ruhigem Glanz.",
    care: "Nach dem Tragen trocken abwischen und im Schmuckbeutel aufbewahren.",
    sizes: "45 cm, Verlängerung auf 50 cm möglich.",
    delivery: "2-4 Werktage.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "sol-studs",
    name: "Sol Ohrstecker",
    category: "Ohrringe",
    price: 89,
    material: "Vergoldetes Silber",
    color: "Gold",
    collection: "Sun Forms",
    stock: 18,
    isBestseller: true,
    description: "Kleine Ohrstecker mit gehämmerter Textur, leicht und alltagstauglich.",
    care: "Vor Wasser, Sport und Kosmetik ablegen.",
    sizes: "Durchmesser ca. 9 mm.",
    delivery: "2-4 Werktage.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "marea-armband",
    name: "Marea Armband",
    category: "Armbänder",
    price: 129,
    material: "925 Silber, Süßwasserperle",
    color: "Perlmutt",
    collection: "Tide",
    stock: 5,
    isNew: true,
    description: "Zartes Armband mit einer natürlichen Perle, jedes Stück leicht unterschiedlich.",
    care: "Perle nicht in Silberbad legen, nur sanft trocken reinigen.",
    sizes: "16-19 cm verstellbar.",
    delivery: "3-5 Werktage.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=85"
  }
];

export function formatPrice(price: number) {
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(price);
}
