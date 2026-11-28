# AI / Architecture Decision Log

Record only decisions explicitly approved by the project owner. Proposals and unresolved questions belong under `Open questions` and must not be treated as approved architecture.

## Approved decisions

| Date | Decision | Rationale | Approved by |
|---|---|---|---|
| 2026-11-28 | Visual direction: **Editorial Luxury** — Ivory & Champagne palette (#F5F0E8 ivory, #D8C6AD champagne, #88796B taupe, #302A27 charcoal) | Polished, readable, suits a wedding invitation context | Project owner |
| 2026-11-28 | Typography: **Serif headings + Sans-serif body**. Font stacks prioritise Vietnamese glyph coverage. No script fonts at this stage. | Editorial aesthetic; accessible; works without web font download in MVP | Project owner |
| 2026-11-28 | Layout principles: editorial grid, generous whitespace, large photography, minimal decoration, mobile-first, subtle animations | Consistent with Editorial Luxury direction | Project owner |
| 2026-11-28 | CSS architecture: design tokens centralised in `src/styles/tokens.css`, imported once in `src/index.css`; components use CSS Modules referencing tokens | Decouples theme from components; aligns with ARCHITECTURE.md | Project owner |

## Open questions

- Confirm the final MVP section list (for example, whether countdown and guestbook are included).
- Confirm whether a router is necessary after the first public page exists.
- Confirm whether a web font (e.g. Noto Serif / Noto Sans) should be loaded in FE-003 or deferred to a later task.

## Change history

Add new entries when the project owner approves a decision that changes product scope, architecture, data contracts, or tooling.
