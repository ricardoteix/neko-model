import { defineConfig } from "vite";
import dts from "vite-plugin-dts";
import { resolve } from "path";
import { readFileSync } from "fs";

const pkg = JSON.parse(readFileSync(resolve(__dirname, "package.json"), "utf-8"));

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version)
  },
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "ChenER",
      fileName: (format) => `chen-er.${format}.js`,
      formats: ["es", "umd"]
    },
    rollupOptions: {
      external: [], // Bundles dagre directly so the library is 100% standalone
      output: {
        globals: {}
      }
    },
    sourcemap: true,
    minify: "esbuild"
  },
  plugins: [
    dts({
      insertTypesEntry: true,
      rollupTypes: true
    })
  ]
});
