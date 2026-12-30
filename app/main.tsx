import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./globals.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Atlas root element was not found.");
}

const useLocalDemo = import.meta.env.DEV
  && !import.meta.env.VITE_SUPABASE_URL
  && !import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

async function start(container: HTMLElement) {
  const { default: App } = useLocalDemo
    ? await import("./atlas/AtlasApp")
    : await import("./atlas/CloudGate");

  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

void start(root);
