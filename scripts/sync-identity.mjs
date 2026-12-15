import { readFile, writeFile, rename } from "node:fs/promises";
import { SOURCE, validateIdentity, requiresUpdate } from "./identity-sync-lib.mjs";

const snapshot = new URL("../src/config/identity.v1.json", import.meta.url);
const current = validateIdentity(JSON.parse(await readFile(snapshot, "utf8")));
const args = process.argv.slice(2);
if (args.length > 1 || (args.length === 1 && args[0] !== "--check")) throw new Error("Usage: node scripts/sync-identity.mjs [--check]");
const response = await fetch(SOURCE, { signal: AbortSignal.timeout(10000), redirect: "error", headers: { Accept: "application/json" } });
if (!response.ok) throw new Error(`Identity endpoint returned HTTP ${response.status}`);
const body = await response.text();
if (Buffer.byteLength(body) > 16384) throw new Error("Identity document exceeds size limit");
const next = validateIdentity(JSON.parse(body));
if (!requiresUpdate(current, next)) {
	console.log(`Identity snapshot is current (revision ${current.revision}).`);
} else if (args[0] === "--check") {
	console.error(`Identity revision ${next.revision} is available. Run pnpm sync:identity and review the diff.`);
	process.exitCode = 1;
} else {
	const temp = new URL("../src/config/identity.v1.json.tmp", import.meta.url);
	await writeFile(temp, JSON.stringify(next, null, 2) + "\n");
	await rename(temp, snapshot);
	console.log(`Updated identity snapshot to revision ${next.revision}. Review and commit the diff.`);
}
