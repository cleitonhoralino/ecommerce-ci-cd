
import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'client', 'src'),
      '@shared': path.resolve(import.meta.dirname, 'shared'),
      '@assets': path.resolve(import.meta.dirname, 'attached_assets'),
    },
  },

  test: {
    environment: 'node',

    include: ['client/src/**/*.{test,spec}.{ts,tsx}'],

    clearMocks: true,
    restoreMocks: true,

    coverage: {
      provider: 'v8',

      include: ['client/src/lib/productFilters.ts'],

      reporter: ['text', 'html'],

      thresholds: {
        statements: 80,
        branches: 70,
        functions: 80,
        lines: 80,
      },
    },
  },
});
