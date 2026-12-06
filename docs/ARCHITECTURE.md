# Design Market — Frontend Architecture

Status: Proposed technical baseline.
Requires approval before implementation.

## 1. Repository Strategy

The frontend is an independent Git repository.

Recommended repository name:

design-market-frontend

The existing local directory may remain:

design-market

The backend uses separate repositories
and microservices.

Do not create backend services here.

Do not introduce a monorepo.

## 2. Architecture Style

Use a single modular React application.

Use feature-based architecture.

Organize frontend features around product
capabilities rather than blindly mirroring
backend service boundaries.

Do not introduce micro-frontends.

## 3. Target Directory Structure

design-market/
  .github/
    copilot-instructions.md
    workflows/
      ci.yml
  docs/
    PROJECT-SPEC.md
    DESIGN-SYSTEM.md
    SCREEN-SPEC.md
    UX-COPY.md
    USER-FLOW.md
    ENGINEERING-STANDARDS.md
    ARCHITECTURE.md
    API-CONTRACTS.md
    ACCEPTANCE-CRITERIA.md
    references/
  public/
    images/
      boards/
      pins/
      products/
    fonts/
  src/
    app/
      App.tsx
      router.tsx
      providers.tsx
      services.ts
    layouts/
      AppShell/
    pages/
      HomePage/
      DesignWorkspacePage/
    features/
      boards/
      pins/
      auth/
      design-analysis/
      design-result/
      design-sessions/
    shared/
      api/
      config/
      ui/
      hooks/
      lib/
      styles/
    mocks/
      fixtures/
      services/
    main.tsx
  e2e/
  .editorconfig
  .gitignore
  .prettierrc
  .prettierignore
  eslint.config.js
  index.html
  package.json
  package-lock.json
  tsconfig.json
  vite.config.ts
  vitest.config.ts
  playwright.config.ts
  README.md

This is a target structure.

Create directories and files only when needed.

Do not create unused placeholder layers.

The shared/api directory is reserved for
future HTTP integration.

Do not implement an HTTP client prematurely.

## 4. Layer Responsibilities

app:

Application initialization, routing,
providers and service composition.

layouts:

Persistent application shell and navigation.

pages:

Route-level screen composition.

features:

Business capabilities, feature components,
feature state, service contracts and types.

shared:

Reusable UI primitives and business-neutral
infrastructure.

mocks:

Local fixtures and deterministic service
implementations.

e2e:

Complete user workflow tests.

## 5. Dependency Rules

Application composition may import layouts,
pages, features, shared modules and mocks.

Pages and layouts may use public feature
interfaces and shared modules.

Features may use shared modules.

Features may use explicitly approved public
interfaces of other features when required.

Avoid cyclic feature dependencies.

Shared modules must not import features,
pages, layouts or application composition.

Mock implementations may import domain types
and service contracts.

Features must not import mock implementations.

The application layer connects concrete
implementations to their contracts.

## 6. Feature Structure

Example:

features/boards/
  components/
    BoardCard/
      BoardCard.tsx
      BoardCard.module.css
      BoardCard.test.tsx
    BoardGrid/
      BoardGrid.tsx
      BoardGrid.module.css
  hooks/
    useBoards.ts
  services/
    boards.service.ts
  types/
    board.types.ts
  index.ts

Use this structure when appropriate.

Small features may require fewer files.

Do not create every subdirectory by default.

## 7. Feature Ownership

boards:

Board domain model, board discovery,
board card and board grid.

pins:

Pin domain model, pin retrieval,
masonry gallery and pin selection.

auth:

Authentication policy, mock authentication
state and authentication modal.

design-analysis:

Analysis service contract, request lifecycle,
cancellation and loading presentation.

design-result:

Result model, product collage, color palette
and secondary product cards.

design-sessions:

Active design workflow and restoration
of relevant selection context.

Do not implement persistent conversation
history during Phase 1.

## 8. Domain Models

Define stable string identifiers.

Board:

- id
- name
- coverImages
- optional sourceUrl

Pin:

- id
- boardId
- image
- optional title
- optional sourceUrl

ImageAsset:

- src
- alt
- width
- height

Product:

- id
- name
- image
- optional merchantName
- optional purchaseUrl
- optional price
- optional currency

PaletteColor:

- hex
- optional name

CollageItem:

- productId
- x
- y
- width
- height
- layer

DesignResult:

- id
- pinId
- inspirationImage
- products
- palette
- collageItems
- templateId

DesignSession:

- id
- boardId
- selectedPinId when available
- workflow state

These are proposed frontend domain models.

They are not production backend DTOs.

Use normalized collage coordinates.

Validate coordinate bounds and product
references.

Use optional values only when genuinely optional.

Avoid duplicating entire domain entities
across unrelated state objects.

## 9. Service Contracts

Define minimal typed interfaces for:

- Board retrieval.
- Pin retrieval by board.
- Design analysis by pin.
- Simulated authentication when enabled.

Support AbortSignal for cancellable
asynchronous operations.

Use Promise-based contracts.

Keep transport details outside domain contracts.

Do not include HTTP URLs or backend-specific
DTOs in presentation-facing interfaces.

## 10. Service Composition

Use src/app/services.ts as the composition
boundary.

The application creates concrete services.

Provide them through a typed dependency
mechanism suitable for React.

Use Context if justified.

Feature hooks consume service contracts.

Do not allow features to import the
application composition module.

During Phase 1, connect only mock services.

Do not implement alternative Gateway and
direct-API adapters before contracts exist.

## 11. Mock Architecture

Use local typed fixtures.

Use deterministic identifiers.

Provide four example boards.

Provide multiple pins per board.

Every selectable pin must have a corresponding
mock result or a defined error scenario.

Results must match the selected room category
and pin.

Do not return the same bedroom result
for every selected image.

Use locally available image assets.

Provide explicit simulated loading behavior.

Support deterministic error scenarios for tests.

## 12. State Ownership

Route:

Selected board identifier.

Local component state:

Sidebar visibility and transient UI controls.

Workflow reducer:

Selected pin, active request, authentication
gate, analysis state and result.

Shared authentication context:

Simulated authentication status when needed.

Service context:

Configured service implementations.

Do not duplicate route-owned state.

## 13. Asynchronous Workflow

Use discriminated union states.

A success state must contain a valid result.

An analyzing state must identify its request.

An error state must contain recoverable
error information.

Use cancellation and request identity checks.

Ignore stale responses.

Prevent duplicate analysis.

## 14. Styling Architecture

Use:

shared/styles/tokens.css
shared/styles/reset.css
shared/styles/global.css

Use component-local CSS Modules.

Store approved tokens centrally.

Do not introduce a second styling framework.

## 15. Asset Architecture

docs/references:

Visual implementation references.

public/images:

Actual runtime image assets.

Separate board, pin and product assets.

Use stable descriptive file names.

Do not render screenshots of complete screens
as the implemented UI.

Do not depend on remote image services
during Phase 1.

## 16. Future Backend Integration

The backend uses microservices.

Gateway and BFF decisions are unresolved.

The frontend must remain independent of
internal service deployment topology.

Future service implementations may use:

- A centralized Gateway or BFF.
- Explicitly approved public service APIs.

Keep business orchestration on the backend.

Do not expose internal service addresses.

## 17. Testing Architecture

Co-locate unit and component tests.

Keep end-to-end tests under e2e/.

Test the frontend without backend services.

Use deterministic mock fixtures.

## 18. Implementation Phases

Phase 1:
Review and approve architecture.

Phase 2:
Initialize React and quality tooling.

Phase 3:
Implement domain models and mock services.

Phase 4:
Implement design tokens and AppShell.

Phase 5:
Implement Home Page.

Phase 6:
Implement board and pin gallery.

Phase 7:
Implement mock authentication and analysis.

Phase 8:
Implement interactive design results.

Phase 9:
Integrate workflow and restoration behavior.

Phase 10:
Complete testing, CI and visual audit.

Stop for approval after every phase.

## Phase 6 Gallery Architecture

Board navigation and pin presentation remain within the boards and pins
features. The DesignWorkspacePage composes the route-owned board ID, board
navigation, pin loading, pin selection and loading/error states.

The masonry layout is a container-measured, dependency-free composition.
It calculates column count and width from the gallery container using a
236px target, 260px maximum and 16px gap. Pins are distributed into stable
visual columns and use intrinsic dimensions to reserve their aspect ratios.

Pin selection is local to the DesignWorkspacePage in Phase 6. It is an
integration point for the future design-session and analysis workflow and does
not start authentication or analysis.

## 19. Open Architecture Decisions

- Exact backend service boundaries.
- API Gateway or BFF.
- Authentication protocol.
- Production API contracts.
- Long-running analysis transport.
- Production hosting.
- Persistent design sessions.
- Server-state caching strategy.

Do not resolve these decisions prematurely.
## Phase 7C — Latest conversation navigation

ApplicationRoutes owns the latest session ID, board path and stable workspace key.
The workspace remains mounted but hidden while browsing Home or a new gallery.
Selecting a pin promotes the draft to the latest session and replaces the URL
with `/chat/:sessionId`; the same keyed workspace retains its local state.
Declining clears that session and returns to the gallery. Only one latest
session is retained; refresh and unknown session URLs do not restore it.
The personal inspiration space action is disabled and has no route.
Future history requires a session repository and authenticated persistence.
