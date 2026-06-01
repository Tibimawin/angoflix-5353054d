import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // Force Nitro on with the Vercel preset so `vite build` produces a
  // Vercel-compatible deploy bundle (.vercel/output) instead of the
  // Cloudflare Workers default.
  nitro: {
    preset: "vercel",
    output: {
      dir: ".vercel/output",
      serverDir: ".vercel/output/functions/__server.func",
      publicDir: ".vercel/output/static",
    },
  },
});
