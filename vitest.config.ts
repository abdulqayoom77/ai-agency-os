import { defineConfig } from "vitest/config"
import path from "path"
import dotenv from "dotenv"

dotenv.config()

export default defineConfig({
  test: {
    environment: "node",
    globals: true,
    include: ["tests/**/*.test.ts", "tests/**/*.test.tsx"],
    pool: "forks",
    fileParallelism: false,
    maxConcurrency: 1,
    testTimeout: 30000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
