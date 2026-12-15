import { getCollection } from "astro:content";
import { OGImageRoute } from "astro-og-canvas";
import { SITE_DESCRIPTION } from "../../consts";

const posts = await getCollection("blog", (post) => !post.data.draft);

const staticPages: Record<string, { title: string; description: string }> = {
	home: { title: "metalops.dev", description: SITE_DESCRIPTION },
	blog: { title: "Technical writing", description: "Infrastructure, systems engineering and practical research." },
	about: { title: "About", description: "About metalops.dev and the author" },
	archive: { title: "Archive", description: "All blog posts" },
	series: { title: "Series", description: "Blog post series" },
	tags: { title: "Tags", description: "Browse posts by tag" },
};

const postPages = Object.fromEntries(
	posts.map((post) => [
		`blog/${post.id}`,
		{
			title: post.data.title,
			description: post.data.description,
		},
	]),
);

const allTags = [...new Set(posts.flatMap((p) => p.data.tags ?? []))];
const tagPages = Object.fromEntries(
	allTags.map((tag) => [
		`tags/${tag}`,
		{
			title: `#${tag}`,
			description: `Posts tagged with ${tag}`,
		},
	]),
);

const pages = { ...staticPages, ...postPages, ...tagPages };

export const { getStaticPaths, GET } = await OGImageRoute({
	pages,
	getImageOptions: (_, page) => ({
		title: page.title,
		description: page.description,
		logo: {
			path: "./public/favicon.svg",
			size: [100, 100],
		},
		bgGradient: [
			[20, 8, 28],
			[5, 2, 8],
		],
		border: {
			color: [123, 45, 142],
			width: 16,
			side: "inline-start",
		},
		font: {
			title: {
				families: ["JetBrains Mono", "monospace"],
				weight: "Bold",
				color: [255, 255, 255],
				size: 72,
			},
			description: {
				families: ["JetBrains Mono", "monospace"],
				color: [180, 160, 200],
				size: 36,
			},
		},
		fonts: [
			"https://cdn.jsdelivr.net/fontsource/fonts/jetbrains-mono@latest/latin-700-normal.woff2",
			"https://cdn.jsdelivr.net/fontsource/fonts/jetbrains-mono@latest/latin-400-normal.woff2",
		],
	}),
});
