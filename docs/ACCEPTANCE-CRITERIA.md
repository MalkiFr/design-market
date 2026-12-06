# Design Market — Acceptance Criteria

## 1. General

- [ ] Application runs locally without a backend.
- [ ] Application uses React and strict TypeScript.
- [ ] Local mock services provide business data.
- [ ] No real credentials are collected.
- [ ] No production endpoints are fabricated.
- [ ] No unapproved product features are present.

## 2. Application Shell

- [ ] Desktop right sidebar is persistent.
- [ ] Main workspace uses the approved visual style.
- [ ] Sidebar supports starting a new design.
- [ ] Inspiration navigation returns to Home.
- [ ] Navigation does not reload the document.
- [ ] Mobile navigation remains usable.
- [ ] No fake conversation history is displayed.

## 3. Home Page

- [ ] Approved hero heading is displayed.
- [ ] Approved supporting copy is preserved.
- [ ] Board discovery is immediately visible.
- [ ] Board cards use three-image cover compositions.
- [ ] Board names come from mock data.
- [ ] Entire board cards are interactive.
- [ ] Four example cards fit the desktop layout.
- [ ] Mobile board layout is responsive.
- [ ] No combined All board exists.
- [ ] Pinterest attribution is displayed.
- [ ] How It Works is available only through an accessible modal dialog.
- [ ] Desktop How It Works steps use the approved horizontal RTL layout and Lucide icons.

## 4. Gallery

- [ ] Selecting a board displays its pins.
- [ ] Board tabs are dynamic.
- [ ] Active board has a clear selected state.
- [ ] Board switching updates the pin dataset.
- [ ] Gallery uses masonry composition.
- [ ] Gallery pin width is capped at 260px and calculated from container width.
- [ ] Pin aspect ratios are preserved.
- [ ] Entire pin image is selectable.
- [ ] Approved pin CTA is preserved.
- [ ] Source links are separate interactions.
- [ ] No confirmation page is introduced.
- [ ] No unapproved filters are introduced.

## 5. Authentication

- [ ] Authentication requirement is configurable.
- [ ] Authentication opens as a modal when required.
- [ ] Selected pin is preserved.
- [ ] Cancellation returns to the gallery.
- [ ] Cancellation does not start analysis.
- [ ] Simulated success resumes the workflow.
- [ ] Modal supports keyboard navigation.
- [ ] No real credentials are collected.
- [ ] Demo behavior is clearly identified.

## 6. Analysis

- [ ] Analysis starts automatically when permitted.
- [ ] Selected inspiration image remains visible.
- [ ] Approved loading copy is displayed.
- [ ] Mock analysis completes automatically.
- [ ] No manual reveal-results button exists.
- [ ] No fabricated progress percentage is shown.
- [ ] Duplicate analysis requests are prevented.
- [ ] Stale responses cannot replace active results.
- [ ] Errors have a recovery path.

## 7. Result Collage

- [ ] Future result extends below the gallery in the workspace.
- [ ] Actual selected inspiration image is used.
- [ ] Result corresponds to the selected pin.
- [ ] Collage is the primary visual result.
- [ ] Product images are independent elements.
- [ ] Product images are interactive.
- [ ] Collage is not a flattened screenshot.
- [ ] Product interaction regions are usable.
- [ ] Layout is responsive.
- [ ] No product detail modal is introduced.

## 8. Color Palette

- [ ] Palette corresponds to the selected result.
- [ ] Swatches are rectangular.
- [ ] Swatches have equal widths.
- [ ] Swatches are contiguous.
- [ ] HEX values are displayed.
- [ ] Selecting a swatch copies its exact HEX value.
- [ ] Copy feedback is displayed.
- [ ] Clipboard failure is handled.

## 9. Product Cards

- [ ] Compact product cards appear below the collage.
- [ ] Product cards use the same product entities.
- [ ] Product images and names are displayed.
- [ ] Prices are not fabricated.
- [ ] Purchase interactions are clearly identified.
- [ ] Mock purchases do not use fabricated URLs.
- [ ] No cart, checkout or buy-all action exists.
- [ ] No unapproved favorites are present.

## 10. Navigation and Restoration

- [ ] Return to inspiration restores the board.
- [ ] Gallery scroll position is restored.
- [ ] Relevant keyboard focus is restored.
- [ ] New design resets the active workflow.
- [ ] Browser navigation remains consistent.
- [ ] Invalid routes are handled safely.
- [ ] Revisiting a route does not automatically
      trigger duplicate analysis.

## 11. Design Fidelity

- [ ] Approved color tokens are used.
- [ ] Typography follows the design system.
- [ ] Spacing is consistent.
- [ ] Hebrew copy is preserved.
- [ ] RTL direction is correct.
- [ ] Sidebar reflects the conversational concept.
- [ ] Interface does not resemble a marketing site.
- [ ] No unnecessary decorative elements exist.
- [ ] Visual deviations are documented.
- [ ] Each screen has received visual approval.

## 12. Responsive Verification

Review proposed test viewport widths:

- 1440px desktop.
- 1024px compact desktop.
- 768px tablet.
- 390px mobile.
- 320px narrow mobile.

- [ ] No page-level horizontal overflow.
- [ ] Text remains readable.
- [ ] Board cards remain usable.
- [ ] Gallery remains usable.
- [ ] Sidebar adapts appropriately.
- [ ] Collage remains interactive.
- [ ] Product cards remain accessible.

## 13. Accessibility

- [ ] Semantic HTML is used.
- [ ] Keyboard navigation works.
- [ ] Focus indicators are visible.
- [ ] Modal focus is managed.
- [ ] Interactive images have accessible names.
- [ ] Status changes are announced appropriately.
- [ ] Contrast is checked.
- [ ] Reduced-motion preferences are respected.
- [ ] WCAG 2.2 AA is the target.

## 14. Architecture

- [ ] Feature-based structure is preserved.
- [ ] Pages compose features.
- [ ] Shared modules remain business-neutral.
- [ ] Service contracts are typed.
- [ ] Mock implementations are replaceable.
- [ ] UI components do not import mock fixtures.
- [ ] Feature dependency boundaries are respected.
- [ ] No circular dependencies are detected.
- [ ] No unnecessary backend code exists.
- [ ] No speculative infrastructure exists.

## 15. Code Quality

- [ ] Naming conventions are consistent.
- [ ] TypeScript strict checks pass.
- [ ] ESLint checks pass.
- [ ] Formatting checks pass.
- [ ] Unused imports and dead code are removed.
- [ ] State is not unnecessarily duplicated.
- [ ] Effects and asynchronous operations are cleaned up.
- [ ] Dependencies are justified.

## 16. Performance

- [ ] Images use appropriate dimensions.
- [ ] Offscreen images are lazy-loaded where suitable.
- [ ] Image layout space is reserved.
- [ ] Critical images are not unnecessarily delayed.
- [ ] No unnecessary optimization abstractions exist.

Production performance targets:

LCP: 2.5 seconds or less.
CLS: 0.1 or less.
INP: 200 milliseconds or less.

These are targets, not guaranteed prototype results.

Record measurement conditions.

Do not claim production Core Web Vitals
from local development measurements alone.

## 17. Automated Verification

Run:

npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
npm run test:e2e

- [ ] Applicable checks have been executed.
- [ ] Actual outcomes are documented.
- [ ] Core workflow tests pass.
- [ ] Failed checks are reported.
- [ ] Unavailable checks are reported.
- [ ] No validation rules were disabled.

## 18. Independent CI

- [ ] GitHub Actions workflow is configured.
- [ ] CI uses npm ci.
- [ ] CI runs independent frontend checks.
- [ ] CI does not require backend services.
- [ ] Production deployment is not configured
      without approval.

## 19. Final Approval

The implementation is complete only after:

- Functional workflow verification.
- Engineering quality verification.
- Responsive review.
- Accessibility review.
- Visual approval.
- Documentation of unresolved requirements.

A successful build alone is not sufficient.

Do not mark criteria complete without evidence.