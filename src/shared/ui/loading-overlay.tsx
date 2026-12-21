import { useIsMutating } from "@tanstack/react-query";
import { useRouterState } from "@tanstack/react-router";

export function LoadingOverlay({ label = "Loading…" }: { label?: string }) {
  return <div></div>;
}

export function GlobalLoadingOverlay() {
  const navigating = useRouterState({
    select: (state) => state.status === "pending",
  });
  const mutating = useIsMutating();
  return navigating || mutating > 0 ? <LoadingOverlay /> : null;
}
