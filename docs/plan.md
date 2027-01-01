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

- [X] Choose process artefacts: AGENTS.md, spec, plan, ADRs, devlog
- [X] [AGENTS.md](../AGENTS.md)
- [X] [spec.md](spec.md): v1 scope
- [X] [devlog.md](devlog.md)

## M2 Walking skeleton, deployed

- [X] [plan.md](plan.md) (this docuement)
- [X] ADR 0001: Astro, static output
- [X] Record hosting (Cloudflare Workers with static assets) in [spec.md](spec.md); no ADR, easy to reverse
- [X] Licences: MIT for code, CC BY 4.0 for content ([LICENSE](../LICENSE), [LICENSE-CONTENT](../LICENSE-CONTENT))
- [X] Scaffold Astro: minimal template, no integrations, `.gitignore`; scripts `dev`, `build`, `check`; `tsconfig` extends `astro/tsconfigs/strictest`; `site: 'https://royprins.nl'`, `trailingSlash: 'always'`, `build.format: 'directory'`
- [X] Pin toolchain: exact Astro version and `saveExact` in `pnpm-workspace.yaml`; `packageManager` (pnpm) and Node version (`.nvmrc`, `engines`)
- [X] Move `notes/` to `content/`; add `title` frontmatter, remove body H1
- [X] `src/content.config.ts`: `notes` collection (`title` required, `description` optional)
- [X] Unstyled `/notes/` and `/notes/<slug>/`
- [X] Add `wrangler.jsonc` (static assets from `dist`)
- [X] Deploy to Cloudflare Workers (`*.workers.dev`): connect the GitHub repo in Workers Builds (manual); build command `pnpm build`, deploy command `npx wrangler deploy`
- [X] Verify git history in the Cloudflare build: shallow clone, 1 commit available. Outcome: dates live in frontmatter, not git ([ADR 0002](adr/0002-store-dates-in-frontmatter.md))
- [ ] Restore the Cloudflare build command to `pnpm build` (manual)

## M3 Content complete

- Lint and format (new dependencies, approve first): ESLint (`typescript-eslint`, `eslint-plugin-astro` with a11y rules) and Prettier (`prettier-plugin-astro`); `.editorconfig`; `pnpm lint` runs both
- `essays` collection (`essays/` moved to `content/`)
- Dates in frontmatter (ADR 0002, once accepted): `created` required and `updated` optional in the schemas; add `created` to the existing note
- Description fallback to first paragraph
- Essays routes; list pages with title, date, description
- Home: bio, photo, `mailto:` link, latest entries
- 404 page
- Conventions section in AGENTS.md, derived from the real code

## M4 Design

**Outcome:** finished visual identity and dark mode.

**Done when:** font and accent colour chosen; Shiki light/dark themes; colour-scheme toggle works without flash and without JS; Lighthouse unaffected.

## M5 Quality and launch

**Outcome:** v1 live on `royprins.nl`.

**Done when:** readme.md updated (commands, pointers to docs); CI runs check, lint and build; Lighthouse ≥ 95 in all categories; WCAG 2.2 AA; custom domain live.

## Later

- Essay: building this site methodically with AI agents
- Candidates from spec non-goals (RSS, sitemap, OG images, talks): each needs a spec change first
