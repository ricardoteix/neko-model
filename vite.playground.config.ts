import { defineConfig, Plugin } from "vite";
import { resolve } from "path";
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "fs";

const pkg = JSON.parse(readFileSync(resolve(__dirname, "package.json"), "utf-8"));

/**
 * Copies the standalone ESM library bundle (dist/chen-er.es.js) into
 * dist-playground/lib/neko-model.mjs so CLI agents and scripts can fetch
 * and import it directly from GitHub Pages.
 */
function copyStandaloneLibBundle(): Plugin {
  return {
    name: "copy-standalone-lib-bundle",
    closeBundle() {
      const srcPath = resolve(__dirname, "dist/chen-er.es.js");
      if (!existsSync(srcPath)) {
        console.warn("[neko-model] Skipping lib/neko-model.mjs copy: dist/chen-er.es.js not found (run build:lib first).");
        return;
      }
      const outDir = resolve(__dirname, "dist-playground/lib");
      mkdirSync(outDir, { recursive: true });
      copyFileSync(srcPath, resolve(outDir, "neko-model.mjs"));
    }
  };
}

export default defineConfig({
  root: resolve(__dirname, "playground"),
  base: "./",
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version)
  },
  plugins: [copyStandaloneLibBundle()],
  build: {
    outDir: resolve(__dirname, "dist-playground"),
    emptyOutDir: true,
    sourcemap: true,
    minify: "esbuild"
  }
});
