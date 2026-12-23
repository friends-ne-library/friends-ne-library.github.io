export default {
	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);
		const target = url.searchParams.get("url");
		if (target === null) {
			return new Response(null, { status: 404 });
		}
		const res = await fetch(target);
		const body = await res.text();
		return new Response(body, {
			status: 200,
			headers: {
				"Access-Control-Allow-Origin": "*",
				"Content-Type": "application/xml",
			},
		});
	},
} satisfies ExportedHandler;
