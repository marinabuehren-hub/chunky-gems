# Chunky Gems Webshop

Premium-Schmuck-Webshop mit Next.js, Payload CMS, Stripe Checkout, SEO-Grundlage, Cookie Consent, rollenbasierter Administration, Docker-Deployment und Betriebsdokumentation.

## Warum Payload CMS

Payload läuft direkt im Next.js-Projekt. Dadurch gibt es nur eine Anwendung, ein Deployment und ein gemeinsames Datenmodell. Für ein handgefertigtes Schmucklabel ist das wartbarer und günstiger als ein separates Strapi-Backend.

## Lokal starten

1. `.env.example` zu `.env` kopieren.
2. Werte für MongoDB, Payload Secret, Stripe und E-Mail ergänzen.
3. Abhängigkeiten installieren.
4. Entwicklungsserver starten.

```bash
npm install
npm run dev
```

Storefront: `http://localhost:3000`

Admin: `http://localhost:3000/admin`

## Start, Stopp und Import

Die praktische Betriebsanleitung liegt hier:

[docs/BETRIEB-UND-IMPORT.md](/Users/marina/Desktop/ChunkyGems_Webshop/docs/BETRIEB-UND-IMPORT.md)

Kurzbefehle:

```bash
docker compose up -d --build
docker compose stop
docker compose logs -f web
```

Produktimport:

```bash
IMPORT_ADMIN_EMAIL=admin@example.com \
IMPORT_ADMIN_PASSWORD="sicheres-passwort" \
IMPORT_API_URL=http://localhost:3000 \
npm run import:products -- docs/data/products-import-template.csv
```

## Enthalten

- Startseite, Shop, Produktdetails, Über uns, Sonderanfertigungen, Kontakt, Blog, Warenkorb, Checkout und Konto.
- Rechtliche Platzhalter für Impressum, Datenschutz, Widerruf und AGB.
- Payload Collections für Produkte, Medien, Kategorien, Blog, Bestellungen, Sonderanfertigungen und Nutzer.
- Rollen: Administrator, Content Manager, Versand, Support.
- Stripe Checkout und Stripe Webhook-Grundlage.
- Resend-basierter E-Mail-Versand.
- Sitemap, robots.txt, OpenGraph und Schema.org.
- Security Headers, CSP, Formularvalidierung und Auth-Basisschutz.
- Dockerfile, Docker Compose, Backup- und Wartungsdokumentation.

## Nächste Live-Schritte

- Echtes Logo und finale Markenfarben einpflegen.
- Rechtstexte juristisch prüfen lassen.
- Zahlungsanbieter live verifizieren.
- Erste Produkte und Bilder im CMS anlegen.
- Testbestellung mit Stripe durchführen.
