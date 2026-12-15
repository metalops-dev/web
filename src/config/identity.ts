import identity from "./identity.v1.json";

export const person = identity.person;

export const personSchema = {
	"@type": "Person",
	"@id": person.id,
	name: person.name,
	alternateName: person.alternateName,
	url: person.url,
	jobTitle: person.jobTitle,
	sameAs: [person.profiles.github, person.profiles.linkedin],
} as const;
