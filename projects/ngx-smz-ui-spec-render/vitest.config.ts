import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    passWithNoTests: false,
    coverage: {
      provider: 'v8',
      include: ['src/lib/**/*.ts'],
      exclude: ['**/*.spec.ts'],
      reportsDirectory: '../../coverage/ngx-smz-ui-spec-render',
    },
  },
});
