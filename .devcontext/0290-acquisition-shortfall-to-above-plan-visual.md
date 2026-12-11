# Work record 0290: Acquisition shortfall to above-plan visual

- Date: 2026-12-11
- Status at creation: Implemented and verified locally; not committed/deployed

## Request and evidence

Michelle clarified that the acquisition result moved from below plan to
exceeding plan, and approved a visual from minus11points to above plan with
6.5months underneath and a prominent upward arrow. Read0288/current component
and installed Next Server Components guide. Her explicit clarification supplies
the above-plan endpoint; no exact positive percentage or intermediate data
is known or invented.

## Implementation

Replace the large6.5months featured value with native HTML before/after labels,
a dashed Plan reference and a strong decorative green rising arrow. Values
describe performance against plan, not negative acquisition counts. Preserve
Acquisition turnaround label, contribution wording, timeframe and all other
panel metrics. Center ROMI vertically beside the taller graphic. Keep original
palette, type and surface. No animation, dependency, SVG text or new controls.

Use an illustrative connector, not a dated/charted performance series. Endpoint
text is HTML and does not rely on color alone. SVG is aria-hidden/nonfocusable.
Update shared context/llms summary to say helped close the11-percentage-point
gap and finish above plan. Remove now-unused smaller-month-unit styling.

## Actual verification

Focused lint, typecheck and local test:seo:live exit0. Build exits0 onNext16.4.6:
compile4.5s, TypeScript6.0s, all8static tasks2.3s. git diff --check passes.
Reviewed desktop1280px screenshot and390px phone screenshot; labels/arrow are
legible and timeframe appears beneath the visual. Computed page and diagram
overflow false at320,375,390,430,768px. Plan/Below plan/Above plan remain in DOM.
Arrow is a static prominent upward connector with a filled head.
Reset viewport and preserved user's existing tab. Desktop proof saved as
acquisition-turnaround-visual-desktop.jpg in0273's artifact directory. Phone
capture was reviewed in tool output; an additional attempt to save it failed.
No full accessibility certification, real-device testing, commit or push.
