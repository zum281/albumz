import { RetryProvider } from "@/context/retry/RetryProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import React from "react";
import ReactDOM from "react-dom/client";
import { ErrorLargeWithRetry } from "./components/errors/ErrorLargeWithRetry";
import { Splash } from "./components/Splash";
import { initializeSettings } from "./lib/init";
import { router } from "./router";
import { loadTheme, setTheme, watchSystemTheme } from "./theme";
import { formatZodError } from "./utils/zod";

import "./css/main.css";

void setTheme(loadTheme());
void watchSystemTheme();

const queryClient = new QueryClient({
  defaultOptions: { queries: { throwOnError: true } },
});

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element not found");

const root = ReactDOM.createRoot(rootElement);
root.render(<Splash />);

let content: React.ReactNode;
try {
  await initializeSettings();
  content = <RouterProvider router={router} />;
} catch (error) {
  content = (
    <div className="flex min-h-screen">
      <ErrorLargeWithRetry
        error={new Error(formatZodError(error))}
        reset={() => {
          window.location.reload();
        }}
      />
    </div>
  );
}

root.render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RetryProvider>{content}</RetryProvider>
    </QueryClientProvider>
  </React.StrictMode>,
);
