---
status: accepted
date: 2027-01-01
---

# Use Astro with static output

## Context and Problem Statement

The site publishes notes and essays as plain Markdown files in the repository ([spec](../spec.md)). Output is static HTML. The site is maintained by one person working with AI agents. Which site generator do we use?

## Decision Drivers

* Minimal client-side JS; interactivity added locally, without a framework runtime
* Type safety: validated content and type-checked templates
* TypeScript ecosystem, matching the developer's experience
* Agents produce correct, current code (docs quality, API stability)
* MDX path without switching tools

## Considered Options

* Astro, static output
* Eleventy
* Hugo
* Next.js, static export

## Decision Outcome

Chosen option: "Astro, static output", because it is the only option that meets the first three decision drivers together and has an official MDX integration.

### Consequences

* Good, because invalid content and template type errors fail the build.
* Good, because interactivity, such as the colour-scheme toggle, is a local script and no client framework ships.
* Bad, because frequent major releases with breaking changes (e.g. the v5 Content Layer) cause upgrade work and lead agents to suggest outdated APIs. See [More Information](#more-information) for mitigation.
* Bad, because it adds a Node toolchain, where Hugo is a single binary.

### Confirmation

`pnpm check` passes with content schemas and strict TypeScript. `pnpm build` produces `dist/` without JS, except where another ADR allows it. Both are enforced in CI (milestone M5 in the [plan](../plan.md)).

## Pros and Cons of the Options

### Astro, static output

* Good, because it ships zero JS by default, with scripts and islands opt-in per component.
* Good, because content collections validate content against schemas and `.astro` templates are type-checked.
* Good, because it has an official MDX integration.
* Bad, because API churn between major versions reduces agent accuracy.

### Eleventy

* Good, because it ships zero JS by default.
* Good, because its API is small and stable, so agents produce correct code.
* Bad, because it has no content schema validation and its templates (Nunjucks, Liquid) are not type-checked.
* Bad, because MDX is only available through community plugins.

### Hugo

* Good, because it ships zero JS by default.
* Good, because it is stable and mature, so agents produce correct code.
* Bad, because Go templates are not type-checked and sit outside the TypeScript ecosystem.
* Bad, because it has no MDX support; it uses shortcodes instead.

### Next.js, static export

* Good, because TSX templates are type-checked and MDX is officially supported.
* Good, because its very large ecosystem means agents produce correct code.
* Bad, because it ships the React runtime on every page, against the JS driver.
* Bad, because content schema validation needs extra tooling.

## More Information

Mitigation for Astro API churn: pin the Astro version in `package.json`, and have agents consult the official documentation for the pinned version instead of relying on training data.
