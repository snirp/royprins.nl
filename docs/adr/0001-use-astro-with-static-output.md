---
status: proposed
date: 2027-01-01
decision-makers: Roy Prins
---

# Use Astro with static output

## Context and Problem Statement

The site publishes Markdown notes and essays ([spec](../spec.md)). It must be static, ship no client-side JS by default, and be maintainable by one person with AI agents. Which site generator do we use?

## Decision Drivers

- Zero client-side JS by default; opt-in interactivity per component
- Typed content: schema-validated frontmatter, build fails on invalid content
- TypeScript, matching the author's expertise and talk topics
- Static output deployable to Cloudflare Pages
- Well known to AI agents; low maintenance

## Considered Options

- Astro, static output
- Eleventy
- Hugo
- Next.js, static export

## Decision Outcome

Chosen option: "Astro, static output", because it is the only option that meets all drivers: zero JS by default, typed content collections with Zod schemas, and first-class TypeScript.

### Consequences

- Good, because content errors surface at build time (`astro check`).
- Good, because interactivity (e.g. colour-scheme toggle) can be added per component without a client framework.
- Bad, because Astro's major releases are frequent and have breaking changes (v5 Content Layer), adding upgrade work.
- Bad, because it adds a Node toolchain, where Hugo is a single binary.

### Confirmation

`pnpm build` produces `dist/` with no JS except what an ADR allows. Enforced in CI (M5).

## Pros and Cons of the Options

### Eleventy

- Good, because minimal and stable.
- Bad, because no built-in typed content schemas; TypeScript support is secondary.

### Hugo

- Good, because fast builds, single binary.
- Bad, because Go templates; no TypeScript; less signal for a TS-focused developer.

### Next.js, static export

- Good, because widely known.
- Bad, because ships the React runtime by default, against the zero-JS driver.
