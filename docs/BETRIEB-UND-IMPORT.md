# Betrieb und Datenimport

Diese Anleitung beschreibt die wichtigsten Alltagsaufgaben: System starten, stoppen, aktualisieren, prüfen und Daten importieren.

## Voraussetzungen

- `.env` ist vorhanden und aus `.env.example` befüllt.
- Docker und Docker Compose sind installiert.
- Für den CMS-Betrieb ist MongoDB erreichbar.
- Für Produktimporte existiert ein Adminnutzer in Payload.

## Lokal starten

Für die tägliche Entwicklung:

```bash
pnpm install
pnpm dev
```

Storefront: `http://localhost:3000`

Admin: `http://localhost:3000/admin`

Falls `npm` statt `pnpm` genutzt wird:

```bash
npm install
npm run dev
```

## Produktionsnah mit Docker starten

```bash
docker compose up -d --build
```

Das startet:

- Webshop und CMS
- MongoDB
- einfachen täglichen Datenbank-Backupdienst

## System stoppen

Container stoppen, Daten behalten:

```bash
docker compose stop
```

Container stoppen und entfernen, Datenbank-Volume behalten:

```bash
docker compose down
```

Container stoppen und alle lokalen Daten löschen:

```bash
docker compose down -v
```

`down -v` nur nutzen, wenn die lokale Datenbank wirklich gelöscht werden soll.

## Neustarten

```bash
docker compose restart
```

Nur den Webshop neu starten:

```bash
docker compose restart web
```

## Logs ansehen

Alle Dienste:

```bash
docker compose logs -f
```

Nur Webshop:

```bash
docker compose logs -f web
```

Nur Datenbank:

```bash
docker compose logs -f mongo
```

## Update deployen

```bash
git pull
docker compose up -d --build
```

Danach prüfen:

```bash
docker compose ps
```

## Admin-Ersteinrichtung

1. System starten.
2. `http://localhost:3000/admin` öffnen.
3. Ersten Adminnutzer anlegen.
4. Sichere Rolle `administrator` vergeben.
5. Danach Content-, Versand- und Supportnutzer mit passenden Rollen erstellen.

## Daten manuell einpflegen

Im Adminbereich können Produkte, Kategorien, Medien, Blogbeiträge, Bestellungen und Sonderanfertigungen gepflegt werden.

Wichtige Reihenfolge für Produkte:

1. Kategorie anlegen.
2. Produktbilder in `Media` hochladen und Alt-Texte pflegen.
3. Produkt in `Products` anlegen.
4. Preis, Lagerbestand, Material, Pflegehinweise und SEO-Texte ergänzen.
5. Status auf `published` setzen.

## Produktdaten importieren

Es gibt eine CSV-Vorlage unter:

`docs/data/products-import-template.csv`

Der Import läuft über die Payload-API und kann Kategorien, Produkte und optionale Bild-URLs importieren.

### CSV vorbereiten

Pflichtfelder:

- `name`
- `slug`
- `category`
- `price`
- `stock`
- `material`
- `description`

Optionale Felder:

- `color`
- `collection`
- `sizes`
- `care`
- `deliveryTime`
- `status`
- `isBestseller`
- `isNew`
- `seoTitle`
- `seoDescription`
- `alt`
- `imageUrls`
- `stripePriceId`

Mehrere Bild-URLs werden mit `|` getrennt:

```csv
imageUrls
https://example.com/bild-1.jpg|https://example.com/bild-2.jpg
```

### Import ausführen

Der Webshop muss laufen. Dann:

```bash
IMPORT_ADMIN_EMAIL=admin@example.com \
IMPORT_ADMIN_PASSWORD="sicheres-passwort" \
IMPORT_API_URL=http://localhost:3000 \
node scripts/import-products.mjs docs/data/products-import-template.csv
```

Wenn `IMPORT_API_URL` nicht gesetzt ist, wird `http://localhost:3000` verwendet.

Der Import aktualisiert vorhandene Produkte anhand des `slug`. Existiert ein Produkt noch nicht, wird es neu angelegt.

## JSON-Import

Das gleiche Skript akzeptiert auch JSON. Die Datei muss ein Array mit Produktobjekten enthalten:

```json
[
  {
    "name": "Aurora Ring",
    "slug": "aurora-ring",
    "category": "Ringe",
    "price": "189",
    "stock": "7",
    "material": "Recyceltes 925 Silber",
    "description": "Handgefertigter Ring",
    "imageUrls": "https://example.com/ring.jpg"
  }
]
```

Ausführen:

```bash
IMPORT_ADMIN_EMAIL=admin@example.com \
IMPORT_ADMIN_PASSWORD="sicheres-passwort" \
node scripts/import-products.mjs produkte.json
```

## Bestellungen importieren

Bestellungen sollten im Normalfall nicht manuell importiert werden, sondern aus Stripe/PayPal über Webhooks entstehen. Für Migrationen empfiehlt sich ein eigenes, geprüftes Importskript, damit Zahlungsstatus, Rechnungen, Steuern und Lagerbestand konsistent bleiben.

## Backups wiederherstellen

Siehe `docs/BACKUP.md`.

Kurzform:

1. Webshop stoppen.
2. MongoDB-Backup wiederherstellen.
3. Medien-Uploads wiederherstellen.
4. Webshop starten.
5. Adminbereich und Shop prüfen.

## Häufige Probleme

### Port 3000 ist belegt

Ein anderes Programm nutzt den Port. Entweder dieses Programm beenden oder lokal einen anderen Port verwenden:

```bash
PORT=3001 pnpm dev
```

### Adminbereich lädt nicht

Prüfen:

- Ist MongoDB erreichbar?
- Ist `DATABASE_URI` korrekt?
- Ist `PAYLOAD_SECRET` gesetzt?
- Gibt es Fehlermeldungen in `docker compose logs -f web`?

### Import schlägt mit 401 fehl

Die Admin-E-Mail oder das Passwort ist falsch, oder der Nutzer hat nicht genug Rechte.

### Bilder werden nicht importiert

Prüfen:

- Ist die Bild-URL öffentlich erreichbar?
- Liefert die URL wirklich eine Bilddatei?
- Ist im CSV-Feld `imageUrls` keine zusätzliche Formatierung enthalten?
