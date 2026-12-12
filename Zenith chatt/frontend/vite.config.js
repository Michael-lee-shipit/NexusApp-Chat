import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, "");
  const backend = env.VITE_API_PROXY_TARGET || "http://127.0.0.1:8000";

  return {
    root,
    plugins: [react()],
    build: {
      outDir: "dist",
      emptyOutDir: true,
    },
    server: {
      proxy: {
        "/api": backend,
        "/auth": backend,
        "/health": backend,
        "/ws": {
          target: backend.replace(/^http/, "ws"),
          ws: true,
        },
      },
    },
  };
});
