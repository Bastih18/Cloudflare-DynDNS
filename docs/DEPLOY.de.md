# Mit Cloudflare deployen

🇬🇧 [English guide]((DEPLOY.md))

---

## Schritt 1 — Cloudflare Zugangsdaten holen

**Zone ID**
1. Öffne das [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Klicke auf deine Domain
3. Scrolle in der rechten Seitenleiste nach unten — kopiere die **Zone ID**

**API Token**
1. Gehe zu **Mein Profil → API Tokens → Token erstellen**
2. Wähle die Vorlage **Edit zone DNS**
3. Wähle unter **Zone Resources** deine spezifische Domain aus
4. Token erstellen und kopieren — du siehst ihn danach nicht mehr

---

## Schritt 2 — Deployen

Klicke auf den Button und folge den Anweisungen:

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Bastih18/Cloudflare-DynDNS)

---

## Schritt 3 — Secrets setzen

Nach dem Deployen, gehe zu deinem Worker im [Cloudflare Dashboard](https://dash.cloudflare.com):

1. Klicke auf deinen Worker → **Settings → Variables**
2. Unter **Environment Variables**, füge `CLOUDFLARE_ZONE_ID` mit deiner Zone ID hinzu
3. Unter **Secrets**, füge folgendes hinzu:

| Secret | Wert |
|---|---|
| `DYNDNS_USERNAME` | Ein Benutzername deiner Wahl |
| `DYNDNS_PASSWORD` | Ein Passwort deiner Wahl |
| `CLOUDFLARE_API_TOKEN` | Der API Token aus Schritt 1 |

> Diese Zugangsdaten trägst du später in deinem Router ein.

---

## Schritt 4 — Router konfigurieren

Zurück zur [README]((../README.de.md)#router-konfigurieren) für router-spezifische Anweisungen.