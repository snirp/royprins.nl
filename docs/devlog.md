# Devlog

## 2026-12-31 — Process setup, agent instructions, spec
- Goal: Set up a methodical, AI-assisted workflow before writing any code; define v1 scope.
- Approach: Chose artefacts (AGENTS.md, spec, plan, ADRs, devlog). Wrote AGENTS.md and spec.md through rounds of structured questions from the agent, with decisions made by me.
- Lessons:
  - Structured question rounds worked well; scope shrank sharply (v1 = home, notes, essays; no RSS, tags, drafts).
  - Agent proposed deriving title from the H1; corrected to required `title` frontmatter.
  - Agent wrote AGENTS.md ahead of the repo (refers to `content/`, `pnpm lint` that don't exist yet).
  - Devlog format iterated three times (per-day files → single file → Goal/Approach/Lessons); simpler won.
  - Agent-written lessons need human review; agents underreport their own mistakes.
