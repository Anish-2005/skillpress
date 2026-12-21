---
name: stillform
description: "Build or refine a minimal, professional frontend in an existing project. Use for premium SaaS products, dashboards, landing pages, portfolios and responsive UI polish with accessible interactions. Implement working screens and inspect rendered results."
---

# Stillform

## Method

### 1. Start with the job

Read the brief, current routes, brand references, components, data contracts and styling conventions. Run the app. Capture the initial screen and complete its main task before redesigning. Identify what must be seen first, the primary action and the decision the screen supports. Preserve familiar navigation, user content and working behavior. For a new product infer one clear visual direction from its audience and proceed.

Choose the right composition. A dashboard needs useful density, aligned data and efficient repeat actions. A landing page needs a specific promise, credible product evidence and an obvious next step. A portfolio should lead with the work. Avoid converting every surface into a marketing hero.

### 2. Establish hierarchy through restraint

Use the existing design system first. When absent, adapt [tokens.css](tokens.css) to the product. Scope the sample to a wrapper with class sf. Use a restrained surface palette, one accent for primary actions and distinct semantic feedback. Set typography by role and use tabular numbers for comparable values. Use proximity to group related items. Remove a boundary when alignment and spacing already express the relationship.

Give the product one recognizable detail drawn from its content, such as an annotated timeline, editorial project crop or precise table typography. Avoid decorative metrics, generic gradients, stacked card shells, gratuitous pill badges and unlabeled icon clusters. Keep necessary labels, context and affordances visible. Use real copy and long realistic values before judging balance. Never invent customers, endorsements or performance numbers.

### 3. Implement the whole interaction

Use semantic HTML, native controls and the existing framework. Give each component a clear state owner. Bind supplied data and real routes. Handle first use, loading, empty results, stale data, validation, permission loss, partial failure, retry and success where applicable. Keep focus and draft values on failure. Confirm destructive operations proportionately. Never leave a clickable-looking placeholder.

Use content-driven layout changes. At small widths prioritize the essential action, allow text to wrap and put secondary controls in an accessible menu only when necessary. Preserve meaningful column relationships in tables. Constrain intentional horizontal scrolling to the data region. Use responsive images, explicit dimensions and stable loading geometry. Reserve motion for cause and effect, respect reduced motion and avoid blocking interaction.

### 4. Inspect and repair

Use [review.md](review.md) on the running implementation. Review screenshots at phone, tablet and desktop widths. Inspect keyboard and touch behavior, focus visibility, reading order, contrast, zoom, overflow and slow responses. Run `python contrast.py tokens.css` on the supplied palette if used. It checks solid token pairs only. Inspect rendered text over images, transparency, hover, disabled and focus states separately.

Perform a final subtraction pass. Remove anything that neither conveys information nor supports navigation, comprehension or brand. Repeat the critical path after edits. Run the available lint, build and interaction tests. If browser inspection is unavailable, report that gap accurately.

## Deliverable

Deliver the implemented interface with a runnable preview when possible. Summarize the primary flow, responsive changes and checks actually performed. Provide desktop and mobile screenshots when useful and supported. Respect design-only requests without altering code.

Read [the worked example](example.md) for a calibration case. Treat its values as examples. Use the user's actual material for the result.
