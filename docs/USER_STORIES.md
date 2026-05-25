# User Stories

Derived from the jobs-to-be-done provided in the brief, expanded with acceptance criteria.

---

## Epic 1 — Browse & Discover Assets

### US-01 — View featured and trending assets
**As a user**, when I open the Library,  
**I need** to see a curated selection of featured assets and a trending list,  
**so that** I can quickly discover what is most relevant this week.

**Acceptance Criteria:**
- [ ] Featured section shows at least 4 asset cards on load
- [ ] Trending section shows assets ranked by view count
- [ ] Each card shows: asset type badge, name, short description, tags, last updated date
- [ ] Favourited assets show a filled star icon

---

### US-02 — Search and filter assets
**As a user**, when deciding what KPIs to track,  
**I need** to search the library by name, description, or tag,  
**so that** I can find the specific asset I'm looking for quickly.

**Acceptance Criteria:**
- [ ] Search input is always visible at the top of the screen
- [ ] Results update in real time as the user types
- [ ] Recent searches appear when the input is focused and empty
- [ ] A "Clear search" option returns the user to the default view
- [ ] If no results are found, a "Not seeing what you need? Try search" prompt is shown

---

### US-03 — Browse by category
**As a user**, when I want to narrow my view,  
**I need** to filter the library by category (All, Layout, Templates),  
**so that** I can find relevant assets without searching by keyword.

**Acceptance Criteria:**
- [ ] Tabs: Featured, All, Layout, Templates are always visible
- [ ] Selecting a tab filters the asset grid accordingly
- [ ] Active tab is visually distinct

---

## Epic 2 — Explore Asset Details

### US-04 — View asset base details
**As a user**, when I find an interesting asset,  
**I need** to open a detail modal with its full description, tags, and metadata,  
**so that** I can evaluate whether it suits my needs.

**Acceptance Criteria:**
- [ ] Clicking any asset card opens the Asset Modal
- [ ] Modal shows: name, type, description, tags, owner, view count, last updated, access level
- [ ] Modal includes actions: Deep Dive, Favourite, Copy Link
- [ ] Modal closes on backdrop click or ✕ button

---

### US-05 — Deep dive into KPI details
**As a user**, when I want to do a deep dive into a KPI's data,  
**I need** to see its metric IDs, calculation formula, available visuals, and affiliate applicability,  
**so that** I can understand exactly what the metric measures and how.

**Acceptance Criteria:**
- [ ] KPI Modal accessible from Asset Modal for KPI-type assets
- [ ] Shows: metric IDs, description, calculation formula, visuals available, affiliates
- [ ] Business Questions section shows Q&A in an accordion
- [ ] "Eyes on this" CTA is present

---

### US-06 — Interact with a Data Viz
**As a user**, when I want to select a visual that best communicates insights,  
**I need** to see a live chart preview, understand which KPIs it supports, and annotate an insight,  
**so that** I can quickly capture and share findings with my team.

**Acceptance Criteria:**
- [ ] DataViz Modal shows a rendered chart (bar or line, based on asset type)
- [ ] Applicable KPI favourites are listed
- [ ] An "Asset Info Context" tip is displayed
- [ ] User can type and save an annotation

---

### US-07 — Preview a Layout
**As a user**, when I want to build a dashboard,  
**I need** to see how many pages a layout has, which KPIs it uses, and thumbnail previews of the pages,  
**so that** I can decide if it meets my reporting needs.

**Acceptance Criteria:**
- [ ] Layout Modal shows page count, KPIs in use, and page thumbnails
- [ ] Up to 3 thumbnails rendered; if more pages exist, a count is shown
- [ ] "Open Full Layout" CTA is present

---

### US-08 — View a Storyboard
**As a user**, when I want to present data in a presentation,  
**I need** to see which KPIs and filters are coupled to the storyboard, and which affiliates it applies to,  
**so that** I can determine if it fits my narrative.

**Acceptance Criteria:**
- [ ] Storyboard Modal shows: slide count, coupled KPIs, coupled filters, applicable affiliates
- [ ] If user has full access: "Export as PowerPoint" CTA shown
- [ ] If user lacks access: request access prompt shown

---

## Epic 3 — Access Management

### US-09 — Request access to a restricted asset
**As a user**, when I don't have access to an asset,  
**I want** to request access and provide a reason,  
**so that** I can get it added to my layouts or presentations.

**Acceptance Criteria:**
- [ ] "Request Access" / "🔒 Request Access" button visible on restricted/no-access assets
- [ ] Request modal collects: email address, reason (min 10 chars)
- [ ] Submit button disabled until form is valid
- [ ] On submit, confirmation acknowledged (API call in production)
- [ ] User returns to asset modal after submitting

---

## Epic 4 — Personalisation

### US-10 — Favourite an asset
**As a user**, when I find an asset I want to return to,  
**I want** to mark it as a favourite,  
**so that** I can find it quickly in future sessions.

**Acceptance Criteria:**
- [ ] Star icon on every card and in asset modals
- [ ] Toggling favourite updates state immediately (optimistic UI)
- [ ] Favourited state persists across modal open/close within the session
