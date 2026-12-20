import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { GlobalLoadingOverlay } from "../../shared/ui/loading-overlay";
import { PageNotFound } from "../../shared/ui/not-found";

interface MyRouterContext {
  queryClient: QueryClient;
}

const RootLayout = () => (
  <>
    <GlobalLoadingOverlay />
    <Outlet />
  </>
);

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: RootLayout,
  notFoundComponent: PageNotFound,
});
