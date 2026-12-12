# Production Error Handling for React + TypeScript

This manual wires Axios, Zod, TanStack Query v5, Sonner, React Error Boundaries, and an HttpOnly refresh-token cookie into one error path. Examples assume `strict: true`, React 18 or later, Axios 1.x, Zod 4, TanStack Query 5, `sonner`, and `react-error-boundary`.

Install the UI packages if they are not already in the application:

```sh
npm install sonner react-error-boundary
```

## 1. Architecture & FSD Layer Mapping

### File placement

```text
src/
├── app/
│   ├── providers/
│   │   ├── query-provider.tsx
│   │   ├── app-error-boundary.tsx
│   │   ├── app-providers.tsx
│   │   └── index.ts
│   └── index.tsx
├── shared/
│   ├── api/
│   │   ├── http.ts
│   │   ├── app-error.ts
│   │   ├── map-error.ts
│   │   ├── parse-with-schema.ts
│   │   └── index.ts
│   ├── lib/
│   │   └── error-policy.ts
│   └── ui/
│       ├── toast/
│       │   ├── toast.ts
│       │   └── index.ts
│       └── error-boundary/
│           ├── error-fallback.tsx
│           └── index.ts
├── entities/
│   └── profile/
│       ├── api/profile-schema.ts
│       ├── api/profile-api.ts
│       ├── api/profile-query.ts
│       └── index.ts
├── features/
│   └── update-profile/
│       ├── model/use-update-profile.ts
│       ├── ui/update-profile-form.tsx
│       └── index.ts
└── widgets/
    └── profile-panel/
        ├── ui/profile-panel.tsx
        └── index.ts
```

Place generic transport, normalized errors, and generic parsing in `shared`. Place profile contracts and profile API calls in `entities/profile`. Place a user action and its mutation hook in `features/update-profile`; compose features into widgets, then widgets into pages. Keep app-wide setup in `app/providers`.

Every slice exposes only its supported public API from `index.ts`. Import across slices through that public API; imports within a slice may use relative paths. Shared segments may be imported by any higher layer. Do not import from a higher layer into a lower one, and do not reach into another slice's internal `model`, `ui`, or `api` folders.

Example public APIs:

```ts
// src/shared/api/index.ts
export { api } from './http';
export { AppError, type AppErrorKind, type FieldIssue } from './app-error';
export { toAppError } from './map-error';
export { parseWithSchema } from './parse-with-schema';
```

```ts
// src/entities/profile/index.ts
export { profileSchema, updateProfileSchema, type Profile, type UpdateProfileInput } from './api/profile-schema';
export { getProfile, updateProfile } from './api/profile-api';
```

```ts
// src/features/update-profile/index.ts
export { UpdateProfileForm } from './ui/update-profile-form';
export { useUpdateProfile } from './model/use-update-profile';
```

### One normalized error shape

Normalize errors once at the shared API boundary. Callers can branch on `kind`, `status`, and `fieldIssues` without knowing whether the source was Axios, Zod, or a runtime exception.

```ts
// src/shared/api/app-error.ts
export type AppErrorKind =
  | 'network'
  | 'http'
  | 'validation'
  | 'contract'
  | 'auth'
  | 'unexpected';

export interface FieldIssue {
  readonly path: string;
  readonly message: string;
}

export class AppError extends Error {
  readonly name = 'AppError';
  readonly kind: AppErrorKind;
  readonly status: number | undefined;
  readonly code: string | undefined;
  readonly fieldIssues: readonly FieldIssue[];
  readonly cause: unknown;
  readonly userMessage: string;

  constructor(options: {
    kind: AppErrorKind;
    message: string;
    userMessage?: string;
    status?: number;
    code?: string;
    fieldIssues?: readonly FieldIssue[];
    cause?: unknown;
  }) {
    super(options.message);
    Object.setPrototypeOf(this, new.target.prototype);
    this.kind = options.kind;
    this.status = options.status;
    this.code = options.code;
    this.fieldIssues = options.fieldIssues ?? [];
    this.cause = options.cause;
    this.userMessage = options.userMessage ?? options.message;
  }
}
```

```ts
// src/shared/api/map-error.ts
import axios from 'axios';
import { AppError } from './app-error';

interface ApiErrorBody {
  message?: unknown;
  code?: unknown;
}

function readApiErrorBody(data: unknown): ApiErrorBody {
  if (typeof data !== 'object' || data === null) return {};
  const record = data as Record<string, unknown>;
  return { message: record.message, code: record.code };
}

export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;
  if (axios.isAxiosError<unknown>(error)) {
    const status = error.response?.status;
    const body = readApiErrorBody(error.response?.data);
    const message = typeof body.message === 'string' ? body.message : error.message;
    const code = typeof body.code === 'string' ? body.code : error.code;
    if (status === undefined) {
      return new AppError({ kind: 'network', message: 'The server could not be reached.', userMessage: 'Check your connection and try again.', code, cause: error });
    }
    const kind = status === 401 || status === 403 ? 'auth' : 'http';
    return new AppError({ kind, status, code, message, userMessage: message, cause: error });
  }
  if (error instanceof Error) {
    return new AppError({ kind: 'unexpected', message: error.message, userMessage: 'Something went wrong. Try again.', cause: error });
  }
  return new AppError({ kind: 'unexpected', message: 'An unknown error occurred.', userMessage: 'Something went wrong. Try again.', cause: error });
}
```

## 2. Axios Instance, Interceptors & HttpOnly Refresh

The access token can be held by the server session or supplied by your API contract. The refresh token stays in a `Secure`, `HttpOnly`, appropriately `SameSite` cookie. The browser sends it because `withCredentials` is enabled. Configure CORS to allow the exact frontend origin and credentials; never read the refresh token in JavaScript.

```ts
// src/shared/api/http.ts
import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { AppError } from './app-error';
import { toAppError } from './map-error';

declare module 'axios' {
  interface AxiosRequestConfig {
    skipAuthRefresh?: boolean;
    _retry?: boolean;
  }
  interface InternalAxiosRequestConfig {
    skipAuthRefresh?: boolean;
    _retry?: boolean;
  }
}

const baseURL = import.meta.env.VITE_API_BASE_URL;
if (typeof baseURL !== 'string' || baseURL.length === 0) {
  throw new Error('VITE_API_BASE_URL must be configured.');
}

export const api = axios.create({ baseURL, withCredentials: true, headers: { 'Content-Type': 'application/json' } });
const refreshClient = axios.create({ baseURL, withCredentials: true, headers: { 'Content-Type': 'application/json' } });

type RefreshWaiter = { resolve: () => void; reject: (error: unknown) => void };
let isRefreshing = false;
let waiters: RefreshWaiter[] = [];
let authFailureHandler: (() => void) | undefined;

export function registerAuthFailureHandler(handler: () => void): void {
  authFailureHandler = handler;
}

function settleWaiters(error?: unknown): void {
  const pending = waiters;
  waiters = [];
  for (const waiter of pending) {
    if (error === undefined) waiter.resolve();
    else waiter.reject(error);
  }
}

function isRefreshRequest(config: InternalAxiosRequestConfig): boolean {
  return config.skipAuthRefresh === true || config.url?.replace(/\/$/, '').endsWith('/auth/refresh') === true;
}

api.interceptors.response.use(
  response => response,
  async (reason: unknown) => {
    if (!axios.isAxiosError(reason)) return Promise.reject(toAppError(reason));
    const error: AxiosError = reason;
    const config = error.config;
    if (error.response?.status !== 401 || config === undefined || isRefreshRequest(config) || config._retry === true) {
      return Promise.reject(toAppError(reason));
    }
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        waiters.push({
          resolve: () => resolve(api.request({ ...config, _retry: true })),
          reject,
        });
      });
    }

    config._retry = true;
    isRefreshing = true;
    try {
      await refreshClient.post('/auth/refresh');
      settleWaiters();
      return await api.request(config);
    } catch (refreshReason: unknown) {
      const refreshError = toAppError(refreshReason);
      settleWaiters(refreshError);
      authFailureHandler?.();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);
```

The dedicated `refreshClient` has no response interceptor, so refresh cannot recursively refresh itself. `skipAuthRefresh: true` is available for any request that must opt out. Register `registerAuthFailureHandler` from the app layer to clear the signed-in state and navigate to the sign-in route. The handler must not import app code into `shared/api`.

```ts
// Example app bootstrap wiring
import { registerAuthFailureHandler } from '@/shared/api';
import { authStore } from '@/entities/session';
import { router } from '@/app/router';

registerAuthFailureHandler(() => {
  authStore.getState().clearSession();
  router.navigate('/sign-in');
});
```

Adapt the `authStore` and `router` imports to the app's public APIs. Keep the callback registration in app composition code; don't let shared code depend on those slices.

## 3. Zod Runtime Validation & Schema Errors

Validate server responses where they enter an entity API and validate user input before sending it. Use field issues for form feedback; use a contract error when server data does not match the declared schema.

```ts
// src/shared/api/parse-with-schema.ts
import { z } from 'zod';
import { AppError, type FieldIssue } from './app-error';

export function parseWithSchema<Schema extends z.ZodType>(schema: Schema, input: unknown, source: 'response' | 'input' = 'response'): z.output<Schema> {
  const result = schema.safeParse(input);
  if (result.success) return result.data;
  const fieldIssues: FieldIssue[] = result.error.issues.map(issue => ({
    path: issue.path.map(part => String(part)).join('.'),
    message: issue.message,
  }));
  const hasFieldPath = fieldIssues.some(issue => issue.path.length > 0);
  throw new AppError({
    kind: source === 'input' ? 'validation' : 'contract',
    code: 'SCHEMA_VALIDATION_FAILED',
    message: source === 'input' ? 'Input validation failed.' : 'The server returned data in an unexpected format.',
    userMessage: source === 'input' ? 'Check the highlighted fields.' : 'We could not read the server response. Try again later.',
    fieldIssues: hasFieldPath ? fieldIssues : [],
    cause: result.error,
  });
}
```

```ts
// src/entities/profile/api/profile-schema.ts
import { z } from 'zod';

export const profileSchema = z.object({ id: z.string(), displayName: z.string(), email: z.email() });
export const updateProfileSchema = z.object({
  displayName: z.string().trim().min(2, 'Use at least 2 characters.').max(80, 'Use 80 characters or fewer.'),
  email: z.email('Enter a valid email address.'),
});
export type Profile = z.infer<typeof profileSchema>;
export type UpdateProfileInput = z.input<typeof updateProfileSchema>;
export type ValidUpdateProfileInput = z.output<typeof updateProfileSchema>;
```

```ts
// src/entities/profile/api/profile-api.ts
import { api, parseWithSchema } from '@/shared/api';
import { profileSchema, updateProfileSchema, type Profile, type UpdateProfileInput } from './profile-schema';

export async function getProfile(signal?: AbortSignal): Promise<Profile> {
  const response = await api.get<unknown>('/profile', { signal });
  return parseWithSchema(profileSchema, response.data, 'response');
}

export async function updateProfile(input: UpdateProfileInput): Promise<Profile> {
  const validated = parseWithSchema(updateProfileSchema, input, 'input');
  const response = await api.patch<unknown>('/profile', validated);
  return parseWithSchema(profileSchema, response.data, 'response');
}
```

## 4. TanStack Query Global & Local Error Handling

Route background failures to the toast wrapper from cache callbacks. Query errors that are also rendered in a boundary are tagged via `throwOnError`; the callback skips them to prevent a toast plus fallback for the same failure. Mutations that the user submits can show a global toast unless their feature explicitly owns the error inline; use `meta.suppressGlobalError` for those.

```ts
// src/shared/lib/error-policy.ts
import { AppError } from '@/shared/api';

export function shouldRetry(failureCount: number, error: unknown): boolean {
  if (error instanceof AppError) {
    if (error.kind === 'validation' || error.kind === 'contract' || error.kind === 'auth') return false;
    if (error.status !== undefined && [400, 401, 403, 404].includes(error.status)) return false;
    if (error.status !== undefined && error.status < 500) return false;
  }
  return failureCount < 2;
}
```

```tsx
// src/app/providers/query-provider.tsx
import { QueryCache, MutationCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { JSX, PropsWithChildren } from 'react';
import { AppError, toAppError } from '@/shared/api';
import { shouldRetry } from '@/shared/lib/error-policy';
import { toast } from '@/shared/ui/toast';

declare module '@tanstack/react-query' {
  interface Register { defaultError: AppError }
  interface MutationMeta { suppressGlobalError?: boolean }
  interface QueryMeta { suppressGlobalError?: boolean }
}

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (query.meta?.suppressGlobalError === true || query.meta?.throwOnError === true) return;
      toast.error(toAppError(error).userMessage);
    },
  }),
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
      if (mutation.meta?.suppressGlobalError === true) return;
      toast.error(toAppError(error).userMessage);
    },
  }),
  defaultOptions: {
    queries: { staleTime: 30_000, gcTime: 5 * 60_000, retry: shouldRetry, throwOnError: false },
    mutations: { retry: false },
  },
});

export function QueryProvider({ children }: PropsWithChildren): JSX.Element {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
```

In v5 use `throwOnError` as a boolean or predicate. For a boundary-owned query, enable it deliberately and set matching metadata so the cache callback does not toast the same failure.

```ts
// src/entities/profile/api/profile-query.ts
import { queryOptions } from '@tanstack/react-query';
import { getProfile } from './profile-api';

export const profileQuery = () => queryOptions({
  queryKey: ['profile'],
  queryFn: ({ signal }) => getProfile(signal),
});
```

```tsx
// Local expected-error handling in a feature form
import { useMutation } from '@tanstack/react-query';
import { AppError } from '@/shared/api';
import { updateProfile } from '@/entities/profile';

const mutation = useMutation({
  mutationFn: updateProfile,
  meta: { suppressGlobalError: true },
});

// In the component render path:
const fieldErrors = mutation.error instanceof AppError && mutation.error.kind === 'validation'
  ? Object.fromEntries(mutation.error.fieldIssues.map(issue => [issue.path, issue.message]))
  : {};
```

Show `fieldErrors.displayName` beside that field and provide a form-level message for other expected validation errors. Keep unexpected errors uncaught so the feature boundary can show its fallback, or use `onError` to handle a domain-specific conflict inline. A query that uses an inline error panel can keep `throwOnError: false`; a query whose failed render should replace the feature uses a boundary as shown in section 6.

```tsx
// Example local query with inline error state
import { useQuery } from '@tanstack/react-query';
import type { JSX } from 'react';
import { profileQuery } from '@/entities/profile/api/profile-query';
import { AppError } from '@/shared/api';

export function ProfileSummary(): JSX.Element {
  const query = useQuery({ ...profileQuery(), throwOnError: false });
  if (query.isPending) return <p>Loading profile…</p>;
  if (query.isError) {
    const error = query.error;
    return <p role="alert">{error instanceof AppError ? error.userMessage : 'Profile could not be loaded.'}</p>;
  }
  return <p>{query.data.displayName}</p>;
}
```

## 5. UI Toast Notification System

Business code imports the wrapper, never `sonner`. Mount one `<Toaster />` in app providers. Pass a stable ID to deduplicate an identical ongoing error; Sonner updates the existing toast for that ID.

```ts
// src/shared/ui/toast/toast.ts
import { toast as sonnerToast } from 'sonner';

export const toast = {
  success(message: string, id?: string): void {
    sonnerToast.success(message, id === undefined ? undefined : { id });
  },
  error(message: string, id?: string): void {
    sonnerToast.error(message, id === undefined ? undefined : { id });
  },
  info(message: string, id?: string): void {
    sonnerToast(message, id === undefined ? undefined : { id });
  },
  promise<T>(promise: Promise<T>, messages: { loading: string; success: string; error: string }): Promise<T> {
    sonnerToast.promise(promise, messages);
    return promise;
  },
};
```

```ts
// src/shared/ui/toast/index.ts
export { toast } from './toast';
```

```tsx
// src/app/providers/app-providers.tsx
import type { JSX, PropsWithChildren } from 'react';
import { Toaster } from 'sonner';
import { QueryProvider } from './query-provider';
import { AppErrorBoundary } from './app-error-boundary';

export function AppProviders({ children }: PropsWithChildren): JSX.Element {
  return (
    <AppErrorBoundary>
      <QueryProvider>
        {children}
        <Toaster position="top-right" richColors closeButton />
      </QueryProvider>
    </AppErrorBoundary>
  );
}
```

Use cache callbacks for app-wide/background errors. Use a toast directly for a short-lived action result, and use `toast.promise` when the caller needs an explicit pending/success/failure sequence:

```ts
import { toast } from '@/shared/ui/toast';
import { updateProfile } from '@/entities/profile';

export function saveProfileWithToast(input: Parameters<typeof updateProfile>[0]): Promise<Awaited<ReturnType<typeof updateProfile>>> {
  return toast.promise(updateProfile(input), {
    loading: 'Saving profile…',
    success: 'Profile saved.',
    error: 'Profile could not be saved.',
  });
}
```

Choose either cache error routing or `toast.promise` for a given mutation. Add `meta: { suppressGlobalError: true }` to the mutation when the promise toast owns the error presentation.

## 6. React Error Boundaries (App-Level & Feature-Level)

Use one app-level fallback for uncaught render failures, and narrower boundaries around widgets or features that can recover independently. The fallback component is self-contained and accepts the reset callback from `react-error-boundary`.

```tsx
// src/shared/ui/error-boundary/error-fallback.tsx
import type { JSX } from 'react';
import type { FallbackProps } from 'react-error-boundary';

export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps): JSX.Element {
  const message = error instanceof Error ? error.message : 'Unexpected application error.';
  return (
    <section role="alert" aria-live="assertive">
      <h2>This section could not be displayed.</h2>
      <p>{message}</p>
      <button type="button" onClick={resetErrorBoundary}>Try again</button>
    </section>
  );
}
```

```ts
// src/shared/ui/error-boundary/index.ts
export { ErrorBoundary } from 'react-error-boundary';
export { ErrorFallback } from './error-fallback';
```

```tsx
// src/app/providers/app-error-boundary.tsx
import type { JSX, PropsWithChildren } from 'react';
import { ErrorBoundary, ErrorFallback } from '@/shared/ui/error-boundary';

export function AppErrorBoundary({ children }: PropsWithChildren): JSX.Element {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback} onReset={() => window.location.assign('/')}>
      {children}
    </ErrorBoundary>
  );
}
```

```ts
// src/app/providers/index.ts
export { AppProviders } from './app-providers';
```

```tsx
// src/app/index.tsx
import { createRoot } from 'react-dom/client';
import type { JSX } from 'react';
import { AppProviders } from './providers';
import { App } from './app';

const rootElement = document.getElementById('root');
if (rootElement === null) throw new Error('Root element #root was not found.');
createRoot(rootElement).render(<AppProviders><App /></AppProviders>);
```

For a query-backed feature, pair `useQueryErrorResetBoundary` with a local boundary. `throwOnError: true` forwards the query failure into the boundary. Resetting the boundary resets the query error state before retrying the render.

```tsx
// src/widgets/profile-panel/ui/profile-panel.tsx
import { useQuery, useQueryErrorResetBoundary } from '@tanstack/react-query';
import type { JSX } from 'react';
import { ErrorBoundary, ErrorFallback } from '@/shared/ui/error-boundary';
import { profileQuery } from '@/entities/profile/api/profile-query';

function ProfilePanelContent(): JSX.Element {
  const query = useQuery({ ...profileQuery(), throwOnError: true, meta: { throwOnError: true } });
  if (query.isPending) return <p>Loading profile…</p>;
  return <section><h2>{query.data.displayName}</h2><p>{query.data.email}</p></section>;
}

export function ProfilePanel(): JSX.Element {
  const { reset } = useQueryErrorResetBoundary();
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback} onReset={reset} onError={error => console.error('Profile panel failed', error)}>
      <ProfilePanelContent />
    </ErrorBoundary>
  );
}
```

Place the boundary as near as practical to the feature or widget that needs independent recovery. For full-app render failures, let the app-level boundary handle errors that have no more specific owner. Avoid logging sensitive request data or tokens in `onError`.

### Error routing decision matrix

| Situation | Render or report it here | Example |
| --- | --- | --- |
| Invalid field or user-correctable input | Inline field/form error | Zod `validation`; map `fieldIssues` to form fields |
| Expected domain response that needs immediate feedback | Inline component state, optionally a toast | Conflict or unavailable action handled by the feature |
| Background refresh/query failure with usable screen | Toast | Query cache `onError`; dedupe with a stable ID |
| User action failure with no useful inline recovery | Toast | Mutation cache `onError` |
| Unexpected render failure isolated to a feature/widget | Feature or widget Error Boundary | Broken profile panel with a local retry action |
| Unexpected render failure affecting the whole app | App-level fallback | Error outside a narrower boundary |
| Server response violates the declared API contract | Error state or boundary based on query ownership; log for diagnosis | `AppError.kind === 'contract'` |
| Expired session and refresh rejected | Clear session, redirect to sign-in | Refresh failure handler |

## Wire-up checklist

1. Set `VITE_API_BASE_URL` to the API origin and configure credentialed CORS plus secure refresh-cookie attributes on the server.
2. Export each slice's supported API from its `index.ts`, and use those public imports across FSD slices.
3. Parse response payloads before returning them from entity APIs; validate mutation input before sending it.
4. Mount `AppProviders` once at the application root and register the app-owned auth failure callback during bootstrap.
5. Choose inline UI, toast, feature boundary, or app boundary for each failure using the matrix; suppress duplicate cache toasts when a boundary or promise toast owns the same error.
