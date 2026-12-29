const tagMeta: Record<string, { label: string; description: string }> = {
	postgresql: {
		label: "PostgreSQL",
		description:
			"Technical articles about PostgreSQL, database infrastructure and secure connections.",
	},
	devops: {
		label: "DevOps & Infrastructure",
		description:
			"Practical infrastructure engineering, automation and operational lessons.",
	},
	rust: {
		label: "Rust",
		description:
			"Technical articles about Rust, systems programming and practical parsing tools.",
	},
	"data-engineering": {
		label: "Data Engineering",
		description:
			"Practical data engineering articles, pipelines and automation experiments.",
	},
	security: {
		label: "Security",
		description:
			"Practical hardening, TLS and security notes for infrastructure and databases.",
	},
	fail2ban: {
		label: "Fail2Ban",
		description:
			"Fail2Ban log parsing, intrusion prevention and automation in Rust and Python.",
	},
	parsing: {
		label: "Parsing",
		description:
			"Parsing techniques, parser combinators and structured log processing.",
	},
	python: {
		label: "Python",
		description:
			"Python tooling, automation and data pipelines for infrastructure work.",
	},
	photography: {
		label: "Photography",
		description:
			"Computational photography, RAW processing and image pipeline engineering.",
	},
	"systems-engineering": {
		label: "Systems Engineering",
		description:
			"Systems engineering, reliability and infrastructure design from bare metal to distributed systems.",
	},
};

function fallbackLabel(tag: string): string {
	return tag
		.split("-")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

export function tagLabel(tag: string): string {
	return tagMeta[tag]?.label ?? fallbackLabel(tag);
}

export function tagDescription(tag: string): string {
	return (
		tagMeta[tag]?.description ??
		`Technical articles about ${fallbackLabel(tag)} on MetalOps.`
	);
}
