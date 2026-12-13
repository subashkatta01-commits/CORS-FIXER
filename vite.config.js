import base44 from "@base44/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const NOT_PREBUNDLED = new Set([
  "react",
  "react-dom",
  "@base44/vite-plugin",
  "@tanstack/react-start",
  "@tanstack/react-router",
  "@tanstack/react-router-ssr-query",
  "tailwindcss-animate",
]);
const SDK_TRANSPORTS = ["partysocket", "socket.io-client"];
const PREBUNDLE = [
  ...SDK_TRANSPORTS,
  "seroval",
  "seroval-plugins/web",
  "cookie-es",
];
const BROWSER_PREBUNDLE = [
  "@tanstack/react-router",
  "@tanstack/react-router/ssr/client",
  "@tanstack/router-core",
  "@tanstack/router-core/isServer",
  "@tanstack/router-core/ssr/client",
  "@tanstack/history",
  "@tanstack/start-fn-stubs",
];

export default defineConfig({
  optimizeDeps: { include: [...PREBUNDLE, ...BROWSER_PREBUNDLE] },
  environments: {
    ssr: {
      optimizeDeps: { include: PREBUNDLE },
      build: { sourcemap: true, rolldownOptions: { output: { sourcemapExcludeSources: true } } },
    },
  },
  plugins: [
    base44({
      hmrNotifier: true,
      navigationNotifier: true,
      analyticsTracker: true,
      visualEditAgent: true,
    }),
    tanstackStart({ srcDirectory: "src" }),
    react(),
  ],
});
