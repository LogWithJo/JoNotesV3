import { ErrorBoundary, type FallbackProps } from 'react-error-boundary';
import type { AnyRouter } from '@tanstack/react-router';
import type { ReactNode } from 'react';

export function ErrorFallback({ resetErrorBoundary }: FallbackProps) {
  return <main role="alert"><h1>Something went wrong</h1><p>This section could not be displayed.</p><button type="button" onClick={resetErrorBoundary}>Try again</button></main>;
}
export function AppErrorBoundary({ children, router }: { children: ReactNode; router: AnyRouter }) {
  return <ErrorBoundary FallbackComponent={ErrorFallback} onReset={() => void router.invalidate()}>{children}</ErrorBoundary>;
}
