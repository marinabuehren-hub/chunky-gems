# Backup-Anleitung

## Datenbank

Docker Compose enthält einen einfachen täglichen MongoDB-Dump in `./backups`.

Produktionsreife Ergänzungen:

- Backups verschlüsselt in S3-kompatiblen Storage kopieren.
- Aufbewahrung: täglich 14 Tage, wöchentlich 8 Wochen, monatlich 12 Monate.
- Monatlich Wiederherstellung testen.

## Medien

Payload Uploads müssen mitgesichert werden, wenn lokaler Dateispeicher genutzt wird. Bei S3-kompatiblem Storage Versionierung aktivieren.

## Wiederherstellung

1. App stoppen.
2. Passendes Archiv mit `mongorestore --archive --gzip` einspielen.
3. Uploads wiederherstellen.
4. App starten und Adminbereich prüfen.
