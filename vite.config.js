
import { defineConfig } from "vite";

export default defineConfig({
  publicDir: false,

  build: {
    lib: {
      entry: {
        "wallet-engine": "src/wallet/wallet-engine.js",
        "bitcoin-send": "src/wallet/bitcoin-send.js"
      },

      formats: ["es"],

      fileName: (format, entryName) => `${entryName}.js`
    },

    outDir: "public/js",
    emptyOutDir: false,
    sourcemap: false
  }
});
