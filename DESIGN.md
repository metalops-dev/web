# MetalOps design language

MetalOps is an underground systems engineering journal: psychedelic doom atmosphere, independent technical writing, and precise implementation. Preserve the personality while refining the execution.

## Identity

- Keep the original purple-black and parchment themes and their existing palette. Cinzel headings, readable sans-serif prose, monospace metadata and code.
- Keep the M/ wordmark, ASCII skull, quiet grain and vignette.
- Use monoliths, eclipse/celestial geometry, geological forms, industrial engravings and diamonds. No crosses, dagger ornaments, or religious iconography.
- Decorative artwork must be noninteractive, theme-aware, responsive, and hidden from assistive technology. It must never obscure text.
- Avoid generic SaaS gradients, glass cards, corporate blue, or animations that turn the journal into a marketing landing page.
- Preserve existing content, routes, RSS, metadata and author voice.

## Interaction

- Use CSS first. No new animation library for simple interactions.
- Content must be visible immediately; never fade in the entire page on navigation.
- Keep the article hit area stationary; use accent, background and small arrow movement for hover feedback.
- Use explicit transition properties, short durations, and a strong ease-out for position changes. Gate hover motion on fine-pointer hover capability; provide focus and pressed states.
- Respect reduced motion, readable contrast and keyboard focus. Theme controls must work independently of storage where possible.
- Preserve the narrow readable article column. Test long titles, descriptions, tags and missing optional fields.

## Review checklist

- Both themes at 320, 375, 768 and 1440px; no horizontal overflow.
- Keyboard navigation and Escape to dismiss mobile menu; verify accessible names and state.
- Theme initialization, persistence, and no flash on reload.
- Reduced motion and touch input without sticky motion.
- Run the repository build and tests; inspect layout stability and capture desktop/mobile screenshots before merging.
- Compare before/after performance on a running build; do not claim measured improvements from source changes alone.

Reference: [Emil's design engineering skill](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng). Treat the skill as interaction guidance, not a replacement for MetalOps art direction.
