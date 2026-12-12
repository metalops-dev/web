import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";

const workflow = parse(readFileSync(".github/workflows/pr.yaml", "utf8"));

describe("pull request workflow", () => {
	it("runs the existing validation jobs independently", () => {
		expect(workflow.jobs["build-test"].needs).toBeUndefined();
		expect(workflow.jobs["build-docker-file"].needs).toBeUndefined();
		expect(
			workflow.jobs["build-docker-file"].strategy.matrix.architectures,
		).toEqual(["linux/amd64"]);
	});

	it("cancels only superseded runs of the same pull request", () => {
		expect(workflow.concurrency).toEqual({
			group: `pr-\${{ github.event.pull_request.number }}`,
			"cancel-in-progress": true,
		});
	});
});
