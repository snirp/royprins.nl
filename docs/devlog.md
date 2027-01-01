# Devlog

One entry per session, newest at the bottom. Format: see [AGENTS.md](../AGENTS.md#devlog).

## 2026-12-31 · Process setup, agent instructions, spec

`Milestone 1`

**Goal:** Set up a methodical, AI-assisted workflow before writing any code; define v1 scope.

**Approach:**
- Chose artefacts: AGENTS.md, spec, plan, ADRs, devlog.
- Wrote AGENTS.md and spec.md through rounds of structured questions from the agent, with decisions made by me.

**Lessons:**
- Structured question rounds work well to demarcate scope
- Spec file seems like an essential starting point
- Simple format for devlog works best (single file)
- These lessons lean heavily on personal experience, so agents can contribute little here


## 2027-01-01 · Walking skeleton

`Milestone 2`

**Goal:** Site live on Cloudflare Workers, rendering the constructor-injection note; ADR 0001 written; git history availability in the Cloudflare build verified.

**Approach:**
- Drafted plan.md with milestones and a session budget
- Timeboxed the first session.
- Verified the Cloudflare build: shallow clone, 1 commit. Git-derived dates dropped in favour of frontmatter dates; recorded in the spec, no ADR needed.

**Lessons:**
- Add lessons learned as I am working
- Own the key documents: plan, spec, ADR. This ownership is what makes a developer the driver rather than passenger.
- Guard against early detail. Agent will happily output a detailled planning a few milestones ahead, but this is counterproductive for several reasons (increase of my mental load, increased maintanance load, falling short of detailed goals)
- Guard against mechanical output. Without proper instructions, the agent adds ADRs for trivial decisions, generating output that dillutes the context and requies developer focus
- A spec assumption (full git history at build time) was only tested late, by deploying the skeleton. The deploy found it wrong; test such assumptions as early as possible.
- Plans need (iterative) refinement. They can be refined as you go along, but scope and budget will suffer
- ...
