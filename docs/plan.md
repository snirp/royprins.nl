# Plan

Source of work for humans and agents. Spec: [spec.md](spec.md). Decisions: [adr/](adr/).

**Target: v1 live in 7 sessions (1 h each).** Track actual sessions per milestone; update budgets only with a note why.

Rolling-wave planning: the current milestone has a full checklist, the next has scope bullets, later ones only an outcome and exit criteria. Break down the next milestone when the current one closes.

| Milestone | Budget | Actual |
|---|---|---|
| M1 Process setup | 2 | 2 |
| M2 Walking skeleton, deployed | 1 | |
| M3 Content complete | 1.5 | |
| M4 Design | 2 | |
| M5 Quality and launch | 1.5 | |
| **Total** | **7** | |


## M1 Process setup ✓

- [x] Choose process artefacts: AGENTS.md, spec, plan, ADRs, devlog
- [x] [AGENTS.md](../AGENTS.md)
- [x] [spec.md](spec.md): v1 scope
- [x] [devlog.md](devlog.md)

## M2 Walking skeleton, deployed

- [x] [plan.md](plan.md) (this docuement)
- [ ] ADR 0001: Astro, static output
- [ ] ADR 0002: Cloudflare Pages hosting
- [ ] ADR 0003: content in root `content/` via `glob()` loaders
- [ ] Scaffold Astro (pnpm, TypeScript strict); scripts `dev`, `build`, `check`
- [ ] Move `notes/`, `essays/` to `content/`; add `title` frontmatter, remove body H1
- [ ] `src/content.config.ts`: `notes` and `essays` collections (`title` required, `description` optional)
- [ ] Unstyled `/notes/` and `/notes/<slug>/`
- [ ] Deploy to Cloudflare Pages (`*.pages.dev`)
- [ ] Verify whether full git history is available in the Cloudflare build

## M3 Content complete

- Git-derived dates (ADR 0004, approach depends on M2 finding)
- Description fallback to first paragraph
- Essays routes; list pages with title, date, description
- Home: bio, photo, `mailto:` link, latest entries
- 404 page

## M4 Design

**Outcome:** finished visual identity and dark mode.

**Done when:** font and accent colour chosen; Shiki light/dark themes; colour-scheme toggle works without flash and without JS; Lighthouse unaffected.

## M5 Quality and launch

**Outcome:** v1 live on `royprins.nl`.

**Done when:** CI runs check, lint and build; Lighthouse ≥ 95 in all categories; WCAG 2.2 AA; custom domain live.

## Later

- Essay: building this site methodically with AI agents
- Candidates from spec non-goals (RSS, sitemap, OG images, talks): each needs a spec change first
