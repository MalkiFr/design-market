# Design Market — API Integration Contracts

Status: Integration planning only.

No production API contract has been supplied.

## 1. Integration Context

The frontend is an independent repository.

The backend uses microservices.

The API Gateway or BFF decision is unresolved.

Do not assume that a Gateway exists.

Do not expose internal service addresses.

## 2. Current Implementation

Phase 1 uses local mock services only.

The application must run without:

- Backend services.
- API credentials.
- Pinterest credentials.
- AI credentials.
- Authentication tokens.
- External API configuration.

## 3. Required Business Capabilities

The future frontend requires capabilities for:

- Retrieving available inspiration boards.
- Retrieving pins for a selected board.
- Initiating design analysis.
- Receiving design analysis results.
- Authentication when required.
- Retrieving verified product destinations.

These are business capabilities, not approved
HTTP endpoints.

## 4. Frontend Service Boundaries

Proposed frontend service interfaces:

BoardService:

getBoards(signal?)

PinService:

getPins(boardId, signal?)

DesignAnalysisService:

analyzePin(pinId, signal?)

MockAuthService:

Simulated sign-in and sign-out operations.

Exact TypeScript signatures must be defined
during the architecture implementation phase.

Keep the contracts minimal.

Do not invent production request or response DTOs.

## 5. Board Data Requirements

The frontend requires:

- Stable board identifier.
- Board display name.
- Available cover images.
- Optional original source destination.

The board dataset is dynamic.

Do not hardcode production board names.

## 6. Pin Data Requirements

The frontend requires:

- Stable pin identifier.
- Associated board identifier.
- Image asset.
- Original image dimensions when available.
- Optional title.
- Optional original Pinterest destination.

Preserve image proportions.

## 7. Design Result Requirements

The frontend requires:

- Association with the selected pin.
- Selected inspiration image.
- Matching product entities.
- Coordinated HEX palette.
- Sufficient data to construct the collage.

Collage layout may be generated on the
frontend from approved templates or supplied
through a future backend contract.

The final responsibility is unresolved.

## 8. Product Data Requirements

The frontend requires:

- Stable product identifier.
- Product name.
- Product image.
- Verified purchase destination when available.

Optional data:

- Merchant name.
- Verified price.
- Currency.
- Availability.

Never fabricate missing product information.

## 9. Long-Running Analysis

Design analysis may involve multiple
backend services.

The backend owns workflow orchestration.

The frontend must not directly orchestrate
Pinterest, AI and product microservices.

Future transport options may include:

- Standard HTTP response.
- Job identifier with polling.
- Server-Sent Events.
- WebSocket.

Do not implement any transport strategy
before the actual contract is approved.

## 10. Contract Versioning

Prefer backend-owned OpenAPI specifications
for HTTP APIs when available.

Use independently versioned contracts.

Prefer generated TypeScript transport types.

Do not manually duplicate generated DTOs.

Do not invent OpenAPI documents.

Do not import backend implementation code.

## 11. Domain Mapping

Keep frontend domain models independent
of transport-specific details.

Introduce DTOs and mappers when external
and internal structures differ.

Validate untrusted responses at runtime.

Generated TypeScript types alone do not
provide runtime validation.

## 12. HTTP Infrastructure

Future HTTP infrastructure belongs in:

src/shared/api/

Feature-specific API operations belong
inside the relevant feature.

Do not implement the HTTP layer in Phase 1
unless a real integration is authorized.

## 13. Authentication

The production authentication mechanism
has not been selected.

Do not assume JWT storage, cookies,
OAuth implementation or refresh behavior.

Do not store real credentials.

Do not expose provider secrets.

Production authentication requires
approved security and backend contracts.

## 14. Configuration

Future public endpoint configuration may
use environment variables.

Vite client environment variables are public.

Never place secrets in frontend environment
variables.

Do not require .env configuration for
the initial mock application.

## 15. Error Handling

Future integrations must define:

- Error response structure.
- Authentication failures.
- Authorization failures.
- Rate limits.
- Retry policy.
- Timeout policy.
- Cancellation behavior.

Do not invent server error codes.

Do not automatically retry non-idempotent
operations without an approved strategy.

## 16. Pinterest Integration

Production integration uses the company's
approved Pinterest access.

The frontend must not expose Pinterest
access tokens or provider secrets.

Actual asset usage, caching and processing
must follow the applicable approved terms.

Do not claim that specific processing
permissions have been independently verified.

## 17. Affiliate Integration

Production merchant destinations must
come from verified product data.

Use the supplied affiliate destination.

Do not generate arbitrary affiliate URLs.

Do not display invented prices or stock.

## 18. Pending Backend Decisions

- Public API entry point.
- Gateway or BFF.
- Actual endpoint definitions.
- DTO schemas.
- Authentication protocol.
- Analysis lifecycle.
- Error contract.
- Pagination.
- Rate limits.
- Cache policies.
- Product availability refresh.
- Affiliate attribution.
- Collage layout ownership.

All items remain unresolved until supplied
by the backend architecture and contracts.