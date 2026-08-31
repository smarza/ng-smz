import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: __dirname,
  test: {
    environment: 'jsdom',
    include: ['src/lib/**/*.spec.ts'],
    passWithNoTests: false,
  },
});

