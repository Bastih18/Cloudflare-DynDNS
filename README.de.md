# Cloudflare-DynDNS

Ein kostenloser DynDNS v2 Endpunkt auf Cloudflare Workers. Hält deinen Cloudflare DNS A-Eintrag automatisch mit deiner Heim-IP synchron - kein Server, kein Docker, kein externer DDNS-Dienst nötig.

🇬🇧 [English README](README.md)

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Bastih18/Cloudflare-DynDNS)

---

## Funktionsweise

1. Deine Heim-IP ändert sich
2. Dein Router sendet eine DynDNS v2 Update-Anfrage an den Worker
3. Der Worker prüft deine Zugangsdaten, extrahiert die IPv4-Adresse und aktualisiert (oder erstellt) den A-Eintrag in Cloudflare DNS

---

## Erste Schritte

→ [Deploy-Anleitung](docs/DEPLOY.de.md)

---

## Router konfigurieren

Nach dem Deployen trägst du die Zugangsdaten, die du beim Deploy gesetzt hast, in deinem Router ein.

### Speedport (Smart 4 / W925V und ähnliche)

Gehe zu **Einstellungen → Internet → Dynamisches DNS**, aktiviere es, wähle **Anderer Anbieter** und trage ein:

| Feld | Wert |
|---|---|
| Hostname | Deine Domain/Subdomain, z.B. `zuhause.example.com` |
| Benutzername | Dein `DYNDNS_USERNAME` |
| Kennwort | Dein `DYNDNS_PASSWORD` |
| Updateserver-Adresse | `your-worker.your-subdomain.workers.dev` |
| Protokoll | HTTPS |
| Port | 443 |

> Der Speedport baut die Update-Anfrage automatisch zusammen - nur die Serveradresse eintragen, keine vollständige URL.

### Fritz!Box

Gehe zu **Internet → Freigaben → DynDNS**, wähle **Anderer Anbieter** und trage ein:

| Feld | Wert |
|---|---|
| Update-URL | `https://your-worker.your-subdomain.workers.dev/nic/update?hostname=<domain>&myip=<ipaddr>` |
| Domainname | Deine Domain/Subdomain, z.B. `zuhause.example.com` |
| Benutzername | Dein `DYNDNS_USERNAME` |
| Kennwort | Dein `DYNDNS_PASSWORD` |

> ⚠️ `<domain>` und `<ipaddr>` so lassen - die Fritz!Box ersetzt diese automatisch.

### ddclient (Linux / OpenWrt)

```conf
protocol=dyndns2
server=your-worker.your-subdomain.workers.dev
login=DEIN_DYNDNS_USERNAME
password=DEIN_DYNDNS_PASSWORD
zuhause.example.com
```

---

## Kompatibilität

| Router / Client | Status |
|---|---|
| Speedport Smart 4 / W925V | ✅ Getestet |
| AVM Fritz!Box | ✅ Kompatibel |
| ddclient | ✅ Kompatibel |
| OpenWrt (ddns-scripts) | ✅ Kompatibel |
| OPNsense / pfSense | ✅ Kompatibel |
| Jeder Router mit benutzerdefiniertem DynDNS v2 | ✅ Sollte funktionieren |

> **IPv6 Hinweis:** Dieser Worker aktualisiert nur IPv4 A-Einträge. Falls dein Router einen kombinierten String wie `1.2.3.4,2003:ec:...` sendet, wird die IPv4-Adresse automatisch extrahiert.

---

## Lizenz

[MIT](LICENSE)