import axios from "axios";
import { z } from "zod";

export type AppErrorKind =
  | "network"
  | "http"
  | "validation"
  | "contract"
  | "auth"
  | "unexpected";
export type FieldIssue = { path: string; message: string };

export class AppError extends Error {
  readonly name = "AppError";
  readonly status?: number;
  readonly code?: string;
  readonly kind: AppErrorKind;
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

export function parseWithSchema<S extends z.ZodType>(
  schema: S,
  value: unknown,
  source: "input" | "response" = "response",
): z.output<S> {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  const issues = result.error.issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message,
  }));
  throw new AppError({
    kind: source === "input" ? "validation" : "contract",
    code: "SCHEMA_VALIDATION_FAILED",
    message:
      source === "input"
        ? "Input validation failed."
        : "The server returned an unexpected response.",
    userMessage:
      source === "input"
        ? "Please check the entered values."
        : "We could not read the server response. Please try again later.",
    fieldIssues: issues,
    cause: result.error,
  });
}

export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const data = error.response?.data as
      | { message?: unknown; code?: unknown }
      | undefined;
    const message =
      typeof data?.message === "string" ? data.message : error.message;
    const code = typeof data?.code === "string" ? data.code : error.code;
    if (status === undefined)
      return new AppError({
        kind: "network",
        message,
        userMessage: "Check your connection and try again.",
        code,
        cause: error,
      });
    return new AppError({
      kind: status === 401 || status === 403 ? "auth" : "http",
      status,
      code,
      message,
      userMessage: message,
      cause: error,
    });
  }
  if (error instanceof z.ZodError)
    return new AppError({
      kind: "contract",
      message: error.message,
      userMessage: "We could not read the server response.",
      cause: error,
    });
  if (error instanceof Error)
    return new AppError({
      kind: "unexpected",
      message: error.message,
      userMessage: "Something went wrong. Please try again.",
      cause: error,
    });
  return new AppError({
    kind: "unexpected",
    message: "Unknown error",
    userMessage: "Something went wrong. Please try again.",
    cause: error,
  });
}
