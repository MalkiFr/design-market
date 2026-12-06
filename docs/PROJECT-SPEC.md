# Design Market — Product Specification

## 1. Product Overview

Design Market is an AI-assisted home design
and visual commerce application.

The application transforms interior design
inspiration into coordinated product
recommendations and color palettes.

The experience combines:

- Conversational AI workspace structure.
- Pinterest-inspired visual discovery.
- Interactive editorial product presentation.
- Direct external purchase interactions.

The application must feel like a professional
AI-powered product rather than a marketing website
or an interior designer portfolio.

## 2. Business Objective

The primary business objective is to generate
qualified product purchase referrals through
affiliate links.

Minimize user effort between discovering an
inspiring design and accessing relevant products.

Prioritize:

- Clear product purpose.
- Visual discovery.
- Minimal interaction cost.
- Relevant product recommendations.
- Direct purchase links.
- User trust and transparency.

## 3. Target Experience

Users should understand immediately that they can
choose an interior design and receive matching
products and a coordinated color palette.

Users should not need to understand the technical
AI or Pinterest integration process.

The interface should be intuitive, lightweight,
welcoming and professional.

## 4. Application Structure

The product contains two primary pages:

1. Home Page.
2. Design Workspace Page.

Both pages share a persistent application shell.

Authentication, analysis loading and design results
are workspace states, not additional primary pages.

The desktop application includes a persistent
right-side navigation sidebar.

The sidebar reinforces the conversational
workspace experience.

## 5. Inspiration Boards

The future application retrieves curated inspiration
boards from the company's Pinterest account.

Board names, images and identifiers are dynamic.

Initial example categories:

- סלון
- חדר שינה
- חדר ילדים
- חדר נוער

These categories are sample data, not a fixed
production taxonomy.

Users must select a specific board.

Do not provide a combined All board or an
aggregated gallery of every board.

## 6. Inspiration Gallery

Display the pins belonging to the selected board.

Use a Pinterest-inspired masonry layout.

Preserve the original image proportions.

Allow users to switch between available boards
without a full page reload.

Selecting a pin initiates the design workflow.

Do not require a separate confirmation page.

## 7. Design Analysis

The future analysis process identifies:

- Interior design style.
- Relevant visual characteristics.
- Coordinated color palette.
- Suitable furniture and decorative products.

The backend will manage the analysis and product
matching workflow.

The frontend displays progress and results.

## 8. Design Results

The primary result is an interactive editorial
design collage.

The collage combines:

- The selected inspiration image.
- Individually positioned product images.
- Direct purchase interactions.

The collage must be composed from independent
elements rather than a single flattened image.

Below the collage, display:

- A coordinated rectangular color palette.
- Compact product cards.

Product cards provide a secondary purchase path.

Products are matching recommendations and are
not necessarily identical to the original items.

Phase 7A preserves the gallery as a continuous workspace.
Pin selection appends the selected inspiration below the gallery
and scrolls the existing workspace owner to the message.
Analysis and design results extend the same conversation in later phases.

## 9. Commerce

In production, selecting a product opens its
verified external merchant destination directly.

Do not introduce:

- Internal product detail pages.
- Intermediate purchase dialogs.
- Shopping cart.
- Internal checkout.
- Buy-all functionality.

Display affiliate disclosure clearly.

Display prices only when reliable and available.

Never fabricate merchant URLs, prices or stock.

## 10. Authentication

Anonymous inspiration browsing is supported.

Authentication may be required before analysis,
depending on the final business decision.

The authentication policy must remain configurable.

The initial prototype uses simulated authentication
without collecting or transmitting real credentials.

Preserve the selected pin when authentication
is opened, completed or cancelled.

## 11. Conversational Experience

The product uses a conversational workspace
presentation without requiring users to type
in order to complete the primary workflow.

Board and pin selections represent user intent.

The system presents the relevant gallery or
design result as a visual response.

Avoid unnecessary conversation bubbles.

Avoid accumulating excessive visual history.

Free-text AI interaction is a future capability.

Do not implement real free-text analysis in Phase 1.

## 12. Phase 1 Scope

Build a working frontend prototype with:

- React and TypeScript.
- Responsive RTL interface.
- Persistent application shell.
- Local inspiration boards and pins.
- Functional board switching.
- Simulated authentication when enabled.
- Automatic simulated analysis.
- Pin-specific mock design results.
- Interactive product collage.
- Copyable HEX colors.
- Compact product cards.
- Simulated purchase interactions.
- Loading, empty and error states.
- Automated tests.

The prototype must run without backend services.

## 13. Out of Scope

- Real Pinterest API.
- Real AI processing.
- Real authentication.
- Personal Pinterest accounts.
- Real affiliate transactions.
- Product search integrations.
- Shopping cart and checkout.
- Favorites and product collections.
- Real conversational AI.
- Backend microservices.
- API Gateway implementation.
- Production deployment.

## 14. Future Architecture

Frontend and backend use separate repositories.

The backend uses microservices.

The frontend remains a single modular application.

The Gateway or BFF decision remains unresolved.

Future integration must be based on actual
approved backend contracts.

## 15. Open Decisions

- Mandatory versus optional authentication.
- Final backend service boundaries.
- Gateway or BFF architecture.
- Authentication and session mechanism.
- Production API contracts.
- Production asset permissions.
- Final affiliate providers.
- Future conversation persistence.

These decisions must not be invented by Copilot.