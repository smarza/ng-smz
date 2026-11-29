import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: __dirname,
  resolve: {
    alias: {
      '@ngx-smz/ui-kit': path.resolve(__dirname, '../ngx-smz-ui-kit/src/public-api.ts'),
    },
  },
  test: {
    environment: 'jsdom',
    include: ['src/lib/**/*.spec.ts'],
    passWithNoTests: false,
  },
});

