# Portfolio Refresh Implementation Plan

> Execute inline using superpowers:executing-plans. User approved the light editorial direction and immediate implementation.

**Goal:** Bring the portfolio into agreement with the latest CV, with a restrained editorial presentation.
**Architecture:** Static semantic HTML, responsive CSS and progressively enhanced navigation. No build dependency.
**Tech Stack:** HTML, CSS, JavaScript; Playwright for browser verification.
**Spec:** ../specs/2026-12-18-portfolio-design.md

## Global Constraints
Vietnamese content, exact CV dates and metrics, original PDF download, off-white/black/olive palette, no fabricated project screenshots or availability claims.

## Review Focus
Mobile overflow; keyboard navigation and menu state; no-JavaScript readability; reduced motion; relative assets on GitHub Pages.

### Task 1: Content and layout
- [x] Replace index.html with hero, selected work, six employers, skill groups, education and contact.
- [x] Add original CV to assets; update metadata and semantic landmarks.
- [x] Build editorial responsive styles in style.css, retaining existing anchor IDs.

### Task 2: Interaction and verification
- [x] Replace main.js with accessible mobile navigation and current-section enhancement.
- [x] Check desktop/mobile dimensions, anchors, menu keyboard behavior, PDF bytes, no-JS and reduced-motion states with Playwright.
- [x] Inspect screenshots and resolve material issues; run git diff --check.

### Task 3: Design handoff and delivery
- [x] Figma handoff cancelled by user; deliver code directly.
- [x] Obtain independent final review; fix material findings.
- [x] Commit changes on work branch and provide reviewable output, clearly identifying publishing status.

## Validation record

Browser checks pass at 320, 390, 768, 1024 and 1440px: no overflow, six employers, valid anchors, mobile menu, Escape and focus, byte-identical PDF response, reduced motion, no-JavaScript navigation, no runtime errors. Independent review found no material issues and additionally checked intermediate widths.

UI-UX Pro Max was read from the public nextlevelbuilder/ui-ux-pro-max-skill repository. The initial combined design-system search mismatched the brief; the focused editorial minimalism search returned Minimalism & Swiss Style. User-approved off-white/olive palette takes precedence. Applied mobile text sizing, focus states, vector icons and comfortable touch targets.
