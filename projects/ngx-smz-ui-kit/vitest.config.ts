import { defineConfig } from 'vitest/config';

/** Testes unitários do @ngx-smz/ui-kit: o motor de tema e o catálogo de tokens, que são TS puro. */
export default defineConfig({
  root: __dirname,
  test: {
    environment: 'node',
    include: ['src/lib/**/*.spec.ts'],
    passWithNoTests: false,
  },
});
