// The OG route exposes these named static pages plus published articles and tags.
export function socialImagePath(pathname: string): string {
	const path = pathname.replace(/^\/+|\/+$/g, "");
	if (!path) return "/og/home.png";
	if (["about", "archive", "blog", "series", "tags"].includes(path) ||
		/^(blog|tags)\/.+/.test(path)) return `/og/${path}.png`;
	return "/og/home.png";
}

export function serializeJsonLd(value: unknown): string {
	return (JSON.stringify(value) ?? "null").replace(/</g, "\\u003c");
}
