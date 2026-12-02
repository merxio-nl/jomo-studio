# JOMO Studio roadmap

## Current iteration — Portfolio & Services Expansion (2026-11-29)

Owner-approved direction: extend the existing portfolio and services without redesigning the current brand or changing the Astro/Tailwind stack. Russian is the editorial source; EN and NL must be naturally localized. Follow WORKFLOW.md, DECISIONS.md, PROJECT.md and existing agent rules.

- [x] P0 — Add ФО English (https://fo-english.com) as a real education-studio website case study. Verify public facts and approved screenshots; describe the bilingual RU/UK site and lead intake integrations only as confirmed. Distinguish implemented/tested functionality from currently enabled production features. No invented outcomes, revenue or lead counts. Add matching EN/RU/NL project entries using the existing schema, routes and components. Released through PR #4, merged into `main` (`14071e1`).
- [ ] P0 — Prepare ALLROUND4YOU testimonial presentation using authentic client feedback. Publication requires client approval of wording, translation and attribution. Until then do not commit the quote, identity details or private correspondence to this public repository; do not render an unapproved testimonial. Use a reusable structure when approved. Status: the reusable `Testimonial` component and the case-study hook exist (`feat/occam-final-release`, awaiting owner review); no testimonial data is committed, so nothing renders. Still blocked on client approval of the exact quotation and attribution.
- [ ] P0 — Add Telegram Commerce as a service, not a fabricated named case study. Describe development for real operating businesses and privately discuss requirements and capabilities. Do not disclose store names, links, screenshots, internal architecture, customer data or financial figures. Do not imply guaranteed revenue or permission to disclose confidential information privately. Status: added as the fourth service group on the homepage on `feat/occam-final-release` (EN/RU/NL copy proposed, awaiting owner approval of wording).
- [x] P0 — Adapt implementation instructions for Codex in VS Code while preserving owner approval, ChatGPT architecture/review and GitHub PR handoff. Keep Claude Code compatibility. AGENTS.md holds the shared rules (see DECISIONS.md ADR-014). Released through PR #3, merged into `main` on 2026-11-30 (`b41742e`); production deployment and live checks passed.
- [ ] P0 — Verify all three locales, responsive layouts, project links, navigation, canonical/hreflang, sitemap, existing contact links and analytics production-only gating. Run npx astro check and npm run build; use Playwright for UI verification and Context7 where external docs matter. Report unavailable checks honestly.
- [ ] P0 — Owner review of Preview, then explicit merge/deploy authorization. Update PROJECT.md with verified public facts and record durable decisions where applicable.

- [ ] P0 — Occam's Razor / Final Commercial Release: homepage reduced to Header → Selected Projects → Services → Contact → compact Footer; primary nav Work / Services / Contact + language selector. Implemented and verified locally on `feat/occam-final-release`; owner review pending. Nothing committed, pushed or deployed.

## Deferred

- Possible brand/design refresh: separate owner-approved scope, not part of this iteration.
- Additional testimonials: obtain permission and authentic feedback first.
- Conversion audit and acquisition experiments: after portfolio expansion; preserve existing business-card URLs and UTM attribution.

## Implementation discipline

Use a dedicated branch and small changes. Preserve existing brand assets, typography, routes, analytics, contact details and SEO unless a separately approved task requires changes. Do not store private evidence or chat transcripts in this public repository. PR description follows WORKFLOW.md. No merge or production deployment without explicit owner approval.
