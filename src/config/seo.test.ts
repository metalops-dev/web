import { describe, expect, it } from "vitest";
import { serializeJsonLd, socialImagePath } from "./seo";

describe("SEO helpers", () => {
	it("maps published pages and uses the home fallback for unknown routes", () => {
		expect(socialImagePath("/")).toBe("/og/home.png");
		expect(socialImagePath("/blog/")).toBe("/og/blog.png");
		expect(socialImagePath("/blog/post/")).toBe("/og/blog/post.png");
		expect(socialImagePath("/tags/rust/")).toBe("/og/tags/rust.png");
		expect(socialImagePath("/404")).toBe("/og/home.png");
	});
	it("safely serializes script-like text without changing its decoded value", () => {
		const data = { title: "</script><script>alert(1)</script>" };
		const result = serializeJsonLd(data);
		expect(result).not.toContain("<");
		expect(JSON.parse(result)).toEqual(data);
	});
});
