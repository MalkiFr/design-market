# Design Market — Screen Specification

## 1. Application Shell

Component: AppShell.

The shell is shared by both primary pages.

Desktop structure:

- Persistent right sidebar.
- Flexible main workspace.
- Minimal top utility area.
- Scrollable main content.

The shell must feel like a conversational
AI application rather than a marketing website.

### Sidebar

Display:

- Design Market wordmark.
- New design primary action.
- Workspace section label.
- Current design workspace item.
- Inspiration boards navigation.
- Authentication or account action.

The workspace section label is:
המרחב שלי

Use the warm surface background.

Use restrained outline icons.

Use a subtle selected-item background.

Do not add fake conversation history.

Do not add unapproved navigation sections.

New design resets the active workflow.

Inspiration boards returns to the home view.

### Main Utility Area

Provide the How It Works action.

Provide contextual return navigation when needed.

Avoid duplicate navigation menus.

### Composer

A future free-text composer may be represented
as a clearly disabled preview.

It must not imply working AI functionality.

Do not collect or submit free-text requests
during Phase 1.

Final composer visibility and placement require
visual approval.

## 2. Home Page

Route: /

Purpose:

Introduce the product and allow immediate
selection of an inspiration board.

### Content Order

1. Centered hero heading.
2. Supporting value proposition.
3. Short functional explanation.
4. Board section heading.
5. Inspiration board cards.
6. Shared Pinterest attribution.
7. Pinterest attribution and demo notice.

Use the exact copy from UX-COPY.md.

### Hero

Use centered typography.

Do not use a split hero layout.

Do not use a large decorative hero image.

Do not add search, filters or marketing CTAs.

### Board Grid

Display boards from the board service.

For the initial four-board example:

- Four cards in one row on desktop.
- Two cards per row on mobile.

Each board card uses three cover images:

- One large image.
- Two smaller stacked images.

Display the board name below the cover.

Selecting any part of a board card opens
the Design Workspace for that board.

Do not display an All board.

### How It Works

How It Works is an on-demand centered modal dialog.
It is not displayed as a permanent section on the home page.

The utility action opens it without changing the route.
The dialog presents three horizontal steps in desktop RTL order.
Step icons are Image, LayoutDashboard and ShoppingBag.

Dismissal is available through the close button, Escape and backdrop.
The close control is on the physical upper-left.
The desktop opening and closing motion is restrained, and reduced-motion users receive no transform motion.

## Continuous Conversation Workspace

The selected pin remains in the gallery and is also presented below the
gallery as a single user-originated visual message.
The gallery is not replaced. The URL becomes `/chat/:sessionId` while the same workspace stays mounted.
The existing AppShell `.main` element is the intentional vertical scroll owner.

### Inspiration Gallery

The Design Workspace route displays:

- Compact return navigation.
- The `איזה עיצוב אהבתם?` heading.
- Short supporting copy.
- Dynamically generated board navigation.
- A real-image masonry gallery.
- Shared source attribution and the local demo disclosure.

The masonry layout calculates its columns from the actual gallery container width.
Desktop pins target 236px, cap at 260px and use 16px gaps.
Mobile uses practical two-column sizing or one column on very narrow screens.
Pins retain intrinsic proportions.
Selecting a pin preserves its board and pin identifiers for the future analysis workflow.

## 3. Design Workspace

Suggested route:

/design/:boardId (gallery)
/chat/:sessionId (latest conversation)

This page contains multiple workflow states.

States:

- Gallery.
- Authentication modal.
- Analyzing.
- Result.
- Error.

Do not create separate primary pages
for these states.

### Gallery State

Display:

- Return navigation.
- Relevant conversational selection context.
- Gallery heading.
- Supporting explanation.
- Dynamic board navigation tabs.
- Masonry pin gallery.
- Shared Pinterest attribution.

The selected board tab uses an olive underline.

Board tabs represent different board datasets,
not filters applied to the current pins.

Switching boards replaces the pin dataset.

Use stable board and pin identifiers.

Do not add search, sorting or category filters.

### Pin Cards

Preserve original image aspect ratios.

The full image is selectable.

Use the approved action:

אני רוצה עיצוב כזה

Show the action on desktop hover and focus.

Provide a visible affordance on touch devices.

Selecting a pin initiates the workflow directly.

Do not add a confirmation step.

The original Pinterest source link is separate
from the design selection action.

Activating the source link must not trigger
design analysis.

## 4. Authentication Modal

Authentication is a configurable workflow gate.

When enabled, selecting a pin opens a modal
if the user is not authenticated.

The underlying workspace remains visible.

The selected pin remains preserved.

Use a centered modal card with a backdrop.

Support keyboard focus management.

Support Escape and explicit cancellation.

Restore focus after cancellation.

Use the approved authentication copy.

In Phase 1:

- Authentication is simulated.
- Do not collect real passwords.
- Do not connect to Google.
- Do not send emails.
- Clearly identify the demo behavior.

Do not navigate to a separate login page.

After simulated authentication, automatically
continue with the selected pin.

## 5. Analysis State

Replace the gallery content with the active
analysis presentation.

Retain the application shell.

Display:

- The selected inspiration image.
- A concise user-selection context.
- A subtle loading indicator.
- Approved analysis text.

The selected image remains visible.

Use automatic completion in mock mode.

Do not require a Show Results button.

Do not display fabricated completion percentages.

Prevent duplicate requests.

Allow stale or cancelled operations to be ignored.

## 6. Result State

The future result extends the continuous Design Workspace
conversation below the gallery.

Retain the application shell.

### Content Order

1. Return navigation.
2. Selected inspiration context.
3. Result heading and supporting text.
4. Interactive editorial collage.
5. Purchase interaction guidance.
6. Color palette.
7. Compact product cards.
8. Recommendation disclosure.
9. Affiliate disclosure when applicable.
10. Continue-design action.

### Interactive Collage

The collage is the primary visual result.

It must include:

- The actual selected inspiration image.
- Individually rendered product images.
- Product-specific interaction regions.
- Subtle external-link indicators.

Use a continuous composition rather than
a grid of independent product cards.

Use controlled positioning and layering.

Use transparent product cutouts where available.

Do not flatten the entire collage into one image.

The product image itself must be interactive.

Use the same product identifier and destination
for the collage item and its secondary card.

### Collage Layout

Use a responsive composition container.

Store product positions as normalized
coordinates relative to the canvas.

Allow template-specific positioning.

Prevent unintended overlap of interactive regions.

Maintain readable and usable mobile interactions.

Do not assume one bedroom composition works
for every room category.

The exact template dimensions and coordinates
require visual approval.

### Product Interaction

Production behavior:

Open the verified merchant destination
directly in a new tab.

Prototype behavior:

Use a clearly identified simulated purchase
action without fabricated merchant URLs.

Do not open an internal product detail modal.

Do not add an internal checkout.

### Color Palette

Display equal-width contiguous rectangles.

Use the colors belonging to the selected result.

Display HEX values beneath the rectangles.

Clicking a color copies its HEX value.

Provide accessible feedback.

### Secondary Product Cards

Display compact cards below the collage
and palette.

Each card contains:

- Product image.
- Product name.
- Verified price only when available.
- Direct purchase action.

Use a compact responsive row or grid.

Do not allow these cards to dominate the collage.

Do not add cart or favorite controls.

### Continue Design

Display the approved continuation question
and action from UX-COPY.md.

Returning to inspiration restores the selected
board and previous gallery position.

New design returns to the home view.

## 7. Error and Empty States

Support:

- No boards.
- No pins.
- Image loading failure.
- Analysis failure.
- No matching products.
- Clipboard failure.

Use clear text and relevant retry actions.

Do not display raw technical error messages.

## 8. Responsive Requirements

Preserve the same product flow on mobile.

Do not introduce additional mobile-only steps.

The sidebar becomes a compact navigation
mechanism when space is insufficient.

The collage must remain interactive.

Product cards remain available as a secondary
purchase path.

## 9. Prohibited UI Additions

Do not introduce:

- Marketing hero photography.
- Combined All gallery.
- Separate board overview page.
- Pin confirmation page.
- Product detail page.
- Product detail modal.
- Cart.
- Buy-all action.
- Favorites.
- Unapproved filters.
- Unapproved conversation history.
- Decorative background illustrations.

## 10. Visual Review

Implement one screen or shared component
group at a time.

Stop for visual review after each phase.

Use approved references as visual guidance.

Do not reproduce conflicting or unapproved
features appearing in earlier mockups.