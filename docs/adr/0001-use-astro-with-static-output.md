---
status: accepted
date: 2027-01-01
---

# Use Astro with static output

## Context and Problem Statement

The site publishes notes and essays as plain Markdown files in the repository ([spec](../spec.md)). Output is static HTML. The site is maintained by one person working with AI agents. Which site generator do we use?

## Decision Drivers

- Minimal client-side JS; interactivity added locally, without a framework runtime
- Type safety: validated content and type-checked templates
- TypeScript ecosystem, matching the developer's experience
- Agents produce correct, current code (docs quality, API stability)
- MDX path without switching tools

## Considered Options

- Astro, static output
- Eleventy
- Hugo
- Next.js, static export

## Decision Outcome

Chosen option: "Astro, static output", because it is the only option that satisfies the first three drivers together: zero JS by default with per-component scripts, schema-validated content with type-checked templates, and a TypeScript-first toolchain. It also has an official MDX integration. It is weakest on agent correctness, which we accept and mitigate (see Consequences).

### Consequences

- **Good:** Invalid content and template type errors fail the build (`astro check`).
- **Good:** Interactivity, such as the colour-scheme toggle, is a local script; no client framework ships.
- **Bad:** Frequent major releases with breaking changes (e.g. v5 Content Layer) mean upgrade work and agents suggesting outdated APIs. Mitigation: pin the version in `package.json`; agents check the official docs for the pinned version.
- **Bad:** Adds a Node toolchain, where Hugo is a single binary.

### Confirmation

- `pnpm check` passes with content schemas and strict TypeScript.
- `pnpm build` produces `dist/` with no JS except what an ADR allows. Enforced in CI (M5).

## Pros and Cons of the Options

### Astro, static output

- **Good:** Zero JS by default; scripts and islands opt-in per component.
- **Good:** Content collections with schemas; `.astro` templates are type-checked.
- **Good:** Official MDX integration.
- **Bad:** API churn between majors reduces agent accuracy.

### Eleventy

- **Good:** Zero JS by default.
- **Good:** Stable, small API; agents produce correct code.
- **Bad:** No content schema validation; templates (Nunjucks, Liquid) are not type-checked.
- **Bad:** MDX only through community plugins.

### Hugo

- **Good:** Zero JS by default.
- **Good:** Stable and mature; agents produce correct code.
- **Bad:** Go templates: no type checking, outside the TypeScript ecosystem.
- **Bad:** No MDX; shortcodes instead.

### Next.js, static export

- **Good:** Type-checked TSX templates; official MDX support.
- **Good:** Very large ecosystem; agents produce correct code.
- **Bad:** Ships the React runtime on every page, violating the JS driver.
- **Bad:** No content schema validation without extra tooling.
