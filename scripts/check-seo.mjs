import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = "dist";
const origin = "https://metalops.dev";
const { person } = JSON.parse(readFileSync("src/config/identity.v1.json", "utf8"));
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
	entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]
);
const files = walk(root);
const pages = files.filter((file) => file.endsWith(".html"));
const sitemap = files.filter((file) => /sitemap-\d+\.xml$/.test(file))
	.map((file) => readFileSync(file, "utf8")).join("\n");
const sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
assert.ok(sitemapLocs.length > 0, "Sitemap must contain at least one URL");
for (const loc of sitemapLocs) {
	const locUrl = new URL(loc);
	assert.equal(locUrl.origin, origin, `Sitemap must use production origin: ${loc}`);
}
const metadata = (html, name) => {
	const tag = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0])
		.find((tag) => tag.includes(`property="${name}"`) || tag.includes(`name="${name}"`));
	return tag?.match(/content="([^"]*)"/)?.[1];
};
for (const file of pages) {
	const html = readFileSync(file, "utf8");
	const image = metadata(html, "og:image");
	assert.ok(image, `Missing OG image: ${file}`);
	const url = new URL(image);
	assert.equal(url.origin, origin, `Noncanonical OG origin: ${file}`);
	assert.ok(existsSync(join(root, decodeURIComponent(url.pathname))), `Missing generated OG asset: ${image}`);
	assert.equal(metadata(html, "og:site_name"), "metalops");
	const jsonLd = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(m => JSON.parse(m[1]));
	for (const item of jsonLd) {
		const node = item["@type"] === "BlogPosting" ? item.author : item["@type"] === "WebSite" ? item.publisher : item["@type"] === "AboutPage" ? item.mainEntity : null;
		if (["BlogPosting", "WebSite", "AboutPage"].includes(item["@type"])) {
			assert.ok(node, "Missing canonical person in structured data");
			assert.equal(node["@id"], person.id);
			assert.equal(node.name, person.name);
			assert.deepEqual(node.sameAs, [person.profiles.github, person.profiles.linkedin]);
		}
	}
	if (file === join(root, "index.html")) assert.ok(jsonLd.some(item => item["@type"] === "WebSite" && item["@id"] === `${origin}/#website`));
	if (file === join(root, "about/index.html")) assert.ok(jsonLd.some(item => item["@type"] === "AboutPage"));
	if (file.startsWith(join(root, "blog") + "/") && file !== join(root, "blog/index.html")) assert.ok(jsonLd.some(item => item["@type"] === "BlogPosting"));
	if (metadata(html, "robots")?.includes("noindex")) {
		const path = file.slice(root.length).replace(/index\.html$/, "").replace(/^\/404\.html$/, "/404");
		assert.ok(!sitemap.includes(`<loc>${origin}${path}</loc>`), `Noindex page in sitemap: ${file}`);
	} else {
		assert.match(html, /<link[^>]+rel="canonical"[^>]+href="https:\/\/metalops\.dev\//, `Missing canonical: ${file}`);
	}
}
assert.ok(!existsSync(join(root, "og/blog/draft-example.png")), "Draft social card must not be published");
assert.ok(!existsSync(join(root, "blog/draft-example/index.html")), "Draft must not be published");
console.log(`Checked SEO metadata and social assets for ${pages.length} HTML pages.`);
