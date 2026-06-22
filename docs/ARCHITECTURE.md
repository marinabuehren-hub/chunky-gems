# Architektur

Chunky Gems nutzt Next.js als Storefront und Payload CMS als Administrationsoberfläche im selben Projekt. Diese Wahl reduziert Betriebskosten, vermeidet eine zweite Backend-App und ist für ein kleines Premium-Label gut wartbar.

## Hauptbausteine

- Storefront: Next.js App Router, responsive Seiten, SEO-Metadaten, strukturierte Daten.
- CMS: Payload Collections für Produkte, Medien, Kategorien, Blog, Bestellungen, Sonderanfertigungen und Nutzer.
- Datenbank: MongoDB.
- Zahlungen: Stripe Checkout als primärer Anbieter; PayPal, Apple Pay und Google Pay sind als Provider-Konzept vorbereitet.
- E-Mail: Resend für Kontakt, Bestellbestätigung, Versand, Passwort vergessen und Sonderanfertigungen.
- Medien: Payload Uploads plus Next Image für WebP/AVIF, responsive Größen, Kompression und Alt-Texte.

## Sicherheit

- Security Headers in `next.config.mjs`.
- CSP mit Stripe/Analytics-Freigaben.
- Payload Auth mit Login-Limitierung und Rollen.
- Validierung der öffentlichen Formulare mit Zod.
- Stripe Webhook-Signaturprüfung.
- Geheimnisse ausschließlich über Umgebungsvariablen.

## Rollen

- Administrator: vollständige Verwaltung.
- Content Manager: Produkte, Kategorien, Medien, Blog.
- Versand: Bestellungen und Versandstatus.
- Support: Kundenanfragen, Sonderanfertigungen, Bestellansicht.
