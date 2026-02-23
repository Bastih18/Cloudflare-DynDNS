# Deploy with Cloudflare

🇩🇪 [Deutsche Anleitung](DEPLOY.de.md)

---

## Step 1 — Get your Cloudflare credentials

**Zone ID**
1. Open the [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Click on your domain
3. Scroll down the right sidebar — copy the **Zone ID**

**API Token**
1. Go to **My Profile → API Tokens → Create Token**
2. Use the **Edit zone DNS** template
3. Under **Zone Resources**, select your specific domain
4. Create the token and copy it — you won't see it again

---

## Step 2 — Deploy

Click the button below and follow the prompts:

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Bastih18/Cloudflare-DynDNS)

---

## Step 3 — Set your secrets

After deploying, go to your Worker in the [Cloudflare Dashboard](https://dash.cloudflare.com):

1. Click on your Worker → **Settings → Variables**
2. Under **Environment Variables**, add `CLOUDFLARE_ZONE_ID` with your Zone ID
3. Under **Secrets**, add the following:

| Secret | Value |
|---|---|
| `DYNDNS_USERNAME` | A username of your choice |
| `DYNDNS_PASSWORD` | A password of your choice |
| `CLOUDFLARE_API_TOKEN` | The API token from Step 1 |

> These credentials are what you'll enter in your router later.

---

## Step 4 — Configure your router

Head back to the [README]((../README.md)#router-configuration) for router-specific instructions.