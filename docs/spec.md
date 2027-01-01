# Spec: royprins.nl

Status: Draft · Owner: Roy Prins

## Purpose

A personal website that publishes technical notes and essays, building credibility as a speaker and software architect. The repository doubles as a showcase of methodical, AI-assisted development (see AGENTS.md, ADRs, devlog).

## Audience

1. **Conference / meetup organisers** — assess expertise and writing quality; need a quick way to make contact.
2. **Fellow developers** — read notes and essays.

The site does not advertise job seeking.

## Goals

- Publish notes and essays with minimal friction: write Markdown, commit, done.
- Signal craft: fast, accessible, clean, no clutter.
- Make contact effortless (email).

## Non-goals (v1)

- Talks, projects/case studies, CV, about page
- RSS, sitemap, tags, series, search, analytics, comments, generated OG images
- Drafts: everything committed is published
- Internationalisation

## Pages

| Route | Content |
|---|---|
| `/` | Short bio, photo, plain `mailto:` link; latest notes and essays |
| `/notes/` | All notes, newest first: title, date, description |
| `/notes/<slug>/` | Note |
| `/essays/` | All essays, newest first: title, date, description |
| `/essays/<slug>/` | Essay |
| `/404` | Not found |

Slug = filename without extension.

## Content model

Two collections, Markdown only (MDX requires an ADR), in `content/notes/` and `content/essays/`.

- **Note:** short, technical, code-focused.
- **Essay:** long-form, opinion/reflection.

Frontmatter:

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Rendered as the page `<h1>`; body must not repeat it |
| `created` | yes | ISO date (`2027-01-01`) |
| `updated` | no | ISO date; written by hand, shown only when present |
| `description` | no | Meta description; falls back to the first paragraph |

Dates are written by hand, not derived from git. The Cloudflare build clones shallowly (verified in M2: depth 1), and git would also count mechanical commits (moves, formatting) as updates. `z.coerce.date()` parses dates as UTC, so render them in UTC.

## Design

- Minimal, typographic, text-first. One accent colour.
- System or self-hosted font; no runtime third-party requests.
- Colour scheme follows OS (`prefers-color-scheme`) with a manual toggle; choice persisted in `localStorage`, applied before first paint (inline script).
- Code blocks: Shiki, light and dark themes matching the colour scheme.
- UI language: English.

## Quality requirements

- Static output, no server runtime.
- No client-side JS except the colour-scheme toggle.
- Lighthouse ≥ 95 in all categories; WCAG 2.2 AA.
- Fully usable with JavaScript disabled (toggle degrades to OS preference).
- Semantic HTML; images via `astro:assets`; no layout shift.

## Hosting

Cloudflare Workers with static assets (`wrangler.jsonc`), built and deployed by Workers Builds on push to `master`, domain `royprins.nl`. Cloudflare as provider: positive prior experience, a free tier that suffices for a static site, and continuity. Workers rather than Pages because Cloudflare's current guidance for new projects points there, and it reads the pinned `packageManager` version. Easy to reverse: the output is a static `dist/`.

- The Cloudflare build is a shallow clone (depth 1), so the build must not depend on git history.
- DNS: registrar stays at TransIP, nameservers point to Cloudflare (M5). Required: Workers custom domains need Cloudflare-managed nameservers.

## Open questions

- Bio text and photo.
- Contact email address.
- Accent colour and font.
