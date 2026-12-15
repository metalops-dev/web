# Shared author identity

Source of truth: https://adrianvillanueva.com/identity/v1.json (the personal site's src/data/identity.v1.json). The checked-in snapshot is src/config/identity.v1.json. The common Person ID is https://adrianvillanueva.com/#person. metalops keeps its own WebSite ID, editorial descriptions, contact address and organization links.

Normal builds are offline with respect to identity: they use the committed snapshot, never fetching the personal site. Update the personal site and increment the revision, deploy it, then run `pnpm sync:identity` and review the diff. `pnpm check:identity` detects drift without writing. The scheduled workflow checks weekly and proposes a PR on a new revision; it never merges. It requires Actions write permission and the repository setting allowing Actions to create pull requests. PRs opened using GITHUB_TOKEN may not trigger normal CI automatically: review and run checks explicitly (or have a maintainer open an equivalent PR). The workflow fails without changing the committed snapshot if the source is unavailable, malformed or older; regular site builds remain independent.

The document contains only public name, alternate name, title, personal URL and profile URLs. Schema version is independent of revision. Changes to fields require a new schema version. A change of name or title does not change the stable Person ID. Biography and branding remain local. No client sites are part of this identity.

Deployment order: deploy the personal site with the endpoint first, then merge/deploy the metalops identity changes. Validate both rendered JSON-LD graphs, links, CI and the scheduled workflow.
