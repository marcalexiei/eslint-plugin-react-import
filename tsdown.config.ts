import { defineConfig } from 'tsdown';

// `target` is left unset: tsdown derives it from `engines.node`.
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  outDir: 'dist',
  unbundle: true,
});
