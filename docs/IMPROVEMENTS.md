# Suggested Improvements

Items I would add beyond the MVP given more time or a production context.

---

## High Priority

### 1. API Integration
Replace `src/data/assets.ts` with a service layer:
```ts
// src/services/assetsService.ts
export const getAssets = () => fetch('/api/assets').then(r => r.json());
export const requestAccess = (assetId: string, payload: AccessRequest) => ...
```
Add React Query or SWR for caching, loading states, and background refetch.

### 2. Persistent Favourites
Sync favourite state to a user-preferences API on toggle. Show a loading indicator during the optimistic update window.

### 3. Pagination / Virtual Scroll
For large catalogues (100+ assets), implement cursor-based pagination or a virtual list (e.g. `@tanstack/react-virtual`) to avoid rendering thousands of DOM nodes.

### 4. Deep-Link URLs
Add React Router so individual assets have shareable URLs:
```
/library                    → Featured view
/library/asset/:id          → Asset base modal
/library/asset/:id/kpi      → KPI sub-modal
```

### 5. Authentication & RBAC
Wire access levels to a real auth context (e.g. Auth0 or Cognito). The `AccessLevel` type is already modelled; it just needs a real source of truth.

---

## Medium Priority

### 6. Accessible Keyboard Navigation
- Focus trap inside modals (currently relies on browser defaults)
- `aria-label` on all icon-only buttons
- Escape key closes modal (partially implemented via backdrop)
- Full WCAG 2.1 AA audit

### 7. Real Chart Library
Replace the custom SVG `MiniChart` with a proper library (Recharts or Nivo) for interactive tooltips, zoom, and responsive behaviour. The current SVG solution is intentional for this exercise to avoid UI library constraints.

### 8. Search with Backend
Move search to the API to support full-text search, fuzzy matching, and relevance ranking. The current client-side filter is fine for small datasets.

### 9. Toast Notifications
Replace the inline "Copied!" / "Saved!" micro-states with a global toast system for consistent feedback.

---

## Low Priority / Nice to Have

### 10. Dark Mode
CSS variables are already used in Tailwind config. Adding a `dark:` variant pass would be straightforward.

### 11. Asset Preview Images
The wireframe shows asset thumbnails. The current implementation uses generated SVG placeholders. Real thumbnails would be uploaded by asset owners.

### 12. "Show More" / Infinite Scroll on Trending
Currently the trending list is capped at 4 items. A "Show more" button or infinite scroll would surface more assets without overwhelming the initial view.

### 13. User Annotations / Comments
The `Capture Insight` textarea in the DataViz modal could POST to a comments API, enabling team collaboration around specific assets.

### 14. Storyboard Export
The "Export as PowerPoint" CTA is a stub. A real implementation would call a server-side export endpoint that assembles charts into a `.pptx` file using a library like `pptxgenjs`.
