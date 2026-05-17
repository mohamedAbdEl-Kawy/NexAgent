import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/reactive": "http://localhost:5000",
      "/support": "http://localhost:5000",
      "/weather": "http://localhost:5000",
      "/plan": "http://localhost:5000",
      "/gemini-plan": "http://localhost:5000",
      "/reminder": "http://localhost:5000",
    },
  },
});