# Cloudflare-DynDNS

A zero-cost DynDNS v2 endpoint running on Cloudflare Workers. Keeps your Cloudflare DNS A record automatically in sync with your home IP — no server, no Docker, no third-party DDNS service needed.

🇩🇪 [Deutsche Anleitung](README.de.md)

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Bastih18/Cloudflare-DynDNS)

---

## How it works

1. Your home IP changes
2. Your router sends a DynDNS v2 update request to the Worker
3. The Worker verifies your credentials, extracts the IPv4 address, and updates (or creates) the A record in Cloudflare DNS

---

## Getting started

→ [Deploy guide](docs/DEPLOY.md)

---

## Router configuration

After deploying, configure your router using the credentials you set during deployment.

### Speedport (Smart 4 / W925V and similar)

Go to **Settings → Internet → Dynamic DNS**, enable it, select **Other provider (Anderer Anbieter)** and fill in:

| Field | Value |
|---|---|
| Hostname | Your domain/subdomain, e.g. `home.example.com` |
| Username | Your `DYNDNS_USERNAME` |
| Password | Your `DYNDNS_PASSWORD` |
| Update server address (Updateserver-Adresse) | `your-worker.your-subdomain.workers.dev` |
| Protocol (Protokoll) | HTTPS |
| Port | 443 |

> The Speedport builds the update request automatically — just enter the server address, not a full URL.

### Fritz!Box

Go to **Internet → Freigaben → DynDNS**, select **Anderer Anbieter** and fill in:

| Field | Value |
|---|---|
| Update-URL | `https://your-worker.your-subdomain.workers.dev/nic/update?hostname=<domain>&myip=<ipaddr>` |
| Domainname | Your domain/subdomain, e.g. `home.example.com` |
| Username | Your `DYNDNS_USERNAME` |
| Password | Your `DYNDNS_PASSWORD` |

> ⚠️ Keep `<domain>` and `<ipaddr>` as-is — Fritz!Box replaces them automatically.

### ddclient (Linux / OpenWrt)

```conf
protocol=dyndns2
server=your-worker.your-subdomain.workers.dev
login=YOUR_DYNDNS_USERNAME
password=YOUR_DYNDNS_PASSWORD
home.example.com
```

---

## Compatibility

| Router / Client | Status |
|---|---|
| Speedport Smart 4 / W925V | ✅ Tested |
| AVM Fritz!Box | ✅ Compatible |
| ddclient | ✅ Compatible |
| OpenWrt (ddns-scripts) | ✅ Compatible |
| OPNsense / pfSense | ✅ Compatible |
| Any router with custom DynDNS v2 | ✅ Should work |

> **IPv6 note:** This worker only updates IPv4 A records. If your router sends a combined string like `1.2.3.4,2003:ec:...`, the IPv4 address is extracted automatically.

---

## License

[MIT](LICENSE)