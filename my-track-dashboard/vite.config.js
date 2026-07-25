import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// CRA served on :3000; keep that so CLIENT_ORIGIN / CORS on the backend still match.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: "build",
  },
});
