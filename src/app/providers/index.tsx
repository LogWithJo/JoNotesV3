import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./query-client";
import { router } from "./routes";
import { RouterProvider } from "@tanstack/react-router";

function AppProvider() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

export default AppProvider;
