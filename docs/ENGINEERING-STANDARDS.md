# Design Market — Engineering Standards

## 1. Technology Stack

Use:

- React.
- TypeScript.
- Vite.
- React Router.
- CSS Modules.
- CSS custom properties.
- Lucide React.
- npm.

Quality tools:

- ESLint.
- Prettier.
- Vitest.
- React Testing Library.
- Playwright.

Use compatible stable versions.

Document the required Node.js version.

Do not introduce additional frameworks
without explicit approval.

## 2. Naming Conventions

React components:
PascalCase

Component files:
BoardCard.tsx

Component directories:
BoardCard/

Feature directories:
kebab-case

Functions and variables:
camelCase

Hooks:
useSomething

Types and interfaces:
PascalCase

Global constants:
UPPER_SNAKE_CASE

Service files:
boards.service.ts

Type files:
board.types.ts

CSS Modules:
BoardCard.module.css

CSS module class names:
camelCase

Test files:
BoardCard.test.tsx

Event handlers:
handlePinSelect

Event callback props:
onPinSelect

Use English for code identifiers and
technical documentation.

Use approved Hebrew for user-facing text.

## 3. TypeScript

Enable strict compiler options.

Avoid explicit and implicit any.

Use unknown for untrusted external data.

Narrow types safely.

Use discriminated unions for workflow states.

Use explicit contracts at module boundaries.

Avoid unsafe type assertions.

Avoid non-null assertions unless justified.

Do not suppress compiler errors.

Prefer readonly data where mutation is
not required.

## 4. React

Use functional components.

Follow the Rules of Hooks.

Keep state local whenever practical.

Do not duplicate derived state.

Do not store values that can be calculated
from existing state without a clear reason.

Use stable entity identifiers as list keys.

Do not use array indexes for dynamic,
reorderable business entities.

Use effects for synchronization with
external systems.

Do not use effects for ordinary calculations.

Clean up timers, subscriptions and requests.

Use Context only for genuinely shared state.

Use reducers for complex workflow transitions.

Do not introduce Redux during Phase 1.

## 5. Component Responsibilities

Keep components focused.

Separate presentation from data access.

Separate complex business logic from JSX.

Prefer composition over inheritance.

Extract meaningful reusable components.

Do not create unnecessary wrappers.

Do not split trivial markup into separate
components solely to reduce line counts.

Avoid oversized components with unrelated
responsibilities.

## 6. Dependency Boundaries

Follow the dependency rules defined in
ARCHITECTURE.md.

Avoid circular dependencies.

Do not import another feature's private
implementation.

Use explicit public feature exports.

Do not create global barrel files that
obscure dependency boundaries.

Do not import mock fixtures into UI components.

## 7. State Management

Use:

- useState for local UI state.
- React Router for route-owned state.
- useReducer for analysis workflow state.
- Context for shared services and necessary
  shared application state.

Avoid duplicate sources of truth.

Do not add a global store without evidence
that it is needed.

## 8. Data Access

Use typed service contracts.

Keep mock services deterministic.

Keep service implementations replaceable.

Do not hardcode business fixtures in JSX.

Handle asynchronous cancellation.

Prevent stale responses.

Prevent duplicate analysis requests.

Handle loading, empty, success and error states.

## 9. Styling

Use centralized CSS design tokens.

Use CSS Modules for component styles.

Use shared global styles for:

- Reset.
- Typography.
- Design tokens.
- Application-wide accessibility rules.

Use CSS logical properties.

Avoid duplicated style rules.

Avoid unnecessary inline styles.

Allow computed styles for dynamic collage
positions and color swatches.

Do not routinely use !important.

## 10. Performance

Optimize actual bottlenecks.

Prioritize image performance.

Use appropriately sized image assets.

Reserve image dimensions.

Lazy-load offscreen images.

Do not lazy-load critical visible images
when it harms initial loading performance.

Use responsive image sources when available.

Avoid unnecessary component rerenders.

Do not add useMemo, useCallback or React.memo
indiscriminately.

Use code splitting where justified.

Avoid unnecessary dependencies.

Measure before introducing complex optimizations.

## 11. Accessibility

Use semantic HTML.

Support keyboard navigation.

Use native buttons and links appropriately.

Provide accessible names for interactive images.

Maintain visible focus states.

Manage modal focus correctly.

Announce important asynchronous state changes.

Respect reduced-motion preferences.

Target WCAG 2.2 AA.

## 12. Security

Never expose API secrets.

Never store real credentials in mock services.

Never use real authentication tokens
during Phase 1.

Avoid unsafe HTML injection.

Validate external merchant destinations
when real integrations are introduced.

Use safe external-link attributes.

Treat Vite client environment variables
as publicly accessible.

## 13. Error Handling

Use explicit error states.

Do not silently swallow errors.

Provide user-friendly error messages.

Keep technical details separate from
user-facing copy.

Do not log credentials or sensitive data.

## 14. Testing

Use Vitest for unit tests.

Use React Testing Library for component tests.

Use Playwright for end-to-end tests.

Co-locate unit and component tests.

Place E2E tests under e2e/.

Test observable user behavior.

Avoid brittle implementation-specific tests.

Cover:

- Board loading and switching.
- Pin selection.
- Authentication cancellation.
- Automatic analysis.
- Stale response protection.
- Pin-specific results.
- Product interaction.
- HEX copying.
- Scroll restoration.
- New design reset.

## 15. Quality Scripts

Configure:

npm run dev
npm run build
npm run preview
npm run lint
npm run format
npm run format:check
npm run typecheck
npm run test
npm run test:e2e

The test script must support non-interactive
execution in CI.

Type checking must be explicitly performed.

Do not assume Vite transpilation provides
complete TypeScript validation.

## 16. Package Management

Use npm consistently.

Commit package-lock.json.

Use npm ci in CI.

Document dependency requirements.

Avoid unnecessary package installation.

Do not force dependency upgrades without
approval.

## 17. Git

Use an independent frontend repository.

Keep changes focused.

Use descriptive commit messages.

Recommended commit convention:

feat:
fix:
refactor:
test:
docs:
chore:

Do not commit node_modules, build output
or private environment files.

Do not perform destructive Git operations
without explicit approval.

## 18. Continuous Integration

Configure independent GitHub Actions CI.

Run:

- Dependency installation.
- Lint.
- Formatting verification.
- Type checking.
- Unit and component tests.
- Production build.
- End-to-end tests.

CI must not require backend services.

Do not configure production deployment yet.

## 19. Maintainability

Apply DRY, KISS, YAGNI and SOLID where useful.

Prefer clear code over clever code.

Avoid speculative abstractions.

Remove dead code and unused imports.

Document non-obvious architectural decisions.

Do not leave unexplained TODO comments.

Do not create empty architectural layers
solely to match a directory diagram.

## 20. Verification

A development phase is complete only when
its applicable checks have been executed.

Report actual outcomes.

Report unavailable checks.

Do not claim tests passed if they were not run.

Do not disable rules to hide errors.