import assert from "node:assert/strict";
import { isDeepStrictEqual } from "node:util";

export const SOURCE = "https://adrianvillanueva.com/identity/v1.json";
const fields = (value, keys) => {
	assert.ok(value && typeof value === "object" && !Array.isArray(value));
	assert.deepEqual(Object.keys(value).sort(), [...keys].sort());
};
const text = (value) => {
	assert.ok(typeof value === "string" && value === value.trim() && value.length > 0 && value.length <= 200 && !/[\x00-\x1f\x7f<>]/.test(value), "Invalid public identity text");
};
function profile(value, host, pattern) {
	assert.equal(typeof value, "string");
	const url = new URL(value);
	assert.equal(url.origin, `https://${host}`);
	assert.ok(!url.username && !url.password && !url.search && !url.hash && pattern.test(url.pathname), "Invalid profile URL");
}
export function validateIdentity(doc) {
	fields(doc, ["schemaVersion", "revision", "person"]);
	assert.equal(doc.schemaVersion, 1, "Unsupported schema version");
	assert.ok(Number.isSafeInteger(doc.revision) && doc.revision > 0, "Invalid revision");
	const p = doc.person;
	fields(p, ["id", "name", "alternateName", "url", "jobTitle", "profiles"]);
	assert.equal(p.url, "https://adrianvillanueva.com/");
	assert.equal(p.id, "https://adrianvillanueva.com/#person");
	for (const value of [p.name, p.alternateName, p.jobTitle]) text(value);
	fields(p.profiles, ["github", "linkedin"]);
	profile(p.profiles.github, "github.com", /^\/[A-Za-z0-9-]+\/?$/);
	profile(p.profiles.linkedin, "www.linkedin.com", /^\/in\/[A-Za-z0-9%-]+\/?$/);
	return doc;
}
export function requiresUpdate(current, next) {
	validateIdentity(current);
	validateIdentity(next);
	if (isDeepStrictEqual(current, next)) return false;
	assert.ok(next.revision > current.revision, "Identity changed without a revision increment, or source revision is older than snapshot");
	return true;
}
