// @lovable.dev/vite-tanstack-config already includes TanStack Start, React, Tailwind,
// the @ path alias and the build target (Cloudflare by default). Do not add them again.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
  },
});
