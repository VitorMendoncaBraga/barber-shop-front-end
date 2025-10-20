import { Toaster } from "sonner";

import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";

import { RoutesLayout } from "./routes/RoutesLayout";

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Toaster richColors />
        <RoutesLayout />
      </QueryClientProvider>
    </>
  );
}

export default App;
