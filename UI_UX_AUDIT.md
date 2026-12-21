# JoNotes UI/UX Audit

Audited in the authenticated browser session on 2026-12-20 across the notes list, note detail, new-note modal, and settings pages in light and dark themes.

## Findings

| ID | Severity | Route / theme | Finding | Evidence | Recommendation |
| --- | --- | --- | --- | --- | --- |
| UX-001 | Medium | `/notes`, light and dark | Empty section heading is rendered. When all notes are pinned, the page still shows an `Others` heading with no cards underneath. | Browser showed `Pinned 1`, followed by an empty `Others` section. | Render the `Others` section only when `unpinned.length > 0`. |
| UX-002 | Medium | `/notes/new`, light and dark | Category helper text is incorrect after a category already exists. The modal says `Type a name to create your first category.` while the category `Work` already exists and is selected. | New-note modal showed `Work` plus the first-category empty-state copy. | Change the helper to contextual copy, e.g. `Choose an existing category or type a new one.`; only use the first-category message when the category list is actually empty. |
| UX-003 | Low | `/notes`, light and dark | Pin state is communicated mainly by a small diamond and section placement; the list action menu is the only explicit control. This is easy to miss for keyboard/screen-reader users. | Pinned card exposes a decorative `◆` label and the options menu contains the action. | Add an explicit accessible state such as `Pinned` to the card and use an `aria-pressed` pin action where applicable. |
| UX-004 | Low | `/notes/$id`, light and dark | Detail page has two visually separate `main` landmarks in the accessibility tree: the route content wrapper and the editor content. | Browser accessibility snapshot reported `main` for the page content and another `main` for the editor. | Keep one page-level `<main>` landmark and use a `<section>` or `<div>` for the editor. |
| UX-005 | Low | `/notes/$id`, light and dark | The detail page presents `Saved` even when there has never been a save action, which can imply persistence that the user has not performed. | Fresh note detail showed `Saved` with the Save button disabled. | Use `No changes` or `Up to date` for the clean initial state; reserve `Saved` for a completed save. |
| UX-006 | Low | `/settings`, light and dark | Theme choices are large selectable cards but are exposed as buttons with pressed/active state rather than a grouped single-choice control. | Accessibility snapshot exposed three independent buttons: Light, System, and Dark. | Wrap choices in a radiogroup and expose each as a radio, preserving the card visuals. |

## What passed

- Light and dark theme switching worked and persisted during navigation.
- Notes list, detail editor, settings, and new-note modal were readable and usable at the current desktop viewport.
- Pin/unpin controls had clear visual state changes in both the list and detail page.
- The new-note modal had a visible close button, Cancel action, and primary Create note action.

## Not covered

- Logged-out landing/login screens were not audited because the browser session remained authenticated.
- Mobile breakpoint behavior was not fully exercised in this pass.
