import { person } from "./identity";

export const siteConfig = {
	url: "https://metalops.dev",
	name: "metalops",
	title: "metalops",
	alternateName: "metalops.dev",
	language: "en",
	homeTitle: "metalops | Infrastructure & Systems Engineering",
	defaultOgImage: "/og/home.png",
	description:
		"Independent infrastructure engineering, from bare metal to distributed systems. Technical articles, practical research and reproducible systems investigations.",
	author: {
		name: person.name,
		url: person.url,
		id: person.id,
		jobTitle: person.jobTitle,
		profiles: person.profiles,
		email: "av@metalops.dev",
		github: new URL(person.profiles.github).pathname.slice(1),
	},
	analytics: {
		siteId: "5f5a32bb6aa9",
		url: "https://analytics.thexiao77.com/api/script.js",
	},
	giscus: {
		repo: "metalops-dev/web",
		repoId: "R_kgDOQwHTmg",
		category: "General",
		categoryId: "DIC_kwDOQwHTms4C2MB-",
		mapping: "title" as const,
		strict: "0",
		reactionsEnabled: "1",
		emitMetadata: "0",
		inputPosition: "bottom" as const,
		theme: "preferred_color_scheme",
		lang: "en",
	},
	substack: {
		url: "https://metalops.substack.com",
	},
	social: {
		github: "https://github.com/metalops-dev",
	},
} as const;

export type SiteConfig = typeof siteConfig;
