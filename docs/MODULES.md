# Module Documentation

Detailed description of every component and hook in the codebase.

---

## `src/types/index.ts`

Central TypeScript type definitions shared across the entire app.

| Type | Description |
|------|-------------|
| `AssetType` | Union: `'kpi' \| 'layout' \| 'dataviz' \| 'storyboard'` |
| `AccessLevel` | Union: `'full' \| 'restricted' \| 'none'` |
| `Asset` | The core entity. Holds common fields plus optional detail shapes per type |
| `KPIDetails` | Extended fields for KPI assets (metricIds, calculation, affiliates, business questions) |
| `DataVizDetails` | Extended fields for DataViz assets (chart type, chart data, applicable KPIs) |
| `LayoutDetails` | Extended fields for Layout assets (page count, KPIs used, description) |
| `StoryboardDetails` | Extended fields for Storyboard assets (slides, coupled KPIs/filters, affiliates) |
| `ModalState` | Tracks which modal is open and which asset it displays |
| `RecentSearch` | A search query with a timestamp for the recent-searches dropdown |

---

## `src/data/assets.ts`

Static mock dataset. In production this file would be replaced by API service functions.

Contains 9 assets across all four types, with varying access levels to demonstrate all UI states:
- 5 have `full` access
- 2 have `restricted` access  
- 2 have `none` access

Also exports `featuredAssets` and `trendingAssets` as curated subsets.

**Assumption:** Data shape mirrors what a real analytics metadata API would return.

---

## `src/hooks/useLibrary.ts`

The single source of truth for Library feature state. Keeps all business logic out of components.

### State managed

| State | Type | Purpose |
|-------|------|---------|
| `assets` | `Asset[]` | Full asset list; toggling favourite mutates this |
| `searchQuery` | `string` | Controlled input value |
| `activeTab` | union | Controls which tab view is rendered |
| `recentSearches` | `RecentSearch[]` | Session-scoped recent search history |
| `modalState` | `ModalState` | Which modal is open and for which asset |
| `isSearchFocused` | `boolean` | Shows recent-searches dropdown |
| `requestForm` | `{reason, email}` | Controlled form for the request-access flow |

### Key logic

- `filteredAssets` — `useMemo` that filters by search query and active tab simultaneously
- `handleSearch` — updates query and appends to recent searches (deduped)
- `toggleFavorite` — updates both the `assets` array and the active modal asset in one operation, so star state stays consistent everywhere
- `goBackToBase` — sets modal back to `'asset-base'` type, enabling the ← back navigation in sub-modals

---

## `src/components/ui/index.tsx`

Primitive UI components. None depend on external libraries.

| Component | Props | Notes |
|-----------|-------|-------|
| `Badge` | `label`, `variant` | Pill tag. Variants: default (grey), accent (indigo), muted |
| `TypeIcon` | `type`, `size` | Colour-coded square icon representing asset type |
| `AccessBadge` | `level` | Renders nothing for `full`; shows lock icon for restricted/none |
| `Button` | standard + `variant`, `size` | Variants: primary, secondary, ghost, danger |
| `Divider` | — | `<hr>` with consistent spacing |
| `SectionLabel` | `children` | Uppercase tracking label for modal sections |
| `ModalShell` | `onClose`, `onBack?`, `title?`, `width?` | Wraps all modals. Handles backdrop click, header, scroll, animation |
| `MiniChart` | `data`, `type`, `height?` | Pure SVG chart. Supports bar, line, area. No dependencies |

---

## `src/components/AssetCard.tsx`

Renders a single asset in one of three variants:

| Variant | Used in | Layout |
|---------|---------|--------|
| `featured` | Featured grid | Vertical card with type icon, star, tags |
| `trending` | Trending list | Horizontal row with hover reveal star |
| `grid` | All / filtered views | Same as featured but in a tighter grid |

Clicking the card body calls `onExplore`. The star button calls `onFavorite` with `e.stopPropagation()` to prevent the card click from firing simultaneously.

---

## `src/components/Library.tsx`

The main screen. Orchestrates all sub-components and passes handlers from `useLibrary`.

**Rendering logic:**

```
if searchQuery is non-empty:
  → render search results grid
  → if empty results: "Not seeing what you need?" empty state

else:
  → render tab bar (Featured | All | Layout | Templates)
  → Featured tab: Featured grid + Trending list + "Not seeing..." banner
  → All tab: full asset grid
  → Layout tab: filtered to layout type only
  → Templates tab: filtered to storyboard type only
```

Modal rendering is at the bottom of the component, conditionally rendering based on `modalState.type`.

---

## `src/components/modals/AssetBaseModal.tsx`

Entry-point modal for every asset. Shows common metadata and routes to type-specific sub-modals.

- For `full` access assets: shows "View KPI Details / Explore Data Viz / Preview Layout / Open Storyboard" primary CTA
- For `restricted` / `none` assets: shows "🔒 Request Access" danger CTA instead
- Always shows: Favourite and Copy Link actions
- Bottom grid renders 6 metadata fields in a consistent card layout

---

## `src/components/modals/KpiModal.tsx`

Detailed view for KPI-type assets. Sections:

1. **Metric IDs** — monospace pill badges
2. **Description** — full narrative text
3. **Calculation** — formula in a code-style box
4. **Visuals Available** — accent badges
5. **Affiliate Applicability** — region avatar + name grid
6. **Business Questions** — accordion; first item expanded by default
7. **Eyes on this** — primary CTA (watch/monitor action)

---

## `src/components/modals/DataVizModal.tsx`

Detailed view for DataViz-type assets. Sections:

1. **Applicable KPI Favourites** — which KPIs this viz supports
2. **Asset Info Context** — indigo info box with usage guidance
3. **Interact with Chart** — live SVG chart rendered via `MiniChart`; legend shown
4. **Capture Insight** — free-text textarea + save button for annotations

---

## `src/components/modals/LayoutModal.tsx`

Detailed view for Layout-type assets. Sections:

1. **Summary row** — page count prominently displayed + KPIs in use
2. **Description** — narrative description of the layout structure
3. **Preview Layout** — up to 3 SVG page thumbnails; "showing N of M" if more exist
4. **Open Full Layout** — primary CTA

---

## `src/components/modals/StoryboardModal.tsx`

Detailed view for Storyboard-type assets. Sections:

1. **Summary** — slide count + affiliate count
2. **Coupled KPIs** — accent badges
3. **Coupled Filters** — filter chip tags
4. **Applicable Affiliates** — region avatar + name grid
5. **Access CTA** — "Export as PowerPoint" (full access) or request-access prompt (restricted/none)

---

## `src/components/modals/RequestAccessModal.tsx`

Handles the access-request flow. Used both from the Asset Base Modal and the Storyboard Modal.

- Shows which asset is being requested (read-only info box)
- Collects: email address + reason (min 10 chars)
- Submit button disabled until both fields pass validation
- On submit: logs to console (production: POST to access-request API)
- Back navigation returns to the originating asset's base modal
