# Stack

TypeScript + React + Vite + TanStack Query + TanStack Router + shadcn/ui.

# RED LINE: Protected Zone (never touch)

Do NOT create, edit, move, rename, or delete anything in:

- TanStack Query: query client, query/mutation hooks, query keys, query options.
- axios: instances, interceptors, request functions.
- Schemas: all `*.schemas.*` files and any `schemas/` folders.
- TanStack Router: `src/routes/**`, router config, `routeTree.gen.ts`.

Rules for this zone:

- It applies even if I say "work on the whole project", "refactor everything", or "fix all errors".
- The only exception is when I name the exact file in the current prompt.
- If a task needs a change in this zone, STOP and tell me exactly what is needed. Do not do it yourself.
- If build/lint errors come from files in this zone, report them. Do not fix them.
- You MAY import and use existing hooks, schemas, and types in UI code. You MAY use `<Link>` and `useNavigate` in components.
- If a hook or schema you need does not exist, do not create it. Use placeholder props or mock data in the UI, and tell me what is missing.

# Scope

- Work ONLY in the files I name in the prompt. I will always specify them.
- Do not touch any other file, even for "small cleanups".
- Do not add libraries without my approval.
- Do not commit. I handle git myself.

# Architecture (FSD)

- Layers, top to bottom: app → pages → widgets → features → entities → shared.
- A layer may import only from layers below it. No upward or same-layer imports.
- Segments inside a slice: ui/ api/ model/ lib/ config/.
- Every slice has an index.ts (Public API). Import from outside only through it.
- If unsure which layer code belongs to, ask.

# UI

- shadcn/ui components only.
- No hand-written Tailwind classes, no custom CSS, no other UI libraries.
- Add new shadcn components with `npx shadcn@latest add <name>`. Never hand-write them.
- Style through the component's existing props and variants.
- Before creating any new page or component, read a similar existing one and follow its pattern.

# After every task (mandatory)

1. npm run build
2. npm run lint
3. FSD lint (steiger or the project's ESLint FSD rules)
4. Fix errors in files you are allowed to touch. Never disable rules or use eslint-disable to get past them.
5. End your reply with: what changed, which commands you ran, and their results.

# Code rules

- No `any`.
- No data fetching inside useEffect. Use the existing TanStack Query hooks.
- Do not edit generated files.
- If the task is missing details, ask instead of guessing.

# Stack

TypeScript + React + Vite + TanStack Query + TanStack Router + shadcn/ui.

# RED LINE: Protected Zone (never touch)

Do NOT create, edit, move, rename, or delete anything in:

- TanStack Query: query client, query/mutation hooks, query keys, query options.
- axios: instances, interceptors, request functions.
- Schemas: all `*.schemas.*` files and any `schemas/` folders.
- TanStack Router: `src/routes/**`, router config, `routeTree.gen.ts`.

Rules for this zone:

- It applies even if I say "work on the whole project", "refactor everything", or "fix all errors".
- The only exception is when I name the exact file in the current prompt.
- If a task needs a change in this zone, STOP and tell me exactly what is needed. Do not do it yourself.
- If build/lint errors come from files in this zone, report them. Do not fix them.
- You MAY import and use existing hooks, schemas, and types in UI code. You MAY use `<Link>` and `useNavigate` in components.
- If a hook or schema you need does not exist, do not create it. Use placeholder props or mock data in the UI, and tell me what is missing.

# Scope

- Work ONLY in the files I name in the prompt. I will always specify them.
- Do not touch any other file, even for "small cleanups".
- Do not add libraries without my approval.
- Do not commit. I handle git myself.

# Architecture (FSD)

- Layers, top to bottom: app → pages → widgets → features → entities → shared.
- A layer may import only from layers below it. No upward or same-layer imports.
- Segments inside a slice: ui/ api/ model/ lib/ config/.
- Every slice has an index.ts (Public API). Import from outside only through it.
- If unsure which layer code belongs to, ask.

# UI

- shadcn/ui components only.
- No hand-written Tailwind classes, no custom CSS, no other UI libraries.
- Add new shadcn components with `npx shadcn@latest add <name>`. Never hand-write them.
- Style through the component's existing props and variants.
- Before creating any new page or component, read a similar existing one and follow its pattern.

# After every task (mandatory)

1. npm run build
2. npm run lint
3. FSD lint (steiger or the project's ESLint FSD rules)
4. Fix errors in files you are allowed to touch. Never disable rules or use eslint-disable to get past them.
5. End your reply with: what changed, which commands you ran, and their results.

# Code rules

- No `any`.
- No data fetching inside useEffect. Use the existing TanStack Query hooks.
- Do not edit generated files.
- If the task is missing details, ask instead of guessing.
