import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

it("responds using the configured Worker binding", async () => {
	const rssFeed = encodeURIComponent('https://dclibrary.libnet.info/feeds?data=eyJmZWVkVHlwZSI6InJzcyIsImZpbHRlcnMiOnsibG9jYXRpb24iOlsiMjMxOCJdLCJhZ2VzIjpbImFsbCJdLCJ0eXBlcyI6WyJhbGwiXSwidGFncyI6W10sInRlcm0iOiIiLCJkYXlzIjoxfX0=');
	const response = await exports.default.fetch("https://example.com/?url=" + rssFeed);
	expect(response.status).toBe(200);
});
