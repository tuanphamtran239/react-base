import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import QueryProvider from "./app/providers/query-client-provider.tsx";
import RouterProvider from "./app/providers/router-provider.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider>
      <QueryProvider>
        <App />
      </QueryProvider>
    </RouterProvider>
  </StrictMode>
);
