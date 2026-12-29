function textContent(node) {
	if (node.type === "text") return node.value;
	return (node.children ?? []).map(textContent).join("");
}

// Turn ```mermaid code blocks into <pre class="mermaid"> for client-side rendering.
export function rehypeMermaid() {
	return function transformer(tree) {
		function walk(node) {
			if (!node.children) return;
			node.children = node.children.map((child) => {
				const code = child.children?.[0];
				if (
					child.type === "element" &&
					child.tagName === "pre" &&
					child.children?.length === 1 &&
					code?.tagName === "code" &&
					Array.isArray(code.properties?.className) &&
					code.properties.className.includes("language-mermaid")
				) {
					return {
						type: "element",
						tagName: "pre",
						properties: { className: ["mermaid"] },
						children: [{ type: "text", value: textContent(code) }],
					};
				}
				walk(child);
				return child;
			});
		}
		walk(tree);
	};
}
