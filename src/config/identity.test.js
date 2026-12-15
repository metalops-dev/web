import { describe, expect, it } from "vitest";
import snapshot from "./identity.v1.json";
import { personSchema } from "./identity";
import { siteConfig } from "./site";
import { requiresUpdate, validateIdentity } from "../../scripts/identity-sync-lib.mjs";

describe("shared public identity", () => {
	it("uses the personal site Person ID and public profiles without changing metalops branding", () => {
		expect(validateIdentity(snapshot)).toEqual(snapshot);
		expect(personSchema["@id"]).toBe("https://adrianvillanueva.com/#person");
		expect(personSchema.name).toBe(snapshot.person.name);
		expect(personSchema.sameAs).toEqual([snapshot.person.profiles.github, snapshot.person.profiles.linkedin]);
		expect(siteConfig.author.name).toBe(snapshot.person.name);
		expect(siteConfig.name).toBe("metalops");
		expect(siteConfig.url).toBe("https://metalops.dev");
	});
	it("accepts only a valid higher revision and rejects identity changes without one", () => {
		expect(requiresUpdate(snapshot, structuredClone(snapshot))).toBe(false);
		const newer = { ...snapshot, revision: snapshot.revision + 1, person: { ...snapshot.person, jobTitle: "Systems Engineer" } };
		expect(requiresUpdate(snapshot, newer)).toBe(true);
		expect(() => requiresUpdate(newer, snapshot)).toThrow();
		expect(() => requiresUpdate(snapshot, { ...newer, revision: snapshot.revision })).toThrow();
		expect(() => validateIdentity({ ...newer, person: { ...newer.person, id: "https://example.com/#person" } })).toThrow();
		expect(() => validateIdentity({ ...newer, person: { ...newer.person, privateEmail: "private@example.com" } })).toThrow();
	});
});
