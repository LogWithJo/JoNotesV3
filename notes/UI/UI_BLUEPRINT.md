# UI Blueprint: Notes App

Derived from `APP_DATA_SPEC.md`. The product is a personal, authenticated notes app: password or OAuth sign-in, notes with a title, plain-text content and a free-text category, search, sort, pagination, and up to three pinned notes. There is no sharing, no roles, no tags entity, and no profile editing in the API, so none are designed here.

## 0. Design decisions driven by the API

These shape the UI more than any visual choice. Each is a constraint or gap in the spec that the design works around.

| # | Finding in the spec | Design response |
|---|---|---|
| 1 | `/auth/continue`, `/register` and `/login` are one behavior: existing user signs in, unknown email creates an account. | One screen at `/login` with a single "Continue" action. A hint under the form states that a new email creates an account. No separate register page. |
| 2 | A `401` for credentials also covers an OAuth-only email. The UI can't tell the two apart. | Error copy covers both cases and points to the Google/GitHub buttons. |
| 3 | Offset pagination ignores `sort` (always newest first). Unpaginated listing supports `sort` but returns everything. | Default view is paginated and the sort menu offers only "Newest first". Choosing Oldest, A to Z or Z to A switches to an unpaginated request, hides the pager, and shows "Showing all N notes". |
| 4 | `GET /notes/feed` documents no `category` or `search` params. | v1 does not use the feed. Mobile uses a "Load more" button that appends the next offset page. Revisit if the backend adds filters to the feed. |
| 5 | Categories are a free-text string on each note. There is no categories endpoint. | Category field is a combobox: pick an existing category or type a new one. The sidebar category list and counts are derived from a cached unpaginated fetch of the user's notes. |
| 6 | There is no pinned filter and pinned notes are not ordered first. | The "Pinned" strip is populated from the same cached full list (at most 3 items). **Recommended backend addition:** `pinned=true` filter. |
| 7 | `PATCH /notes/:id` passes fields through with no validation, so an empty title or category would be saved. | The editor validates on the client: title and category must be non-empty before any save fires. |
| 8 | Pinning a fourth note returns `409`. | The pin control is disabled with a tooltip when 3 are pinned (count comes from the cached list), and a `409` still shows a recoverable toast. |
| 9 | Deletion is permanent and the API has no restore. | Delete always asks for confirmation. There is no "Undo" toast, because undo would have to re-create the note with a new `id` and `createdAt`. |
| 10 | `/me` returns only `id, email, name, avatar, createdAt`. No update endpoints exist. | `/settings` is read-only for profile data. Theme is stored locally. |
| 11 | `content` is a plain string with no format defined. | The editor is a plain-text field. No toolbar, no markdown rendering. |

---

## 1. Design System and Color Palette

### 1.1 Two aesthetic directions

**Direction A: "Index Card" (light, recommended default).**
A cool, quiet paper surface. Each note is an index card: a white card with a thick category-colored top edge and an amber pin tab in the corner. Structure comes from 1px borders rather than shadows. Writing is set in a serif; the interface around it is set in a clean sans. The memorable element is the colored card edge and the pin tab. Everything else stays restrained.

**Direction B: "Lamplight" (dark).**
A deep ink-blue workspace for late-evening writing. Same card anatomy and layout as A, so it works as the dark theme of the same product rather than a separate design. Cards lift by a lighter surface tone, not by shadow. Pins glow amber against the blue.

**Recommendation:** ship A as the light theme and B as the dark theme, with a System / Light / Dark control in `/settings`. They share type, spacing, radii and component anatomy; only tokens change.

### 1.2 Color tokens

| Token | A: Index Card (light) | B: Lamplight (dark) |
|---|---|---|
| `bg-primary` (app canvas) | `#F4F6FA` | `#121827` |
| `bg-secondary` (sidebar, inset areas, skeleton base) | `#E9EDF4` | `#0D1220` |
| `surface` (cards, modals, inputs) | `#FFFFFF` | `#1A2236` |
| `surface-raised` (popovers, menus) | `#FFFFFF` | `#222C45` |
| `accent-primary` | `#3249D6` | `#9AAAFF` |
| `accent-primary-hover` | `#2639B3` | `#B3BFFF` |
| `on-accent-primary` | `#FFFFFF` | `#121827` |
| `accent-secondary` (pin tab, pinned state) | `#E5A91A` | `#F2B84B` |
| `accent-secondary-text` (amber used as text on bg) | `#7A5200` | `#F2B84B` |
| `text-primary` | `#1A2133` | `#E8ECF6` |
| `text-muted` | `#5A6479` | `#98A2B8` |
| `border` | `#D8DEE9` | `#2B3550` |
| `border-strong` (input hover, focus-adjacent) | `#B5BFD1` | `#40507A` |
| `success` | `#1E7F54` | `#4CC38A` |
| `success-bg` | `#E3F4EB` | `#16352A` |
| `warning` | `#A86400` | `#F2A93B` |
| `warning-bg` | `#FBEFD9` | `#3A2C12` |
| `error` | `#C23A3A` | `#F27878` |
| `error-bg` | `#FBE7E7` | `#3D1D24` |
| `focus-ring` | `#3249D6` | `#9AAAFF` |
| `scrim` (modal backdrop) | `rgba(26,33,51,0.45)` | `rgba(5,8,16,0.65)` |

Contrast: `text-primary` and `text-muted` on `bg-primary` and `surface` meet WCAG AA (4.5:1) in both themes. `accent-secondary` is used as a fill only; amber text uses `accent-secondary-text`.

### 1.3 Category colors

Categories are free text, so color is assigned by hashing the lowercased category name into one of six slots. The same category always gets the same color. "Uncategorized" is not a state (category is required), so there is no gray fallback.

| Slot | Light edge / chip bg | Dark edge / chip bg |
|---|---|---|
| 1 Indigo | `#3249D6` / `#E4E8FB` | `#9AAAFF` / `#27315A` |
| 2 Teal | `#1B7F86` / `#DDF1F2` | `#5CCAD1` / `#173A3F` |
| 3 Plum | `#8A3A9C` / `#F3E5F7` | `#D08AE3` / `#3A2145` |
| 4 Rust | `#B4532A` / `#F9E8DF` | `#EE9A73` / `#432519` |
| 5 Olive | `#5E7A1E` / `#EAF1D8` | `#B2CC6A` / `#2F3A17` |
| 6 Slate | `#4B5A78` / `#E3E8F1` | `#A7B4D0` / `#2B3550` |

The color is always paired with the category name as text, never used alone.

### 1.4 Typography

| Role | Family | Fallback stack |
|---|---|---|
| Writing (note titles, note content, page titles) | **Newsreader** (optical size axis on) | `Georgia, "Times New Roman", serif` |
| Interface (nav, buttons, inputs, metadata) | **Instrument Sans** | `system-ui, -apple-system, "Segoe UI", sans-serif` |

Sentence case everywhere. No all-caps labels and no tracked-out eyebrows.

| Style | Family | Size / line height | Weight | Used for |
|---|---|---|---|---|
| Page title | Newsreader | 32 / 40 | 600 | "All notes", "Settings" |
| Heading | Newsreader | 24 / 32 | 600 | Modal titles, section titles |
| Note title (editor) | Newsreader | 30 / 38 | 600 | Title field on `/notes/:id` |
| Card title | Newsreader | 18 / 24 | 600 | Note card title |
| Note body (editor) | Newsreader | 18 / 30 | 400 | Content textarea (max line length 68ch) |
| Card excerpt | Instrument Sans | 14 / 21 | 400 | 3-line content preview |
| UI body | Instrument Sans | 15 / 22 | 400 | Inputs, list items, dialogs |
| UI label / button | Instrument Sans | 14 / 20 | 600 | Buttons, tabs, chips |
| Small | Instrument Sans | 13 / 18 | 400 | Metadata, helper text, errors |
| Caption | Instrument Sans | 12 / 16 | 500 | Badges, counts |

Serif body text gets slightly more line height than the sans, as in the table.

### 1.5 Spacing, radius, elevation, motion

- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64.
- **Radius:** controls (inputs, buttons) 8px; cards 10px; chips and avatars fully round; modals 16px; mobile bottom sheets 20px on the top corners.
- **Elevation:** structure comes from borders. Cards: 1px `border`, no shadow. Popovers and menus: `0 8px 24px rgba(26,33,51,0.12)` plus 1px border in light; `0 8px 24px rgba(0,0,0,0.45)` in dark. Modals: same as popovers over the `scrim`.
- **Card anatomy:** 4px category-colored top edge, 16px padding, pin tab (amber, 20px) tucked into the top-right corner when `isPin` is true.
- **Motion:** only motion that answers an action. Modal and sheet open/close 160ms, pin tab drops in 120ms when pinning, toast slide 160ms. No entrance animations on page load. Respect `prefers-reduced-motion` by removing all of the above except opacity.
- **Focus:** 2px `focus-ring` with 2px offset on every interactive element. Visible on keyboard focus only.
- **Hit targets:** minimum 40px on desktop, 44px on touch.

---

## 2. Route Map and Navigation

### 2.1 Routes

| Route | Access | Purpose | Notes |
|---|---|---|---|
| `/` | Public | Redirect | Session present: go to `/notes`. Otherwise go to `/login`. |
| `/login` | Public (guest-only) | Sign in or create account | Logged-in users are redirected to `/notes`. Accepts `?next=` and `?error=oauth`. `?mode=create` only changes heading copy. |
| `/register` | Public | Alias | Redirects to `/login?mode=create`. |
| `/auth/callback` | Public (transitional) | Landing after Google/GitHub redirect | Calls `GET /me`, then goes to `?next=` or `/notes`. On failure goes to `/login?error=oauth`. |
| `/notes` | Protected | Note library | URL state: `?category=&search=&sort=&page=&limit=`. |
| `/notes/new` | Protected | Create note | Modal route rendered over `/notes`. Full-screen sheet on mobile. |
| `/notes/:id` | Protected | Read and edit one note | Full page. Non-numeric or missing id shows the "Note not found" state. |
| `/settings` | Protected | Account, appearance, sign out | Read-only profile. |
| `*` | Public | 404 | Link back to `/notes` or `/login` depending on session. |

Backend-only paths (`/health`, `/auth/*` API calls, `/refresh-token`, `/revoke-token`) have no UI route.

### 2.2 Route guard and session behavior

1. On app boot, call `GET /me`.
2. If it returns `401`, call `POST /auth/refresh` once. If that succeeds, retry `GET /me`.
3. If it still fails, go to `/login?next=<current path>`.
4. If `GET /me` returns `404` (user deleted), show the "Account not found" screen with a single "Sign out" button.
5. Any later `401` from a note request triggers the same refresh-once-then-redirect flow. A quiet toast says "Your session ended. Sign in again."

### 2.3 Global navigation

**Desktop, 1024px and wider: left sidebar (240px), `bg-secondary`, 1px right border.**

```
┌──────────────┐
│  ◧ Notes     │  brand
│              │
│ [+ New note] │  primary button -> /notes/new
│              │
│  All notes 57│  -> /notes
│              │
│  Categories  │
│  ● Work    12│  -> /notes?category=work
│  ● Home     8│
│  ● Ideas   20│
│  ...         │  scrolls independently
│              │
│ ──────────── │
│ (avatar) Name│  account menu: Settings, Sign out
│  email       │
└──────────────┘
```

**Tablet, 640 to 1023px:** sidebar collapses to a 72px icon rail (new note, all notes, categories popover, avatar). The rail expands as an overlay on hover or tap of the brand mark.

**Mobile, under 640px:**
- Top bar (56px): brand left, search icon and avatar right.
- Bottom nav (64px plus safe area), three items: **Notes** (`/notes`), **New** (center, raised, opens `/notes/new`), **Settings** (`/settings`).
- Categories appear as a horizontally scrolling chip row under the top bar on `/notes`, not in the nav.
- The bottom nav hides on `/notes/:id` and `/notes/new` so the editor gets full height.

**Content grid:** content column max width 1120px on `/notes`, 720px on `/notes/:id`, 640px on `/settings`. 12-column grid at 24px gutters (16px on mobile).

---

## 3. Page-by-Page Wireframe Spec

Shared loading rule: skeletons use `bg-secondary` blocks with a slow opacity pulse (1.4s). Under reduced motion they are static.

### 3.1 `/login`

**Layout:** centered single column (card 400px wide on `bg-primary`), no sidebar or nav. Desktop shows a plain text brand line above the card. Mobile is full-width with 16px side padding.

```
            ◧ Notes
 ┌──────────────────────────────┐
 │ Sign in or create account    │
 │ New email? We'll create an   │
 │ account when you continue.   │
 │                              │
 │ Email                        │
 │ [______________________]     │
 │ Password           [show]    │
 │ [______________________]     │
 │ 8 to 128 characters          │
 │ [        Continue         ]  │
 │ ───────── or ─────────       │
 │ [ Continue with Google ]     │
 │ [ Continue with GitHub ]     │
 └──────────────────────────────┘
```

**Data displayed:** none from the API. Static copy only.

**Interactive elements**

| Element | Behavior |
|---|---|
| Email input | `type=email`, autocomplete `email`. Trimmed and lowercased on submit. Basic pattern check on blur. |
| Password input | Show/hide toggle. Autocomplete `current-password`. Length 8 to 128 checked on blur. |
| Continue | `POST /auth/continue`. `200` goes to `?next=` or `/notes`. `201` goes to `/notes` with a toast "Account created." |
| Google / GitHub | Full-page navigation to `GET /auth/google` or `/auth/github`. Returns through `/auth/callback`. |

**States**
- **Loading:** button shows a spinner and "Continuing…", inputs and OAuth buttons disabled. No skeleton.
- **Field errors (`400` or client check):** inline under the field in `error`, e.g. "Enter a valid email address." and "Use 8 to 128 characters."
- **`401`:** banner above the form (`error-bg`): "That email and password don't match. If you signed up with Google or GitHub, use that button instead."
- **`500`:** banner: "We couldn't sign you in. Try again in a moment."
- **`?error=oauth`:** banner: "Google or GitHub sign-in didn't finish. Try again or use your email."
- **Empty state:** not applicable.

### 3.2 `/auth/callback`

**Layout:** full-screen centered spinner on `bg-primary`.

**Data displayed:** none. Text: "Signing you in…"

**Interactive elements:** none. Automatic redirect after `GET /me` succeeds. On failure, redirect to `/login?error=oauth`.

**States:** loading is the whole page. There is no empty state.

### 3.3 `/notes`

**Layout grid:** sidebar (240px) plus main column. Main column top to bottom:

1. **Toolbar row** (sticky, 64px): search field (flexible), sort menu, "New note" button (hidden on desktop since the sidebar has it; visible on tablet).
2. **Heading row:** page title ("All notes" or the category name) and a count in `text-muted` ("57 notes").
3. **Pinned strip** (only on All notes with no search): up to 3 cards in a row labeled "Pinned" with "2 of 3".
4. **Notes grid:** CSS grid `repeat(auto-fill, minmax(300px, 1fr))`, 24px gap. About 3 columns at 1120px, 2 on tablet, 1 on mobile.
5. **Pagination footer** (sticky bottom on mobile).

```
┌─────────┬────────────────────────────────────────────────────┐
│ Sidebar │ [🔍 Search notes…          ✕] [Newest first ▾]      │
│         │ All notes                                  57 notes │
│         │ Pinned  2 of 3                                      │
│         │ ┌─────────┐ ┌─────────┐                             │
│         │ │▔▔▔▔ 📌  │ │▔▔▔▔ 📌  │                             │
│         │ └─────────┘ └─────────┘                             │
│         │ ┌─────────┐ ┌─────────┐ ┌─────────┐                 │
│         │ │▔▔▔▔▔▔▔▔ │ │▔▔▔▔▔▔▔▔ │ │▔▔▔▔▔▔▔▔ │                 │
│         │ │ Title   │ │ Title   │ │ Title   │                 │
│         │ │ excerpt │ │ excerpt │ │ excerpt │                 │
│         │ │ Work · 2h│ │         │ │         │                 │
│         │ └─────────┘ └─────────┘ └─────────┘                 │
│         │ Showing 1–12 of 57   ‹ 1 2 3 4 5 ›   12 per page ▾  │
└─────────┴────────────────────────────────────────────────────┘
```

**Data displayed (per note card)**

| Field | Display |
|---|---|
| `title` | Card title, 2 lines max, ellipsis |
| `content` | First 3 lines as excerpt. If `""`, show "No content yet" in `text-muted` italic |
| `category` | Chip with category color, plus the color on the card's top edge |
| `isPin` | Amber pin tab on the card corner, filled pin icon |
| `updatedAt` | "Edited 2h ago" (relative; full date on hover tooltip) |

Also shown at page level: `total` (heading count and footer), `page`, `limit`, `totalPages`. Not shown: `id` (used only in the URL), `userId`, `createdAt` (used for ordering).

**Interactive elements**

| Element | Behavior | Goes to or calls |
|---|---|---|
| Search field | Debounced 300ms, `/` focuses it, Esc or ✕ clears. Resets to page 1. | `GET /notes?search=` and URL `?search=` |
| Category (sidebar item or mobile chip) | Single select. "All notes" sends no filter, which the API reads as `category=all`. Resets to page 1. | `?category=` |
| Sort menu | Newest first (default, paginated). Oldest, A to Z, Z to A switch to the unpaginated request and hide the pager. | `?sort=` |
| Note card | Whole card is a link. | `/notes/:id` |
| Pin button on card (hover on desktop, always visible on mobile) | Toggles pin, optimistic. Disabled at 3 pinned if the card isn't pinned, tooltip "Unpin a note to pin this one." | `PATCH /notes/:id/pin` |
| Card overflow menu (⋯) | Open, Pin/Unpin, Delete. Delete opens a confirm dialog (see 3.6). | |
| New note | Primary button. Also `N` shortcut. | `/notes/new` |
| Pagination | Prev, Next, numbered pages (windowed with ellipses). Per-page select: 12, 24, 48 (API max is 50). Page change scrolls to top. | `?page=&limit=` |
| Mobile "Load more" | Replaces numbered pager on mobile. Appends page + 1 and keeps scroll position. | `?page=` |

**States**
- **Loading (first load):** toolbar renders immediately. Heading shows a 120px block. Grid shows 6 skeleton cards: a 4px top bar, a 60% width title block, three excerpt lines (100%, 100%, 70%) and a 40% width chip block. The pinned strip is skipped until the cached full list resolves, so it never flashes empty.
- **Loading (page change or filter change):** keep the previous cards at 60% opacity with a 2px progress line under the toolbar. No skeleton swap.
- **Empty, no notes at all:** centered in the grid area. Title "Start your first note", text "Notes you write show up here.", primary button "New note". Pinned strip and pager hidden.
- **Empty, search has no matches:** title "No notes match “{search}”", text "Check the spelling or search in All notes.", button "Clear search".
- **Empty, category has no notes:** title "No notes in {category}", button "New note in {category}" (opens `/notes/new?category=`).
- **Empty page beyond range (`items: []` while `total` > 0):** redirect to the last page (`totalPages`).
- **Pinned strip, nothing pinned:** strip is hidden entirely. A one-time hint on the first card hover: "Pin up to 3 notes to keep them on top."
- **Error `500` or network:** inline panel in the grid area: "We couldn't load your notes." with a "Try again" button. Toolbar stays usable.
- **`409` on pin:** toast (warning): "You can pin up to 3 notes. Unpin one first." with action "Show pinned", which scrolls to the strip.
- **Pin `404` or delete `404`:** toast "That note no longer exists." and the list refetches.

### 3.4 `/notes/new` (modal over `/notes`)

**Layout:** centered modal, 640px wide, 16px radius, over the `scrim`. Header (title plus close), body (form), footer (actions). On mobile it is a full-screen sheet with a sticky footer. Direct visits to the URL render `/notes` behind it.

```
┌─────────────────────────────────────────┐
│ New note                              ✕ │
├─────────────────────────────────────────┤
│ Title                                   │
│ [___________________________________]   │
│ Category                                │
│ [ Work                          ▾ ]     │
│ Content (optional)                      │
│ [                                   ]   │
│ [                                   ]   │
├─────────────────────────────────────────┤
│                   [Cancel] [Create note]│
└─────────────────────────────────────────┘
```

**Data displayed:** none loaded, except the existing category names (from the cached list) as combobox options.

**Interactive elements**

| Element | Behavior |
|---|---|
| Title | Required. Autofocus. |
| Category | Required combobox. Lists existing categories with color dots. Typing a new name shows the option `Create “{name}”`. Prefilled from `?category=` when present. |
| Content | Optional plain-text textarea, auto-grows to 12 lines then scrolls. |
| Create note | `POST /notes`. On `201`: close, refetch list page 1, toast "Note created" with action "Open" (`/notes/:id`). `Cmd/Ctrl+Enter` also submits. |
| Cancel, ✕, Esc, scrim click | Closes. If any field is non-empty, asks "Discard this draft?" with "Keep editing" and "Discard". |

**States**
- **Loading:** Create button spinner and label "Creating…". Fields disabled. The category combobox shows 3 skeleton rows if the cached list isn't loaded yet.
- **Validation (`400` or client):** inline "Add a title." and "Choose or type a category." Focus moves to the first invalid field.
- **`401`:** session-ended flow (2.2), and the draft is preserved in memory through re-login.
- **`500`:** inline banner above the footer: "We couldn't create the note. Your text is still here, so try again."
- **Empty state:** not applicable. First-run users see an empty category list with the hint "Type a name to create your first category."

### 3.5 `/notes/:id`

**Layout grid:** two zones on desktop. Center reading column (max 720px) and a right meta panel (240px, sticky), separated by a 1px border. A top bar with a back link replaces the toolbar. On mobile the meta panel becomes a "Details" bottom sheet opened from the top bar, and the bottom nav is hidden.

```
┌─────────┬──────────────────────────────────┬───────────────┐
│ Sidebar │ ← All notes          Saved ✓  ⋯  │ Details       │
│         │                                  │ Category      │
│         │ Note title (serif, 30)           │ [Work       ▾]│
│         │                                  │ Pinned        │
│         │ Content text in serif, 18/30,    │ [📌 Pin note] │
│         │ plain text, auto-growing…        │ Created       │
│         │                                  │ Mar 4, 2026   │
│         │                                  │ Edited        │
│         │                                  │ 2 hours ago   │
│         │                                  │ ───────────── │
│         │                                  │ [Delete note] │
└─────────┴──────────────────────────────────┴───────────────┘
```

**Data displayed:** `title`, `content`, `category`, `isPin`, `createdAt` (full date and time in the panel), `updatedAt` (relative, with full date on hover). Not shown: `id` (in the URL), `userId`.

**Interactive elements**

| Element | Behavior | Calls |
|---|---|---|
| Back link | Returns to the previous `/notes` URL with its filters and page preserved. | |
| Title field | Inline editable heading. Cannot be saved empty. | `PATCH /notes/:id` |
| Content field | Plain-text textarea, borderless, auto-grows. Content may be empty. | `PATCH /notes/:id` |
| Category combobox (panel) | Same component as in create. Cannot be saved empty. | `PATCH /notes/:id` |
| Autosave | Saves 800ms after the last keystroke and on blur. Only changed fields are sent. Status text in the top bar: "Saving…", "Saved", or "Couldn't save. Retry." | |
| Pin / Unpin button | Optimistic toggle. Disabled with tooltip when 3 notes are pinned and this one isn't. | `PATCH /notes/:id/pin` |
| Delete note | Opens confirm dialog: title "Delete this note?", text "“{title}” will be permanently deleted. This can't be undone.", buttons "Cancel" and "Delete note" (error color). On `200` goes to `/notes` with toast "Note deleted". | `DELETE /notes/:id` |
| Overflow (⋯) on mobile | Details, Pin, Delete. | |
| Leaving with unsaved or failed save | Blocks navigation with "Your last change isn't saved. Leave anyway?" | |

**States**
- **Loading:** top bar and panel render with skeleton blocks. Title skeleton (60% width, 30px), 5 content lines (100, 100, 95, 100, 60%), and panel skeletons for 3 fields. Fields are not focusable until loaded.
- **Empty content:** the content area shows the placeholder "Start writing…" in `text-muted`. This is the normal state for a note created without content.
- **Validation:** emptying the title or category shows an inline error, "A note needs a title." or "A note needs a category.", and the save is held until fixed. The last valid value stays stored.
- **`404` or non-numeric id (`400`):** full-width empty state: "Note not found", text "It may have been deleted.", button "Back to all notes".
- **Save `500`:** status turns to "Couldn't save. Retry." in `error`, with the unsaved text kept in the field.
- **`409` on pin:** same warning toast as in `/notes`.
- **Concurrent edits:** the API has no versioning, so the last write wins. No conflict UI is designed.

### 3.6 Delete confirmation (dialog, used on `/notes` and `/notes/:id`)

**Layout:** small centered dialog, 420px, focus trapped, default focus on "Cancel".

**Data displayed:** note `title` in the message.

**Interactive elements:** Cancel (closes), Delete note (calls `DELETE /notes/:id`).

**States:** loading shows a spinner on the delete button and disables both. `404` closes with toast "That note was already deleted." and refetches. Other errors show an inline error in the dialog, "We couldn't delete the note. Try again."

### 3.7 `/settings`

**Layout grid:** standard shell (sidebar or bottom nav) and a single 640px column. Page title "Settings", then three sections separated by 1px borders: **Profile**, **Appearance**, **Session**.

```
┌─────────┬──────────────────────────────────┐
│ Sidebar │ Settings                         │
│         │ Profile                          │
│         │ (avatar 56)  Name                │
│         │              email@example.com   │
│         │ Member since March 4, 2026       │
│         │ ──────────────────────────────── │
│         │ Appearance                       │
│         │ Theme  (•) System ( ) Light ( ) Dark │
│         │ ──────────────────────────────── │
│         │ Session                          │
│         │ [ Sign out ]                     │
└─────────┴──────────────────────────────────┘
```

**Data displayed**

| Field | Display |
|---|---|
| `avatar` | 56px round image. If `null` or the image fails, initials from `name` or the email. |
| `name` | Heading text. If `null`, the email is shown as the heading and the email line is not repeated. |
| `email` | Read-only line |
| `createdAt` | "Member since {date}" |

Not shown: `id`, `password` (never returned). Linked providers are not returned by the API, so they are not listed.

**Interactive elements**

| Element | Behavior |
|---|---|
| Theme radio group | System, Light, Dark. Saved locally and applied immediately. |
| Sign out | `POST /auth/logout`. Always succeeds from the user's point of view. Clears client state and goes to `/login` with toast "Signed out." |
| Helper text under profile | "Your name and photo come from the account you signed in with." Shown only when `name` or `avatar` is present. Profile fields are not editable because no update endpoint exists. |

**States**
- **Loading:** avatar circle, two text lines (40% and 55% width) and a short line for member-since, as skeletons. Appearance and Session render immediately since they need no data.
- **Empty:** not applicable. Missing `name` and `avatar` are handled as above.
- **Error (`500` on `/me`):** profile section shows "We couldn't load your profile." with "Try again". Appearance and Sign out stay usable.
- **`404` on `/me`:** replaced by the "Account not found" screen from 2.2.

### 3.8 `*` Not found

**Layout:** centered column inside the shell if signed in, or the plain guest layout if not.

**Data displayed:** none. Heading "Page not found", text "That address doesn't lead anywhere.", button "Go to notes" (or "Go to sign in" for guests).

**States:** static, no loading state.

---

## 4. Cross-cutting UI Rules

### 4.1 Error mapping

| Status | Where | UI treatment |
|---|---|---|
| `400` | Forms | Inline field errors, using the specific message from `error` where it is user-readable. |
| `400` | Note id, pagination, cursor in the URL | Treat as a bad link. Reset to `/notes` or show "Note not found". |
| `401` | Any protected call | Refresh once, then redirect to `/login?next=`. Toast "Your session ended. Sign in again." |
| `401` | Login | Banner described in 3.1. |
| `404` | Note | "Note not found" state or toast "That note no longer exists." |
| `404` | `/me` | "Account not found" screen. |
| `409` | Pin | Warning toast with "Show pinned" action. |
| `500` | Reads | Inline retry panel. |
| `500` | Writes | Inline error near the action, user input preserved. |
| Network offline | Anywhere | Persistent top banner "You're offline. Changes can't be saved." Writes are disabled until reconnect. |

Error copy is direct and does not apologize. Each message says what happened and what to do next.

### 4.2 Component inventory

App shell, Sidebar, Icon rail, Bottom nav, Top bar, Search field, Sort menu, Category chip, Category list item, Note card, Pinned strip, Pagination (numbered and load-more), Modal, Bottom sheet, Confirm dialog, Combobox, Text input, Textarea, Password input, Radio group, Avatar, Toast, Banner, Skeleton, Empty state, Status text (autosave).

### 4.3 Writing conventions

Actions keep one name end to end: the "Create note" button yields the toast "Note created"; "Delete note" yields "Note deleted"; "Pin note" yields "Note pinned". Sentence case. Buttons say what they do ("Create note", not "Submit").

### 4.4 Accessibility floor

- Visible keyboard focus on everything. Modals and dialogs trap focus and restore it on close.
- Cards are one link; inner buttons (pin, menu) are separate tab stops with labels such as "Pin “{title}”".
- Search results and pagination changes announce via a polite live region ("12 of 57 notes shown").
- Autosave status is a live region.
- Category color is never the only signal; the name is always text.
- Reduced motion respected. Touch targets at least 44px on mobile.
- Keyboard shortcuts: `/` search, `N` new note, `Esc` close or clear. Shortcuts are disabled while typing in a field.

### 4.5 Responsive summary

| Width | Navigation | Notes grid | Note detail panel |
|---|---|---|---|
| 1024px and up | 240px sidebar | auto-fill, about 3 columns | Right side panel |
| 640 to 1023px | 72px icon rail | 2 columns | Right panel, collapsible |
| Under 640px | Top bar and bottom nav | 1 column, "Load more" | Bottom sheet |

### 4.6 Recommended backend changes (not blocking)

1. Add a `pinned=true` filter, or return pinned notes first, so the Pinned strip doesn't depend on a full-list fetch.
2. Add `GET /notes/categories` returning names and counts, replacing the derived sidebar list.
3. Honor `sort` in paginated mode, which lets the UI keep one consistent list model.
4. Add `category` and `search` to `/notes/feed` if infinite scroll is wanted on mobile.
5. Add server-side validation on `PATCH /notes/:id` so an empty title or category can't be saved.
