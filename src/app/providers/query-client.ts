import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { toAppError } from "../../shared/api";
import { toast } from "../../shared/ui/toast";
import { shouldRetry } from "../../shared/lib/error-policy";

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (!query.meta?.suppressGlobalError && !query.meta?.throwOnError)
        toast.error(toAppError(error).userMessage);
    },
  }),
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
      if (!mutation.meta?.suppressGlobalError)
        toast.error(toAppError(error).userMessage);
    },
  }),
  defaultOptions: {
    queries: {
      retry: shouldRetry,
      throwOnError: false,
    },
    mutations: { retry: false },
  },
});
