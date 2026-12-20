import { useIsFetching, useIsMutating } from "@tanstack/react-query";
import { useRouterState } from "@tanstack/react-router";

export function LoadingOverlay({ label = "Loading…" }: { label?: string }) {
  return <div role="status" aria-live="polite">⏳ {label}</div>;
}

export function GlobalLoadingOverlay() {
  const navigating = useRouterState({ select: (state) => state.status === "pending" });
  const fetching = useIsFetching();
  const mutating = useIsMutating();
  return navigating || fetching > 0 || mutating > 0 ? <LoadingOverlay /> : null;
}
