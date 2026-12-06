# Design Market — User Flow

## 1. Primary Navigation

The application has two primary pages:

- Home.
- Design Workspace.

The AppShell persists across both pages.

Use client-side navigation.

Do not perform full document reloads.

## 2. Primary Workflow

1. User opens the Home Page.
2. User selects an inspiration board.
3. Application opens the Design Workspace.
4. Application displays the selected board's pins.
5. User selects a pin.
6. Authentication gate is evaluated.
7. Analysis begins automatically when permitted.
8. Loading state is displayed.
9. Analysis completes automatically.
10. Future design result appears below the gallery in the conversation.
11. User selects a product or continues discovery.

No separate confirmation step is permitted.

## 3. Interaction Cost

For a user who does not require authentication,
the intended purchase path is:

Click 1: Select board.
Click 2: Select pin.
Click 3: Select product.

The third action opens the merchant destination
in production.

Do not add unnecessary clicks.

## 4. Routing

Proposed route baseline:

/                    Home
/design/:boardId     Gallery
/chat/:sessionId     Latest conversation (same workspace)

The chat route identifies an in-memory session, not a separate result screen.

Do not create separate primary pages for
authentication, loading or results.

Board identifiers in the route are the source
of truth for the selected board.

Handle invalid board identifiers safely.

## 5. Board Switching

Selecting another board tab:

- Updates the selected board route.
- Cancels irrelevant pending operations.
- Loads the selected board's pins.
- Updates the active tab.
- Preserves the application shell.
- Does not aggregate pins from other boards.

Use stable board identifiers.

## Phase 7A Pin Selection

Pin selection replaces the gallery URL with `/chat/:sessionId` without remounting the workspace and appends one
selected-inspiration visual message below the mounted gallery.
The AppShell `.main` scroll container scrolls to the message after React
commits it. Repeatedly selecting the same pin does not add another message.
Board changes open a new gallery draft; the latest conversation remains available until another pin is selected.

## Phase 6 Gallery Selection

The Design Workspace route loads only pins associated with its board ID.
Board tabs update the route without a full document reload.
Selecting a pin stores the selected pin identifier locally in the
DesignWorkspacePage for subsequent Phase 7 integration.

## 6. Pin Selection

Selecting a pin:

- Stores the selected pin identifier.
- Stores the current gallery scroll position.
- Records the relevant user-selection context.
- Evaluates the authentication policy.
- Starts the permitted workflow.

The source link is an independent action.

## 7. Authentication Flow

When authentication is not required:

Start analysis immediately.

When authentication is required and the user
is not authenticated:

Open the authentication modal.

On simulated authentication success:

- Close the modal.
- Preserve the selected pin.
- Start analysis automatically.

On cancellation:

- Close the modal.
- Do not start analysis.
- Return to the gallery.
- Restore focus to the selected pin.

No real credentials are collected in Phase 1.

## 8. Analysis Flow

Use a typed workflow state.

Recommended state variants:

- gallery
- authentication-required
- analyzing
- success
- error

Use a discriminated union for associated data.

Each analysis request has a unique identity.

A response may update the active workflow
only if it belongs to the active request.

Cancel or ignore stale requests.

Do not allow duplicate submissions.

The mock service completes automatically.

Use deterministic simulated latency.

A proposed demo latency is 1200ms.

This value is not a production performance claim.

## 9. Result Flow

On successful analysis:

- Store the result for the active pin.
- Replace the gallery with the result.
- Preserve the selected board.
- Preserve the selected inspiration image.
- Present the collage and palette.
- Move focus appropriately to the result heading.

Do not require a manual reveal action.

## 10. Product Selection

Both collage products and compact product cards
refer to the same product entity.

Production:

Open the verified external merchant URL
in a new tab.

Use safe external-link attributes.

Prototype:

Display clearly identified demo feedback.

Do not invent a merchant destination.

Do not introduce an intermediate product page.

## 11. Color Selection

Selecting a color copies the exact HEX value.

Display non-blocking confirmation.

If clipboard access fails, show the HEX value
and provide clear fallback guidance.

## 12. Return to Inspiration

The return action:

- Restores the previous gallery.
- Restores the selected board.
- Restores the previous scroll position.
- Restores meaningful keyboard focus.

Do not restart the analysis.

## 13. New Design

The New Design action:

- Cancels active analysis.
- Clears active workflow selection.
- Returns to the Home Page.
- Preserves the application shell.

Do not invent saved conversation history.

## 14. Browser Navigation

Support browser Back and Forward consistently.

Do not trigger new analysis solely because
a route is revisited.

Restore available workflow state safely.

If an in-memory result is unavailable after
refresh, return to a valid gallery state.

## 15. Error Recovery

Provide retry actions for recoverable errors.

Analysis retry uses the same selected pin.

Board and pin loading retries preserve context.

Do not expose technical exceptions to users.

## 16. How It Works Dialog

The איך זה עובד? shell action opens an accessible modal dialog.
Ordinary dismissal preserves the current route and scroll position.
The לבחירת עיצוב action closes the dialog and returns focus to board discovery.
From the workspace route, the action navigates to Home before focusing board discovery.

## 17. Future Conversation

The future system may support free-text
design requests and iterative refinements.

Phase 1 uses visual selection only.

Do not implement a fake AI chat response
that claims to analyze arbitrary user text.

## 17. Persistence

Phase 1 may use in-memory state.

Do not store real credentials or tokens.

Persistent user design history is outside
the initial implementation scope.

Any additional local persistence requires
documented justification.