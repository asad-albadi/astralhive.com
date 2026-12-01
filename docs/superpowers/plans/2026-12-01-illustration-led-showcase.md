# Illustration-led showcase implementation plan

> **For agentic workers:** Use executing-plans to implement this plan inline, with test-driven-development and one final read-only code review.

**Goal:** Implement the approved landscape website and a PixelCraft-first FOSS screenshot slideshow.

**Architecture:** Keep data-driven React sections. Extend FOSS records with real local screenshots; isolate slideshow state/timing in `FossShowcase.tsx`. Replace the previous section styles with the approved design and retain accessible navigation.

**Tech Stack:** React 18, TypeScript, Vite, plain CSS, Playwright/axe, Sharp for image optimization.

**Spec:** `docs/superpowers/specs/2026-12-01-illustration-led-showcase.md`.

## Global constraints
- Montserrat; approved logos; one continuous sky and transparent landscape.
- Three SaaS platforms and five FOSS projects; PixelCraft first and its Android link preserved.
- Real screenshots and icons, no invented UI or results; fallback Lucide mark for streamdock-n3.
- Preserve astralhive.om and Linktree; no deployment in this task.
- Work in the current checkout on a feature branch for the user's live-preview preference.

## Review focus
- Timer must stop on focus/selection and respect reduced motion, including preference changes.
- Screenshot, selected program and outbound actions must remain synchronized.
- Wrap-around controls and resumed rotation must work after manual selection.
- Images must be contained and controls usable at 320px and 200% text.
- No empty carousel test assertions or stale selectors after removing the old hero panel.

## Task 1: FOSS slideshow and real media
- [x] Update `test/e2e/site.spec.ts` for named slideshow, PixelCraft-first selection, all project destinations, images and Android actions.
- [x] Add tests for wrap-around, auto-advance, pausing, focus and reduced-motion changes; run and observe the missing-feature failures.
- [x] Import real repository captures to `src/assets/screenshots/`, add required FOSS screenshot metadata in `src/data.ts`, and reorder PixelCraft first.
- [x] Create `src/components/FossShowcase.tsx`, connect it from `Projects.tsx`, and implement synchronized selection, 7-second rotation, visibility/focus/motion handling and manual controls.
- [x] Run slideshow tests and fix any implementation failures.

## Task 2: Approved page design
- [x] Replace the old parallax test with continuous-landscape containment and contrast/layout checks; observe its failure before implementation.
- [x] Copy the preview's transparent landscape into `src/assets/`; update `Hero.tsx`, `App.tsx`, navigation, services, studio/contact and footer to the approved composition.
- [x] Replace obsolete section styles in `src/styles/sections.css`; remove the global background mask in `src/index.css`, refine tokens and layout styles as necessary.
- [x] Preserve section anchors, site metadata and keyboard/mobile-menu behavior.
- [x] Run the complete browser suite, brand tests and production build. Inspect desktop/mobile screenshots and enlarged text.

## Task 3: Review and delivery
- [x] Document source URLs, adapted landscape provenance, slideshow controls and validation in README.
- [x] Request a fresh read-only review; address important findings and rerun affected checks.
- [x] Confirm the live preview works at port 5173 and summarize changes with the result; keep production unchanged.

## Execution record
- User approved the design and said implementation can start; no additional approval gate.
- Baseline: source branch `main` clean at `552eea7`; current task runs on `feat/illustration-led-showcase`.

- Task 1 complete: five real screenshot assets, PixelCraft-first order, program icons, synchronized selectors/captions/actions, rotation and manual controls. Missing-feature tests failed before implementation.
- Task 2 complete: approved transparent landscape and continuous sky, simplified SaaS/studio/services sections, explicit Platforms/Open source navigation, no decorative parallax. Landscape test failed before implementation.
- Review: fresh reviewer found touch-generated hover blocking Play and mobile controls too far from the screenshot. Both received regression coverage; the touch test failed before the fix and passes after it. Mobile selectors now form a compact grid above the image, with controls directly below it. Reviewer verified fixes and reported no remaining important findings.
- Enlarged-text checks found MovieMaker.rs caption overflow and a 320px navigation gap overflow; both fixed. Source image proportions are preserved.
- Final validation: `npm test` 9/9, `npm run build` successful, `TEST_PREVIEW=1 npm run test:e2e -- --workers=2` 16/16, `git diff --check` clean. Desktop and mobile screenshots inspected, dev preview verified on port 5173.
- Delivery approval: the user approved the implemented design and sequential navigation, then explicitly requested commit, push, and production deployment. Final pre-publication validation repeated: 9 brand tests and 16 production-output browser tests pass; build and whitespace checks pass.
