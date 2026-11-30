import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// El backend se sirve por el mismo dominio que el frontend (proxy), así un solo
// túnel (trycloudflare, ngrok…) basta para que otros usen la app desde internet.
// En Docker el backend es el servicio "api" (BACKEND_URL=http://api:8000).
const BACKEND = process.env.BACKEND_URL || "http://127.0.0.1:8000";
const proxy = {
  "/api": { target: BACKEND, changeOrigin: true },
  "/auth/": { target: BACKEND, changeOrigin: true },
  "/uploads": { target: BACKEND, changeOrigin: true },
  "/ws": { target: BACKEND, changeOrigin: true, ws: true },
};

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy, allowedHosts: [".trycloudflare.com"] },
  preview: { port: 4173, proxy, allowedHosts: [".trycloudflare.com"] },
});
