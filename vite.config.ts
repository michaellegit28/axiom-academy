import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// The site is served from https://michaellegit28.github.io/axiom-academy/
// so every built asset must be prefixed with the repository name.
export const BASE_PATH = '/axiom-academy/';

export default defineConfig({
  base: BASE_PATH,
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: true,
    target: 'es2020',
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
