import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const client = new QueryClient({
  queryCache: new QueryCache({
    onError: (error,qyery) => {
        if(qyery.state.data!==undefined)
      toast.error(error.message);
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      retry: 3,
      retryDelay: 1000,
    },
  },
  mutationCache: new MutationCache({
    onError: (error) => {
      toast.error(error.message);
    },
  }),
});
