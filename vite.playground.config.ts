import { defineConfig } from "vite";
import { resolve } from "path";
import { readFileSync } from "fs";

const pkg = JSON.parse(readFileSync(resolve(__dirname, "package.json"), "utf-8"));

export default defineConfig({
  root: resolve(__dirname, "playground"),
  base: "./",
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version)
  },
  build: {
    outDir: resolve(__dirname, "dist-playground"),
    emptyOutDir: true,
    sourcemap: true,
    minify: "esbuild"
  }
});
