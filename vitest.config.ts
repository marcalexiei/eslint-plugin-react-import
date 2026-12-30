import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    setupFiles: ['./tests-setup/setup.ts'],
    // Specs touch no global state, so one worker can serve every file.
    isolate: false,
    maxWorkers: 1,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      reportsDirectory: './coverage',
      include: ['src/**/*.ts'],
      exclude: ['**/*.spec.ts'],
      // The fixtures load the config from `dist`, so `src/configs` counts as uncovered.
      // No-regression floors — raise them as coverage improves, never lower them.
      thresholds: {
        statements: 94,
        branches: 96,
        functions: 95,
        lines: 94,
      },
    },
  },
});
