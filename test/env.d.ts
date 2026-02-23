declare module 'cloudflare:test' {
	interface ProvidedEnv extends Env {
		DYNDNS_USERNAME: string;
		DYNDNS_PASSWORD: string;
		CLOUDFLARE_API_TOKEN: string;
		CLOUDFLARE_ZONE_ID: string;
	}
}
