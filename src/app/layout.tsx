import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";
import { brand } from "@/lib/content";
import { organizationSchema } from "@/lib/schema";

const display = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"] });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.chunkygems.example"),
  title: { default: `${brand.name} | Handgefertigter Premium-Schmuck`, template: `%s | ${brand.name}` },
  description: "Handgefertigter Schmuck aus dem Atelier: Ringe, Halsketten, Ohrringe, Armbänder und individuelle Anfertigungen.",
  openGraph: {
    title: brand.name,
    description: brand.claim,
    type: "website",
    locale: "de_DE"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }} />
        <header className="topbar">
          <nav className="container nav" aria-label="Hauptnavigation">
            <Link className="brand" href="/">{brand.name}</Link>
            <div className="navlinks">
              <Link href="/shop">Shop</Link>
              <Link href="/ueber-uns">Über uns</Link>
              <Link href="/individuelle-anfertigungen">Anfertigungen</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/kontakt">Kontakt</Link>
              <Link href="/warenkorb">Warenkorb</Link>
            </div>
          </nav>
        </header>
        {children}
        <footer className="footer">
          <div className="container split">
            <div>
              <h2>{brand.name}</h2>
              <p>{brand.claim}. Bewusst gefertigt, persönlich verpackt, für lange Freude gedacht.</p>
            </div>
            <div className="navlinks">
              <Link href="/rechtliches/impressum">Impressum</Link>
              <Link href="/rechtliches/datenschutz">Datenschutz</Link>
              <Link href="/rechtliches/widerruf">Widerruf</Link>
              <Link href="/rechtliches/agb">AGB</Link>
            </div>
          </div>
        </footer>
        <CookieConsent />
      </body>
    </html>
  );
}
