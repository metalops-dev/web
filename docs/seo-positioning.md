# MetalOps SEO and positioning audit

Date: 2026-12-15. Framework: Marketing Skills SEO Audit, Site Architecture, Product Marketing and Schema Markup.

## Positioning

MetalOps (preferred site name: metalops; domain: metalops.dev) is Adrian Villanueva's independent engineering practice and technical publication. The audience is systems and infrastructure practitioners and technical learners. The editorial promise is practical understanding and reproducible findings, not general tech news or a consulting offer. Retain "Build. Measure. Break. Understand." and the existing visual identity.

Evidence: PRODUCT.md, the published PostgreSQL/Traefik, Fail2Ban/Rust and photo pipeline articles, and the About page. The identity proposal identifies five long-term pillars (systems, infrastructure, distributed systems/data, reliability, AI infrastructure). Treat future work as a plan, not evidence of expertise or published projects.

## Prioritized code findings

- High: missing social image mapping for the blog index, ambiguous root mapping, and production draft OG image leakage. Use explicit named images, filter drafts, and validate generated image files in CI.
- High: normalize canonical paths, exclude 404 and the currently draft-only series archive from sitemap, suppress indexing of draft and empty series pages. Restore the series sitemap entry when a published series exists.
- Medium: differentiate page metadata, use site-name and image-alt metadata, and safely serialize structured data. Use BlogPosting for articles and Person for the actual author/publisher.
- Medium: expose existing topic pages and RSS, avoid unrelated related-post filler, and keep existing article URLs.
- Medium: use shorter cache lifetime for generated social cards whose URLs are stable.
- Low: sort RSS newest first and improve descriptive metadata for archive, tags and About.

## Editorial roadmap

Publish evidence-rich work rather than creating empty pages or generic search-targeted articles. Candidate topics, not measured keyword demand:

1. Infrastructure: secure self-hosted PostgreSQL, Traefik TLS tradeoffs, NixOS deployment and recovery.
2. Systems: Rust parser architecture, benchmarks with reproducible inputs, memory and throughput tradeoffs.
3. Data/distributed systems: backup and restore experiments, storage and replication tradeoffs.
4. Reliability: measurable recovery tests, observability and fault injection.
5. AI infrastructure: inference and deployment experiments only once actual work exists.

Use the existing /blog routes. Expand into projects, lab, decisions, infra and reading only when there is material to publish; do not migrate the archive solely for branding. Keep a consistent article structure: problem, environment/version, method, reproducible commands or code, results, limitations, tradeoffs and links to sources. Do not publish internal employer details or sensitive infrastructure configuration.

## Validation and measurement

Run pnpm build, node scripts/check-seo.mjs, pnpm test --run and pnpm exec astro check. Confirm generated OG files are 1200x630, sitemap contains only desired canonical public URLs, deployed robots/sitemap are served correctly, 404 returns HTTP 404, staging has noindex or authentication at the ingress, and article structured data matches visible content. Check Google Rich Results Test and Search Console. Verify external font loading, mobile CWV and RSS/subscription behavior. No verified analytics, search volumes, rankings, backlinks, CWV or production ingress configuration were available. Preserve the existing published URLs and do not assume these changes guarantee rankings.
