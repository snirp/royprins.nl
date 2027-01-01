---
status: proposed
date: 2027-01-01
---

# Store content dates in frontmatter

## Context and Problem Statement

Notes and essays show a created date and, when relevant, an updated date ([spec](../spec.md)). The spec first derived both from git (`git log --follow`). The M2 check showed that the Cloudflare build clones shallowly: `git rev-parse --is-shallow-repository` returned `true`, `git rev-list --count HEAD` returned `1`, and `git log --follow` on a note returned only the latest commit. Where do the dates come from?

## Decision Drivers

* Identical output locally, on Cloudflare and in any future CI
* Dates reflect editorial events, not mechanical commits (formatting sweeps, renames, moves)
* A missing or invalid date fails the build instead of showing a wrong one
* Writing stays frictionless: Markdown, commit, done

## Considered Options

* Frontmatter dates: `created` required, `updated` optional
* Git-derived dates, deepening the clone in the build command
* No dates

## Decision Outcome

Chosen option: "Frontmatter dates", because it is the only option that is deterministic in every environment and lets dates follow editorial intent, at the cost of one hand-written line per entry.

### Consequences

* Good, because the build does not depend on clone depth, and the dates cannot silently become wrong in CI.
* Good, because the content schema enforces `created`; a missing date fails `pnpm check` and `pnpm build`.
* Good, because `updated` only changes when I decide a change is meaningful, and existing writing can keep its original date.
* Bad, because I must write `created` by hand, and `updated` can go stale if I forget it.
* Bad, because nothing cross-checks the dates against the history.

### Confirmation

The `notes` and `essays` schemas in `src/content.config.ts` require `created` and accept an optional `updated` (`z.coerce.date()`). `pnpm check` and `pnpm build` fail when `created` is missing.

## Pros and Cons of the Options

### Frontmatter dates

* Good, because it is deterministic and needs no git access at build time.
* Good, because dates are editorial and can be backdated.
* Bad, because it is manual.

### Git-derived dates, deepening the clone

* Good, because dates need no manual step.
* Bad, because the build depends on `git fetch --unshallow` working in the Cloudflare build; this was not verified, and a tolerant command (`|| true`) would hide a failure as wrong dates.
* Bad, because `updated` changes on mechanical commits, and the `content/` move already became the latest commit of the first note.
* Bad, because rewriting or moving history changes published dates.

### No dates

* Good, because there is nothing to maintain.
* Bad, because the spec lists dates on the list pages, and dated writing is part of the credibility goal.

## More Information

Format: `created: 2027-01-01`, ISO date. `z.coerce.date()` parses it as UTC, so render it with `timeZone: 'UTC'` to avoid an off-by-one day.
