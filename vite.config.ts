// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages build: only when the deploy workflow sets GITHUB_PAGES=true. It serves the site
// as static files from /monograph-career-canvas/, so the page is prerendered to HTML and the
// server (nitro) output is skipped. Every other build (Lovable preview and publish) is unchanged.
const isGitHubPages = process.env["GITHUB_PAGES"] === "true";
const GITHUB_PAGES_BASE = "/monograph-career-canvas/";

export default defineConfig(
  isGitHubPages
    ? {
        nitro: false,
        vite: { base: GITHUB_PAGES_BASE },
        tanstackStart: {
          server: { entry: "server" },
          router: { basepath: GITHUB_PAGES_BASE },
          pages: [{ path: "/" }],
          prerender: { enabled: true, autoStaticPathsDiscovery: false, crawlLinks: false },
        },
      }
    : {
        tanstackStart: {
          // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
          // nitro/vite builds from this
          server: { entry: "server" },
        },
      },
);
