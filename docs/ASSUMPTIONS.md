# Assumptions

The brief intentionally left several areas open. Below are the decisions I made and my reasoning for each.

---

## Data & API

**Assumption 1 — Mock data is sufficient for the exercise.**
The brief provides no API contract or backend. I created a typed mock dataset in `src/data/assets.ts` that reflects the domain objects described in the flow (KPI, Layout, DataViz, Storyboard). In production this would be replaced with fetch calls to a REST or GraphQL API.

**Assumption 2 — Assets have three access levels: `full`, `restricted`, and `none`.**
The brief mentions "Request access" as a user flow. I modelled access as an enum on each asset so the UI can conditionally render access-gated CTAs. A `restricted` asset shows a warning but still reveals metadata; a `none` asset blocks all detail views.

---

## Navigation / Routing

**Assumption 3 — No client-side router is needed for the MVP.**
The flow is entirely modal-based. Adding React Router would be appropriate for a production app (deep-linking to assets via URL), but for the exercise a modal stack driven by a `useLibrary` hook is cleaner and avoids extra dependencies.

---

## Features

**Assumption 4 — "Copy link" copies a constructed URL to clipboard.**
The brief lists this as an action on the Asset Modal. I assumed it copies a canonical asset URL (`/library/asset/:id`). A real implementation would resolve the correct origin from config.

**Assumption 5 — "Favourite" is client-side state only.**
No persistence layer was specified. Favouriting updates React state; in production this would sync to a user-preferences API.

**Assumption 6 — "Eyes on this" is a watch/bookmark action.**
The wireframe shows this button in the KPI modal. I interpreted it as the user flagging the KPI for active monitoring. The button is rendered but the handler logs to console pending a real API.

**Assumption 7 — "Request…" in the sidebar and "Request Access" inside modals share the same form.**
Both flows lead to the `RequestAccessModal`. The brief did not specify a separate global request flow, so I unified them.

**Assumption 8 — "Not seeing… try search" is a nudge, not a separate page.**
I rendered this as a banner at the bottom of the Featured tab that focuses the search input on click.

**Assumption 9 — Tabs: "Featured", "All", "Layout", "Templates".**
The wireframe shows four tabs. "Templates" maps to Storyboards based on the naming glossary in the brief.

**Assumption 10 — Charts are illustrative, not data-fetched.**
Each DataViz asset carries a `chartData` array in the mock. In production these would be fetched from a time-series data API. I built a lightweight SVG chart component rather than importing a charting library, to honour the "no UI libraries" constraint.

---

## UX

**Assumption 11 — Recent searches are session-only.**
No localStorage persistence is implemented. Searches accumulate in hook state for the session duration.

**Assumption 12 — The modal stack is limited to one deep.**
The flow shows Library → Asset Modal → Sub-modal (KPI / DataViz / Layout / Storyboard). I did not implement deeper nesting as it was not indicated in the diagram.

**Assumption 13 — Scroll-to-asset means the list is scrollable, not a physical scroll-into-view.**
The sidebar action "Scroll to asset" in the flow suggests infinite scroll or pagination. For the MVP I render all assets in a grid; pagination/virtualisation would be added next.
