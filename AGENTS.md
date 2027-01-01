# AGENTS.md

## Project

Personal website of Roy Prins (software development lead). Goals: motivate me to write out my thoughts, connect to others, continue to improve as a developer. The repo itself is a showcase of methodical, AI-assisted development — process artefacts matter as much as code.

## Stack

- Astro (static output), TypeScript strict
- pnpm
- Plain CSS: scoped `<style>` in `.astro` components; global tokens in `src/styles/`
- Zero client-side JS by default. Islands / framework integrations require an ADR.
- Hosting: Cloudflare Workers (static assets)
- Content: English, Markdown (MDX requires an ADR)

## Layout

```
AGENTS.md            # this file
docs/
  spec.md            # what & why — do not change without explicit instruction
  plan.md            # milestones and tasks — the source of work
  adr/NNNN-*.md      # architecture decision records (MADR), append-only
  devlog.md          # append-only session log, newest at bottom
content/
  notes/             # short technical notes
  essays/            # long-form essays
src/
  content.config.ts  # collections via glob() loaders pointing at ../content
```

## Commands

```sh
pnpm install
pnpm dev             # local dev server
pnpm build           # static build to dist/
pnpm check           # astro check (types + content schemas)
pnpm lint
```

Run `pnpm check && pnpm lint && pnpm build` before every commit (`lint` exists from M3; until then, `check` and `build`).

## Workflow

1. Work only on tasks from `docs/plan.md`. If asked to do something not in the plan, add it to the plan first.
2. One task = one small, focused commit to `master` (or a few if needed). Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `content:`).
3. Write an ADR (status `Proposed`, ask for approval before implementing) only for a decision that is hard to reverse, or that constrains how code is written, and that has real trade-offs between alternatives. Record everything else (hosting, file locations, small dependencies) as a line in the spec or plan.
4. If the spec is ambiguous or conflicts with the task, stop and ask — do not guess.

## Definition of done

- `pnpm check`, `pnpm lint` (from M3), `pnpm build` pass
- Task checked off in `docs/plan.md`
- ADR written if a decision meets the criteria in Workflow rule 3
- Devlog entry appended (see below)
- No new client-side JS or tracking without an ADR; no new dependencies without my approval

## Content rules

- Never write or rewrite prose in `content/`: allowed only on explicit request. Otherwise mechanical edits only (frontmatter, moves, renames), no prose changes.
- Frontmatter must satisfy the schema in `src/content.config.ts`; extend the schema rather than bypass it.
- Code samples in notes must be correct and runnable.

## Quality bars

- Lighthouse ≥ 95 on all categories; WCAG 2.2 AA
- Semantic HTML, no layout shift, images via `astro:assets`
- Works without JavaScript
- No third-party trackers, fonts, or scripts loaded at runtime

## Devlog

Append one entry per session to `docs/devlog.md`, newest at the bottom:

```md
## YYYY-MM-DD · <title>

**Milestone:** M<n> · **Sessions:** <count, e.g. 1 or 0.5>

**Goal:** <one sentence, set at the start of the session>

**Approach:**
- <bullets>

**Lessons:**
- <what worked, what didn't, agent corrections; human-reviewed>
```

Keep entries to a few lines. Be honest in Lessons, including agent mistakes; this is source material for an essay on AI-assisted development.

## Style

- Comment only where code needs clarification.
- Prefer platform features (HTML, CSS, Astro built-ins) over dependencies.
- Keep changes surgical; do not refactor unrelated code.
