export default {
	async fetch(request, env, ctx): Promise<Response> {
		const url = new URL(request.url);

		if (url.pathname !== '/nic/update') {
			return new Response('Not Found', { status: 404 });
		}

		const authHeader = request.headers.get('Authorization');
		if (!authHeader || !authHeader.startsWith('Basic ')) {
			return new Response('Unauthorized', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="DynDNS"' } });
		}

		const [username, password] = atob(authHeader.split(' ')[1]).split(':');
		if (username !== env.DYNDNS_USERNAME || password !== env.DYNDNS_PASSWORD) {
			return new Response('badauth', { status: 401 });
		}

		const hostname = url.searchParams.get('hostname');
		const myip =
			url.searchParams.get('myip') ||
			request.headers.get('CF-Connecting-IP') ||
			request.headers.get('X-Forwarded-For')?.split(',')[0] ||
			'';

		if (!hostname || !myip) {
			return new Response('notfqdn', { status: 400 });
		}

		console.log(`DynDNS update ${hostname} » ${myip}`);

		try {
			await updateCloudflare(hostname, myip, env);
			return new Response(`good ${myip}`, { status: 200, headers: { 'Content-Type': 'text/plain' } });
		} catch (error) {
			console.error('Error updating Cloudflare:', error);
			return new Response('dnserr', { status: 500 });
		}
	},
} satisfies ExportedHandler<Env>;

async function updateCloudflare(hostname: string, ip: string, env: Env) {
	const baseUrl = `https://api.cloudflare.com/client/v4/zones/${env.CLOUDFLARE_ZONE_ID}/dns_records`;
	const headers = {
		Authorization: `Bearer ${env.CLOUDFLARE_API_TOKEN}`,
		'Content-Type': 'application/json',
	};

	const ipv4 = ip.match(/(\d{1,3}\.){3}\d{1,3}/)?.[0];
	if (!ipv4) {
		throw new Error(`Invalid IP address: ${ip}`);
	}
	
	const listResponse = await fetch(`${baseUrl}?type=A&name=${hostname}`, { headers });
	const listData = (await listResponse.json()) as {
		result: any;
		success: boolean;
		errors?: unknown[];
	};

	if (!listData.success) {
		throw new Error(`Failed to list DNS records: ${JSON.stringify(listData.errors)}`);
	}

	if (listData.result.length === 0) {
		const createResponse = await fetch(baseUrl, {
			method: 'POST',
			headers,
			body: JSON.stringify({
				type: 'A',
				name: hostname,
				content: ipv4,
				ttl: 60,
				proxied: false,
			}),
		});
		const createData = (await createResponse.json()) as {
			success: boolean;
			errors?: unknown[];
		};
		if (!createData.success) {
			throw new Error(`Failed to create DNS record: ${JSON.stringify(createData.errors)}`);
		}
		return;
	}

	const record = listData.result[0];
	if (record.content === ipv4) {
		return; // No update needed
	}

	const updateResponse = await fetch(`${baseUrl}/${record.id}`, {
		method: 'PATCH',
		headers,
		body: JSON.stringify({
			type: 'A',
			name: hostname,
			content: ipv4,
			ttl: 60,
			proxied: false,
		}),
	});
	const updateData = (await updateResponse.json()) as {
		success: boolean;
		errors?: unknown[];
	};
	if (!updateData.success) {
		throw new Error(`Failed to update DNS record: ${JSON.stringify(updateData.errors)}`);
	}
}
