import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./query-client";
import { router } from "./routes";
import { RouterProvider } from "@tanstack/react-router";
import { useEffect } from "react";
import { registerAuthFailureHandler } from "../../shared/api/client";
import { AppErrorBoundary } from "../../shared/ui/error-boundary";
import { ToastProvider } from "../../shared/ui/toast";

function AppProvider() {
  useEffect(() => {
    registerAuthFailureHandler(() => {
      queryClient.clear();
      void router.navigate({ to: "/login", replace: true });
    });
  }, []);
  return (
    <AppErrorBoundary router={router}>
      <ToastProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </ToastProvider>
    </AppErrorBoundary>
  );
}

export default AppProvider;
