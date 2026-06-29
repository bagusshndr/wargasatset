import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    setupFiles: ['libs/test/src/setup.ts'],
    include: ['src/**/*.spec.ts', 'libs/test/**/*.spec.ts', 'apps/**/*.spec.ts']
  }
});

