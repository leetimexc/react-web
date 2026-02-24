import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import Unocss from "unocss/vite";
import { presetUno, presetAttributify, presetIcons } from "unocss";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { viteMockServe } from "vite-plugin-mock";
import { createHtmlPlugin } from "vite-plugin-html";

// __dirname 替代方案（ESM 环境）
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode }) => {
  const enableMock = mode === "mock";

  return {
    plugins: [
      react(),
      Unocss({
        presets: [presetUno(), presetAttributify(), presetIcons()]
      }),
      viteMockServe({
        mockPath: "mock",
        enable: enableMock
      }),
      createHtmlPlugin({
        inject: { data: { title: "Medi PC" } }
      })
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src")
      }
    }
  };
});
