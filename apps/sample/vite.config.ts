import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __dirname = dirname(fileURLToPath(import.meta.url));

const uiSrc = resolve(__dirname, "../../packages/ui/src");

// https://vite.dev/config/
export default defineConfig({
  test: {
    exclude: ["**/node_modules/**", "**/dist/**", "**/.direnv/**"],
    reporters: ["tree"],
    passWithNoTests: true,
  },
  build: {
    minify: "esbuild",
    // TODO: Change to the target kintone app directory
    outDir: resolve(
      __dirname,
      "../../packages/kintone/{kintone-app-dir}/desktop",
    ),
    emptyOutDir: false,
    modulePreload: {
      polyfill: false,
    },
    cssCodeSplit: false,
    rolldownOptions: {
      input: {
        custom: resolve(__dirname, "index.html"),
      },
      output: {
        entryFileNames: "js/[name].js",
        assetFileNames: "css/style[extname]",
      },
    },
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      // UI package internal paths (specific patterns first)
      { find: "@/lib/", replacement: `${uiSrc}/lib/` },
      { find: "@/components/ui/", replacement: `${uiSrc}/components/ui/` },
      { find: "@/hooks/", replacement: `${uiSrc}/hooks/` },
      // App catch-all
      { find: "@/", replacement: `${resolve(__dirname, "./src")}/` },
      // Workspace packages
      {
        find: "@gjc-kintone-task-manager/ui",
        replacement: uiSrc,
      },
      {
        find: "@gjc-kintone-task-manager/sdk",
        replacement: resolve(__dirname, "../../packages/sdk/src"),
      },
    ],
  },
  envDir: resolve(__dirname, "../.."),
});
