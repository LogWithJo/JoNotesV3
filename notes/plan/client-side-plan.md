# Frontend roadmap for React developers - Claude

[claude.ai/chat/b6112bc9-5085-4467-83b7-a098fcac6b39](https://claude.ai/chat/b6112bc9-5085-4467-83b7-a098fcac6b39)

---

my state: if i am learning web and i have studied and build html,CSS,js,ts,tailwind,react, tan-stack query, axios, sentry and i have built the server side in my app and now it is the mission for client side and UI/Ux and routing and all of that role: run as a road-mapper generator and generate a road-map for learning new technologies in client state like tan-stack router and custom hooks and accessiblity etc rule: any thing face you don't set it as default but first ask me before setting it

Got it. You already have the fundamentals and the server side, so the roadmap will cover the client layer: routing (TanStack Router), client state, custom hooks, forms, UI/UX, accessibility, and quality. Per your rule, I won't assume anything, so I'm asking a few things first.

Q: How much time can you give to learning per week? A: don't mind about this your role isn't a life manager your rule is just to create a roadmap as a senior frontend specielist in technologie side

Q: What should the roadmap prioritize first? A: Routing + app structure (TanStack Router) and don't forget to structure all the roadmap based on FSD file and mind structure

Q: How do you want to learn each topic? A: Docs and understand first with small apllying on small apps ( which isn't important for ur role ) and then implement it to my app

I treated "mind structure" as a mind-map-style hierarchy and shaped the whole roadmap around Feature-Sliced Design (FSD) layers. Tell me if you meant something else.

Anything where there is a real choice is marked **🔶 Decision Gate**. I haven't picked a default for any of them, and we resolve them together before you start that phase.

## Mind map

```
Client Side
├── app        → providers, router, global styles, Sentry/Query init
├── pages      → route-level composition
├── widgets    → large self-contained UI blocks
├── features   → user actions (mutations, forms, filters)
├── entities   → business objects (query options, schemas, cards)
└── shared     → api client, ui kit, lib, config
      each slice → segments: ui / model / api / lib / config
      rule: a layer imports only from layers below it
```

Every phase follows your method: **Docs → Understand → Small throwaway app → Apply to your real app.**

## Phase 0: FSD mental model

-   **Learn:** layers, slices, segments, public API (`index.ts`), the downward-only import rule, cross-slice imports.
-   **Small app:** a 3-page app arranged in FSD, with deliberate rule violations you then fix.
-   **Apply:** map your existing client code to the layers on paper before moving any files.
-   **Done when:** you can say which layer any piece of code belongs to without hesitating.
-   🔶 **Gate:** use an FSD linter (Steiger) or just ESLint boundary rules?

## Phase 1: Routing and the app layer (your priority)

-   **Learn (TanStack Router docs):**
    -   Route tree, nested layouts, and `<Outlet />`
    -   Type-safe `Link`, `navigate`, and params
    -   Search params as state, with validation
    -   `loader`, `beforeLoad`, and route context
    -   Pending, error, and not-found components
    -   Auth guards and redirects
    -   Code splitting per route
    -   Preloading on intent
    -   Integrating loaders with TanStack Query (`ensureQueryData`)
-   **Small app:** a protected dashboard with nested routes, search-param filters, and loader-driven data.
-   **Apply:** replace or build your app's routing, with route files kept thin.
-   **Done when:** navigation, guards, and data prefetching are fully type-safe.
-   🔶 **Gate:** file-based vs code-based routing.
-   🔶 **Gate:** how `routes/` coexists with FSD's `pages` layer (routes as thin wrappers over pages, or another approach).

## Phase 2: Shared layer foundation

-   **Learn:** an axios instance with interceptors, QueryClient defaults, Sentry initialization, the `shared/ui`, `shared/lib`, and `shared/config` structure, and env handling.
-   **Small app:** extract these from the Phase 1 app into `shared`.
-   **Apply:** centralize your API client, error normalization, and Sentry setup.
-   🔶 **Gate:** error-normalization strategy (single error class vs per-status handling).

## Phase 3: Entities

-   **Learn:** query key factories, `queryOptions()` as the entity's contract, types vs runtime schemas, and the entity `api` / `model` / `ui` segments.
-   **Small app:** a `user` and a `post` entity, each with its own query options and display components.
-   **Apply:** convert your server resources into entities.
-   🔶 **Gate:** runtime validation library (Zod, Valibot, or none).

## Phase 4: Custom hooks

-   **Learn:**
    -   Hook design rules, composition, and dependency discipline
    -   Hooks that wrap queries and mutations
    -   Utility hooks (debounce, media query, previous value, disclosure)
    -   Where hooks live in FSD (`model` or `lib` segments)
    -   Testing hooks
-   **Small app:** a mini hook library with tests.
-   **Apply:** refactor repeated logic in your app into hooks.
-   **Done when:** components contain almost no logic beyond rendering.

## Phase 5: Features and client state

-   **Learn:** mutations, optimistic updates, invalidation strategy, form handling and validation, and the state hierarchy (server state, then URL state, then local state, then global store only if needed).
-   **Small app:** a CRUD feature with optimistic updates and a filterable list driven by search params.
-   **Apply:** build your real features as FSD slices.
-   🔶 **Gate:** form library (React Hook Form, TanStack Form, or native).
-   🔶 **Gate:** global client-state tool (Zustand, Jotai, Context, or none).

## Phase 6: Widgets and pages

-   **Learn:** composing features and entities into widgets, deciding widget vs feature, and keeping pages as pure composition.
-   **Small app:** a dashboard page made from three widgets.
-   **Apply:** assemble your real pages.

## Phase 7: UI/UX and design system

-   **Learn:**
    -   Tailwind design tokens and theming (including dark mode)
    -   Component variants and patterns
    -   Loading, empty, and error states, and skeletons
    -   Responsive strategy and basic motion
    -   UX heuristics: feedback, hierarchy, consistency
-   **Small app:** a small `shared/ui` kit with a documented variant system.
-   **Apply:** build your kit and replace ad-hoc styling.
-   🔶 **Gate:** headless primitives (Radix, React Aria, Headless UI, or hand-built).
-   🔶 **Gate:** component documentation tool (Storybook or none).

## Phase 8: Accessibility

-   **Learn:** semantic HTML first, keyboard navigation, focus management (especially on route changes), ARIA only where needed, live regions for async updates, accessible forms and errors, contrast, reduced motion, and WCAG 2.2 basics.
-   **Tooling:** `eslint-plugin-jsx-a11y`, axe, Lighthouse, and manual screen-reader testing.
-   **Small app:** make a modal, tabs, a combobox, and a form fully keyboard- and screen-reader-usable.
-   **Apply:** audit your whole app and fix it layer by layer, starting with `shared/ui`.
-   **Done when:** the entire app is usable with only a keyboard.

## Phase 9: Quality, performance, and observability

-   **Learn:**
    -   Route-level code splitting and bundle analysis
    -   React Profiler and Core Web Vitals
    -   Error boundaries tied to router errors and Sentry
    -   Testing pyramid: unit, component, integration, e2e
    -   Mocking the API layer
-   **Apply:** add tests per layer and connect Sentry to route and error events.
-   🔶 **Gate:** testing stack (Vitest, React Testing Library, MSW, Playwright, or alternatives).

## Optional extensions (only if you want them)

Auth flows, i18n, PWA/offline, SSR with TanStack Start.

## Next step

Which Decision Gate should we resolve first? I suggest the Phase 1 routing gate, since Phase 1 is your priority.

mistakes you have done: i said in my first request that i have learned and built the app with the server side which means that i have coverd Fsd, query keys, invalidation, optimistic updates update: instead of that add zustand and state management and i18n and translation is webs, and keyboard shortcuts and ( add from your self ( ask first ) like that features in the app with the basic one first )

You're right, and I'm sorry. You said you'd built the app's server side, so I should have treated FSD, query keys, invalidation, and optimistic updates as covered. I've removed all of those. FSD now only decides where each new thing lives, and Phases 0 and 1 below are still the TanStack Router work you asked to prioritize.

## Updated roadmap

Each phase follows your method: Docs → understand → small throwaway app → apply to your app.

**Phase 0: TanStack Router and the app layer (priority)**

-   Route tree, nested layouts, type-safe params and links, and search params as validated state.
-   `loader`, `beforeLoad`, and route context, plus Query integration (`ensureQueryData`).
-   Auth guards, pending/error/not-found components, route code splitting, and preloading.
-   🔶 Gate: file-based vs code-based routing.
-   🔶 Gate: how `routes/` maps onto your FSD `pages` layer.

**Phase 1: Custom hooks**

-   Hook design rules, composition, and dependency discipline.
-   Utility hooks (debounce, media query, disclosure, previous value, event listener).
-   Hook placement in FSD segments, and testing hooks.

**Phase 2: Zustand and client state management**

-   Store design, slices pattern, selectors, `useShallow`, and avoiding re-renders.
-   Middleware: `persist`, `devtools`, `immer`, and `subscribeWithSelector`.
-   The boundary between Query (server data), the URL (shareable state), and Zustand (UI and preference state).
-   Using stores outside React, resetting state, and testing stores.
-   FSD placement: store location by layer (feature, entity, or shared).
-   🔶 Gate: store-per-feature vs one combined store with slices.

**Phase 3: i18n and translation**

-   Core concepts: namespaces, interpolation, plurals, and lazy-loading translations.
-   Formatting dates, numbers, and currency with `Intl`.
-   Typed translation keys, locale detection, and RTL/LTR layout handling.
-   Integrating the locale with the router and Zustand.
-   🔶 Gate: library (react-i18next, Lingui, FormatJS/react-intl, or other).
-   🔶 Gate: locale in the URL path vs search param vs storage only.
-   🔶 Gate: translation file format and workflow.

**Phase 4: Keyboard shortcuts**

-   The keyboard event model: `key` vs `code`, modifiers, and sequences.
-   Global vs scoped shortcuts, focus-aware handling, and not firing inside inputs.
-   Mac/Windows modifier differences and conflict handling.
-   A central shortcut registry, a "shortcuts help" dialog, and user-remappable keys.
-   Accessibility rules, so shortcuts never replace normal navigation.
-   🔶 Gate: library (react-hotkeys-hook, tinykeys, or hand-rolled).

**Phase 5: UI/UX and design system**

-   Tailwind tokens and theming, component variants, and loading/empty/error states.
-   Responsive strategy, motion, and UX heuristics.
-   🔶 Gate: headless primitives (Radix, React Aria, Headless UI, or hand-built).

**Phase 6: Accessibility**

-   Semantic HTML, keyboard navigation, focus management on route changes, and ARIA only where needed.
-   Live regions, accessible forms and errors, contrast, and reduced motion.
-   Tooling: `jsx-a11y`, axe, and manual screen-reader testing.

**Phase 7: Quality, performance, and observability**

-   Bundle analysis, React Profiler, Web Vitals, and error boundaries tied to router and Sentry.
-   Testing layers, and mocking the API layer.
-   🔶 Gate: testing stack.

**Phase 8: Extra features (not added yet)** I have candidate features, ordered from basic to advanced, and I won't add any until you choose. Pick which ones to include.

Q: Basic tier: which of these should I add to the roadmap? (Select all that apply) A: Theming and dark mode, Toast / notification system, Command palette (Cmd+K), Error and empty-state UX patterns

Q: Intermediate tier: which of these should I add? (Select all that apply) A: Data tables (TanStack Table), Infinite scroll and virtualized lists

Q: Advanced tier: which of these should I add? (Select all that apply) A: none

Here is the final roadmap with your chosen features added. The Advanced tier is left out. Every 🔶 gate is still open, and I haven't picked a default for any of them.

## Final roadmap

Method for every phase: docs → understand → small throwaway app → apply to your app.

**Core track**

| Phase | Topic | Key content |
| --- | --- | --- |
| 0   | TanStack Router (priority) | Route tree, nested layouts, type-safe params, validated search params, `loader` / `beforeLoad` / context, Query integration, auth guards, pending/error/not-found, route code splitting, preloading |
| 1   | Custom hooks | Design rules, composition, utility hooks, placement in FSD segments, testing |
| 2   | Zustand and state management | Store design, slices, selectors, `useShallow`, middleware (`persist`, `devtools`, `immer`), the Query / URL / Zustand boundary, testing stores |
| 3   | i18n and translation | Namespaces, plurals, interpolation, lazy loading, `Intl` formatting, typed keys, RTL/LTR, router and Zustand integration |
| 4   | Keyboard shortcuts | Event model, scoped vs global, focus-aware handling, shortcut registry, help dialog, remapping, accessibility rules |

**Basic features**

| Phase | Feature | Key content | Where it lives (FSD) |
| --- | --- | --- | --- |
| 5   | Theming and dark mode | Design tokens, Tailwind theme strategy, system preference + manual toggle, no flash on load, persisted in Zustand | `shared/ui` + `app` provider + theme feature |
| 6   | Toast / notifications | Queue, stacking, auto-dismiss, ARIA live regions, triggering from mutations and global error handlers | `shared/ui` + notification store |
| 7   | Command palette (Cmd+K) | Built on your Phase 4 shortcut registry, fuzzy search, command registration per route/feature, keyboard navigation, accessible dialog and listbox | `widgets` (palette) + `features` register commands |
| 8   | Error and empty-state UX | Error boundaries tied to the router and Sentry, retry patterns, empty vs loading vs error vs no-results states, skeletons | `shared/ui` + `app` boundaries |

**Intermediate features**

| Phase | Feature | Key content |
| --- | --- | --- |
| 9   | Data tables (TanStack Table) | Column definitions, sorting, filtering, pagination, server-side mode, row selection, column visibility, URL-synced table state, accessible table semantics |
| 10  | Infinite scroll and virtualized lists | `useInfiniteQuery`, intersection observers, TanStack Virtual, scroll restoration with the router, dynamic row heights, keyboard and screen-reader behavior in virtual lists |

**Cross-cutting track**

| Phase | Topic | Key content |
| --- | --- | --- |
| 11  | UI/UX and design system | Component variants, responsive strategy, motion, UX heuristics |
| 12  | Accessibility audit | Semantic HTML, focus management on route changes, ARIA only when needed, `jsx-a11y`, axe, screen-reader testing |
| 13  | Quality and performance | Bundle analysis, Profiler, Web Vitals, testing layers, API mocking |

Phases 5 to 10 are small, so each can start as a throwaway app. Phase 12 is a final audit of everything built before it, but you should apply its checklist to each phase as you go.

## Open decision gates

1.  **Phase 0:** file-based vs code-based routing.
2.  **Phase 0:** how `routes/` maps onto the FSD `pages` layer.
3.  **Phase 2:** one store with slices vs a store per feature.
4.  **Phase 3:** i18n library, locale location (URL vs search param vs storage), and translation file workflow.
5.  **Phase 4:** shortcut library vs hand-rolled.
6.  **Phase 7:** command palette library vs hand-built.
7.  **Phase 6:** toast library vs hand-built.
8.  **Phase 9:** whether to use a UI table wrapper, or build on TanStack Table's headless API directly.
9.  **Phase 11:** headless primitives (Radix, React Aria, Headless UI, or hand-built).
10.  **Phase 13:** testing stack.

Which gate should we resolve first? I'd start with gates 1 and 2 since Phase 0 is your priority.
