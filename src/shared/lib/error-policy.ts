import { AppError } from '../api';

export function shouldRetry(failureCount: number, error: unknown) {
  const appError = error instanceof AppError ? error : undefined;
  if (appError && (appError.kind === 'validation' || appError.kind === 'contract' || appError.kind === 'auth')) return false;
  if (appError?.status !== undefined && appError.status < 500) return false;
  return failureCount < 2;
}
