# Deployment-Handbuch

## Empfohlene Hosting-Variante

Für den kosteneffizienten Produktionsbetrieb: Hetzner Cloud mit Docker Compose.

Warum: Ein kleiner Server betreibt Next.js, Payload und MongoDB gemeinsam. Das ist günstiger als getrennte Managed-Dienste und bleibt kontrollierbar. Für sehr hohe Last kann später auf Vercel plus Managed MongoDB gewechselt werden.

## Schritte

1. Server mit Ubuntu LTS erstellen.
2. Domain auf Server-IP zeigen lassen.
3. Docker und Docker Compose installieren.
4. `.env.example` nach `.env` kopieren und echte Werte eintragen.
5. Reverse Proxy mit HTTPS einrichten, zum Beispiel Caddy oder Traefik.
6. `docker compose up -d --build` starten.
7. Stripe Webhook auf `/api/webhooks/stripe` setzen.
8. Adminnutzer erstellen und 2FA/SSO-Prozess aktivieren.

## Betrieb

Start, Stopp, Logs, Neustart und Datenimport sind separat beschrieben:

`docs/BETRIEB-UND-IMPORT.md`

## Produktionsvariablen

Pflicht:

- `NEXT_PUBLIC_SITE_URL`
- `DATABASE_URI`
- `PAYLOAD_SECRET`
- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `RESEND_API_KEY`
- `SHOP_EMAIL`
