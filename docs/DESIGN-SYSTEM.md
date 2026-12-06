# Design Market — Design System

## 1. Visual Direction

Create a clean, warm, contemporary AI workspace.

The interface should combine:

- Professional software product aesthetics.
- Calm interior design color language.
- Conversational workspace structure.
- Image-first visual discovery.
- Editorial product presentation.

Avoid decorative visual complexity.

Avoid marketing landing page patterns.

Avoid excessive cards, borders, shadows,
gradients and ornamental illustrations.

## 2. Color Tokens

Define centralized CSS custom properties:

--color-background: #FFFFFF;
--color-surface: #F7F6F2;
--color-border: #E7E9E3;
--color-primary: #657458;
--color-text: #30352E;

Use white as the main content background.

Use the warm surface color for the sidebar
and selected supporting areas.

Use the primary olive color for important
actions and active states.

Use the dark text color for primary typography.

Additional semantic colors must be accessible
and documented before introduction.

Do not introduce arbitrary accent colors.

## 3. Typography

Primary font: Heebo.

Fallback: sans-serif.

Use locally available licensed font assets
when possible.

Do not require an external font service.

Typography baseline:

Hero heading:
- 48px desktop.
- Font weight 600.
- Line height approximately 1.2.

Page heading:
- 32px.
- Font weight 600.

Section heading:
- 24px.
- Font weight 500 or 600.

Body:
- 16px.
- Font weight 400.
- Line height approximately 1.6.

Supporting text:
- 14px.
- Font weight 400.

Buttons:
- 16px.
- Font weight 500.

Maintain clear hierarchy without excessive
font sizes or heavy typography.

## 4. Spacing

Use an 8px-based spacing system.

--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 24px;
--space-6: 32px;
--space-7: 48px;
--space-8: 64px;

Default image grid gap: 16px.

Default section spacing: 32px to 48px.

Use consistent spacing rather than arbitrary
component-specific values.

## 5. Layout

Main content maximum width: 1200px.

Center the main content within the available
workspace area, excluding the sidebar.

Desktop sidebar is positioned on the right.

The sidebar should remain visible while
navigating between primary pages.

Use a clean white main content area.

## 6. Implementation Baseline

The following dimensions are proposed
implementation defaults, not approved
pixel-perfect visual measurements:

- Desktop sidebar width: 248px.
- Main desktop content padding: 32px.
- Tablet content padding: 24px.
- Mobile content padding: 16px.
- Desktop breakpoint: 1024px.
- Mobile breakpoint: 640px.
- Mobile hero heading: 32px.
- Mobile page heading: 26px.
- Mobile section heading: 20px.

Validate these values during visual review.

Do not silently change them during implementation.

## 7. Border Radius

--radius-image: 12px;
--radius-button: 8px;
--radius-card: 12px;

Use subtle rounding.

Do not apply excessive pill-shaped styling
to ordinary rectangular components.

## 8. Buttons

Primary button:

- Olive background.
- White text.
- 8px radius.
- Minimum height of 44px.
- Clear hover and keyboard focus states.

Secondary button:

- Transparent or white background.
- Olive text.
- Subtle border when needed.

Text actions:

- Clear visual affordance.
- Appropriate focus indication.
- No unnecessary decorative icons.

Avoid layout shifts during interaction.

## 9. Icons

Use Lucide React.

Use consistent outline icon styling.

Prefer 20px icons for ordinary actions.

Use 24px icons for prominent controls.

Decorative icons must be hidden from
assistive technologies.

Icon-only controls require accessible labels.

## 10. Images

Images are the primary visual content.

Preserve natural image proportions.

Use appropriately sized local image assets.

Use WebP or AVIF when practical.

Avoid unnecessary image cropping.

Board covers may use controlled cropping
to achieve consistent composition.

Reserve image dimensions before loading.

## 11. Board Cards

Use Pinterest-inspired cover compositions.

Each board cover contains:

- One large image.
- Two smaller stacked images.

- Large image occupies the physical left.
- Two smaller images occupy the physical right.
- Outer cover aspect ratio: 4:3.
- Column ratio: 60:40.
- Internal gap: 4px.
- Outer corner radius: 12px.
- Images fill their allocated grid cells with object-fit: cover.
- Missing slots use the same local placeholder treatment.

Use a narrow internal image gap.

Keep board card dimensions consistent.

Display the board name below its cover.

The entire board card is interactive.

Avoid heavy card backgrounds and shadows.

## 11A. How It Works Dialog

How It Works is presented only through an on-demand dialog.

- Maximum desktop width: 880px.
- White background.
- 20px outer corner radius.
- Approximately 40px desktop internal padding.
- Approximately 24px mobile internal padding.
- Neutral translucent backdrop.
- Scrollable content on constrained viewports.
- Desktop steps use a three-column RTL grid.
- Desktop steps use 72px icon surfaces, 32px icons and subtle dashed connectors.
- Mobile steps use compact 52px icon surfaces in a vertical sequence.

## 12. Gallery

Use masonry composition.

Desktop: calculate columns from the actual gallery container.
Target pin width is 236px, with a 260px maximum and 16px gaps.

Tablet: use practical container-aware columns.

Mobile: use two columns when practical and one column below 340px.

Preserve original pin aspect ratios.

Display a subtle action overlay on desktop
hover and keyboard focus.

Provide a visible action affordance on touch
devices without requiring hover.

## 13. Result Collage

Use a continuous white editorial canvas.

Combine the inspiration image with individual
product images.

Allow controlled layering and natural shadows.

Do not wrap each collage product in a card.

Use subtle external-link indicators.

Product interaction areas must remain clear.

## 14. Color Palette

Use equal-width contiguous rectangular swatches.

No circular swatches.

No organic shapes.

No irregular asymmetrical arrangement.

Display HEX values beneath each swatch.

Selecting a swatch copies its HEX value.

Provide accessible names and copy feedback.

## 15. Responsive Behavior

Desktop:

- Persistent right sidebar.
- Four example board cards in one row.
- Container-aware inspiration gallery.

Tablet:

- Adapt the sidebar to available width.
- Two-column board layout and container-aware gallery layout.

Mobile:

- Collapsible sidebar or navigation drawer.
- Two-column board layout.
- Responsive collage and product cards.
- No page-level horizontal overflow.

Mobile sidebar behavior is an implementation
proposal requiring visual approval.

## 16. Accessibility

Target WCAG 2.2 AA.

Support keyboard navigation.

Use visible focus indicators.

Use semantic HTML.

Maintain sufficient text contrast.

Use minimum 44px primary touch targets.

Support reduced-motion preferences.

Do not rely on color alone for status.

## 17. Directionality

Use Hebrew language and RTL direction globally.

Use CSS logical properties.

Display HEX codes, technical identifiers
and URLs with LTR direction when appropriate.

## 18. Motion

Use subtle transitions for:

- Board selection.
- Sidebar state.
- Modal appearance.
- Loading feedback.
- Result appearance.

Avoid decorative animation.

Respect prefers-reduced-motion.

## 19. Visual Approval

Compare each implemented screen against
the approved visual references.

Do not treat unapproved mockup details
as product requirements.

Report all visual deviations.

Exact dimensions not established by the
specification require visual approval.