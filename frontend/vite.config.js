import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite configuration with proxy fallback if needed, plus direct API URL support
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
